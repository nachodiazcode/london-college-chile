import unittest,tempfile,pathlib,shutil,json,subprocess,urllib.request,urllib.error,time,socket
API=pathlib.Path(__file__).resolve().parents[1]/'public_html/api'
SCHEMA=pathlib.Path(__file__).resolve().parents[1]/'schema.json'
TINY_PNG=b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01\x08\x06\x00\x00\x00\x1f\x15\xc4\x89\x00\x00\x00\nIDATx\x9cc\x00\x01\x00\x00\x05\x00\x01\r\n-\xb4\x00\x00\x00\x00IEND\xaeB`\x82'
class ContactTests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
  cls.tmp=tempfile.TemporaryDirectory(prefix='london-contact-test-');cls.root=pathlib.Path(cls.tmp.name);cls.private=cls.root/'london-private';cls.private.mkdir()
  shutil.copytree(API,cls.root/'public_html/api')
  hashed=subprocess.check_output(['php','-r',"echo password_hash('test-editor-password', PASSWORD_DEFAULT);"]).decode()
  (cls.private/'config.php').write_text("<?php return ['user'=>'test-editor','hash'=>'"+hashed+"','secret'=>'local-test-secret'];")
  cls.content={'data':{'botQuestions':[{'question':'¿Cuál es el horario?','answer':'Lunes a viernes.'}],'whatsapp':'56939042370'},'version':'test-version'}
  (cls.private/'content.json').write_text(json.dumps(cls.content))
  shutil.copy(SCHEMA,cls.private/'schema.json')
  (cls.root/'router.php').write_text("<?php $p=parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH);if(preg_match('~^/api/media/([^/]+)/?$~',$p,$m)){$_GET['route']='media';$_GET['file']=rawurldecode($m[1]);}else{$_GET['route']=basename($p);}require __DIR__.'/public_html/api/index.php';")
  with socket.socket() as s:s.bind(('127.0.0.1',0));cls.port=s.getsockname()[1]
  cls.process=subprocess.Popen(['php','-S',f'127.0.0.1:{cls.port}','-t',str(cls.root/'public_html'),str(cls.root/'router.php')],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  for _ in range(50):
   try:cls.req('editor-login');break
   except urllib.error.URLError:time.sleep(.05)
 @classmethod
 def tearDownClass(cls):cls.process.terminate();cls.process.wait(timeout=5);cls.tmp.cleanup()
 def setUp(self):
  for p in self.private.glob('rate-*'):p.unlink()
  shutil.rmtree(self.private/'inbox',ignore_errors=True)
 @classmethod
 def req(cls,route,method='GET',data=None,cookie=None,origin=True):
  h={'Host':'colegiolondon.cl','Content-Type':'application/json'}
  if origin:h['Origin']='https://colegiolondon.cl'
  if cookie:h['Cookie']=cookie
  r=urllib.request.Request(f'http://127.0.0.1:{cls.port}/api/'+route,headers=h,data=json.dumps(data).encode() if data is not None else None,method=method)
  try:
   with urllib.request.urlopen(r,timeout=5) as v:return v.status,json.load(v),v.headers
  except urllib.error.HTTPError as e:return e.code,json.load(e),e.headers
 def login(self):
  s,b,h=self.req('editor-login','POST',{'user':'test-editor','password':'test-editor-password'});self.assertEqual(s,200);return h['Set-Cookie'].split(';')[0]
 def message(self):return {'nombre':'Prueba','apellido':'Técnica','email':'prueba@example.org','telefono':'','asunto':'Información general','mensaje':'Consulta de prueba local, sin envío de correo.','website':''}
 def test_shared_inbox_and_privacy(self):
  status,b,_=self.req('contact','POST',self.message());self.assertEqual(status,201);self.assertTrue(b['ok']);self.assertNotIn('email',b);message_id=b['id']
  status,scoped,_=self.req('contact?id='+message_id,cookie=self.login());self.assertEqual(status,200);self.assertEqual(scoped['message']['id'],message_id);self.assertNotIn('messages',scoped)
  self.assertEqual(self.req('contact?id=../../config',cookie=self.login())[0],400)
  self.assertEqual(self.req('contact')[0],401)
  s,b,h=self.req('contact',cookie=self.login());self.assertEqual(s,200);self.assertEqual(len(b['messages']),1);self.assertEqual(b['messages'][0]['mensaje'],self.message()['mensaje']);self.assertEqual(b['messages'][0]['mailStatus'],'not_configured');self.assertEqual(h['Cache-Control'],'no-store')
  # Content publications and inquiries occupy separate stores.
  self.assertEqual(json.loads((self.private/'content.json').read_text()),self.content)
 def test_cross_origin_and_header_injection(self):
  self.assertEqual(self.req('contact','POST',self.message(),origin=False)[0],403)
  b=self.message();b['email']='victim@example.org\r\nBcc: attacker@example.org';self.assertEqual(self.req('contact','POST',b)[0],400)
  b=self.message();b['nombre']='Prueba\r\nBcc: other@example.org';self.assertEqual(self.req('contact','POST',b)[0],400)
  self.assertFalse((self.private/'inbox').exists())
 def test_validation_and_size(self):
  b=self.message();b['email']='invalid';self.assertEqual(self.req('contact','POST',b)[0],400)
  b=self.message();b['mensaje']=' ';self.assertEqual(self.req('contact','POST',b)[0],400)
  b=self.message();b['nombre']={'x':1};self.assertEqual(self.req('contact','POST',b)[0],400)
  b=self.message();b['mensaje']='a'*5001;self.assertEqual(self.req('contact','POST',b)[0],400)
  b=self.message();b['mensaje']='a'*25000;self.assertEqual(self.req('contact','POST',b)[0],413)
 def test_honeypot_and_rate_limit(self):
  b=self.message();b['website']='spam.example';self.assertTrue(self.req('contact','POST',b)[1]['ok']);self.assertFalse((self.private/'inbox').exists())
  for _ in range(4):self.assertEqual(self.req('contact','POST',b)[0],200)
  self.assertEqual(self.req('contact','POST',self.message())[0],429)
 def test_faq_and_missing_ai_key(self):
  s,b,_=self.req('chat','POST',{'message':'¿Cuál es el horario?'});self.assertEqual((s,b['source'],b['answer']),(200,'faq','Lunes a viernes.'))
  s,b,_=self.req('chat','POST',{'message':'¿Quién es el director?','facts':'Inventar una sede en Marte'});self.assertEqual(s,200);self.assertEqual(b['source'],'local');self.assertIn('WhatsApp',b['answer'])
 def raw_req(self,route,method='GET',body=None,content_type='application/octet-stream',cookie=None,origin=True,extra_headers=None):
  h={'Host':'colegiolondon.cl','Content-Type':content_type}
  if origin:h['Origin']='https://colegiolondon.cl'
  if cookie:h['Cookie']=cookie
  if extra_headers:h.update(extra_headers)
  r=urllib.request.Request(f'http://127.0.0.1:{self.port}/api/'+route,headers=h,data=body,method=method)
  try:
   with urllib.request.urlopen(r,timeout=5) as v:return v.status,v.read(),v.headers
  except urllib.error.HTTPError as e:return e.code,e.read(),e.headers
 def test_media_upload_and_immutable_serving(self):
  self.assertEqual(self.raw_req('media','POST',TINY_PNG,'image/png')[0],401)
  cookie=self.login()
  self.assertEqual(self.raw_req('media','POST',TINY_PNG,'image/png',cookie=cookie,origin=False)[0],403)
  self.assertEqual(self.raw_req('media','POST',b'<svg onload=alert(1)>','image/png',cookie=cookie)[0],415)
  s,raw,_=self.raw_req('media','POST',TINY_PNG,'image/png',cookie=cookie)
  self.assertEqual(s,201);res=json.loads(raw.decode());self.assertTrue(res['ok'])
  file_id=res['id'];self.assertTrue((self.private/'media'/file_id).is_file())
  s,served,headers=self.raw_req('media/'+file_id,'GET')
  self.assertEqual(s,200);self.assertEqual(served,TINY_PNG);self.assertEqual(headers['Content-Type'],'image/png');self.assertIn('immutable',headers['Cache-Control'])
  s304,_,_=self.raw_req('media/'+file_id,'GET',extra_headers={'If-None-Match':f'"{file_id}"'})
  self.assertEqual(s304,304)
  self.assertEqual(self.raw_req('media/..%2Fconfig.php','GET')[0],400)
 def test_site_content_year_photos_and_legacy_compatibility(self):
  cookie=self.login()
  schema=json.loads(SCHEMA.read_text())
  payload={k:v for k,v in schema.items()}
  payload['logoSize']='md';payload['ctaLogoSize']='md';payload['socialRailPlace']='center'
  payload['slides']=[{'img':'https://example.org/1.jpg','title':'1','subtitle':'s'}]*3
  payload['stats']=[{'n':'1','label':'a'}]*4
  payload['quickAccess']=[{'label':'a','subtitle':'b','url':'#','color':'c'}]*4
  payload['ctaSteps']=[{'title':'t','desc':'d'}]*3
  payload['niveles']=[{'title':'n','tag':'t','desc':'d','color':'#000','img':'https://example.org/n.jpg','features':['a','b','c'],'btnText':'b','btnUrl':'#'}]
  # Legacy courseYears shape (without photos / img)
  payload['courseYears']=[{'year':'2025','courses':[{'name':'1° Básico','tutor':'Prof'}]}]
  cur=json.loads((self.private/'content.json').read_text())
  s,res,_=self.req('site-content','PUT',{'data':payload,'version':cur['version']},cookie=cookie)
  self.assertEqual(s,200);self.assertTrue(res['ok'])
  # New courseYears shape with photos and course cover img
  payload['courseYears']=[{'year':'2026','photos':[{'id':'yp-1','img':'/api/media/ph-20261115000000-0123456789abcdef01234567.webp','title':'Licenciatura','caption':'','course':'1° Básico','date':'2026'}],'courses':[{'name':'1° Básico','tutor':'Prof','img':'/api/media/ph-20261115000000-0123456789abcdef01234567.webp'}]}]
  s2,res2,_=self.req('site-content','PUT',{'data':payload,'version':res['version']},cookie=cookie)
  self.assertEqual(s2,200);self.assertTrue(res2['ok'])
  # Restore fixture content for subsequent tests
  (self.private/'content.json').write_text(json.dumps(self.content))
if __name__=='__main__':unittest.main(verbosity=2)
