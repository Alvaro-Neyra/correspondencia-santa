/**
 * Límite máximo de caracteres permitido para el cuerpo de la carta.
 */
export const LIMITE_CARACTERES_CARTA = 500;

/**
 * Cantidad máxima de cartas recientes consultadas en Firestore.
 */
export const MAXIMO_CARTAS_RECIENTES = 20;

/**
 * Nombre de la colección de cartas en Google Cloud Firestore.
 */
export const COLECCION_CARTAS_FIRESTORE = "cartas";

/**
 * Tiempo mínimo simulado (ms) para mostrar la entrega de los elfos si la respuesta es instantánea.
 */
export const TIEMPO_ENTREGA_ELFOS_MS = 650;

/**
 * Sugerencias rápidas para inspirar la carta del usuario.
 */
export const SUGERENCIAS_CARTA: readonly string[] = [
  "Quiero un perro.",
  "Quiero aprender a programar.",
  "Este año me porté muy bien y me gustaría pedir un libro de aventuras.",
  "Deseo mucha salud, alegría y momentos especiales para toda mi familia.",
  "Prometo dejar galletas recién horneadas y leche tibia junto al árbol.",
  "Me encantaría recibir un juego de mesa para compartir en Nochebuena.",
  "Me gustaría una bicicleta para salir a pasear.",
  "Deseo viajar y vivir nuevas aventuras con mi familia.",
];

/**
 * Mensajes de estado y error mostrados en la interfaz y en la API.
 */
export const MENSAJES_APLICACION = {
  cargandoEnvio: "Los elfos están entregando tu carta...",
  errorGenericoEnvio: "No pudimos entregar tu carta al Polo Norte. Intenta de nuevo.",
  errorCargarRecientes: "No pudimos abrir el buzón de cartas recientes.",
  errorCuerpoInvalido: "El formato de la solicitud no es válido.",
  errorCamposInvalidos: "Revisa los campos de tu carta antes de enviarla.",
  errorInternoServidor: "Ocurrió un problema en la oficina postal del Polo Norte.",
  campoNombreRequerido: "Por favor, escribe tu nombre.",
  campoCiudadRequerido: "Por favor, indica tu ciudad.",
  campoCartaRequerido: "Escribe tu carta para que Santa pueda leerla.",
  cartaExcedeLimite: `Tu carta no puede superar los ${LIMITE_CARACTERES_CARTA} caracteres.`,
} as const;
