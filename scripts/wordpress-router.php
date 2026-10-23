<?php
/**
 * Router for PHP's built-in server. Pretty permalinks need this because
 * that server does not read .htaccess.
 */
$root = $_SERVER['DOCUMENT_ROOT'];
$path = parse_url( $_SERVER['REQUEST_URI'], PHP_URL_PATH );
$file = $root . rawurldecode( (string) $path );

if ( '/' !== $path && is_file( $file ) ) {
	return false;
}

require $root . '/index.php';
