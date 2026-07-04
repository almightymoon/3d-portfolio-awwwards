#!/usr/bin/env bash
# Run on the VPS as root:
#   bash deploy/setup-apache.sh
set -euo pipefail

APP_DIR="/var/www/3d-portfolio-awwwards"
APACHE_DIR="/etc/apache2/sites-available"

echo "==> Enabling Apache modules..."
a2enmod proxy proxy_http rewrite ssl headers

echo "==> Installing Apache site configs..."
cp "$APP_DIR/deploy/apache/portfolio.conf" "$APACHE_DIR/portfolio.conf"
cp "$APP_DIR/deploy/apache/portfolio-le-ssl.conf" "$APACHE_DIR/portfolio-le-ssl.conf"

echo "==> Enabling sites..."
a2ensite portfolio.conf
a2ensite portfolio-le-ssl.conf

echo "==> Testing Apache config..."
apache2ctl configtest

echo "==> Reloading Apache..."
systemctl reload apache2

echo "==> Reinstalling SSL certificate (redirect enhancement)..."
certbot install --cert-name athariqbal.com || true

echo "==> Starting app on port 9000..."
cd "$APP_DIR"
docker compose up -d --build

echo ""
echo "Done. Verify:"
echo "  curl -I http://athariqbal.com    # should 301 -> https"
echo "  curl -I https://athariqbal.com   # should 200"
echo "  curl -I http://127.0.0.1:9000    # app direct"
