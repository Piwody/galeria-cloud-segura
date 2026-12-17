# Avance 4 · Contenido dinámico con React

Tecnología elegida: **React** (con Vite). El frontend del Avance 2/3 (HTML, CSS y JavaScript) se pasó a componentes de React, sin cambiar el diseño ni la navegación.

## Qué cambió

| Antes (Avance 3) | Ahora (Avance 4) |
|---|---|
| Un `index.html` + `script.js` por pantalla, con `document.createElement` | **Una sola aplicación de React**: un `index.html` y `App.jsx`, que cambia de página con `useState` |
| Un `style.css` por pantalla | **Tailwind CSS 100%**: las clases van en el `className` y el único CSS es `src/main.css` (`@import "tailwindcss"` + colores UIDE) |
| `api.js` y `coleccion.js` sueltos | `src/api.js` (`pedir()` con el token y ayudas pequeñas) y `validaciones.js` |
| Se abría con Live Server | `npm run dev` para editar y `npm run build` para la versión de producción |
| Se subía la carpeta del proyecto a S3 | Se sube el contenido de `frontend/dist` (un `index.html` + la carpeta `assets`) |

- **Una sola app (como el Carrito de clase):** `App.jsx` guarda `usuario`, `pagina` e `imagenId` con `useState`. La función `ir(pagina, id)` cambia de pantalla; por ejemplo, la tarjeta llama a `ir("detalle", imagen.id)`. Si no hay usuario se muestra `LoginPage`. Las páginas de administrador (Usuarios y Seguridad) solo se muestran si el rol es Administrador. No se usa `react-router`.
- **Tailwind CSS 100%:** se mantiene el diseño de los mockups del Avance 1 (barra lateral vino, tarjetas, chips, ventanas), pero hecho con clases de Tailwind. Los colores UIDE están en el `@theme` de `src/main.css` y se usan como clases: `bg-vino`, `bg-vino-oscuro`, `text-azul`, `bg-dorado-claro`, `border-linea`, `bg-papel`, `text-gris`. Las fuentes son `font-titulo` (Bodoni Moda) y `font-sans` (Arimo). Celular y computadora con `md:` (por ejemplo `hidden md:flex`).
- **Atomic Design (44 componentes):** `atoms` (7: Boton, Avatar, Insignia, Skeleton…), `moleculas` (11: TarjetaImagen, Buscador, Ventana, CampoTexto…), `organismos` (19: BarraLateral, Mosaico, PanelFiltros, DetalleImagen, TablaUsuarios…) y `pages` (7, una por pantalla). Cada pieza que solo se usaba en un lugar va dentro de su componente padre, para no tener archivos de más. Cada página guarda el estado con `useState` y lo baja por props (datos y funciones como `setBusqueda` o `alCambiar`).
- **Pedidos a la API:** `pedir(ruta)` de `api.js` agrega el token y devuelve el `fetch`. En los componentes: `pedir("/imagenes").then((res) => res.json()).then((data) => setImagenes(data)).catch(...).finally(() => setCargando(false))` dentro de `useEffect`. Si la API responde 401, `pedir` borra la sesión y vuelve al inicio de sesión.
- **Filtros y buscador:** valores calculados con `.filter`, `.toLowerCase()` e `.includes()`, igual que en clase (`coincideTexto && coincideCategoria && …`). Los chips de categoría filtran sin volver a pedir a la API.
- **Mosaico tipo Pinterest** solo con Tailwind: `columns-2 lg:columns-3 xl:columns-4` y `break-inside-avoid` en cada tarjeta.
- **Ventanas** (registrar usuario, nueva categoría, eliminar, nuevo usuario…) se abren con `useState` (`ventana === "eliminar" && <VentanaConfirmar … />`) y se cierran con la X, con Cancelar o con un clic en el fondo.
- **Skeleton loaders:** `atoms/Skeleton.jsx` (`animate-pulse rounded-lg bg-linea`). La galería y las colecciones muestran tarjetas skeleton, el detalle y la actividad de Seguridad también, y la tabla de Usuarios muestra filas skeleton.
- **Seguridad** ahora muestra datos reales: el resumen sale de `GET /usuarios` y la actividad reciente del registro de auditoría `GET /auditoria`.
- `public/error.html` (la página de error del bucket) conserva su `error.css`, porque no pasa por React ni por Vite.

