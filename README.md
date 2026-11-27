# APP AURO · Portal de aplicaciones CADTONER

Portal web de aplicaciones internas de CADTONER. Recreación responsive de la imagen de referencia con React 19, TypeScript y Tailwind CSS v4 sobre Vite. No requiere backend para esta demostración: el catálogo, favoritos y notificaciones son datos en memoria.

## Tecnologías utilizadas

- **React 19** y **React DOM 19** — interfaz basada en componentes funcionales y hooks.
- **TypeScript 5.7** — tipado estático (`strict: true`).
- **Vite 8** — bundler y servidor de desarrollo con HMR.
- **Tailwind CSS v4** (con `@tailwindcss/vite`) — utilidades CSS; tema y estilos globales en `src/index.css`.
- **Barlow** (Google Fonts) — tipografía principal.
- **Iconos SVG propios** (`src/components/Icon.tsx`) — sin librerías de iconos externas.
- **oxfmt** — formateador de código.
- **Figma Make** — entorno de previsualización/despliegue (plugins en `vite.config.ts`).

## Estructura del proyecto

```
AuroCad/
├── .env                      # Variables de entorno locales (PORT, host del dev server)
├── .figma/make/              # Scripts y configuración usados por Figma Make
│   ├── dev, install, format  # Scripts bash para dev/install/format
│   ├── deploy, deploy-preview# Build + despliegue
│   ├── dev.json              # Qué archivos disparan reinstalación/reinicio
│   ├── site.json             # Título, descripción, robots, accesibilidad
│   └── README.md
├── .mise.toml                # Versiones de toolchain: Node 22, pnpm 10.34.3
├── .npmrc                    # Configuración de npm (registry)
├── index.html                # Shell HTML, monta #root y carga src/main.tsx
├── package.json              # Dependencias y scripts
├── package-lock.json         # Lockfile de npm
├── tsconfig.json             # Configuración de TypeScript
├── vite.config.ts            # Configuración de Vite + plugins de Figma Make
├── public/
│   └── favicon.png
├── src/
│   ├── main.tsx              # Punto de entrada: importa index.css y monta App en #root
│   ├── App.tsx               # Pantalla del portal: navegación, buscador, favoritos y diálogos
│   ├── index.css             # Estilos, colores, tipografía, estados y breakpoints
│   ├── vite-env.d.ts         # Tipos de Vite
│   ├── components/
│   │   └── Icon.tsx          # Iconos SVG reutilizables
│   └── data/
│       └── applications.ts   # Catálogo tipado de las 14 aplicaciones, categorías y enlaces
├── AGENTS.md / CLAUDE.md     # Instrucciones para agentes
├── FRONTEND.md               # Notas de desarrollo frontend
└── README.md                 # Este documento
```

## Requisitos previos

