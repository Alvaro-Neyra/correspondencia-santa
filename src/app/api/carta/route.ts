import { NextResponse, connection } from "next/server";
import { MENSAJES_APLICACION } from "@/lib/constantes";
import {
  guardarCarta,
  obtenerCartasRecientes,
  obtenerTotalCartasRecibidas,
} from "@/lib/repositorioCartas";
import { generarRespuesta } from "@/lib/santa";
import { validarDatosCarta } from "@/lib/validacionCarta";
import type { CartaGuardada, RespuestaErrorApi } from "@/types/carta";

/**
 * Devuelve la lista de cartas recientes almacenadas en memoria del servidor.
 */
export async function GET(): Promise<NextResponse> {
  await connection();

  try {
    const cartas = obtenerCartasRecientes();
    const totalCartas = obtenerTotalCartasRecibidas();
    return NextResponse.json({ cartas, totalCartas }, { status: 200 });
  } catch (error) {
    console.error("Error al consultar cartas recientes:", error);
    const cuerpoError: RespuestaErrorApi = {
      error: MENSAJES_APLICACION.errorInternoServidor,
    };
    return NextResponse.json(cuerpoError, { status: 500 });
  }
}

/**
 * Valida una nueva carta, la guarda en memoria y devuelve la respuesta festiva de Santa.
 */
export async function POST(solicitud: Request): Promise<NextResponse> {
  let cuerpo: unknown;

  try {
    cuerpo = await solicitud.json();
  } catch (error) {
    console.warn("Cuerpo JSON inválido en POST /api/carta:", error);
    const cuerpoError: RespuestaErrorApi = {
      error: MENSAJES_APLICACION.errorCuerpoInvalido,
    };
    return NextResponse.json(cuerpoError, { status: 400 });
  }

  try {
    const resultadoValidacion = validarDatosCarta(cuerpo);

    if (!resultadoValidacion.esValida) {
      const cuerpoError: RespuestaErrorApi = {
        error: MENSAJES_APLICACION.errorCamposInvalidos,
        erroresCampos: resultadoValidacion.errores,
      };
      return NextResponse.json(cuerpoError, { status: 400 });
    }

    const { datosNormalizados } = resultadoValidacion;
    const respuestaSanta = await generarRespuesta(datosNormalizados);

    const cartaGuardada: CartaGuardada = {
      id: crypto.randomUUID(),
      ...datosNormalizados,
      respuestaSanta,
      fechaCreacion: new Date().toISOString(),
    };

    guardarCarta(cartaGuardada);
    const totalCartas = obtenerTotalCartasRecibidas();

    return NextResponse.json(
      {
        carta: cartaGuardada,
        respuestaSanta,
        totalCartas,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error al procesar carta en POST /api/carta:", error);
    const cuerpoError: RespuestaErrorApi = {
      error: MENSAJES_APLICACION.errorInternoServidor,
    };
    return NextResponse.json(cuerpoError, { status: 500 });
  }
}
