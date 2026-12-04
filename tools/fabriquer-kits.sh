#!/bin/bash
# Fabrique les deux kits d'installation de Plan Chantier à partir du dépôt :
#   dist/PlanChantier-installation-Mac.zip et dist/PlanChantier-installation-Windows.zip
# Usage : bash tools/fabriquer-kits.sh   (utilisé aussi par GitHub à chaque release)
set -e
cd "$(dirname "$0")/.."
rm -rf dist && mkdir -p dist/tmp
# Mac : l'application « Plan Chantier.app » contient la page dans Contents/Resources/app
M="dist/tmp/PlanChantier-Mac"; mkdir -p "$M"
cp -R kit/mac/. "$M/"
mkdir -p "$M/Plan Chantier.app/Contents/Resources/app"
cp index.html "$M/Plan Chantier.app/Contents/Resources/app/"
cp -R lib "$M/Plan Chantier.app/Contents/Resources/app/"
chmod +x "$M/Plan Chantier.app/Contents/MacOS/PlanChantier" "$M/Installer_Mac.command"
# Windows : la page et ses lanceurs
W="dist/tmp/PlanChantier-Windows"; mkdir -p "$W"
cp index.html LISEZMOI.txt "$W/"; cp -R lib "$W/"; cp kit/windows/* "$W/"
(cd dist/tmp && zip -qr ../PlanChantier-installation-Mac.zip PlanChantier-Mac && zip -qr ../PlanChantier-installation-Windows.zip PlanChantier-Windows)
rm -rf dist/tmp
ls -la dist
