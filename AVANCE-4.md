# Avance 4 · Contenido dinámico con React

Tecnología elegida: **React** (con Vite). El frontend del Avance 2/3 (HTML, CSS y JavaScript) se pasó a componentes de React, sin cambiar el diseño ni la navegación.

## Qué cambió

| Antes (Avance 3) | Ahora (Avance 4) |
|---|---|
| Un `index.html` + `script.js` por pantalla, con `document.createElement` | Un componente de React por pantalla (`frontend/src/pages/`) |
| `api.js` y `coleccion.js` sueltos | `frontend/src/servicios/api.js` (sesión, token y ayudas pequeñas), `validaciones.js` y `filtros.js` |
| Se abría con Live Server | `npm run dev` para editar y `npm run build` para la versión de producción |
| Se subía la carpeta del proyecto a S3 | Se sube la carpeta `frontend/dist` |

- Se mantienen los mismos `style.css` del Avance 2 (cada pantalla importa el suyo en `estilos.css`) y los mismos íconos (`frontend/public/`).
- Los componentes siguen la organización vista en clase: `atoms`, `molecules` y `organism`. Cada página guarda el estado con `useState` y se lo pasa a sus componentes por props (datos y funciones como `setBusqueda` o `alGuardar`).
- **Pedidos a la API con `fetch` directo:** cada página llama a `fetch(API_URL + ruta)` dentro de `useEffect` (o en la función del botón) con `.then(res => ...)`, `.then(data => ...)`, `.catch(...)` y `.finally(() => setCargando(false))`. Ya no existe la función `llamarApi`. `api.js` solo tiene `API_URL`, la sesión (`usuarioActual`, `guardarSesion`, `cerrarSesion`, `token()`), `revisarRespuesta` (si la API responde 401 cierra la sesión y vuelve al inicio de sesión), `textoDelError` (lee el `detail` que manda la API) y ayudas como `iniciales` o `fechaCorta`.
- **Notificaciones:** ya no existe `useNotificaciones.js`. La galería y las colecciones piden `GET /imagenes` con `useState` + `useEffect`, filtran con `imagenesNuevas(lista)` de `api.js`, y la galería tiene `limpiarNotificaciones()`.
- Los paneles de Filtros y Orden se abren y cierran solo con `useState` (`panelAbierto`), sin `useRef` ni `addEventListener`. Las ventanas se cierran con la X o con un clic en el fondo.
- El JSX usa `className` (lo que pide React), así ya no sale el aviso de `class` en la consola.
- **Paleta UIDE:** los colores están en `frontend/src/paleta.css` como variables `--uide-*` (vino, azul, dorado, papel, línea, gris, texto). Los `style.css`, `comun.css` y los íconos del JSX usan esas variables en lugar de colores sueltos. `public/error.css` tiene su propia copia porque `public/` no pasa por Vite. El foco con teclado se marca en dorado.
- **Tailwind CSS v4** (`frontend/src/tailwind.css`): solo tema y utilidades, sin preflight, para no cambiar el diseño del Avance 2. Los colores UIDE están disponibles como clases (`bg-vino`, `text-azul`, `bg-linea`…). Cada `estilos.css` importa, en orden: `paleta.css`, `style.css`, `comun.css` y `tailwind.css`.
- **Skeleton loaders:** `atoms/Skeleton.jsx` usa `animate-pulse rounded-lg bg-linea` de Tailwind. La galería muestra tarjetas skeleton y Usuarios muestra filas skeleton (`molecules/FilaSkeleton.jsx`) mientras llega la respuesta de la API.
- Las reglas de estilo nuevas están al final de `comun.css`: la descripción en las tarjetas de la galería, los avisos de estado y el foco dorado.

## Qué pide el avance y dónde está

| Requisito | Dónde |
|---|---|
| Obtener y mostrar imágenes dinámicamente | `pages/GaleriaPrincipal.jsx` → `GET /imagenes`, `organism/Mosaico.jsx` |
| Título, categoría y descripción de cada imagen | `molecules/TarjetaImagen.jsx` |
| Filtrar por categoría | Chips de categorías: cada clic vuelve a pedir `GET /imagenes?categoria_id=` |
| Buscador | Campo de búsqueda (título, descripción, autor y categoría) con `useState` |
| Formulario de registro con validación | `pages/RegistroImagen.jsx` → función `validarImagen()` de `servicios/validaciones.js` antes de enviar |
| Actualizar la galería después de registrar | Al registrar vuelve a la galería, que pide la lista de nuevo y muestra el aviso "Imagen registrada" |
| Detalle dinámico | `pages/DetalleImagen.jsx` → `GET /imagenes/{id}` + "Más del autor" |
| Estados de carga y errores de conexión | Skeletons mientras carga, errores de la API (`detail`) y "No se pudo conectar con la API" en el `.catch` de cada `fetch` |
| Seguridad de la sesión y permisos | Ver la sección "Seguridad incluida" |
| CORS para el sitio de S3 | `backend/app/config.py` → `ORIGENES_PERMITIDOS` (acepta `s3-website` y `localhost`) |

## Seguridad incluida (Fase 4 de Seguridad del Sistema de Información)

Esta versión ya trae las correcciones de la Fase 4 de Seguridad, adaptadas a React:

