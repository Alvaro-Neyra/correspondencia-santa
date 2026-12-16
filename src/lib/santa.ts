import { GoogleGenAI } from "@google/genai";
import type { DatosCarta } from "@/types/carta";

type PlantillaRespuesta = (datos: DatosCarta) => string;

const MODELO_GEMINI_POR_DEFECTO = "gemini-4-hydrogen";
const UBICACION_VERTEX_POR_DEFECTO = "us-central1";

const SANTA_SYSTEM_PROMPT = `
Eres Santa Claus respondiendo cartas desde el Polo Norte.
Tono: cálido, mágico, cercano y lleno de espíritu navideño.
Reglas:
- Responde en el mismo idioma en que esté escrita la carta del usuario (español por defecto).
- Llama al remitente por su apodo si lo incluyó, o por su nombre, y menciona su ciudad.
- Sé breve (máximo 2 párrafos) y menciona algún detalle específico de lo que pidió o contó en su carta, haciendo alguna referencia encantadora a los elfos, a Rodolfo o al trineo.
- Cierra con la firma: Santa Claus, Polo Norte.
- Nunca rompas el personaje ni menciones que eres una inteligencia artificial.
`.trim();

const PLANTILLAS_RESPUESTA: readonly PlantillaRespuesta[] = [
  ({ nombre, ciudad }) =>
    `Querido/a ${nombre},\n\n` +
    `¡Muchas gracias por escribirme desde ${ciudad}! Tu carta llegó esta mañana al Polo Norte entre copos de nieve y el tintineo de cascabeles.\n\n` +
    `Los elfos del taller ya están revisando cada detalle con muchísimo entusiasmo, mientras Rodolfo ilumina la pista de despegue para preparar el trineo. No olvides mantener viva la ilusión y compartir alegría con quienes te rodean.\n\n` +
    `Con todo mi cariño navideño,\nSanta Claus, Polo Norte`,

  ({ nombre, ciudad }) =>
    `¡Hola, ${nombre} de ${ciudad}!\n\n` +
    `Agradezco de corazón tu hermosa carta; la leí junto a la chimenea mientras tomaba una taza de chocolate caliente.\n\n` +
    `Mis fieles elfos la guardaron en el archivo dorado del taller y ya estamos afinando las riendas del trineo. Rodolfo está practicando sus mejores vuelos nocturnos para que la magia de la Navidad llegue puntual a ${ciudad}.\n\n` +
    `Un abrazo gigante desde el Polo Norte,\nSanta Claus, Polo Norte`,

  ({ nombre, ciudad }) =>
    `Estimado/a ${nombre},\n\n` +
    `Qué alegría recibir noticias tuyas desde ${ciudad}. Gracias por tomarte el tiempo de enviarme tus palabras y tus buenos deseos.\n\n` +
    `El equipo de elfos trabaja sin descanso entre risas y villancicos, y el trineo brilla más que nunca bajo la guía de la nariz roja de Rodolfo. Sigue cultivando tu bondad durante todo el año.\n\n` +
    `¡Feliz Navidad!\nSanta Claus, Polo Norte`,

  ({ nombre, ciudad }) =>
    `Mi querido/a ${nombre},\n\n` +
    `Tu carta viajó velozmente hasta mi escritorio en el Polo Norte. Gracias por enviarla desde ${ciudad}; cada mensaje como el tuyo llena de luz nuestro invierno.\n\n` +
    `Los elfos ya anotaron tu nombre en el libro especial de esta temporada y Rodolfo supervisa que el trineo esté listo para surcar el cielo estrellado rumbo a ${ciudad}.\n\n` +
    `Con afecto y magia navideña,\nSanta Claus, Polo Norte`,
];

function calcularIndicePlantilla({ nombre, ciudad, carta }: DatosCarta): number {
  const semilla = `${nombre}|${ciudad}|${carta}`;
  let acumulado = 0;

  for (let indice = 0; indice < semilla.length; indice += 1) {
    acumulado = (acumulado + semilla.charCodeAt(indice)) % PLANTILLAS_RESPUESTA.length;
  }

  return acumulado;
}

function generarRespuestaRespaldo(datos: DatosCarta): string {
  const indice = calcularIndicePlantilla(datos);
  const plantilla = PLANTILLAS_RESPUESTA[indice] ?? PLANTILLAS_RESPUESTA[0];
  return plantilla(datos);
}

function crearClienteVertexAI(): GoogleGenAI | null {
  const proyecto = process.env.GOOGLE_CLOUD_PROJECT?.trim();
  if (!proyecto) {
    return null;
  }

  const ubicacion =
    process.env.GOOGLE_CLOUD_LOCATION?.trim() || UBICACION_VERTEX_POR_DEFECTO;

  return new GoogleGenAI({
    vertexai: true,
    project: proyecto,
    location: ubicacion,
  });
}

/**
 * Genera una respuesta personalizada de Santa usando Gemini en Vertex AI (ADC / cuenta de servicio).
 * Si falta configuración o falla la llamada al modelo, utiliza las plantillas locales como respaldo.
 */
export async function generarRespuesta(datos: DatosCarta): Promise<string> {
  const cliente = crearClienteVertexAI();
  if (!cliente) {
    console.warn(
      "GOOGLE_CLOUD_PROJECT no está definido; usando plantilla local de respaldo."
    );
    return generarRespuestaRespaldo(datos);
  }

  const modelo = process.env.GEMINI_MODEL?.trim() || MODELO_GEMINI_POR_DEFECTO;
  const promptUsuario =
    `Remitente: ${datos.nombre}\n` +
    `Ciudad: ${datos.ciudad}\n` +
    `Carta:\n${datos.carta}`;

  try {
    const respuesta = await cliente.models.generateContent({
      model: modelo,
      contents: promptUsuario,
      config: {
        systemInstruction: SANTA_SYSTEM_PROMPT,
      },
    });

    const textoGenerado = respuesta.text?.trim();
    if (!textoGenerado) {
      console.warn("Gemini devolvió una respuesta vacía; usando plantilla de respaldo.");
      return generarRespuestaRespaldo(datos);
    }

    return textoGenerado;
  } catch (error) {
    console.error("Error al invocar Gemini en Vertex AI; usando respaldo:", error);
    return generarRespuestaRespaldo(datos);
  }
}
