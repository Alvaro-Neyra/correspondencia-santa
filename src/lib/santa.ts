import type { DatosCarta } from "@/types/carta";

type PlantillaRespuesta = (datos: DatosCarta) => string;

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

/**
 * Genera una respuesta cálida y festiva de Santa sin depender aún de un modelo de IA.
 * Esta función actúa como punto único de extensión para integrar un LLM en el futuro.
 */
export function generarRespuesta(datos: DatosCarta): string {
  const indice = calcularIndicePlantilla(datos);
  const plantilla = PLANTILLAS_RESPUESTA[indice] ?? PLANTILLAS_RESPUESTA[0];
  return plantilla(datos);
}
