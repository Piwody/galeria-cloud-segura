# Proyecto Integrador - Fase 4
# Galeria Cloud Segura
# Autores: Gabriel Teran y Joaquin Carranza
# Script 05: Integracion de aplicacion web

$ErrorActionPreference = "Stop"

$ruta = "C:\AccesoMuralia"
$recurso = "Muralia"

$url = "http://muralia-app-913051689392.s3-website-us-east-1.amazonaws.com/01-inicio-sesion/index.html"

$lectura = "ADLAB\DL_Galeria_Lectura"
$control = "ADLAB\DL_Galeria_ControlTotal"

Clear-Host

Write-Host "=== GALERIA CLOUD SEGURA ===" -ForegroundColor Cyan
Write-Host "Integracion de aplicacion web Muralia"

# Crear carpeta

New-Item -Path $ruta -ItemType Directory -Force | Out-Null

Write-Host "[OK] Carpeta creada" -ForegroundColor Green

# Configurar permisos NTFS

icacls $ruta /inheritance:r

if ($LASTEXITCODE -ne 0) {
    throw "Error al modificar la herencia"
}

icacls $ruta /grant:r "*S-1-5-18:(OI)(CI)F" "*S-1-5-32-544:(OI)(CI)F" "${control}:(OI)(CI)F" "${lectura}:(OI)(CI)RX"

if ($LASTEXITCODE -ne 0) {
    throw "Error al configurar permisos NTFS"
}

Write-Host "[OK] Permisos NTFS configurados" -ForegroundColor Green

# Crear acceso directo web

$contenido = @"
[InternetShortcut]
URL=$url
"@

Set-Content -Path "$ruta\Muralia.url" -Value $contenido -Encoding ASCII

Write-Host "[OK] Acceso directo creado" -ForegroundColor Green

# Compartir carpeta

if (-not (Get-SmbShare -Name $recurso -ErrorAction SilentlyContinue)) {

    New-SmbShare -Name $recurso -Path $ruta -FullAccess $control -ReadAccess $lectura -FolderEnumerationMode AccessBased | Out-Null

}
else {
    Write-Host "El recurso ya existe. Revisar sus permisos."
}

# Verificacion

Write-Host "`n=== RECURSO COMPARTIDO ===" -ForegroundColor Cyan

Get-SmbShare -Name $recurso |
Format-Table Name,Path,FolderEnumerationMode -AutoSize

Write-Host "=== PERMISOS SMB ===" -ForegroundColor Cyan

Get-SmbShareAccess -Name $recurso |
Format-Table AccountName,AccessRight -AutoSize

Write-Host "=== PERMISOS NTFS ===" -ForegroundColor Cyan

icacls $ruta

Write-Host "`n=== ACCESO DIRECTO ===" -ForegroundColor Cyan

Get-Content "$ruta\Muralia.url"

Write-Host "`nProceso completado." -ForegroundColor Green
Write-Host "Acceso: \\SERVER01\Muralia"