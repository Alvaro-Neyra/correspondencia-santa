import { LIMITE_CARACTERES_CARTA, MENSAJES_APLICACION } from "@/lib/constantes";
import type {
  DatosCarta,
  ErroresValidacionCarta,
  ResultadoValidacionCarta,
} from "@/types/carta";

function extraerTextoSeguro(valor: unknown): string {
  return typeof valor === "string" ? valor.trim() : "";
}

/**
 * Valida y normaliza los tres campos obligatorios de una carta para Santa.
 */
export function validarDatosCarta(entrada: unknown): ResultadoValidacionCarta {
  const registro =
    typeof entrada === "object" && entrada !== null
      ? (entrada as Record<string, unknown>)
      : {};

  const datosNormalizados: DatosCarta = {
    nombre: extraerTextoSeguro(registro.nombre),
    ciudad: extraerTextoSeguro(registro.ciudad),
    carta: extraerTextoSeguro(registro.carta),
  };

  const errores: ErroresValidacionCarta = {};

  if (!datosNormalizados.nombre) {
    errores.nombre = MENSAJES_APLICACION.campoNombreRequerido;
  }

  if (!datosNormalizados.ciudad) {
    errores.ciudad = MENSAJES_APLICACION.campoCiudadRequerido;
  }

  if (!datosNormalizados.carta) {
    errores.carta = MENSAJES_APLICACION.campoCartaRequerido;
  } else if (datosNormalizados.carta.length > LIMITE_CARACTERES_CARTA) {
    errores.carta = MENSAJES_APLICACION.cartaExcedeLimite;
  }

  return {
    esValida: Object.keys(errores).length === 0,
    datosNormalizados,
    errores,
  };
}
