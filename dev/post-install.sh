#!/bin/sh
# Wird vom Nextcloud-Container nach der Installation und bei jedem Start ausgeführt.
set -e
cd /var/www/html
[ -e custom_apps/protokoll ] || ln -s /opt/protokoll custom_apps/protokoll
# Neue App-Version eingespielt? Dann die Datenbank automatisch anpassen
# (sonst zeigt Nextcloud "Aktualisierung erforderlich").
php occ upgrade --no-interaction || true
php occ maintenance:mode --off >/dev/null 2>&1 || true
php occ app:disable firstrunwizard >/dev/null 2>&1 || true
php occ app:enable protokoll
# ein zweiter Testnutzer, um gemeinsames Arbeiten auszuprobieren
OC_PASS=test-1234-test php occ user:add --password-from-env --display-name="Testnutzer" testnutzer >/dev/null 2>&1 || true
