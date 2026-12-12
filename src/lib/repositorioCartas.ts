import { MAXIMO_CARTAS_RECIENTES } from "@/lib/constantes";
import type { CartaGuardada } from "@/types/carta";

interface AlmacenGlobalCartas {
  __correspondenciaSantaCartas?: CartaGuardada[];
}

function obtenerAlmacen(): CartaGuardada[] {
  const ambitoGlobal = globalThis as unknown as AlmacenGlobalCartas;
  if (!ambitoGlobal.__correspondenciaSantaCartas) {
    ambitoGlobal.__correspondenciaSantaCartas = [];
  }
  return ambitoGlobal.__correspondenciaSantaCartas;
}

/**
 * Guarda una nueva carta al inicio de la lista en memoria y mantiene el límite configurado.
 */
export function guardarCarta(carta: CartaGuardada): CartaGuardada {
  const almacen = obtenerAlmacen();
  almacen.unshift(carta);

  if (almacen.length > MAXIMO_CARTAS_RECIENTES) {
    almacen.length = MAXIMO_CARTAS_RECIENTES;
  }

  return carta;
}

/**
 * Devuelve una copia de las cartas recientes ordenadas de la más nueva a la más antigua.
 */
export function obtenerCartasRecientes(): CartaGuardada[] {
  return [...obtenerAlmacen()];
}
