# Especificación: La Correspondencia de Santa

## 1. Propósito
Aplicación web navideña (**La Correspondencia de Santa**) donde las personas escriben su carta para Santa Claus y reciben una respuesta personalizada en formato de postal del Polo Norte, preparada para desplegarse en Google Cloud Run.

## 2. Requisitos Funcionales
- **Panel izquierdo (`FormularioCarta`):**
  - Campos obligatorios: `Tu nombre`, `Tu ciudad` y `Tu carta para Santa` (máximo 500 caracteres).
  - Chips de sugerencias rápidas que completan el texto de la carta.
  - Botón `Enviar carta al Polo Norte` con estado de carga: *"Los elfos están entregando tu carta..."*.
- **Panel derecho (`BuzonNavideno`):**
  - Dos pestañas: **Postal de Santa** y **Cartas recientes**.
  - Al enviar una carta válida, se muestra la respuesta en formato postal (`PostalSanta`) y se actualiza la lista de cartas recientes (`ListaCartasRecientes`).
- **Generación de respuesta (`src/lib/santa.ts`):**
  - `generarRespuesta({ nombre, ciudad, carta })` selecciona una plantilla festiva en español que incluye nombre, ciudad y menciones a los elfos, Rodolfo o el trineo, sin depender aún de IA.

## 3. Contrato de API (`/api/carta`)
- **`POST /api/carta`**:
  - Valida que `nombre`, `ciudad` y `carta` no estén vacíos y que `carta` no supere los `500` caracteres (`400` en caso de error).
  - Almacena la carta en memoria del servidor y devuelve `201` con `{ carta, respuestaSanta }`.
- **`GET /api/carta`**:
  - Devuelve `200` con `{ cartas }` ordenadas de más reciente a más antigua (límite en memoria: `25`).

## 4. Despliegue en Google Cloud Run
- `next.config.ts` configurado con `output: "standalone"`.
- `Dockerfile` multi-etapa con `node:20-alpine` exponiendo `0.0.0.0:8080`.
- `.dockerignore` y `.gcloudignore` excluyen `node_modules`, `.next`, `.git` y `.env*`.