## Qué pide el avance y dónde está

| Requisito | Dónde |
|---|---|
| Obtener y mostrar imágenes dinámicamente | `pages/GaleriaPage.jsx` → `GET /imagenes`, `organismos/Mosaico.jsx` |
| Título, categoría y descripción de cada imagen | `moleculas/TarjetaImagen.jsx` |
| Filtrar por categoría | `organismos/FiltroCategorias.jsx` + `coincideCategoria` en `GaleriaPage.jsx` |
| Buscador | `moleculas/Buscador.jsx` + `coincideTexto` (título, descripción, autor y categoría) |
| Formulario de registro con validación | `pages/RegistroPage.jsx` → `validarImagen()` de `validaciones.js` antes de enviar |
| Actualizar la galería después de registrar | Al registrar, `ir("galeria", null, "Imagen registrada…")`: la galería vuelve a pedir la lista y muestra el aviso |
| Detalle dinámico | `pages/DetallePage.jsx` → `GET /imagenes/{id}` + "Más del autor" |
| Estados de carga y errores de conexión | Skeletons mientras carga, errores de la API (`detail`) y "No se pudo conectar con la API" en el `.catch` |
| Seguridad de la sesión y permisos | Ver la sección "Seguridad incluida" |
| CORS para el sitio de S3 | `backend/app/config.py` → `ORIGENES_PERMITIDOS` (acepta `s3-website` y `localhost`) |

## Seguridad incluida (Fase 4 de Seguridad del Sistema de Información)

Esta versión ya trae las correcciones de la Fase 4 de Seguridad, adaptadas a React:

| Control | Backend | Frontend (React) |
|---|---|---|
| Sesión con token firmado (HMAC-SHA256, 8 horas) | `seguridad.py`, `autenticacion.py`: el usuario sale del token, no de `usuario_id` | `pedir()` envía `Authorization: Bearer <token>` y cierra la sesión si la API responde 401 |
| Permisos en el servidor | Usuarios y categorías solo Administrador; cualquier usuario con sesión sube imágenes; editar solo el autor y eliminar el autor o un Administrador | "Nueva categoría" solo aparece al Administrador |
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

Después de actualizar el repositorio hay que correr `npm install`:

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

- `--delete` borra del bucket los archivos viejos (las carpetas `01-inicio-sesion` … `09-guardados`) que ya no se usan: ahora todo está en un solo `index.html`.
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
| 1:00 – 2:00 | Galería: imágenes cargadas desde la API, chips de categoría, buscador y filtros. Abrir F12 → Red y mostrar `GET /imagenes` respondido por `localhost:8000`. | Integrante 1 |
| 2:00 – 3:00 | Registro: mostrar los mensajes de validación, registrar una imagen y ver que aparece en la galería. En Red: `POST /imagenes/subida`, subida a S3 y `POST /imagenes`. | Integrante 2 |
| 3:00 – 3:45 | Detalle: descripción, categoría, datos, "Más del autor", me gusta y guardar. | Integrante 3 |
| 3:45 – 4:30 | Explicación técnica en VS Code: una sola app (`App.jsx` cambia de página con `useState`); Tailwind en el `className` con los colores UIDE de `main.css`; carpetas `atoms`, `moleculas`, `organismos` y `pages`; `useEffect` con `pedir()` para traer datos de la API; `.filter` para el buscador y las categorías; props que bajan de la página a los componentes; CORS en `config.py`; `npm run build` y la subida a S3. | Integrante 3 |
| 4:30 – 5:00 | Aporte de cada integrante (una frase cada uno) y cierre. | Todos |
