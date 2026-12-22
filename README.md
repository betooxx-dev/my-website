# my-website

Mi sitio web!

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · next-intl · Framer Motion · Biome · Jest.

Ver [AGENTS.md](./AGENTS.md) para el detalle de convenciones, pre-commit hooks y estructura de tests.

## Blog provisional

El blog público se sirve desde archivos Markdown en `content/blog/es/` y `content/blog/en/`, también en producción. Consulta [content/blog/README.md](content/blog/README.md) para crear artículos. La navegación de producción no enlaza al blog por ahora; las rutas siguen accesibles por URL. Studio está deshabilitado mientras se usa este flujo. No hace falta levantar Argos ni PostgreSQL para desarrollar el sitio.

Para probar las tres publicaciones de ejemplo por idioma en Vercel, configura `SHOW_DEMO_BLOG_POSTS=true` en el entorno Production y despliega de nuevo. La variable ausente o en `false` las oculta. Los artículos de prueba llevan `noindex` y quedan fuera del sitemap.

## Requisitos

- Docker Desktop con Docker Compose
- Node.js 22 solo para herramientas opcionales ejecutadas fuera de Docker

## Desarrollo

```bash
cp .env.example .env.local
docker compose up --build
```

El sitio queda en <http://localhost:3000>. Español se sirve sin prefijo (`/`, `/blog`) e inglés bajo `/en`. El idioma depende de la URL; `/es` redirige a `/`. En desarrollo se usan defaults locales seguros; copia `.env.example` a `.env.local` cuando quieras conectar Studio con Argos.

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
| `ARGOS_API_URL` | Argos desde el servidor | `http://localhost:5000/api` | Pendiente del backend |
| `NEXT_PUBLIC_ARGOS_API_URL` | Blog público desde el navegador | `http://localhost:5000/api` | Pendiente del backend |
| `NEXT_PUBLIC_SITE_URL` | URL canónica y sitemap | `http://localhost:3000` | Pendiente del dominio final |
| `STUDIO_ARGOS_API_KEY` | Scope `blog:admin` de Argos | Opcional | Pendiente del backend |
| `STUDIO_USERNAME` | Login privado de Studio | `studio` | Pendiente del backend |
| `STUDIO_PASSWORD_HASH` | Password en formato `scrypt:salt:base64url` | Default local | Pendiente del backend |
| `STUDIO_SESSION_SECRET` | Firma HMAC de la sesión | Default local | Pendiente del backend |

Mientras el backend de Argos no esté desplegado, el portafolio puede compilar en producción sin estas variables. Cuando se habiliten Blog y Studio deberán volver a ser obligatorias, usar URLs HTTPS y secretos aleatorios, y nunca copiar los placeholders de `.env.example`.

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

## Docker (desarrollo)

```bash
cp .env.example .env.local
docker compose up --build
```

Compose levanta el sitio en <http://localhost:3000> con hot reload. Las dependencias
y la caché de Next.js viven en volúmenes Docker, no en el directorio de trabajo.

La primera vez, crea la llave administrativa y copia el token resultante a
`STUDIO_ARGOS_API_KEY` dentro de `.env.local`; después recrea el servicio web:

```bash
docker compose exec api npm run api-key:create -- --name studio --scopes blog:admin
docker compose up -d --force-recreate web
```

## Docker (producción)

```bash
cp .env.production.example .env.production
# Las variables de Argos y Studio permanecen comentadas hasta desplegar el backend.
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

## Administración anterior del blog (Studio deshabilitado)

Las instrucciones siguientes documentan el flujo anterior con Argos y quedan como referencia histórica; no aplican al modo Markdown actual.

Studio obtiene las categorías desde Argos. En **Administrar categorías** puedes
crear, renombrar, ordenar y eliminar; una categoría en uso requiere reasignar sus
publicaciones antes de eliminarla. Los filtros públicos siguen viniendo de Argos.

Borradores, publicaciones e imágenes ofrecen eliminación con confirmación y
mensajes de error recuperables. Argos protege portadas y referencias guardadas en
Markdown. Si seleccionaste una imagen en cambios sin guardar y la eliminaste,
Argos rechazará guardar esa referencia: selecciona otra imagen o retira su enlace.

**Vista previa** muestra la última versión guardada del borrador en
`/studio/blog/preview/:id`, con sesión obligatoria y `noindex, nofollow`. Reutiliza
la presentación pública y nunca publica el borrador. Guarda antes de abrirla.

La revisión SEO muestra el título final (incluido el nombre del autor), extracto,
URL, portada y alt usando los mismos campos que los metadatos públicos. Las
longitudes son orientativas y no bloquean la publicación. `coverAlt` se utiliza
en tarjetas, artículos, Open Graph, Twitter y la imagen de BlogPosting; se conserva
un fallback para respuestas antiguas que todavía no incluyan ese campo.

El blog público de Markdown está habilitado en producción. Studio sigue deshabilitado.

Pruebas HTTP de desarrollo, ejecutadas desde este compose y con recursos de QA:

```sh
docker compose exec web node scripts/qa/categories.mjs
docker compose exec web node scripts/qa/deletions.mjs
docker compose exec web node scripts/qa/preview.mjs
```

La prueba de preview firma una sesión efímera en memoria para verificar el control
de acceso. No imprime credenciales ni modifica la configuración de autenticación.

### Usuario local de pruebas

La autenticación de Studio usa configuración local, no una tabla de usuarios de
Argos. El seed de contenido de Argos y el usuario de Studio se preparan así:

```sh
docker compose exec api npm run blog:seed
docker compose exec web pnpm run studio:seed-user
docker compose up -d --no-deps --force-recreate web
```

Acceso en `http://localhost:3000/studio/login`:

- Usuario: `studio-test`
- Contraseña de desarrollo: `Studio-local-2026!`

`studio:seed-user` es idempotente y solo funciona en Docker con
`NODE_ENV=development`. Configura el único usuario local de Studio y preserva las
credenciales anteriores en `.env.local.studio-user-backup` (ignorado por Git).
Conserva la API key y el secreto de sesión existentes. Nunca configura producción.

## Proyectos personales

1. Añade una entrada en `src/config/channels.ts` con nombre, slug en minúsculas, orden, visibilidad, categoría SEO, clave de textos, color con contraste sobre blanco, perfiles y acciones. El primer botón es el principal. Evita rutas existentes, idiomas y el prefijo `api` que excluye el proxy.
2. Completa `channels.projects.<clave>` en `src/messages/es.json` y `en.json`. Añade las etiquetas nuevas en `channels.actions`. Para destacar una publicación confirmada, configura `featured` con su URL, la etiqueta y una clave de título en `channels.pieces`. Sin ella se conserva el perfil.
3. Si tienes una ilustración propia, guarda una imagen de 1200 × 630 en `public/channels/` y usa su ruta pública en `image`. Se reutiliza en portada, detalle y Open Graph.
4. Ejecuta los controles y recompila. Comprueba `/<slug>`, `/en/<slug>` y `/sitemap.xml`. Con `visible: false` se excluye el canal de esas rutas y de la portada. La visibilidad no protege archivos públicos ni traducciones privadas.
