# Crée le raccourci « Plan Chantier » sur le Bureau (fenêtre d'application Edge si disponible)
$app = Join-Path $env:LOCALAPPDATA 'PlanChantier\index.html'
$desk = [Environment]::GetFolderPath('Desktop')
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
$sh = New-Object -ComObject WScript.Shell
$lnk = $sh.CreateShortcut((Join-Path $desk 'Plan Chantier.lnk'))
if ($edge) {
  $lnk.TargetPath = $edge
  $lnk.Arguments = '--app="file:///' + ($app -replace '\\', '/') + '" --window-size=1400,900'
  $lnk.IconLocation = "$edge,0"
} else {
  $lnk.TargetPath = $app
}
$lnk.WorkingDirectory = Split-Path $app
$lnk.Description = 'Plan Chantier - dessin de chantier'
$lnk.Save()
