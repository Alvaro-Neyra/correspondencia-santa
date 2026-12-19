/**
 * Datos de entrada enviados por el remitente en el formulario.
 */
export interface DatosCarta {
  nombre: string;
  ciudad: string;
  carta: string;
}

/**
 * Representa una carta pública devuelta por GET /api/cartas y mostrada en la interfaz.
 * Excluye intencionalmente el texto original de la carta.
 */
export interface CartaReciente {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
  nivel_espiritu_navideno?: number;
}

/**
 * Errores de validación indexados por campo del formulario.
 */
export interface ErroresValidacionCarta {
  nombre?: string;
  ciudad?: string;
  carta?: string;
}

/**
 * Resultado estructurado de la validación de una carta.
 */
export interface ResultadoValidacionCarta {
  esValida: boolean;
  datosNormalizados: DatosCarta;
  errores: ErroresValidacionCarta;
}

/**
 * Respuesta JSON estándar para errores de la API.
 */
export interface RespuestaErrorApi {
  error: string;
  erroresCampos?: ErroresValidacionCarta;
}
