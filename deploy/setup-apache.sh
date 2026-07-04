#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/var/www/3d-portfolio-awwwards"
APACHE_DIR="/etc/apache2/sites-available"

a2enmod proxy proxy_http rewrite ssl headers
cp "$APP_DIR/deploy/apache/portfolio.conf" "$APACHE_DIR/portfolio.conf"
cp "$APP_DIR/deploy/apache/portfolio-le-ssl.conf" "$APACHE_DIR/portfolio-le-ssl.conf"
rm -f /etc/apache2/sites-enabled/portfolio.conf
rm -f /etc/apache2/sites-enabled/portfolio-le-ssl.conf
a2ensite portfolio.conf
a2ensite portfolio-le-ssl.conf
apache2ctl configtest
systemctl reload apache2

cd "$APP_DIR"
npm ci
npm run build
if pm2 describe portfolio > /dev/null 2>&1; then
  pm2 reload ecosystem.config.cjs --update-env
else
  pm2 start ecosystem.config.cjs
fi
pm2 save
