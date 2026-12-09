# Active Directory · Fase 4 (Seguridad, automatización e integración)

Materia: Gestión de Configuraciones y Active Directory. Autores: Gabriel Terán y Joaquín Carranza.

Dominio `adlab.local` (NetBIOS `ADLAB`) con SERVER01 (192.168.50.10) y CLIENT01 (192.168.50.20) en la red interna `galeria` de VirtualBox, más un adaptador NAT en cada máquina para salir a internet.

## Cómo se conecta con Muralia

- El script `05_Integracion_Web.ps1` crea `C:\AccesoMuralia`, lo comparte como `\\SERVER01\Muralia` y deja dentro el acceso directo `Muralia.url`, que abre el inicio de sesión publicado en S3:
  http://muralia-app-913051689392.s3-website-us-east-1.amazonaws.com/01-inicio-sesion/index.html
- Solo ven el recurso los grupos del modelo AGDLP: `DL_Galeria_Lectura` (Usuarios, Editores, Moderadores y Admins) con lectura y `DL_Galeria_ControlTotal` (Admins) con control total. Un usuario sin rol no ve el recurso (enumeración basada en acceso).
- Active Directory controla quién recibe el acceso directo. Dentro de la página, los permisos los controla la API de Muralia con su propio inicio de sesión (token firmado y rol verificado en el servidor). No hay inicio de sesión único (SSO) entre el dominio y la web.

## Contenido

| Carpeta | Qué tiene |
|---|---|
| `Scripts/` | 01 verificar la infraestructura, 02 crear usuarios, 03 generar reportes, 04 configurar las GPO, 05 integración con la app web |
| `Reportes/` | Reportes CSV y HTML generados por el script 03 (usuarios, grupos, membresías, OU, permisos SMB y de Muralia, GPO) |
| `Respaldos_GPO/` | Respaldo de las tres GPO de la Galería (`Backup-GPO`) |

Los scripts se ejecutan en SERVER01 con `ADLAB\Administrador`, en PowerShell como administrador. Ninguno guarda contraseñas: el script 02 las pide con `Read-Host -AsSecureString`.
