<?php
/** Private shared inbox; included only by the API dispatcher. */
function handleContact(string $method,string $private,array $integrations):void {
 $inbox=$private.'/inbox';
 if($method==='GET') {
  if(!auth())reply(401,['error'=>'unauthorized']);
  if(isset($_GET['id'])) {
   $id=$_GET['id'];
   if(!is_string($id)||!preg_match('/^msg-[0-9]{14}-[a-f0-9]{24}$/D',$id))reply(400,['error'=>'invalid']);
   $file=$inbox.'/'.$id.'.json';
   if(!is_file($file))reply(404,['error'=>'not_found']);
   $m=json_decode((string)file_get_contents($file),true);
   if(!is_array($m))reply(503,['error'=>'unavailable']);
   reply(200,['message'=>$m]);
  }
  $files=is_dir($inbox)?glob($inbox.'/*.json'):[];
  if($files===false)reply(503,['error'=>'unavailable']);
  rsort($files,SORT_STRING);$messages=[];
  foreach(array_slice($files,0,500) as $file){$m=json_decode((string)file_get_contents($file),true);if(is_array($m))$messages[]=$m;}
  reply(200,['messages'=>$messages,'hasMore'=>count($files)>500]);
 }
 if($method!=='POST')reply(405,['error'=>'method']);
 origin();rate('contact',5);$b=body(24000);
 if(!is_string($b['website']??''))reply(400,['error'=>'invalid']);
 if(trim($b['website']??'')!=='')reply(200,['ok'=>true]);
 $limits=['nombre'=>100,'apellido'=>100,'email'=>254,'telefono'=>40,'asunto'=>180,'mensaje'=>5000];$fields=[];
 foreach($limits as $name=>$limit) {
  $v=$b[$name]??'';
  if(!is_string($v)||!mb_check_encoding($v,'UTF-8'))reply(400,['error'=>'invalid']);
  $v=trim($v);
  if(mb_strlen($v)>$limit || preg_match('/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/',$v) || ($name!=='mensaje' && preg_match('/[\r\n]/',$v)))reply(400,['error'=>'invalid']);
  if($v==='' && $name!=='telefono')reply(400,['error'=>'invalid']);
  $fields[$name]=$v;
 }
 if(!filter_var($fields['email'],FILTER_VALIDATE_EMAIL))reply(400,['error'=>'invalid']);
 if(!is_dir($inbox)&&!mkdir($inbox,0700,true))reply(503,['error'=>'unavailable']);
 $now=new DateTimeImmutable('now',new DateTimeZone('America/Santiago'));
 $id='msg-'.gmdate('YmdHis').'-'.bin2hex(random_bytes(12));
 $entry=array_merge(['id'=>$id,'date'=>$now->format('d/m/Y H:i'),'createdAt'=>$now->format(DATE_ATOM)],$fields);
 $entry['mailStatus']='not_configured';
 $recipient=$integrations['contact_email']??'';
 $mailConfigured=is_string($recipient)&&!preg_match('/[\r\n]/',$recipient)&&filter_var($recipient,FILTER_VALIDATE_EMAIL);
 if($mailConfigured)$entry['mailStatus']='pending';
 $target=$inbox.'/'.$id.'.json';
 $write=function(array $value)use($inbox,$target):bool{
  $tmp=tempnam($inbox,'.pending-');if($tmp===false)return false;chmod($tmp,0600);
  $ok=file_put_contents($tmp,json_encode($value,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES))!==false && rename($tmp,$target);
  if(!$ok && file_exists($tmp))unlink($tmp);return $ok;
 };
 if(!$write($entry))reply(503,['error'=>'unavailable']);
 if($mailConfigured) {
  $subject='=?UTF-8?B?'.base64_encode('[Colegio London] Nueva consulta web').'?=';
  $text="Nueva consulta recibida en colegiolondon.cl\n\n";
  foreach(['nombre'=>'Nombre','apellido'=>'Apellido','email'=>'Correo','telefono'=>'Teléfono','asunto'=>'Asunto','mensaje'=>'Mensaje'] as $key=>$label)$text.=$label.': '.$fields[$key]."\n";
  $text.="\nReferencia: ".$id."\nTambién está disponible en https://colegiolondon.cl/personalizar\n";
  $headers=['From'=>'Colegio London <sitio@colegiolondon.cl>','Reply-To'=>$fields['email'],'MIME-Version'=>'1.0','Content-Type'=>'text/plain; charset=UTF-8','Content-Transfer-Encoding'=>'8bit'];
  $entry['mailStatus']=mail($recipient,$subject,$text,$headers)?'queued':'failed';
  $write($entry); // The inquiry remains stored even if mail or this status update fails.
 }
 reply(201,['ok'=>true,'id'=>$id]);
}
