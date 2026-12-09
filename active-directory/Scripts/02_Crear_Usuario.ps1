# Proyecto Integrador - Fase 4
# Galeria Cloud Segura
# Autores: Gabriel Teran y Joaquin Carranza
# Script 02: Alta automatizada de usuarios

Import-Module ActiveDirectory -ErrorAction Stop

$ErrorActionPreference = "Stop"

$base = "OU=Galeria,DC=adlab,DC=local"

Clear-Host

Write-Host "=== GALERIA CLOUD SEGURA ===" -ForegroundColor Cyan
Write-Host "Sistema automatizado de creacion de usuarios"

$nombre = Read-Host "Nombre"
$apellido = Read-Host "Apellido"
$sam = Read-Host "Nombre de inicio de sesion"

if ($sam -notmatch '^[a-zA-Z0-9._-]{1,20}$') {
    Write-Host "Nombre de inicio de sesion invalido." -ForegroundColor Red
    return
}

if (Get-ADUser -Filter "SamAccountName -eq '$sam'") {
    Write-Host "El usuario ya existe. No se realizaron cambios." -ForegroundColor Yellow
    return
}

Write-Host "`n=== SELECCIONAR ROL ===" -ForegroundColor Cyan

Write-Host "1. Usuario institucional"
Write-Host "2. Editor"
Write-Host "3. Moderador"
Write-Host "4. Administrador de galeria"

$opcion = Read-Host "Seleccione una opcion"

$ou = "OU=Usuarios,$base"

switch ($opcion) {
    "1" {
        $grupo = "GG_Galeria_Usuarios"
        $cargo = "Usuario institucional"
    }
    "2" {
        $grupo = "GG_Galeria_Editores"
        $cargo = "Editor"
    }
    "3" {
        $grupo = "GG_Galeria_Moderadores"
        $cargo = "Moderador"
    }
    "4" {
        $grupo = "GG_Galeria_Admins"
        $cargo = "Administrador de galeria"
        $ou = "OU=Cuentas_Admin,$base"
    }
    default {
        Write-Host "Opcion invalida." -ForegroundColor Red
        return
    }
}

$pwd = Read-Host "Contraseña inicial" -AsSecureString

$parametros = @{
    Name = "$nombre $apellido"
    GivenName = $nombre
    Surname = $apellido
    DisplayName = "$nombre $apellido"
    SamAccountName = $sam
    UserPrincipalName = "$sam@adlab.local"
    Title = $cargo
    Company = "UIDE"
    Path = $ou
    AccountPassword = $pwd
    Enabled = $false
    ChangePasswordAtLogon = $true
}

Get-ADGroup -Identity $grupo -ErrorAction Stop | Out-Null

New-ADUser @parametros

Add-ADGroupMember -Identity $grupo -Members $sam

Enable-ADAccount -Identity $sam

Write-Host "`nUsuario creado correctamente." -ForegroundColor Green
Write-Host "Rol asignado: $cargo"
Write-Host "Grupo asignado: $grupo"
Write-Host "Unidad organizativa: $ou"

Write-Host "`n=== VERIFICACION ===" -ForegroundColor Cyan

Get-ADUser -Identity $sam -Properties Title,UserPrincipalName |
Format-List Name,SamAccountName,Enabled,Title,UserPrincipalName,DistinguishedName

Get-ADPrincipalGroupMembership -Identity $sam |
Format-Table Name,GroupScope -AutoSize