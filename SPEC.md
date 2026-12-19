# Especificación del Proyecto: La Correspondencia de Santa

## 1. Objetivo
**La Correspondencia de Santa** es una aplicación web navideña que permite a cualquier persona redactar una carta dirigida a Santa Claus, enviarla al Polo Norte y recibir de inmediato una respuesta cálida y personalizada en formato de postal, además de consultar las cartas enviadas recientemente. La aplicación está preparada para ejecutarse tanto en entorno local como en contenedores dentro de Google Cloud Run.

## 2. Stack técnico
- **Framework:** Next.js `16.5.1` (App Router, Turbopack, `output: "standalone"` y `cacheComponents: true`).
- **Biblioteca UI:** React `19.3.1`.
- **Lenguaje:** TypeScript `^5` (modo `strict: true`).
- **Estilos y tipografía:** Tailwind CSS `4.3.3` con fuentes `Playfair Display` y `Plus Jakarta Sans` mediante `next/font/google`.
- **Runtime y despliegue:** Node.js `20` (`node:20-alpine` en contenedor Docker para Google Cloud Run).
- **IA Generativa:** SDK oficial `@google/genai` configurado para **Vertex AI / Google Cloud** mediante ADC / cuenta de servicio (sin API keys), modelo `gemini-4-hydrogen` por defecto.
- **Persistencia:** Google Cloud Firestore (`@google-cloud/firestore`) mediante ADC (sin API keys ni archivos `.json` de credenciales).
- **Calidad de código:** ESLint (`eslint-config-next`).

## 3. Funcionalidades

### Formulario de envío (`FormularioCarta`)
- Ubicado en el panel izquierdo en escritorio (y en la parte superior en dispositivos móviles).
- Incluye tres campos obligatorios: **Tu nombre**, **Tu ciudad** y **Tu carta para Santa** (con contador en tiempo real y límite máximo de `500` caracteres definido en `LIMITE_CARACTERES_CARTA`).
- Ofrece chips de **sugerencias rápidas** (`SUGERENCIAS_CARTA`) para completar o complementar el texto de la carta con un clic (como *"Quiero un perro."* o *"Quiero aprender a programar."*).
- Muestra un **contador visible** sobre los paneles con el total de cartas recibidas por Santa (`totalCartas`).
- Realiza validación en cliente y servidor, mostrando mensajes de error claros en español por campo.
- Al enviar, deshabilita los controles y muestra el estado de carga *"Los elfos están entregando tu carta..."*.

### Postal de respuesta de Santa (`PostalSanta`)
- Se muestra en la pestaña **Postal de Santa** dentro del panel derecho (`BuzonNavideno`).
- Presenta la respuesta generada de forma asíncrona por `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` mediante **Gemini (`gemini-4-hydrogen`) en Vertex AI** usando `@google/genai` y autenticación ADC / cuenta de servicio (leyendo `GOOGLE_CLOUD_PROJECT`, `GOOGLE_CLOUD_LOCATION` y `GEMINI_MODEL` desde variables de entorno, sin API keys).
- Utiliza `SANTA_SYSTEM_PROMPT` como `systemInstruction` para que Santa responda cálido, mágico y cercano, en el mismo idioma de la carta y en un máximo de **2 párrafos**, sin romper nunca el personaje y usando las plantillas locales como respaldo automático ante cualquier fallo.
- Se presenta con apariencia de **postal real**:
  - **Borde tipo sello postal** (marco perforado/dentado alrededor de la postal y estampilla oficial del Polo Norte con matasellos).
  - **Tipografía manuscrita** (`Caveat`) para el mensaje de la carta, simulando escritura a mano.
  - **Firma oficial `"Santa Claus, Polo Norte"`** al pie de la postal y en las plantillas de respuesta.
- Incluye un estado inicial de bienvenida antes de enviar la primera carta y un estado de transición durante el envío.

