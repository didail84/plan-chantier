@echo off
chcp 65001 >nul
rem Installation de Plan Chantier sur Windows : copie dans %LOCALAPPDATA%\PlanChantier et raccourci sur le Bureau
set "SRC=%~dp0"
set "DEST=%LOCALAPPDATA%\PlanChantier"
echo Installation de Plan Chantier dans %DEST% ...
if exist "%DEST%" rmdir /s /q "%DEST%"
xcopy "%SRC%*" "%DEST%\" /e /i /q /y >nul
powershell -NoProfile -ExecutionPolicy Bypass -File "%DEST%\raccourci-windows.ps1"
echo.
echo Plan Chantier est installe. Un raccourci "Plan Chantier" est sur le Bureau.
start "" "%DEST%\index.html"
pause
