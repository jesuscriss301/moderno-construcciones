# Moderno Construcciones

Sitio web de **Moderno Construcciones**, empresa de Medellín dirigida por Santiago Ramírez que construye, remodela y fabrica carpintería a medida con taller propio. Está hecho con React, Vite y TypeScript, se compila a HTML pre-renderizado y se sirve con un servidor Node sin dependencias.

## Requisitos

Node.js 20 o superior.

## Desarrollo

```bash
npm install
npm run dev
```

Abre <http://localhost:5173>.

## Compilar

```bash
BASE_PATH=/moderno-construcciones npm run build
```

El resultado queda en `dist/`. En PowerShell:

```powershell
$env:BASE_PATH="/moderno-construcciones"; npm run build
```

## Probar la compilación

```bash
PORT=3999 node server/server.mjs
```

Si compilaste sin `BASE_PATH`, abre <http://localhost:3999>. Si compilaste con `BASE_PATH=/moderno-construcciones`, expórtalo también al arrancar (`BASE_PATH=/moderno-construcciones PORT=3999 node server/server.mjs`) y entra por <http://localhost:3999/moderno-construcciones/>. En PowerShell: `$env:PORT="3999"; node server/server.mjs`.

## Dónde editar

- `src/config.ts`: datos del negocio, servicios, proyectos, preguntas frecuentes y textos generales.
- `src/blog.ts`: artículos del blog.
- `public/img`: fotos del sitio (el nombre del archivo debe coincidir con el que se usa en `src/config.ts` y `src/blog.ts`).
- `public/politica-de-privacidad/index.html` y `public/politica-de-cookies/index.html`: páginas legales.

## Publicar en Dokploy

1. Crea una aplicación desde el repositorio y usa el `Dockerfile` como método de build.
2. Agrega el argumento de build (Build-time argument) `BASE_PATH=/moderno-construcciones`.
3. Define la variable `SITE_URL` si quieres fijar la URL pública completa (sin barra final). Es opcional: si no está, el servidor la deduce de la petición.
4. Expón el puerto **3000**, que es el que usa el contenedor.
5. Asigna el dominio `demos.easyprodigital.com` con el path `/moderno-construcciones`.

La web no necesita base de datos ni volúmenes persistentes.
