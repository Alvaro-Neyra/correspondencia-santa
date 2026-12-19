import { NextResponse } from "next/server";
import { MENSAJES_APLICACION } from "@/lib/constantes";
import { obtenerCartasRecientesFirestore } from "@/lib/repositorioCartas";
import type { RespuestaErrorApi } from "@/types/carta";

export const dynamic = "force-dynamic";

/**
 * Devuelve las 20 cartas más recientes almacenadas en Firestore ordenadas por createdAt descendente.
 */
export async function GET(): Promise<NextResponse> {
  try {
    const cartas = await obtenerCartasRecientesFirestore();
    return NextResponse.json({ cartas }, { status: 200 });
  } catch (error) {
    console.error("Error al consultar cartas recientes en Firestore:", error);
    const cuerpoError: RespuestaErrorApi = {
      error: MENSAJES_APLICACION.errorInternoServidor,
    };
    return NextResponse.json(cuerpoError, { status: 500 });
  }
}
