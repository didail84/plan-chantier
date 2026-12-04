#!/bin/bash
# Installation de Plan Chantier sur Mac
clear
echo "=============================================="
echo "   Installation de Plan Chantier"
echo "=============================================="
echo ""
SRC="$(cd "$(dirname "$0")" && pwd)"
APP="$SRC/Plan Chantier.app"
if [ ! -d "$APP" ]; then
  echo "ERREUR : « Plan Chantier.app » est introuvable à côté de cet installateur."
  echo "Décompressez entièrement PlanChantier-installation-Mac.zip, puis relancez Installer_Mac."
  echo ""; read -p "Appuyez sur Entrée pour fermer." x; exit 1
fi
DEST="/Applications"
if [ ! -w "$DEST" ]; then DEST="$HOME/Applications"; mkdir -p "$DEST"; fi
echo "1/3  Copie de l'application dans le dossier $DEST ..."
rm -rf "$DEST/Plan Chantier.app"
if ! cp -R "$APP" "$DEST/"; then
  echo "ERREUR : copie impossible. Glissez « Plan Chantier.app » dans le dossier Applications à la main."
  echo ""; read -p "Appuyez sur Entrée pour fermer." x; exit 1
fi
echo "2/3  Autorisation de l'application par macOS ..."
xattr -cr "$DEST/Plan Chantier.app" 2>/dev/null || true
chmod +x "$DEST/Plan Chantier.app/Contents/MacOS/PlanChantier"
echo "3/3  Nettoyage de l'ancienne version (vos plans sont conservés) ..."
rm -rf "$HOME/Applications/PlanChantier" 2>/dev/null
rm -f "$HOME/Desktop/Plan Chantier.command" 2>/dev/null
ln -sfn "$DEST/Plan Chantier.app" "$HOME/Desktop/Plan Chantier" 2>/dev/null || true
echo ""
echo "Plan Chantier est installé dans $DEST."
echo "Un raccourci « Plan Chantier » est sur le Bureau."
echo "Astuce : pour l'avoir dans le Dock, ouvrez-le puis clic droit sur son icône > Options > Garder dans le Dock."
echo ""
open "$DEST/Plan Chantier.app"
read -p "Appuyez sur Entrée pour fermer cette fenêtre." x
