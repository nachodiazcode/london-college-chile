#!/bin/bash
# Installs WordPress into ./wordpress (gitignored) and activates wp-theme.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WP="$ROOT/wordpress"
PORT="${WP_PORT:-8080}"
DB_NAME="london_college"
DB_USER="$(whoami)"
ADMIN_USER="london"
ADMIN_EMAIL="admin@londoncollege.local"
URL="http://127.0.0.1:${PORT}"

export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
export WP_CLI_PHP_ARGS="${WP_CLI_PHP_ARGS:--d memory_limit=512M}"

if ! command -v php >/dev/null || ! command -v wp >/dev/null || ! command -v mysql >/dev/null; then
  echo "Faltan php, wp o mysql. Instala con: brew install php mariadb wp-cli" >&2
  exit 1
fi

WP_BIN="$(command -v wp)"
wp() {
  php -d memory_limit=512M "$WP_BIN" "$@"
}

if ! mysqladmin --protocol=socket ping --silent >/dev/null 2>&1; then
  brew services start mariadb
  for _ in 1 2 3 4 5 6 7 8 9 10; do
    mysqladmin --protocol=socket ping --silent && break
    sleep 1
  done
fi

mysql --protocol=socket -u "$DB_USER" -e "CREATE DATABASE IF NOT EXISTS ${DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

if [ ! -f "$WP/wp-load.php" ]; then
  mkdir -p "$WP"
  wp core download --path="$WP" --locale=es_CL
fi

ln -sfn "$ROOT/wp-theme" "$WP/wp-content/themes/london-college"

if [ ! -f "$WP/wp-config.php" ]; then
  wp config create \
    --path="$WP" \
    --dbname="$DB_NAME" \
    --dbuser="$DB_USER" \
    --dbpass="" \
    --dbhost="localhost" \
    --skip-check
fi

if ! wp core is-installed --path="$WP"; then
  PASS="$(openssl rand -base64 18 | tr -d '/+=' | cut -c1-16)"
  wp core install \
    --path="$WP" \
    --url="$URL" \
    --title="Colegio London" \
    --admin_user="$ADMIN_USER" \
    --admin_password="$PASS" \
    --admin_email="$ADMIN_EMAIL" \
    --skip-email
  umask 077
  printf 'Usuario: %s\nContraseña: %s\nURL: %s\nAdmin: %s/wp-admin\n' "$ADMIN_USER" "$PASS" "$URL" "$URL" > "$WP/LOCAL-ADMIN.txt"
fi

wp theme activate london-college --path="$WP"
wp rewrite structure '/%postname%/' --path="$WP"
wp rewrite flush --hard --path="$WP"
wp option update blogdescription "Centro Educacional" --path="$WP"
wp option update timezone_string "America/Santiago" --path="$WP"

# Quita el contenido de ejemplo para que el sitio sea el del colegio.
wp post delete $(wp post list --path="$WP" --post_type=post --name=hello-world --field=ID --format=ids) --force --path="$WP" >/dev/null 2>&1 || true
wp post delete $(wp post list --path="$WP" --post_type=page --name=pagina-de-ejemplo --field=ID --format=ids) --force --path="$WP" >/dev/null 2>&1 || true
wp post delete $(wp post list --path="$WP" --post_type=page --name=sample-page --field=ID --format=ids) --force --path="$WP" >/dev/null 2>&1 || true

echo "WordPress listo en $URL"
echo "Tema activo: london-college"
echo "Credenciales: $WP/LOCAL-ADMIN.txt"
