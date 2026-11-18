<?php
/** Private media storage & public immutable reader; included only by the API dispatcher. */
function detectMediaFormat(string $raw): ?array {
 $len = strlen($raw);
 if ($len < 12) return null;
 if (substr($raw, 0, 4) === 'RIFF' && substr($raw, 8, 4) === 'WEBP') {
  return ['ext' => 'webp', 'mime' => 'image/webp'];
 }
 if (ord($raw[0]) === 0xff && ord($raw[1]) === 0xd8 && ord($raw[2]) === 0xff) {
  return ['ext' => 'jpg', 'mime' => 'image/jpeg'];
 }
 if (substr($raw, 0, 8) === "\x89PNG\r\n\x1a\n") {
  return ['ext' => 'png', 'mime' => 'image/png'];
 }
 if (substr($raw, 0, 6) === 'GIF87a' || substr($raw, 0, 6) === 'GIF89a') {
  return ['ext' => 'gif', 'mime' => 'image/gif'];
 }
 return null;
}

function handleMedia(string $method, string $private): void {
 $dir = $private . '/media';
 if ($method === 'GET' || $method === 'HEAD') {
  $file = $_GET['file'] ?? '';
  if (!is_string($file) || $file === '') {
   $uriPath = (string)parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
   if (preg_match('~^/api/media/([^/]+)/?$~', $uriPath, $m)) {
    $file = rawurldecode($m[1]);
   }
  }
  if (!is_string($file) || !preg_match('/^ph-[0-9]{14}-[a-f0-9]{24}\.(webp|jpg|png|gif)$/D', $file, $m)) {
   reply(400, ['error' => 'invalid']);
  }
  $target = $dir . '/' . $file;
  if (!is_file($target)) {
   reply(404, ['error' => 'not_found']);
  }
  $mimes = ['webp' => 'image/webp', 'jpg' => 'image/jpeg', 'png' => 'image/png', 'gif' => 'image/gif'];
  $mime = $mimes[$m[1]];
  $etag = '"' . $file . '"';
  header('Content-Type: ' . $mime, true);
  header('Cache-Control: public, max-age=31536000, immutable', true);
  header('X-Content-Type-Options: nosniff', true);
  header('ETag: ' . $etag, true);
  if (trim($_SERVER['HTTP_IF_NONE_MATCH'] ?? '') === $etag) {
   http_response_code(304);
   exit;
  }
  $size = filesize($target);
  if ($size !== false) {
   header('Content-Length: ' . (string)$size, true);
  }
  http_response_code(200);
  if ($method !== 'HEAD') {
   readfile($target);
  }
  exit;
 }

 if ($method !== 'POST') {
  reply(405, ['error' => 'method']);
 }
 if (!auth()) {
  reply(401, ['error' => 'unauthorized']);
 }
 origin();
 rate('media', 120);

 $maxBytes = 8000000;
 $raw = file_get_contents('php://input', false, null, 0, $maxBytes + 1);
 if ($raw === false || $raw === '') {
  reply(400, ['error' => 'empty']);
 }
 if (strlen($raw) > $maxBytes) {
  reply(413, ['error' => 'too_large']);
 }

 $format = detectMediaFormat($raw);
 if ($format === null) {
  reply(415, ['error' => 'unsupported_media']);
 }
 if (function_exists('getimagesizefromstring')) {
  $info = @getimagesizefromstring($raw);
  if (!is_array($info) || ($info[0] ?? 0) < 1 || ($info[1] ?? 0) < 1 || ($info[0] ?? 0) > 12000 || ($info[1] ?? 0) > 12000) {
   reply(415, ['error' => 'unsupported_media']);
  }
  if (($info['mime'] ?? '') !== $format['mime']) {
   reply(415, ['error' => 'unsupported_media']);
  }
 }

 if (!is_dir($dir) && !mkdir($dir, 0700, true)) {
  reply(503, ['error' => 'unavailable']);
 }
 $id = 'ph-' . gmdate('YmdHis') . '-' . bin2hex(random_bytes(12)) . '.' . $format['ext'];
 $target = $dir . '/' . $id;
 $tmp = tempnam($dir, '.pending-');
 if ($tmp === false) {
  reply(503, ['error' => 'unavailable']);
 }
 chmod($tmp, 0600);
 $ok = file_put_contents($tmp, $raw) !== false && rename($tmp, $target);
 if (!$ok) {
  if (file_exists($tmp)) unlink($tmp);
  reply(503, ['error' => 'unavailable']);
 }
 reply(201, ['ok' => true, 'id' => $id, 'url' => '/api/media/' . $id]);
}
