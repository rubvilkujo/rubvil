#!/bin/bash
# Met à jour le site après avoir ajouté / supprimé des fichiers dans le dossier "media".
# Mac : double-clic. (Si macOS refuse : clic droit > Ouvrir, une seule fois.)
cd "$(dirname "$0")" || exit 1

first() { # premier fichier trouvé : first <dossier> <nom-sans-extension>
  for ext in jpg jpeg png webp avif gif mp4 webm mov m4v; do
    for e in "$ext" "$(echo "$ext" | tr a-z A-Z)"; do
      [ -f "$1/$2.$e" ] && { echo "$1/$2.$e"; return; }
    done
  done
}

OUT=media-manifest.js
{
  echo "/* Fichier généré automatiquement par \"mettre-a-jour\" — ne pas modifier à la main. */"
  echo "window.MANIFEST = {"
  echo "  \"fond\": \"$(first media/fond fond)\","
  echo "  \"poster\": \"$(first media/fond poster)\","
  echo "  \"projets\": {"
  n=0; total=$(ls -d media/projets/*/ 2>/dev/null | wc -l | tr -d ' ')
  for d in media/projets/*/; do
    id=$(basename "$d"); n=$((n+1))
    files=""
    while IFS= read -r f; do
      [ -z "$f" ] && continue
      files="$files\"$(basename "$f")\","
    done < <(ls -1 "$d"galerie 2>/dev/null | grep -iE '\.(jpe?g|png|webp|avif|gif|mp4|webm|mov|m4v)$' | sort -V)
    files="[${files%,}]"
    sep=","; [ "$n" -eq "$total" ] && sep=""
    echo "    \"$id\": { \"carte\": \"$(first "${d%/}" carte)\", \"fenetre\": \"$(first "${d%/}" fenetre)\", \"fond\": \"$(first "${d%/}" fond)\", \"video\": \"$(first "${d%/}" video)\", \"carteVideo\": \"$(first "${d%/}" carte-video)\", \"galerie\": $files }$sep"
  done
  echo "  }"
  echo "};"
} > "$OUT"

echo "✔ Site mis à jour ($OUT régénéré)."
echo "  Ouvre index.html pour vérifier. Tu peux fermer cette fenêtre."
read -t 8 -n 1 -s 2>/dev/null || true