### Cartas recientes (`ListaCartasRecientes`)
- Accesible desde la pestaña **Cartas recientes** del buzón navideño.
- Consulta el endpoint `GET /api/cartas` (`export const dynamic = "force-dynamic"`) al cargar la aplicación, trayendo desde Firestore las **20 cartas más recientes** ordenadas por `createdAt` descendente (devolviendo únicamente `id`, `nombre`, `ciudad`, `respuesta`, `createdAt` y `nivel_espiritu_navideno`).
- Muestra remitente, ciudad, hora de envío, extracto de la respuesta de Santa, insignia con `nivel_espiritu_navideno` (1 a 10) y la acción **"Ver postal de Santa →"** para abrir su postal correspondiente.

### Adornos y nieve sutil de fondo (`NieveFondo`)
- Añade una animación sutil en el fondo general de la aplicación (`pointer-events-none`, `aria-hidden="true"`):
  - **Modo claro:** Paletas de caramelo y medias navideñas en estilo Doodle cayendo suavemente sobre el papel antiguo.
  - **Modo oscuro:** Copos de nieve blancos cayendo sobre el cielo nocturno.
- **Legibilidad:** Se renderiza detrás del contenido principal (`z-0` frente a cabecera, tarjetas y pie de página en `z-10`) con opacidad suave para no interferir con la lectura ni los controles.
- **Rendimiento en celular:** Implementada exclusivamente con CSS (`transform: translate3d` y `opacity` acelerados por GPU, sin bucles de JavaScript ni `<canvas>`), reduciendo la cantidad de elementos en pantallas móviles (`hidden sm:block` en elementos secundarios) y desactivándose con `prefers-reduced-motion: reduce`.

### Paleta visual y papel de carta antiguo
- **Colores principales:** Rojo oscuro (`#7F1D1D`, hover `#631414`), verde pino (`#1B4332`) y dorado (`#B45309` para texto/bordes con alto contraste y `#D4AF37` para acentos decorativos).
- **Fondo de papel de carta antiguo:** Base pergamino envejecido (`#F3E6CE`) con textura sutil de papel y viñeta cálida en los bordes, combinada con superficies marfil (`#FAF1DF`) y tinta sepia oscura (`#221812`) para mantener contraste WCAG 2.2 AA.

### Selector de tema (`SelectorTema`)
- Permite alternar entre tres modos: **Claro**, **Oscuro** y **Sistema** (sincronizado automáticamente con `prefers-color-scheme` del sistema operativo).
- Guarda la preferencia del usuario en `localStorage` (`tema-correspondencia-santa`) y aplica el tema antes de la hidratación para evitar parpadeos visuales.
- En **modo oscuro**, adapta la esencia navideña hacia una noche invernal cálida (`#121820` de fondo, superficies `#1B2430`, texto marfil `#F5ECD7` y bordes dorados/pergamino) conservando el contraste WCAG 2.2 AA.

## 4. Estructura de archivos

```text
correspondencia-santa/
├── .agents/
│   ├── AGENTS.md                           # Guía operativa para agentes de desarrollo
│   └── specs/correspondencia-santa/SPEC.md # Especificación interna en .agents
├── src/
│   ├── app/
│   │   ├── api/carta/route.ts              # Endpoints POST y GET de correspondencia
│   │   ├── globals.css                     # Variables de tema navideño y utilidades
│   │   ├── layout.tsx                      # Fuentes tipográficas y metadatos HTML
│   │   └── page.tsx                        # Página principal y cabecera festiva
│   ├── components/
│   │   ├── BuzonNavideno.tsx               # Panel derecho con pestañas del buzón
│   │   ├── CorrespondenciaWorkspace.tsx    # Estado compartido y llamadas a /api/carta
│   │   ├── FormularioCarta.tsx             # Formulario, chips y validaciones
│   │   ├── ListaCartasRecientes.tsx        # Historial reciente de cartas
│   │   └── PostalSanta.tsx                 # Tarjeta con formato de postal navideña
│   ├── lib/
│   │   ├── constantes.ts                   # Límites, sugerencias y mensajes
│   │   ├── repositorioCartas.ts            # Almacenamiento en memoria del servidor
│   │   ├── santa.ts                        # Plantillas de respuesta de Santa Claus
│   │   └── validacionCarta.ts              # Validación y normalización de entradas
│   └── types/
│       └── carta.ts                        # Interfaces TypeScript de dominio y API
├── .dockerignore                           # Exclusiones para build de Docker
├── .gcloudignore                           # Exclusiones para Google Cloud CLI
├── .gitignore                              # Exclusiones de Git (incluye .env*)
├── Dockerfile                              # Imagen multi-etapa para Cloud Run (0.0.0.0:8080)
├── next.config.ts                          # Configuración Next.js (output: 'standalone')
├── package.json                            # Dependencias y scripts npm
└── SPEC.md                                 # Documentación principal del proyecto
```

