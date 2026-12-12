# Especificación: Aplicación del Sistema de Diseño Doodle Navideño

## 1. Propósito
Aplicar el sistema de diseño definido en `.agents/skills/doodle/SKILL.md` y `.agents/Design.md` a la interfaz de **La Correspondencia de Santa**, combinando un trazo artesanal hecho a mano con una paleta navideña cálida de alto contraste (WCAG 2.2 AA).

## 2. Fundamentos y Tokens Aplicados
- **Tipografías (`src/app/layout.tsx`):**
  - `Delius Swash Caps` (`--font-doodle`) para títulos, cuerpo y postal.
  - `JetBrains Mono` (`--font-mono`) para etiquetas en mayúsculas, contadores, fechas, sellos y pestañas.
- **Colores (`src/app/globals.css`):**
  - `primary`: `#9B1B30` (Rojo acebo navideño).
  - `secondary`: `#1B4332` (Verde pino navideño).
  - `surface`: `#FFFDF9` (Pergamino cálido).
  - `tinta`: `#1F1A17` (Tinta oscura de alto contraste).
  - `success` (`#16A34A`), `warning` (`#D97706`) y `danger` (`#DC2626`) conservados para estados de aviso y error.
- **Superficies y controles:**
  - Clases utilitarias `.doodle-card`, `.doodle-button` y `.doodle-input` con bordes de `2px` en tinta `#1F1A17`, radios ligeramente orgánicos y sombras sólidas desplazadas.
  - Estados `focus-visible` explícitos en todos los campos, chips, pestañas y botones.