- **Node.js 22** y **pnpm 10.34.3** (según `.mise.toml`).
  - Recomendado: instalar con [mise](https://mise.jdx.dev/) ejecutando `mise install` en la raíz del proyecto.
  - Alternativa: Node 22 + pnpm instalado globalmente.
- Git LFS para archivos binarios (imágenes, fuentes) según `.gitattributes`.

## Inicialización del proyecto

```sh
# 1. Instalar toolchain (Node 22 + pnpm)
mise install

# 2. Instalar dependencias
pnpm install
# (equivalente dentro de Figma Make: ./.figma/make/install)

# 3. Configurar variables de entorno (opcional; ya existe .env)
# PORT=3100
# FIGMA_DEV_SERVER_HOST=0.0.0.0
```

> Dentro de Figma Make el servidor de desarrollo ya está iniciado; no es necesario ejecutar `pnpm dev`.

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Inicia el servidor de desarrollo de Vite (puerto `PORT`, por defecto 8443). |
| `pnpm build` | Genera `dist/` para entrega o despliegue. |
| `pnpm preview` | Previsualiza la compilación fuera de Make. |
| `pnpm format` | Formatea el código con oxfmt. |

Equivalentes en Figma Make: `./.figma/make/dev`, `./.figma/make/deploy`, `./.figma/make/deploy-preview`, `./.figma/make/format`.

## Variables de entorno

| Variable | Default | Descripción |
| --- | --- | --- |
| `PORT` | `8443` | Puerto del servidor de desarrollo/preview. |
| `FIGMA_DEV_SERVER_HOST` | `0.0.0.0` | Host al que escucha el servidor. |
| `FIGMA_PUBLIC_URL` | — | Si se define, ajusta el `base` del build a `${FIGMA_PUBLIC_URL}/`. |

El archivo `.env` está en `.gitignore` (`.env*`); no se versionan secretos ni configuración local.

## Dependencias

### Dependencias de runtime (`dependencies`)

| Paquete | Versión |
| --- | --- |
| `react` | `^19.0.0` |
| `react-dom` | `^19.0.0` |

### Dependencias de desarrollo (`devDependencies`)

| Paquete | Versión |
| --- | --- |
| `@types/node` | `^22.0.0` |
| `@types/react` | `^19.0.0` |
| `@types/react-dom` | `^19.0.0` |
| `@vitejs/plugin-react` | `^6.0.0` |
| `tailwindcss` | `^4.0.0` |
| `@tailwindcss/vite` | `^4.0.0` |
| `oxfmt` | `^0.76.0` |
| `typescript` | `^5.7.0` |
| `vite` | `^8.1.7` |

Herramientas auxiliares fuera de `package.json`: `@vtsls/language-server` (servidor de lenguaje, vía `pnpm dlx`) y la CLI de Figma Make para despliegue.

## Consideraciones de desarrollo

- **Sin backend:** todo es demostración en memoria. Los favoritos se restablecen al recargar la página.
- **Enlaces de aplicaciones:** la mayoría de los elementos de `src/data/applications.ts` no tienen `href`; al abrirlos se muestra un diálogo informativo en lugar de la aplicación real. Completar `href` cuando el módulo esté disponible.
- **Identidad/sesión:** no hay autenticación. Conectar un proveedor real antes de habilitar inicio/cierre de sesión.
- **Notificaciones:** las tres notificaciones son de ejemplo; sustituirlas por datos del servicio correspondiente.
- **Marca:** el logotipo se aproxima con texto y CSS, y los iconos son SVG propios. Sustituir por los originales corporativos antes de producción.
- **Tipografía:** Barlow se carga desde Google Fonts en `src/index.css`. Para entornos sin acceso externo, alojar los archivos de fuente localmente.
- **Tailwind v4:** no se usa archivo de configuración ni PostCSS. El tema (`@theme`) y los estilos base (`@layer base`) viven en `src/index.css`. Los colores principales son azul `#073c6c`, cian `#00a6dc` y magenta `#d9006c`.
- **Alias de importación:** `@` apunta a `src/` (configurado en `vite.config.ts` y `tsconfig.json`).
- **Puerto estricto:** `strictPort: true`; si `PORT` está ocupado el servidor no arranca en otro puerto.
- **Archivos binarios:** gestionados con Git LFS (ver `.gitattributes`).

## Funcionalidad incluida

- Buscador por nombre y descripción, insensible a mayúsculas y acentos.
- Filtros por área y vista de favoritos.
- Favoritos en memoria durante la sesión de la página.
- Panel de notificaciones de ejemplo y acción de marcarlas como leídas.
- Ayuda y diálogos accesibles con cierre por Escape, botón o clic exterior.
- Tres columnas en escritorio, dos en tablet y una en móvil.
- Estados de foco, navegación por teclado y soporte de movimiento reducido (`prefers-reduced-motion`).

## Puntos de integración

1. **Enlaces:** completar `href` de cada elemento en `src/data/applications.ts`.
2. **Identidad y sesión:** conectar un proveedor real antes de habilitar inicio/cierre de sesión.
3. **Favoritos:** conectar al perfil del usuario si se necesita persistencia.
4. **Notificaciones:** sustituir las tres notificaciones de muestra por datos del servicio correspondiente.
5. **Marca:** sustituir logotipo aproximado y SVG propios por los originales corporativos.
6. **Tipografía:** alojar Barlow localmente en entornos sin acceso externo.

## Despliegue

- Adaptador estático (`deploy.json`: `"adapter": "static"`).
- `./.figma/make/deploy` ejecuta `pnpm run build` y publica `dist/`.
- `./.figma/make/deploy-preview` compila en modo desarrollo (con sourcemaps) y publica la preview.

## Archivos de referencia

- `AGENTS.md` / `CLAUDE.md` — instrucciones para agentes de código.
- `FRONTEND.md` — notas de desarrollo frontend y funcionalidad.
- `.figma/README.md` — archivos de Figma Make y Code Layers.