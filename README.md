# Historia de Usuario M5.4S3

Aplicacion frontend construida con React, TypeScript y Vite que muestra un catalogo de productos usando componentes reutilizables y animaciones con Framer Motion.

## Descripcion

El proyecto presenta una interfaz tipo catalogo con tarjetas de productos, etiquetas visuales y botones de accion. Su objetivo es demostrar una estructura basica de componentes reutilizables, tipado con TypeScript y una experiencia visual mas dinamica gracias a las animaciones.

## Tecnologias usadas

- React 18
- TypeScript 5
- Vite 5
- Framer Motion

## Caracteristicas

- Catalogo de productos renderizado desde datos locales.
- Componentes reutilizables como `Card`, `Button` y `Badge`.
- Tipado centralizado para las props en `src/types/ui.ts`.
- Animaciones de entrada con `Framer Motion`.
- Estructura simple y facil de extender.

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

## Requisitos

Antes de ejecutar el proyecto, asegurate de tener instalado:

- Node.js 18 o superior
- npm 9 o superior

## Instalacion

1. Clona el repositorio:

```bash
git clone https://github.com/estiwar3883/Historia-de-usuario-S3.git
```

2. Entra a la carpeta del proyecto:

```bash
cd Historia-de-usuario-S3
```

3. Instala las dependencias:

```bash
npm install
```

## Ejecucion en desarrollo

Para iniciar el servidor local de desarrollo:

```bash
npm run dev
```

Luego abre en el navegador la URL que muestre Vite, normalmente:

```text
http://localhost:5173
```

## Compilacion para produccion

Para generar la version optimizada:

```bash
npm run build
```

Los archivos finales se generaran en la carpeta `dist/`.

## Vista previa de produccion

Para levantar localmente la build generada:

```bash
npm run preview
```

## Scripts disponibles

- `npm run dev`: inicia el servidor de desarrollo.
- `npm run build`: compila TypeScript y genera la build de produccion.
- `npm run preview`: sirve localmente la build generada.

## Componentes principales

- `Card`: contenedor visual para cada producto del catalogo.
- `Button`: boton configurable por variante y tamano.
- `Badge`: etiqueta visual para estados como "Nuevo" o "En Oferta".

## Posibles mejoras

- Cargar productos desde una API o archivo JSON.
- Agregar manejo de estado para carrito de compras.
- Incorporar pruebas unitarias y de componentes.
- Separar estilos y configuracion visual en una arquitectura mas escalable.

## Autor

Estiven andres mosquera rivas 

Proyecto desarrollado como ejercicio practico de interfaz con React, TypeScript y Vite.
