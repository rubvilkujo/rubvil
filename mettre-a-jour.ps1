# Windows — regenere media-manifest.js a partir du dossier media
Set-Location -Path $PSScriptRoot
$imgs='jpg','jpeg','png','webp','avif','gif'; $all=$imgs+'mp4','webm','mov','m4v'
function First($dir,$name,$exts){ foreach($e in $exts){ $p="$dir/$name.$e"; if(Test-Path $p){ return $p } }; return "" }
$projets=@{}
Get-ChildItem "media/projets" -Directory | ForEach-Object {
  $d=$_.FullName; $id=$_.Name
  $gal=@(); if(Test-Path "$d/galerie"){ $gal=Get-ChildItem "$d/galerie" -File | Where-Object { $all -contains $_.Extension.TrimStart('.').ToLower() } | Sort-Object { [regex]::Replace($_.Name,'\d+',{ $args[0].Value.PadLeft(8,'0') }) } | ForEach-Object { $_.Name } }
  $projets[$id]=[ordered]@{ carte=(First "media/projets/$id" 'carte' $imgs); fenetre=(First "media/projets/$id" 'fenetre' $imgs); fond=(First "media/projets/$id" 'fond' $imgs); video=(First "media/projets/$id" 'video' $all); carteVideo=(First "media/projets/$id" 'carte-video' $all); galerie=@($gal) }
}
$m=[ordered]@{ fond=(First 'media/fond' 'fond' $all); poster=(First 'media/fond' 'poster' $imgs); projets=$projets }
$json=$m | ConvertTo-Json -Depth 6
"/* Fichier genere automatiquement par mettre-a-jour - ne pas modifier a la main. */`nwindow.MANIFEST = $json;" | Set-Content -Encoding UTF8 media-manifest.js
Write-Host "Site mis a jour (media-manifest.js regenere)."
