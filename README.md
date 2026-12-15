# Sky Tech Helicopters

Sitio web de Sky Tech Helicopters, especializado en mantenimiento de aeronaves Leonardo AW109 y en gestoría y asesoría para helipuertos. El proyecto usa Next.js dentro de un monorepo npm con Turborepo.

## Requisitos

- Node.js 20.9 o posterior
- npm 11.13 o posterior

## Desarrollo local

Desde la raíz del repositorio:

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Comandos disponibles:

```bash
npm run build      # build de producción
npm run lint       # lint del monorepo
npm run typecheck  # comprobación de tipos
```

La aplicación web está en `apps/web`; los componentes compartidos están en `packages/ui`.

## Rutas principales

- `/` — inicio
- `/mantenimiento` — mantenimiento aeronáutico
- `/gestoria` — redirección a `/gestoria-y-asesoria`
- `/aeronaves` — variantes Echo, Grand y GrandNew del AW109
- `/nosotros` — redirección a `/acerca-de-nosotros`
- `/contacto` — formulario de contacto

La ruta heredada `/areonaves` también redirige a `/aeronaves`.

## Formulario de contacto

El endpoint `POST /api/request-call` entrega las solicitudes al webhook configurado en `CONTACT_WEBHOOK_URL`. Define esa variable en `apps/web/.env.local` para desarrollo y en las variables de entorno de Vercel para producción.

## Vercel

El proyecto está configurado para la app del monorepo en `apps/web`. Vercel debe instalar las dependencias desde el lockfile de la raíz y ejecutar el build de `web` (`npm run build` dentro de `apps/web`). Configura `CONTACT_WEBHOOK_URL` en el entorno de producción para habilitar el envío del formulario.
