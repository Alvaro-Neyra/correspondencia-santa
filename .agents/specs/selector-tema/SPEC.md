# Especificación: Selector de Tema (Claro / Oscuro / Sistema)

## 1. Propósito
Permitir que las personas elijan manualmente entre **Tema Claro** (papel de carta antiguo), **Tema Oscuro** (noche navideña cálida) o **Sistema** (`prefers-color-scheme`), manteniendo la esencia de la paleta (rojo oscuro, verde pino y dorado) y el contraste WCAG 2.2 AA.

## 2. Comportamiento Funcional
- **Componente `SelectorTema` (`src/components/SelectorTema.tsx`):**
  - Ubicado en `BannerHeaderSanta` con acceso directo mediante teclado (`aria-pressed` / `role="group"`).
  - Opciones: `Claro`, `Oscuro` y `Sistema` (opción predeterminada).
  - Persiste la selección en `localStorage` bajo la clave `tema-correspondencia-santa`.
  - Escucha cambios en `window.matchMedia("(prefers-color-scheme: dark)")` cuando está seleccionado el modo `Sistema`.
- **Prevención de parpadeo (`src/app/layout.tsx`):**
  - Script inicial en `<head>` / `<html>` que resuelve el atributo `data-tema="claro" | "oscuro"` antes del primer pintado, con `suppressHydrationWarning` en `<html>`.

## 3. Paleta Semántica
- **Modo Claro:** Fondo papel antiguo `#F3E6CE`, tarjetas/postal `#FAF1DF`, campos `#FDF7EB`, tinta `#221812`, bordes `#221812`, rojo oscuro `#7F1D1D`, verde pino `#1B4332`, dorado `#B45309` / `#D4AF37`, adornos de fondo con paletas y medias navideñas.
- **Modo Oscuro:** Fondo `#121820`, superficie `#1B2430`, campos `#141C26`, tinta `#F5ECD7`, bordes `#C5A96F`, rojo oscuro `#991B1B`, verde pino `#1E4D3B`, dorado `#FBBF24`.
