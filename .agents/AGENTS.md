# Guía del Repositorio para Agentes

## Comandos
- **Instalar dependencias:** `npm ci`
- **Servidor de desarrollo:** `npm run dev`
- **Verificación de tipos:** `npx tsc --noEmit`
- **Linting:** `npm run lint`
- **Build de producción (`standalone`):** `npm run build`

## Mapa del Proyecto y Particularidades
- **Next.js 16 (`cacheComponents: true` + `output: "standalone"`):** Configurado en `next.config.ts`. Todo Route Handler `GET` dinámico (como `src/app/api/carta/route.ts`) debe invocar `await connection()` de `next/server` para evitar prerenderizado estático.
- **Alias de rutas:** Usa `@/*` (mapeado a `./src/*` en `tsconfig.json`).
- **Punto de extensión de IA (`src/lib/santa.ts`):** `generarRespuesta({ nombre, ciudad, carta })` usa plantillas locales en español. Mantén su contrato limpio para sustituirlo por un LLM en el futuro.
- **Almacenamiento en memoria (`src/lib/repositorioCartas.ts`):** Usa `globalThis` para conservar cartas recientes durante HMR en desarrollo. No persiste entre reinicios ni entre réplicas de Cloud Run.
- **Constantes (`src/lib/constantes.ts`):** Centraliza límites (`LIMITE_CARACTERES_CARTA = 500`), sugerencias y textos de estado/error.
- **Especificaciones:** Cada nueva funcionalidad o cambio significativo debe tener su carpeta en `.agents/specs/<nombre-especificacion>/SPEC.md`.

## Acuerdos de Trabajo
- **Idioma y tipado:** Nombra símbolos de dominio y mensajes al usuario en español (`camelCase`, `PascalCase`, `MAYUSCULAS_CON_GUION_BAJO`). Prohibido usar `any`.
- **Archivos generados:** No edites `.next/` ni `next-env.d.ts` manualmente.
- **Dependencias:** No agregues paquetes npm externos sin aprobación explícita del usuario.
- **Cloud Run:** El `Dockerfile` multi-etapa ejecuta `node server.js` en `0.0.0.0:8080`. Verifica `npm run lint` y `npm run build` tras cualquier cambio.
