# my-website

Mi sitio web!

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · next-intl · Framer Motion · Biome · Jest · Playwright.

Ver [AGENTS.md](./AGENTS.md) para el detalle de convenciones, pre-commit hooks y estructura de tests.

## Blog provisional

El blog público se sirve desde archivos Markdown en `content/blog/es/` y `content/blog/en/`, también en producción. Consulta [content/blog/README.md](content/blog/README.md) para crear artículos. La navegación de producción no enlaza al blog por ahora; las rutas siguen accesibles por URL. No hace falta levantar Argos ni PostgreSQL para desarrollar el sitio.

Para probar las tres publicaciones de ejemplo por idioma en Vercel, configura `SHOW_DEMO_BLOG_POSTS=true` en el entorno Production y despliega de nuevo. La variable ausente o en `false` las oculta. Los artículos de prueba llevan `noindex` y quedan fuera del sitemap.

## Requisitos

- Docker Desktop con Docker Compose
- Node.js 24 solo para herramientas opcionales ejecutadas fuera de Docker, como los e2e

## Desarrollo

```bash
docker compose up --build
```

El sitio queda en <http://localhost:3000>. Español se sirve sin prefijo (`/`, `/blog`) e inglés bajo `/en`. El idioma depende de la URL; `/es` redirige a `/`. En desarrollo se usan defaults locales; copia `.env.example` a `.env.local` solo si quieres cambiarlos.

Las dependencias y la caché de Next.js viven en volúmenes Docker. En Windows, si un
cambio no aparece al recargar, ejecuta `docker compose restart web`.

Instala el hook de Git una sola vez desde el contenedor:

```bash
docker compose run --rm --no-deps web pnpm run prepare
```

El pre-commit ejecuta lint, typecheck y tests dentro de Docker; no necesita
dependencias Node instaladas en la laptop.

## Scripts

| Comando | Qué hace |
|---|---|
| `pnpm run dev` | Servidor de desarrollo con Turbopack |
| `pnpm run build` | Build de producción (`output: "standalone"`) |
| `pnpm run start` | Corre el build de producción |
| `pnpm run lint` | Biome check (lint + formato) |
| `pnpm run format` | Biome format con escritura |
| `pnpm run typecheck` | Verifica TypeScript sin emitir archivos |
| `pnpm test` | Corre la suite de Jest |
| `pnpm run test:watch` | Jest en modo watch |
| `pnpm run test:e2e:docker` | Construye producción, inicia un contenedor aislado y ejecuta Playwright; requiere Node 24, Docker y Chromium de Playwright |

## Variables de entorno

Validadas con `@t3-oss/env-nextjs` + Zod en [src/env.ts](src/env.ts).

| Variable | Uso | Desarrollo | Producción |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canónica y sitemap | `http://localhost:3000` | `https://albertoavendano.com` |
| `SHOW_DEMO_BLOG_POSTS` | Muestra los artículos de ejemplo | `false` | `false` |

Las variables `ARGOS_*`, `NEXT_PUBLIC_ARGOS_API_URL` y `STUDIO_*` que aparecen en el esquema pertenecen a Studio y no hacen falta mientras esté deshabilitado.

## Estructura

```
src/
  app/            Rutas y layouts delgados de Next.js
  services/       Cliente HTTP y servicios de dominio contra Argos
  components/     UI reutilizable (features, layout, shared)
  config/         Identidad y configuración central del sitio
  contracts/      Esquemas Zod y tipos nombrados como *-contract.ts
  features/       Reglas de Blog, Studio y SEO
  i18n/           Configuración y tipo compartido de locale
  messages/       Traducciones (es.json es la fuente)
  shared/         Utilidades puras transversales
  __tests__/      Tests por dominio
  proxy.ts        Locale, política pública y acceso a Studio
```

## Docker (producción)

```bash
cp .env.production.example .env.production
docker compose -f compose.production.yaml up --build -d
docker compose -f compose.production.yaml ps
```

El build multietapa usa la salida `standalone` de Next.js, copia únicamente lo
necesario para servirla y ejecuta el servidor con un usuario sin privilegios y
`dumb-init`. El archivo `.env.production` se monta como secreto durante el build
—necesario para validar las variables `NEXT_PUBLIC_*`— y también se inyecta en
runtime; está ignorado por Git y por el contexto normal de Docker.

El puerto se publica únicamente en `127.0.0.1:3000` para colocarlo detrás de un reverse proxy con TLS. Puede cambiarse con `WEBSITE_PORT`. El healthcheck está disponible en `/api/health`.

## Contribuir

Convención de commits: [Conventional Commits](https://www.conventionalcommits.org/) (`type: slug`). Detalles de flujo en [AGENTS.md](./AGENTS.md).

## Studio (deshabilitado)

El código de Studio, el administrador del blog conectado a Argos, sigue en el
repositorio, pero `isStudioEnabled` lo apaga en todos los entornos y `/studio`
redirige a la portada. Los scripts de `scripts/qa/` y `studio:seed-user` son de ese
flujo: necesitan el servicio `api` de Argos, que ya no forma parte de este Compose.

## Proyectos personales

1. Añade una entrada en `src/config/channels.ts` con nombre, slug en minúsculas, orden, visibilidad, categoría SEO, clave de textos, color con contraste sobre blanco, perfiles y acciones. El primer botón es el principal. Evita rutas existentes, idiomas y el prefijo `api` que excluye el proxy.
2. Completa `channels.projects.<clave>` en `src/messages/es.json` y `en.json`. Añade las etiquetas nuevas en `channels.actions`. Para destacar una publicación confirmada, configura `featured` con su URL, la etiqueta y una clave de título en `channels.pieces`. Sin ella se conserva el perfil.
3. Si tienes una ilustración propia, guarda una imagen de 1200 × 630 en `public/channels/` y usa su ruta pública en `image`. Se reutiliza en portada, detalle y Open Graph.
4. Ejecuta los controles y recompila. Comprueba `/<slug>`, `/en/<slug>` y `/sitemap.xml`. Con `visible: false` se excluye el canal de esas rutas y de la portada. La visibilidad no protege archivos públicos ni traducciones privadas.
