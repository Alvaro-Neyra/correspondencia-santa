# Especificación: Persistencia en Firestore y `GET /api/cartas`

## 1. Propósito
Persistir las cartas enviadas a Santa Claus en **Google Cloud Firestore** usando `@google-cloud/firestore` con autenticación ADC (solo en el servidor, sin API keys ni archivos `.json` de credenciales) y exponer `GET /api/cartas` para alimentar la pestaña **"Cartas recientes"**.

## 2. Contrato de Datos
- **Colección en Firestore:** `cartas`.
- **Escritura (`POST /api/carta`):**
  - Guarda `{ nombre, ciudad, carta, respuesta, nivel_espiritu_navideno, createdAt: FieldValue.serverTimestamp() }`.
  - Si falla el guardado en Firestore, registra el error en consola (`console.error`) y devuelve igualmente la respuesta de Santa al usuario.
- **Lectura (`GET /api/cartas`):**
  - Exporta `export const dynamic = "force-dynamic";`.
  - Consulta `.orderBy("createdAt", "desc").limit(20)`.
  - Devuelve `{ id, nombre, ciudad, respuesta, createdAt, nivel_espiritu_navideno }` por cada documento.
