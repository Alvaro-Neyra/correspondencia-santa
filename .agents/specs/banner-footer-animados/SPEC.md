# Especificación: Banner Header y Footer Animados (Ilustraciones Nano Banana)

## 1. Propósito
Añadir personalidad festiva y dinamismo a la aplicación manteniendo el sistema de diseño **Doodle** (`.agents/skills/doodle/SKILL.md` y `.agents/Design.md`), empleando ilustraciones generadas con Nano Banana convertidas a PNG con fondo transparente y animadas mediante CSS.

## 2. Recursos Gráficos (`public/images/`)
- `public/images/santa-banner.png`: Ilustración estilo Doodle de Papá Noel recostado con brazos abiertos y expresión de sorpresa señalando hacia abajo.
- `public/images/trineo-footer.png`: Ilustración estilo Doodle de Papá Noel en trineo tirado por tres renos con Rodolfo al frente.

## 3. Componentes Implementados
- **`BannerHeaderSanta` (`src/components/BannerHeaderSanta.tsx`):**
  - Integra `santa-banner.png` con animación de balanceo suave (`anim-doodle-santa`), globo de diálogo festivo y flechas Doodle animadas señalando hacia `#zona-cartas`.
- **`FooterNavideno` (`src/components/FooterNavideno.tsx`):**
  - Escena nocturna navideña (`#162436`) con estrellas y nieve cayendo de forma determinista mediante `@keyframes` CSS.
  - Integra `trineo-footer.png` cruzando el cielo nocturno en bucle continuo (`anim-doodle-trineo`).
  - Estrella Doodle dorada con el SVG oficial de GitHub integrado en el centro, enlazando a `https://github.com/Alvaro-Neyra`.
- **Accesibilidad (`src/app/globals.css`):**
  - Todas las animaciones se desactivan automáticamente cuando `prefers-reduced-motion: reduce` está activo.
  - Estados `focus-visible` explícitos y atributos `aria-label` descriptivos.
