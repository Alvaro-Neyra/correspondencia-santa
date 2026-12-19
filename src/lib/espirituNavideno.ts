const NIVEL_MINIMO_ESPIRITU = 1;
const NIVEL_MAXIMO_ESPIRITU = 10;
const NIVEL_BASE_ESPIRITU = 6;
const UMBRAL_CARTA_EXTENSA = 120;

const PALABRAS_NAVIDENAS: readonly string[] = [
  "navidad",
  "nochebuena",
  "santa",
  "elfos",
  "rodolfo",
  "trineo",
  "familia",
  "amor",
  "paz",
  "alegria",
  "alegría",
  "galletas",
  "arbol",
  "árbol",
  "gracias",
  "por favor",
  "compartir",
  "feliz",
  "deseo",
  "magia",
];

/**
 * Calcula de forma determinista el nivel de espíritu navideño (1 a 10)
 * a partir del contenido de la carta enviada por el usuario.
 */
export function calcularNivelEspirituNavideno(carta: string): number {
  const textoNormalizado = carta.toLowerCase();
  let puntaje = NIVEL_BASE_ESPIRITU;

  for (const palabra of PALABRAS_NAVIDENAS) {
    if (textoNormalizado.includes(palabra)) {
      puntaje += 1;
    }
  }

  if (carta.includes("!") || carta.includes("¡")) {
    puntaje += 1;
  }

  if (carta.trim().length >= UMBRAL_CARTA_EXTENSA) {
    puntaje += 1;
  }

  return Math.max(NIVEL_MINIMO_ESPIRITU, Math.min(NIVEL_MAXIMO_ESPIRITU, puntaje));
}
