#!/bin/sh
# Baut build/protokoll.tar.gz für den Nextcloud App Store (Ordner "protokoll" im Archiv).
set -e
rm -rf build && mkdir -p build/protokoll
cp -r appinfo css img js lib templates LICENSE README.md ANLEITUNG.md CHANGELOG.md build/protokoll/
tar -czf build/protokoll.tar.gz -C build protokoll
rm -rf build/protokoll
echo "Fertig: build/protokoll.tar.gz"
