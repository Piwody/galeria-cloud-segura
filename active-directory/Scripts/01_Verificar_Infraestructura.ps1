# Proyecto Integrador - Fase 4
# Galeria Cloud Segura
# Autores: Gabriel Teran y Joaquin Carranza
# Script 01: Verificacion de infraestructura

Import-Module ActiveDirectory -ErrorAction Stop
Import-Module GroupPolicy -ErrorAction Stop

$ErrorActionPreference = "Stop"
$base = "OU=Galeria,DC=adlab,DC=local"

Clear-Host

Write-Host "=== GALERIA CLOUD SEGURA ===" -ForegroundColor Cyan
Write-Host "Verificacion automatizada de infraestructura"
Write-Host "Fecha: $(Get-Date)"
Write-Host "Servidor: $env:COMPUTERNAME"

Write-Host "`n=== DOMINIO ===" -ForegroundColor Cyan

Get-ADDomain |
Select-Object DNSRoot,NetBIOSName,PDCEmulator |
Format-List

Write-Host "=== SERVICIOS ===" -ForegroundColor Cyan

Get-Service NTDS,DNS,Netlogon |
Format-Table Name,Status -AutoSize

Write-Host "=== RESOLUCION DNS ===" -ForegroundColor Cyan

Resolve-DnsName adlab.local -Type A |
Format-Table Name,IPAddress -AutoSize

Write-Host "=== EQUIPOS ===" -ForegroundColor Cyan

Get-ADComputer -Filter * |
Format-Table Name,DNSHostName,Enabled -AutoSize

Write-Host "=== UNIDADES ORGANIZATIVAS ===" -ForegroundColor Cyan

Get-ADOrganizationalUnit -Filter * -SearchBase $base |
Format-Table Name,DistinguishedName -AutoSize

Write-Host "=== USUARIOS ===" -ForegroundColor Cyan

Get-ADUser -Filter * -SearchBase $base |
Format-Table Name,SamAccountName,Enabled -AutoSize

Write-Host "=== GRUPOS ===" -ForegroundColor Cyan

Get-ADGroup -Filter * -SearchBase $base |
Format-Table Name,GroupScope,GroupCategory -AutoSize

Write-Host "=== POLITICAS GPO ===" -ForegroundColor Cyan

Get-GPO -All |
Format-Table DisplayName,GpoStatus -AutoSize

Write-Host "=== RECURSO COMPARTIDO ===" -ForegroundColor Cyan

Get-SmbShareAccess -Name "Galeria" |
Format-Table AccountName,AccessRight -AutoSize

Write-Host "`nConsultas completadas sin errores." -ForegroundColor Green