| Control | Backend | Frontend (React) |
|---|---|---|
| Sesión con token firmado (HMAC-SHA256, 8 horas) | `seguridad.py`, `autenticacion.py`: el usuario sale del token, no de `usuario_id` | cada `fetch` envía `Authorization: Bearer ` + `token()` y `revisarRespuesta` cierra la sesión si la API responde 401 |
| Permisos en el servidor | Usuarios y categorías solo Administrador; subir imágenes solo Editor o Administrador | "Nueva categoría" solo aparece al Administrador |
| Imágenes privadas | La API no se las entrega a otros usuarios | La galería ya no muestra privadas ajenas |
| Contraseñas | Argon2id, mínimo 12 caracteres, bloqueo tras 5 intentos | Reglas de 12 caracteres en el registro y en Usuarios |
| Cabeceras y CSP | Cabeceras de seguridad en la API | CSP en cada página de la versión de producción (`vite.config.js`) y en `error.html` |
| Auditoría y secretos | `registro_auditoria` y `/auditoria`; Gitleaks en `.github/workflows` | — |

Las cuentas de ejemplo siguen entrando con `muralia2026`. La regla de 12 caracteres vale para las contraseñas nuevas.

## 1. Encender la API local

La primera vez después de actualizar hay que instalar la librería de Argon2:

```powershell
cd "D:\Respaldos\gabriel\UNIVERSIDAD\4TO SEMESTRE\PROGRAMACION WEB\galeria-cloud-segura"
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
.\iniciar.ps1
```

## 2. Probar el frontend en el computador (otra terminal)

Después de actualizar el repositorio hay que correr `npm install` (se agregó Tailwind):

```powershell
cd "D:\Respaldos\gabriel\UNIVERSIDAD\4TO SEMESTRE\PROGRAMACION WEB\galeria-cloud-segura\frontend"
npm install
npm run dev
```

Abrir http://localhost:5173 y entrar con `gabriel.teran@muralia.com` / `muralia2026`.

## 3. Versión de producción y subida a S3

```powershell
cd "D:\Respaldos\gabriel\UNIVERSIDAD\4TO SEMESTRE\PROGRAMACION WEB\galeria-cloud-segura\frontend"
npm run build
aws s3 sync dist s3://muralia-app-913051689392 --delete
aws s3api get-bucket-website --bucket muralia-app-913051689392
```

- `--delete` borra del bucket los archivos viejos del Avance 3 (`api.js`, `script.js`…) que ya no se usan.
- El último comando solo comprueba que el alojamiento de sitio web siga activo (debe mostrar `index.html`).
- Si no tienes la CLI de AWS: en la consola de S3 borra el contenido del bucket y arrastra **el contenido** de `frontend\dist` (no la carpeta `dist`).

## 4. Abrir el sitio publicado

http://muralia-app-913051689392.s3-website-us-east-1.amazonaws.com

- La API tiene que estar encendida en el mismo computador.
- La primera vez Chrome o Edge pueden pedir permiso para acceder a la **red local**: elige **Permitir** y recarga con Ctrl + F5.
- Si la galería dice "No se pudo conectar con la API" y no aparece el permiso: clic en el ícono a la izquierda de la dirección → **Configuración del sitio** → **Acceso a la red local** → **Permitir**, y recarga.

## 5. Revisión antes de grabar

- [ ] La galería carga las imágenes con título, descripción, categoría y autor.
- [ ] Los chips de categoría filtran y el buscador encuentra por título.
- [ ] El registro muestra los errores (sin imagen, sin título, sin categoría) y registra una imagen real.
- [ ] Después de registrar, la imagen aparece en la galería.
- [ ] El detalle muestra descripción, categoría, datos e imágenes del mismo autor.
- [ ] En F12 → Red se ven las peticiones a `localhost:8000` desde la página de S3.

## Guion del video (máximo 5 minutos)

| Tiempo | Qué mostrar | Quién (sugerido) |
|---|---|---|
| 0:00 – 0:30 | Presentación del grupo 2 y del objetivo del avance. Abrir el enlace de S3 en la barra de direcciones. | Todos |
| 0:30 – 1:00 | Terminal con la API encendida (`.\iniciar.ps1`) y http://localhost:8000/docs. Iniciar sesión en el sitio de S3. | Integrante 1 |
| 1:00 – 2:00 | Galería: imágenes cargadas desde la API, chips de categoría, buscador, filtros y orden. Abrir F12 → Red y mostrar `GET /imagenes?categoria_id=…` respondido por `localhost:8000`. | Integrante 1 |
| 2:00 – 3:00 | Registro: mostrar los mensajes de validación, registrar una imagen y ver que aparece en la galería. En Red: `POST /imagenes/subida`, subida a S3 y `POST /imagenes`. | Integrante 2 |
| 3:00 – 3:45 | Detalle: descripción, categoría, datos, "Más del autor", me gusta y guardar. | Integrante 3 |
| 3:45 – 4:30 | Explicación técnica en VS Code: carpetas `atoms`, `molecules`, `organism` y `pages`; `useState` para la búsqueda y los filtros; `useEffect` con `fetch` para pedir datos a la API; props que bajan de la página a los componentes; CORS en `config.py`; `npm run build` y la subida a S3. | Integrante 3 |
| 4:30 – 5:00 | Aporte de cada integrante (una frase cada uno) y cierre. | Todos |
