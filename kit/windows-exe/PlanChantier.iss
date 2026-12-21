; Installateur Windows de Plan Chantier (fichier .exe fabriqué par GitHub avec Inno Setup)
; Installe sans droits administrateur dans %LOCALAPPDATA%\PlanChantier (même dossier que l'ancien kit : les plans sont conservés)
#ifndef AppVersion
  #define AppVersion "0.0.0"
#endif

[Setup]
AppId={{6E0B3C52-7A1F-4C1D-9E7B-5A1C2D3E4F60}
AppName=Plan Chantier
AppVersion={#AppVersion}
AppVerName=Plan Chantier {#AppVersion}
AppPublisher=Didier Beltran
AppCopyright=© DIDIER BELTRAN — Toute reproduction et modification du logiciel est interdite
DefaultDirName={localappdata}\PlanChantier
DisableDirPage=yes
DefaultGroupName=Plan Chantier
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
OutputDir=..\..\dist
OutputBaseFilename=PlanChantier-Installation-Windows
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
UninstallDisplayName=Plan Chantier
CloseApplications=no

[Languages]
Name: "fr"; MessagesFile: "compiler:Languages\French.isl"

[Tasks]
Name: "bureau"; Description: "Créer un raccourci sur le Bureau"; GroupDescription: "Raccourcis :"

[Files]
Source: "..\..\index.html"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\..\LISEZMOI.txt"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\..\lib\*"; DestDir: "{app}\lib"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\Plan Chantier"; Filename: "{code:EdgeExe}"; Parameters: "{code:AppArgs}"; WorkingDir: "{app}"; IconFilename: "{code:EdgeExe}"; Check: EdgeOk
Name: "{group}\Plan Chantier"; Filename: "{app}\index.html"; Check: not EdgeOk
Name: "{group}\Désinstaller Plan Chantier"; Filename: "{uninstallexe}"
Name: "{userdesktop}\Plan Chantier"; Filename: "{code:EdgeExe}"; Parameters: "{code:AppArgs}"; WorkingDir: "{app}"; IconFilename: "{code:EdgeExe}"; Tasks: bureau; Check: EdgeOk
Name: "{userdesktop}\Plan Chantier"; Filename: "{app}\index.html"; Tasks: bureau; Check: not EdgeOk

[Run]
Filename: "{code:EdgeExe}"; Parameters: "{code:AppArgs}"; Description: "Ouvrir Plan Chantier maintenant"; Flags: postinstall nowait skipifsilent; Check: EdgeOk
Filename: "{app}\index.html"; Description: "Ouvrir Plan Chantier maintenant"; Flags: postinstall shellexec nowait skipifsilent; Check: not EdgeOk

[Code]
function EdgePath(): String;
begin
  Result := ExpandConstant('{commonpf32}\Microsoft\Edge\Application\msedge.exe');
  if not FileExists(Result) then Result := ExpandConstant('{commonpf64}\Microsoft\Edge\Application\msedge.exe');
  if not FileExists(Result) then Result := '';
end;

function EdgeOk(): Boolean;
begin
  Result := EdgePath() <> '';
end;

function EdgeExe(Param: String): String;
begin
  Result := EdgePath();
end;

function AppArgs(Param: String): String;
var U: String;
begin
  U := ExpandConstant('{app}\index.html');
  StringChangeEx(U, '\', '/', True);
  Result := '--app="file:///' + U + '" --window-size=1400,900';
end;
