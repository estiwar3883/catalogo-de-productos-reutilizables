# Historia de Usuario M5.4S3

Aplicación frontend desarrollada con React, TypeScript y Vite que muestra un catálogo de productos usando componentes reutilizables y animaciones con Framer Motion.

## Descripción

Este proyecto presenta una interfaz tipo catálogo con tarjetas de productos, etiquetas visuales y botones de acción. Está pensado como una demostración de:

- componentes reutilizables
- tipado con TypeScript
- animaciones con Framer Motion
- estructura sencilla y fácil de extender

## Tecnologías usadas

- React 18
- TypeScript 5
- Vite 5
- Framer Motion

## Requisitos previos

Asegúrate de tener instalado en tu sistema:

- Node.js 18 o superior
- npm 9 o superior

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/estiwar3883/Historia-de-usuario-S3.git
```

2. Entra en la carpeta del proyecto:

```bash
cd Historia-de-usuario-S3
```

3. Instala las dependencias:

```bash
npm install
```

## Ejecución en desarrollo

Para iniciar el servidor local de desarrollo, ejecuta:

```bash
npm run dev
```

Abre tu navegador en la dirección que muestre Vite, normalmente:

```text
http://localhost:5173
```

## Compilación para producción

Para generar una versión optimizada del proyecto:

```bash
npm run build
```

Los archivos de salida se generan en la carpeta `dist/`.

## Vista previa de producción

Para ver la build de producción en un servidor local:

```bash
npm run preview
```

## Scripts disponibles

- `npm run dev`: inicia el servidor de desarrollo.
- `npm run build`: compila el proyecto y genera la build de producción.
- `npm run preview`: sirve localmente la build generada.

## Estructura del proyecto

```text
.
|-- src
|   |-- app.tsx
|   |-- main.tsx
|   |-- index.css
|   |-- vite-env.d.ts
|   |-- components
|   |   |-- Badge
|   |   |   |-- Badge.tsx
|   |   |   `-- Badge.css
|   |   |-- button
|   |   |   |-- button.tsx
|   |   |   `-- button.css
|   |   `-- card
|   |       |-- card.tsx
|   |       `-- card.css
|   `-- types
|       `-- ui.ts
|-- index.html
|-- package.json
|-- tsconfig.json
`-- README.md
```

## Componentes principales

- `Card`: tarjeta de producto con información visual.
- `Button`: botón reutilizable para acciones.
- `Badge`: etiqueta visual para estados como "Nuevo" o "Oferta".

## Autor

Estiven Andrés Mosquera Rivas

Proyecto desarrollado como ejercicio práctico de interfaz con React, TypeScript y Vite.
