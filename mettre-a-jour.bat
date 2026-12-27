@echo off
rem Windows : double-clic pour mettre a jour le site apres avoir modifie le dossier "media".
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0mettre-a-jour.ps1"
pause
