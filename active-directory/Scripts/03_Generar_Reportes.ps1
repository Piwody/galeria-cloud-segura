# Proyecto Integrador - Fase 4
# Galeria Cloud Segura
# Autores: Gabriel Teran y Joaquin Carranza
# Script 03: Generacion automatizada de reportes

Import-Module ActiveDirectory -ErrorAction Stop
Import-Module GroupPolicy -ErrorAction Stop

$ErrorActionPreference = "Stop"

$base = "OU=Galeria,DC=adlab,DC=local"
$ruta = "C:\Fase4\Reportes"

New-Item -Path $ruta -ItemType Directory -Force | Out-Null

Clear-Host

Write-Host "=== GALERIA CLOUD SEGURA ===" -ForegroundColor Cyan
Write-Host "Generacion automatizada de reportes"
Write-Host "Fecha: $(Get-Date)"

# Reporte de usuarios

Get-ADUser -Filter * -SearchBase $base -Properties Title,LastLogonDate,PasswordLastSet |
Select-Object Name,SamAccountName,Enabled,Title,LastLogonDate,PasswordLastSet,DistinguishedName |
Export-Csv "$ruta\Usuarios.csv" -NoTypeInformation -Encoding UTF8 -UseCulture

Write-Host "[OK] Usuarios.csv" -ForegroundColor Green

# Reporte de grupos

Get-ADGroup -Filter * -SearchBase $base |
Select-Object Name,GroupScope,GroupCategory,DistinguishedName |
Export-Csv "$ruta\Grupos.csv" -NoTypeInformation -Encoding UTF8 -UseCulture

Write-Host "[OK] Grupos.csv" -ForegroundColor Green

# Reporte de membresias

# Reporte de membresias

$dc = "192.168.50.10"

$grupos = Get-ADGroup -Filter * -SearchBase $base -Properties member -Server $dc

$membresias = foreach ($grupo in $grupos) {

    Write-Host "Consultando: $($grupo.Name)" -ForegroundColor Cyan

    foreach ($dn in $grupo.member) {

        $objeto = Get-ADObject -Identity $dn -Properties SamAccountName -Server $dc

        [PSCustomObject]@{
            Grupo = $grupo.Name
            Miembro = $objeto.Name
            Cuenta = $objeto.SamAccountName
            Tipo = $objeto.ObjectClass
        }
    }
}

$membresias |
Export-Csv "$ruta\Membresias.csv" -NoTypeInformation -Encoding UTF8 -UseCulture

Write-Host "[OK] Membresias.csv" -ForegroundColor Green

# Reporte de unidades organizativas

Get-ADOrganizationalUnit -Filter * -SearchBase $base |
Select-Object Name,DistinguishedName |
Export-Csv "$ruta\Unidades_Organizativas.csv" -NoTypeInformation -Encoding UTF8 -UseCulture

Write-Host "[OK] Unidades_Organizativas.csv" -ForegroundColor Green

# Reporte de equipos

Get-ADComputer -Filter * -Properties OperatingSystem |
Select-Object Name,DNSHostName,Enabled,OperatingSystem,DistinguishedName |
Export-Csv "$ruta\Equipos.csv" -NoTypeInformation -Encoding UTF8 -UseCulture

Write-Host "[OK] Equipos.csv" -ForegroundColor Green

# Reporte de GPO

Get-GPO -All |
Select-Object DisplayName,GpoStatus,CreationTime,ModificationTime |
Export-Csv "$ruta\GPO.csv" -NoTypeInformation -Encoding UTF8 -UseCulture

Write-Host "[OK] GPO.csv" -ForegroundColor Green

# Reporte de permisos compartidos

Get-SmbShareAccess -Name "Galeria" |
Select-Object Name,AccountName,AccessControlType,AccessRight |
Export-Csv "$ruta\Permisos_SMB.csv" -NoTypeInformation -Encoding UTF8 -UseCulture

Write-Host "[OK] Permisos_SMB.csv" -ForegroundColor Green

Write-Host "`n=== ARCHIVOS GENERADOS ===" -ForegroundColor Cyan

Get-ChildItem $ruta -Filter "*.csv" |
Format-Table Name,Length,LastWriteTime -AutoSize

Write-Host "`nReportes generados correctamente." -ForegroundColor Green
Write-Host "Ubicacion: $ruta"