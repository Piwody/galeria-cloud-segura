# Proyecto Integrador - Fase 4
# Galeria Cloud Segura
# Autores: Gabriel Teran y Joaquin Carranza
# Script 04: Configuracion y respaldo de GPO

Import-Module GroupPolicy -ErrorAction Stop

$ErrorActionPreference = "Stop"

$base = "OU=Galeria,DC=adlab,DC=local"
$respaldo = "C:\Fase4\Respaldos_GPO"
$reportes = "C:\Fase4\Reportes"

New-Item -Path $respaldo -ItemType Directory -Force | Out-Null
New-Item -Path $reportes -ItemType Directory -Force | Out-Null

Clear-Host

Write-Host "=== GALERIA CLOUD SEGURA ===" -ForegroundColor Cyan
Write-Host "Configuracion y respaldo automatizado de GPO"

$politicas = @(
    @{
        Nombre = "GPO_Galeria_Restricciones_Usuarios"
        Destino = "OU=Usuarios,$base"
    },
    @{
        Nombre = "GPO_Galeria_Seguridad_Equipos"
        Destino = "OU=Equipos,$base"
    },
    @{
        Nombre = "GPO_Galeria_Unidad_Red"
        Destino = $base
    }
)

foreach ($politica in $politicas) {

    $nombre = $politica.Nombre
    $destino = $politica.Destino

    Write-Host "`n=== $nombre ===" -ForegroundColor Cyan

    $gpo = Get-GPO -Name $nombre

    Backup-GPO -Name $nombre -Path $respaldo | Out-Null

    Write-Host "[OK] Respaldo realizado" -ForegroundColor Green

    $vinculo = (Get-GPInheritance -Target $destino).GpoLinks |
    Where-Object { $_.DisplayName -eq $nombre }

    if (-not $vinculo) {
        New-GPLink -Name $nombre -Target $destino -LinkEnabled Yes | Out-Null
    }
    elseif (-not $vinculo.Enabled) {
        Set-GPLink -Name $nombre -Target $destino -LinkEnabled Yes | Out-Null
    }

    Write-Host "[OK] Vinculo habilitado" -ForegroundColor Green

    Get-GPOReport -Name $nombre -ReportType Html -Path "$reportes\$nombre.html"

    Write-Host "[OK] Reporte HTML generado" -ForegroundColor Green

    Write-Host "Destino: $destino"
}

Write-Host "`n=== VERIFICACION FINAL ===" -ForegroundColor Cyan

Get-GPO -All |
Where-Object { $_.DisplayName -like "GPO_Galeria_*" } |
Format-Table DisplayName,GpoStatus -AutoSize

Write-Host "Proceso completado correctamente." -ForegroundColor Green
Write-Host "Respaldos: $respaldo"
Write-Host "Reportes: $reportes"