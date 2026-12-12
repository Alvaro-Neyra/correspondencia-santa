import { MAXIMO_CARTAS_RECIENTES } from "@/lib/constantes";
import type { CartaGuardada } from "@/types/carta";

interface AlmacenGlobalCartas {
  __correspondenciaSantaCartas?: CartaGuardada[];
  __correspondenciaSantaTotal?: number;
}

function obtenerAmbitoGlobal(): AlmacenGlobalCartas {
  return globalThis as unknown as AlmacenGlobalCartas;
}

function obtenerAlmacen(): CartaGuardada[] {
  const ambitoGlobal = obtenerAmbitoGlobal();
  if (!ambitoGlobal.__correspondenciaSantaCartas) {
    ambitoGlobal.__correspondenciaSantaCartas = [];
  }
  return ambitoGlobal.__correspondenciaSantaCartas;
}

/**
 * Guarda una nueva carta al inicio de la lista en memoria, actualiza el contador total
 * y mantiene el límite configurado de cartas recientes.
 */
export function guardarCarta(carta: CartaGuardada): CartaGuardada {
  const almacen = obtenerAlmacen();
  almacen.unshift(carta);

  if (almacen.length > MAXIMO_CARTAS_RECIENTES) {
    almacen.length = MAXIMO_CARTAS_RECIENTES;
  }

  const ambitoGlobal = obtenerAmbitoGlobal();
  ambitoGlobal.__correspondenciaSantaTotal =
    (ambitoGlobal.__correspondenciaSantaTotal ?? Math.max(0, almacen.length - 1)) + 1;

  return carta;
}

/**
 * Devuelve una copia de las cartas recientes ordenadas de la más nueva a la más antigua.
 */
export function obtenerCartasRecientes(): CartaGuardada[] {
  return [...obtenerAlmacen()];
}

/**
 * Devuelve la cantidad total de cartas recibidas por Santa en la instancia actual.
 */
export function obtenerTotalCartasRecibidas(): number {
  const ambitoGlobal = obtenerAmbitoGlobal();
  return ambitoGlobal.__correspondenciaSantaTotal ?? obtenerAlmacen().length;
}
