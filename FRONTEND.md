# APP AURO · Portal de aplicaciones CADTONER

Recreación responsive de la imagen de referencia con React 19, TypeScript y Tailwind CSS v4 sobre Vite. No requiere backend para esta demostración.

## Archivos para frontend

- `src/App.tsx`: pantalla del portal, navegación, buscador, favoritos y diálogos.
- `src/data/applications.ts`: catálogo tipado de las 14 aplicaciones, categorías y enlaces.
- `src/components/Icon.tsx`: iconos SVG reutilizables, sin dependencias adicionales.
- `src/index.css`: estilos, colores, tipografía, estados y breakpoints.
- `src/main.tsx`: punto de entrada.
- `index.html`, `package.json`, `pnpm-lock.yaml`, `vite.config.ts` y `tsconfig.json`: configuración del proyecto.

## Desarrollo

Node 22 y pnpm 10.34.3, según `.mise.toml`.

```sh
pnpm install
pnpm dev
```

Dentro de Figma Make el servidor ya está iniciado; no es necesario ejecutar `pnpm dev`.

```sh
pnpm build       # Generar dist/ para entrega o despliegue
pnpm preview     # Previsualizar la compilación fuera de Make
pnpm format     # Formatear el código con oxfmt
```

## Funcionalidad incluida

- Buscador por nombre y descripción, insensible a mayúsculas y acentos.
- Filtros por área y vista de favoritos.
- Favoritos en memoria durante la sesión de la página; se restablecen al recargar.
- Panel de notificaciones de ejemplo y acción de marcarlas como leídas.
- Ayuda y diálogos accesibles con cierre por Escape, botón o clic exterior.
- Tres columnas en escritorio, dos en tablet y una en móvil.
- Estados de foco, navegación por teclado y soporte de movimiento reducido.

## Puntos de integración

1. **Enlaces:** completar `href` de cada elemento en `src/data/applications.ts`. Si falta, se muestra un diálogo informativo, no una aplicación real.
2. **Identidad y sesión:** conectar un proveedor real antes de habilitar inicio/cierre de sesión. No hay autenticación en esta entrega.
3. **Favoritos:** conectar al perfil del usuario si se necesita persistencia. Actualmente son estado temporal.
4. **Notificaciones:** sustituir las tres notificaciones de muestra por datos del servicio correspondiente.
5. **Marca:** la referencia proporcionada es una imagen rasterizada. El logotipo está aproximado con texto y CSS y los iconos son SVG propios; sustituir por los originales corporativos antes de producción.
6. **Tipografía:** Barlow se carga desde Google Fonts en `src/index.css`. Para entornos sin acceso externo, alojar los archivos de fuente localmente.

Los colores principales están declarados en `@theme`: azul `#073c6c`, cian `#00a6dc` y magenta `#d9006c`. La interfaz no utiliza la captura como fondo ni como sustituto del contenido.
