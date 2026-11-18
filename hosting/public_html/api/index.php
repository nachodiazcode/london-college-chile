<?php
declare(strict_types=1);
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
$private=dirname(__DIR__,2).'/london-private';
$config=require $private.'/config.php';
$integrations=is_file($private.'/integrations.php')?require $private.'/integrations.php':[];
$method=$_SERVER['REQUEST_METHOD'];
$route=$_GET['route']??'';
function reply(int $status,array $body):void {http_response_code($status);echo json_encode($body,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);exit;}
function auth():bool {
 global $config;
 $parts=explode('.',$_COOKIE['__Host-lc-editor']??'');
 return count($parts)===2 && ctype_digit($parts[0]) && (int)$parts[0]>time() && hash_equals(hash_hmac('sha256',$parts[0],$config['secret']),$parts[1]);
}
function origin():void {if(($_SERVER['HTTP_ORIGIN']??'')!=='https://'.($_SERVER['HTTP_HOST']??''))reply(403,['error'=>'origin']);}
function body(int $limit):array {
 if(strpos($_SERVER['CONTENT_TYPE']??'','application/json')!==0)reply(415,['error'=>'format']);
 $raw=file_get_contents('php://input',false,null,0,$limit+1);
 if(strlen($raw)>$limit)reply(413,['error'=>'too_large']);
 $data=json_decode($raw,true);if(!is_array($data))reply(400,['error'=>'invalid']);return $data;
}
function rate(string $scope,int $max):void {
 global $private;
 $path=$private.'/rate-'.hash('sha256',$scope.($_SERVER['REMOTE_ADDR']??'')).'.json';
 $f=fopen($path,'c+');if(!$f||!flock($f,LOCK_EX))reply(503,['error'=>'unavailable']);
 $r=json_decode(stream_get_contents($f),true)?:['time'=>time(),'count'=>0];
 if(time()-$r['time']>=60)$r=['time'=>time(),'count'=>0];
 $r['count']++;rewind($f);ftruncate($f,0);fwrite($f,json_encode($r));flock($f,LOCK_UN);fclose($f);
 if($r['count']>$max){header('Retry-After: 60');reply(429,['error'=>'rate_limit']);}
}
function matches($value,$shape,string $key='',string $parentKey=''):bool {
 if(is_string($shape)) {
  if(!is_string($value)||strlen($value)>2000000)return false;
  if(preg_match('/^(javascript|vbscript):/i',preg_replace('/[\s\x00-\x1f]/','',$value)))return false;
  if(stripos($value,'data:')===0 && (!in_array($key,['img','dirImg'],true)||!preg_match('~^data:image/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$~D',$value)))return false;
  return true;
 }
 if(!is_array($value))return false;
 if(array_keys($shape)===[0]) {
  if(count($value)>1000 || ($value!==[] && array_keys($value)!==range(0,count($value)-1)))return false;
  foreach($value as $v)if(!matches($v,$shape[0],'',$key))return false;return true;
 }
 foreach($value as $vk=>$vv)if(!is_string($vk)||!array_key_exists($vk,$shape))return false;
 foreach($shape as $k=>$s){
  if(!array_key_exists($k,$value)){
   if(($parentKey==='courseYears' && $k==='photos') || ($parentKey==='courses' && $k==='img') || ($parentKey==='photos' && in_array($k,['caption','course','date'],true)))continue;
   return false;
  }
  if(!matches($value[$k],$s,$k,$parentKey))return false;
 }
 return true;
}
if($route==='editor-login') {
 if($method==='GET')reply(200,['ok'=>auth()]);
 if(!in_array($method,['POST','DELETE'],true))reply(405,['error'=>'method']);
 origin();
 if($method==='DELETE'){setcookie('__Host-lc-editor','',['expires'=>1,'path'=>'/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);reply(200,['ok'=>true]);}
 rate('login',20);$b=body(4096);
 if(!is_string($b['user']??null)||!is_string($b['password']??null)||!hash_equals($config['user'],trim($b['user']))||!password_verify($b['password'],$config['hash']))reply(401,['ok'=>false,'error'=>'invalid']);
 $exp=(string)(time()+28800);$cookie=$exp.'.'.hash_hmac('sha256',$exp,$config['secret']);
 setcookie('__Host-lc-editor',$cookie,['expires'=>(int)$exp,'path'=>'/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);reply(200,['ok'=>true]);
}
if($route==='site-content') {
 if(!in_array($method,['GET','PUT'],true))reply(405,['error'=>'method']);
 if($method==='GET'){$d=json_decode((string)file_get_contents($private.'/content.json'),true);reply(200,$d?:['data'=>null,'version'=>null]);}
 if(!auth())reply(401,['error'=>'unauthorized']);origin();$b=body(4000000);
 $schema=json_decode((string)file_get_contents($private.'/schema.json'),true);
 if(!is_array($schema))reply(503,['error'=>'unavailable']);
 $schema['courseYears']=[['year'=>'','photos'=>[['id'=>'','img'=>'','title'=>'','caption'=>'','course'=>'','date'=>'']],'courses'=>[['name'=>'','tutor'=>'','img'=>'']]]];
 $d=$b['data']??null;
 if(!matches($d,$schema)||!array_key_exists('version',$b)||!($b['version']===null||is_string($b['version']))||count($d['slides'])!==3||count($d['stats'])!==4||count($d['quickAccess'])!==4||count($d['ctaSteps'])!==3||count($d['niveles'])===0||!in_array($d['logoSize'],['sm','md','lg'],true)||!in_array($d['ctaLogoSize'],['sm','md','lg'],true)||!in_array($d['socialRailPlace'],['top','center','bottom'],true))reply(400,['error'=>'invalid']);
 $lock=fopen($private.'/content.lock','c');if(!$lock||!flock($lock,LOCK_EX))reply(503,['error'=>'unavailable']);
 $old=is_file($private.'/content.json')?json_decode((string)file_get_contents($private.'/content.json'),true):['version'=>null];
 if(($old['version']??null)!==$b['version']){flock($lock,LOCK_UN);fclose($lock);reply(409,['error'=>'conflict']);}
 $version=bin2hex(random_bytes(16));$encoded=json_encode(['data'=>$d,'version'=>$version],JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);
 $tmp=tempnam($private,'content-');$ok=file_put_contents($tmp,$encoded)!==false && rename($tmp,$private.'/content.json');
 flock($lock,LOCK_UN);fclose($lock);if(!$ok)reply(503,['error'=>'unavailable']);reply(200,['ok'=>true,'version'=>$version]);
}
if($route==='media') {
 require __DIR__.'/media.php';
 handleMedia($method,$private);
}
if($route==='contact') {
 require __DIR__.'/contact.php';
 handleContact($method,$private,$integrations);
}
if($route==='chat') {
 if($method!=='POST')reply(405,['answer'=>'']);origin();rate('chat',30);$b=body(16000);
 $message=mb_substr(is_string($b['message']??null)?$b['message']:'',0,500);
 $content=json_decode(file_get_contents($private.'/content.json'),true)['data']??[];
 $normalize=function(string $s):string{$s=iconv('UTF-8','ASCII//TRANSLIT//IGNORE',$s);return trim(preg_replace('/\s+/',' ',preg_replace('/[^a-z0-9\s]/',' ',strtolower($s))));};
 $asked=$normalize($message);if($asked==='')reply(200,['answer'=>'Escribe una consulta para poder ayudarte.','source'=>'local']);
 $best=0;$answer='';
 foreach(array_slice($content['botQuestions']??[],0,8) as $q){
  $question=$normalize($q['question']);if(!$question||empty($q['answer']))continue;
  if($asked===$question||strpos($question,$asked)!==false||strpos($asked,$question)!==false)reply(200,['answer'=>$q['answer'],'source'=>'faq']);
  $tokens=array_filter(explode(' ',$question),fn($s)=>strlen($s)>2);$askedTokens=array_filter(explode(' ',$asked),fn($s)=>strlen($s)>2);
  $score=count($tokens)?count(array_intersect($tokens,$askedTokens))/count($tokens):0;
  if($score>$best){$best=$score;$answer=$q['answer'];}
 }
 if($best>=0.5)reply(200,['answer'=>$answer,'source'=>'faq']);
 require __DIR__.'/ai.php';
 $ai=answerWithAI($content,$message,$integrations);
 if($ai!==null)reply(200,['answer'=>$ai,'source'=>'ai']);
 $wa=preg_replace('/\D/','',$content['whatsapp']??'');
 reply(200,['answer'=>$wa?'No tengo ese dato publicado. Puedes escribirnos por WhatsApp al +'.$wa.' y Secretaría Académica te orienta.':'No tengo ese dato publicado. Escríbenos desde la página de contacto y Secretaría Académica te orienta.','source'=>'local']);
}
reply(404,['error'=>'not_found']);
