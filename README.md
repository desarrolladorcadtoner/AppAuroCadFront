# APP AURO · Portal de aplicaciones CADTONER

Portal web de aplicaciones internas de CADTONER. Permite a los colaboradores acceder a los sistemas y herramientas de gestión de la empresa desde un solo lugar, con búsqueda, filtrado por departamento/área, favoritos y notificaciones. Los datos de menús se obtienen de un API REST.

> Demo en vivo: _pendiente de despliegue_ (ver sección de despliegue).

## Vista previa

![Vista previa del portal](./docs/preview.png)

> La captura anterior es un marcador de posición. Sustitúyela por una captura real del portal en funcionamiento.

## Características principales

- Búsqueda de aplicaciones por nombre y descripción, insensible a mayúsculas y acentos.
- Filtrado por departamento (cargado desde el API) y por área/categoría.
- Vista de favoritos por sesión.
- Panel de notificaciones con acción de marcarlas como leídas.
- Diálogos accesibles (detalles de aplicación, ayuda, cierre de sesión) con cierre por Escape, botón o clic exterior.
- Diseño responsivo: tres columnas en escritorio, dos en tablet y una en móvil.
- Estados de foco, navegación por teclado y soporte de movimiento reducido (`prefers-reduced-motion`).
- Popup de personaje (bocadillo) al interactuar con ayuda y notificaciones.

## Tecnologías (Tech Stack)

**Frontend**
- React 19 y React DOM 19
- TypeScript 5.7
- Vite 8
- Tailwind CSS v4 (con `@tailwindcss/vite`)
- Barlow (Google Fonts)
- Iconos SVG propios (`src/components/Icon.tsx`)

**Comunicación con el API**
- Axios (cliente HTTP, `baseURL: /api`)
- Proxy de Vite hacia el servidor del API (`VITE_API_URL`)

**Herramientas de desarrollo y despliegue**
- oxfmt (formateo de código)
- Figma Make (previsualización y despliegue estático)
- Node.js 22 y pnpm 10.34.3 (toolchain vía `.mise.toml`)

## Requisitos previos

- **Node.js 22** y **pnpm 10.34.3** (según `.mise.toml`).
  - Recomendado: instalar con [mise](https://mise.jdx.dev/) ejecutando `mise install` en la raíz del proyecto.
- Git LFS para archivos binarios (imágenes, fuentes) según `.gitattributes`.

## Instalación y uso local

```sh
# 1. Instalar toolchain (Node 22 + pnpm)
mise install

# 2. Clonar el repositorio e instalar dependencias
git clone <url-del-repositorio>
cd AuroCad
pnpm install

# 3. Configurar variables de entorno
cp .env.example .env
# Edita .env con tus valores (API, puerto, host)

# 4. Arrancar el servidor de desarrollo
pnpm dev
```

> Dentro de Figma Make el servidor de desarrollo ya está iniciado; no es necesario ejecutar `pnpm dev`.

## Variables de entorno

Lista de variables requeridas (ver `.env.example`):

| Variable | Ejemplo | Descripción |
| --- | --- | --- |
| `PORT` | `3100` | Puerto del servidor de desarrollo/preview de Vite. |
| `FIGMA_DEV_SERVER_HOST` | `0.0.0.0` | Host al que escucha el servidor de desarrollo. |
| `VITE_API_URL` | `http://localhost:3101/api` | URL base del API REST (se reenvía mediante proxy de Vite). |
| `FIGMA_PUBLIC_URL` | _(opcional)_ | Si se define, ajusta el `base` del build a `${FIGMA_PUBLIC_URL}/`. |

El archivo `.env` está en `.gitignore` (`.env*`); no se versionan secretos ni configuración local.

## Estructura de carpetas

```
AuroCad/
├── .env                      # Variables de entorno locales
├── .env.example              # Plantilla de variables de entorno
├── .figma/make/              # Scripts y configuración usados por Figma Make
├── .mise.toml                # Versiones de toolchain: Node 22, pnpm 10.34.3
├── index.html                # Shell HTML, monta #root y carga src/main.tsx
├── package.json              # Dependencias y scripts
├── tsconfig.json             # Configuración de TypeScript
├── vite.config.ts            # Configuración de Vite + plugins de Figma Make
├── public/
│   ├── favicon.png
│   └── images/               # Imágenes del portal (logotipo, personajes)
├── src/
│   ├── main.tsx              # Punto de entrada
│   ├── App.tsx               # Componente raíz y estado global
│   ├── index.css             # Estilos, colores, tipografía, estados y breakpoints
│   ├── api/
│   │   └── axios.ts          # Cliente HTTP (baseURL /api)
│   ├── components/           # Componentes de UI (HeaderCad, Navegation, Card, etc.)
│   ├── data/                 # Catálogo de aplicaciones y categorías
│   ├── services/             # Llamadas al API (menús, departamentos)
│   └── types/                # Tipos TypeScript (menús, departamentos)
└── README.md
```

## Scripts útiles

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Inicia el servidor de desarrollo de Vite (puerto `PORT`). |
| `pnpm build` | Genera `dist/` para entrega o despliegue. |
| `pnpm preview` | Previsualiza la compilación fuera de Make. |
| `pnpm format` | Formatea el código con oxfmt. |

Equivalentes en Figma Make: `./.figma/make/dev`, `./.figma/make/deploy`, `./.figma/make/deploy-preview`, `./.figma/make/format`.

> No hay scripts de pruebas (test) ni de lint configurados actualmente.

## Despliegue

- Adaptador estático (`.figma/make/deploy.json`: `"adapter": "static"`).
- `./.figma/make/deploy` ejecuta `pnpm run build` y publica `dist/`.
- `./.figma/make/deploy-preview` compila en modo desarrollo (con sourcemaps) y publica la preview.

## Contribuciones y licencia

- Para reportar errores o enviar cambios, abre un issue o pull request en el repositorio.
- No se especifica licencia en `package.json`; consulta con el equipo antes de reutilizar el código.