## 5. Cómo correr en local

1. **Instalar dependencias:**
   ```bash
   npm ci
   ```
2. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
3. Abrir `http://localhost:3000` en el navegador.
4. **Verificaciones recomendadas antes de publicar:**
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

## 6. Cómo desplegar en Google Cloud Run

La aplicación incluye un `Dockerfile` multi-etapa optimizado con `output: "standalone"` que ejecuta `node server.js` en `0.0.0.0:8080`.

1. **Autenticarse y seleccionar el proyecto de Google Cloud:**
   ```bash
   gcloud auth login
   gcloud config set project TU_PROYECTO_ID
   ```
2. **Desplegar directamente desde el código fuente:**
   ```bash
   gcloud run deploy correspondencia-santa \
     --source . \
     --region us-central1 \
     --platform managed \
     --allow-unauthenticated \
     --port 8080
   ```
   Cloud Run utilizará `.gcloudignore` y `Dockerfile` para construir la imagen, iniciar el contenedor en el puerto `8080` y exponer la URL pública del servicio.

## 7. Decisiones tomadas
- **Integración con Gemini en Vertex AI + respaldo local:** `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` invoca al modelo `gemini-4-hydrogen` mediante `@google/genai` con `vertexai: true` y credenciales ADC / cuenta de servicio (configurando `GOOGLE_CLOUD_PROJECT`, `GOOGLE_CLOUD_LOCATION` y `GEMINI_MODEL` por variables de entorno). Si no hay credenciales configuradas o falla la llamada al modelo, recurre automáticamente a las cuatro plantillas festivas locales en español.
- **Almacenamiento permanente en Firestore con tolerancia a fallos:** `src/lib/repositorioCartas.ts` usa `@google-cloud/firestore` con ADC para guardar cada carta en la colección `cartas` (`nombre`, `ciudad`, `carta`, `respuesta`, `nivel_espiritu_navideno` y `createdAt` con `FieldValue.serverTimestamp()`). Si el guardado en Firestore falla, registra el error en logs del servidor y devuelve igualmente la respuesta de Santa al usuario.
- **`next.config.ts` (`output: "standalone"`):** Configurado para Cloud Run sin `cacheComponents` para permitir `export const dynamic = "force-dynamic"` en `GET /api/cartas`.
- **Validación compartida:** `validarDatosCarta` se reutiliza tanto en el formulario del cliente como en el endpoint `POST /api/carta` para mantener reglas consistentes (campos obligatorios no vacíos y máximo `500` caracteres).

## 8. Pendientes
- **Guardar las cartas de forma permanente:** Sustituir el almacenamiento en memoria de `src/lib/repositorioCartas.ts` por una base de datos persistente (como Cloud Firestore o PostgreSQL en Cloud SQL) para conservar el historial entre reinicios e instancias escaladas en Cloud Run.
- **Verificación visual en navegador automatizado:** Ejecutar pruebas visuales y de consola en escritorio y móvil una vez habilitada la depuración remota de Chrome (`DevToolsActivePort`).
