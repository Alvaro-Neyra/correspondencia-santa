<p align="center">
  <img src="docs/images/readme-banner.jpg" alt="La Correspondencia de Santa — Banner navideño estilo Doodle" width="100%" />
</p>

<h1 align="center">La Correspondencia de Santa</h1>

<p align="center">
  <strong>Escribe tu carta al Polo Norte y recibe una postal navideña única, escrita a mano digitalmente y respondida por Santa Claus con la magia de Gemini en Vertex AI.</strong>
</p>

<p align="center">
  <a href="https://correspondencia-santa-388586113457.us-central1.run.app/">
    Probar Demo en Vivo
  </a>
</p>

---

## ¿De qué trata este proyecto?

**La Correspondencia de Santa** es una experiencia web interactiva navideña diseñada con estética **Doodle** artesanal sobre papel de carta antiguo. Su propósito es revivir la ilusión de escribirle una carta a Santa Claus y recibir en segundos una **postal personalizada** directamente desde el Polo Norte, pensada para disfrutarse tanto en computadora como en celular.

**Pruébala ahora mismo aquí:** [https://correspondencia-santa-388586113457.us-central1.run.app/](https://correspondencia-santa-388586113457.us-central1.run.app/)

---

## Funcionalidades principales

- **Formulario de carta con sugerencias rápidas:**
  - Escribe tu nombre, tu ciudad y tu carta (hasta 500 caracteres) o inspírate con un clic usando los chips de sugerencias rápidas (*"Quiero un perro."*, *"Quiero aprender a programar."*, entre otros).
  - Mientras viaja tu mensaje, los elfos te acompañan con una animación de entrega (*"Los elfos están entregando tu carta..."*).
- **Postal real de respuesta con Gemini (Vertex AI):**
  - Santa responde con un tono cálido, ingenioso y festivo en el mismo idioma de tu carta, utilizando el SDK oficial `@google/genai` sobre Google Cloud Vertex AI (y respaldo automático si el servicio no está disponible).
  - La respuesta se despliega como una **postal real** con borde perforado tipo sello postal, estampilla del Polo Norte, matasellos, tipografía manuscrita y la firma oficial *"Santa Claus, Polo Norte"*.
- **Buzón de cartas recientes y contador en vivo:**
  - Consulta en tiempo real cuántas cartas ha recibido Santa y revisa las cartas enviadas recientemente para volver a abrir sus postales.
- **Selector de tema (Claro / Oscuro / Sistema):**
  - **Modo claro:** Papel de carta antiguo en rojo oscuro, verde pino y dorado, acompañado de paletas de caramelo y medias navideñas cayendo suavemente en el fondo.
  - **Modo oscuro:** Noche invernal cálida con copos de nieve cayendo detrás del contenido sin perder legibilidad ni contraste.
- **Escenas animadas:**
  - Papá Noel animado en la cabecera invitándote a escribir tu carta y un cielo nocturno en el pie de página con el trineo de Santa y sus renos volando sobre la nieve.

---

## Capturas del sitio web

### 1. Vista principal en modo claro (papel de carta antiguo)
Cabecera animada con Papá Noel recostado señalando hacia el formulario, selector de tema (`Claro`, `Oscuro`, `Sistema`), contador visible de cartas recibidas, formulario con sugerencias rápidas y el buzón navideño sobre papel pergamino con paletas y medias navideñas en el fondo.

<p align="center">
  <img src="docs/images/captura-claro.png" alt="Vista principal en modo claro sobre papel de carta antiguo" width="100%" />
</p>

### 2. Postal real de respuesta de Santa Claus
Tras enviar la carta, el buzón muestra la respuesta en formato de postal real con borde perforado tipo sello postal, estampilla oficial del Polo Norte con matasellos, texto manuscrito personalizado y la firma *"Santa Claus, Polo Norte"*.

<p align="center">
  <img src="docs/images/captura-postal.png" alt="Postal manuscrita de respuesta de Santa Claus" width="100%" />
</p>

### 3. Modo oscuro (noche navideña cálida)
Adaptación completa a noche invernal con alto contraste, bordes dorados, copos de nieve cayendo en el fondo y lectura cómoda tanto en el formulario como en la postal manuscrita.

<p align="center">
  <img src="docs/images/captura-oscuro.png" alt="Interfaz en modo oscuro con bordes dorados y nieve" width="100%" />
</p>

### 4. Pie de página nocturno animado
Escena del cielo nocturno con nieve cayendo, el trineo de Papá Noel tirado por renos con Rodolfo al frente y la estrella dorada con el enlace al perfil de GitHub del autor.

<p align="center">
  <img src="docs/images/captura-footer.png" alt="Pie de página nocturno con el trineo de Santa y estrella de GitHub" width="100%" />
</p>

---

## ¡Anímate a escribir tu carta!

Entra a la demo en vivo, elige tus deseos navideños o prueba escribir en distintos idiomas para ver cómo responde Santa desde el Polo Norte:

**[Abrir La Correspondencia de Santa](https://correspondencia-santa-388586113457.us-central1.run.app/)**

---

<p align="center">
  <img src="docs/images/readme-footer.jpg" alt="Trineo de Santa volando sobre el cielo nocturno navideño" width="100%" />
</p>
