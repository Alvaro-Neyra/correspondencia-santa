/**
 * Datos de entrada enviados por el remitente en el formulario.
 */
export interface DatosCarta {
  nombre: string;
  ciudad: string;
  carta: string;
}

/**
 * Representa una carta almacenada en el servidor junto con la respuesta de Santa.
 */
export interface CartaGuardada extends DatosCarta {
  id: string;
  respuestaSanta: string;
  fechaCreacion: string;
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
