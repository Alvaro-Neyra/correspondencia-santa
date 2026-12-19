import { NextResponse } from "next/server";
import { MENSAJES_APLICACION } from "@/lib/constantes";
import { calcularNivelEspirituNavideno } from "@/lib/espirituNavideno";
import { guardarCartaEnFirestore } from "@/lib/repositorioCartas";
import { generarRespuesta } from "@/lib/santa";
import { validarDatosCarta } from "@/lib/validacionCarta";
import type { CartaReciente, RespuestaErrorApi } from "@/types/carta";

/**
 * Valida una nueva carta, genera la respuesta de Santa con Gemini
 * y la persiste en Firestore (sin bloquear la respuesta si Firestore falla).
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
    const nivelEspirituNavideno = calcularNivelEspirituNavideno(
      datosNormalizados.carta
    );
    const respuesta = await generarRespuesta(datosNormalizados);
    const idFirestore = await guardarCartaEnFirestore(
      datosNormalizados,
      respuesta,
      nivelEspirituNavideno
    );

    const cartaPublica: CartaReciente = {
      id: idFirestore ?? crypto.randomUUID(),
      nombre: datosNormalizados.nombre,
      ciudad: datosNormalizados.ciudad,
      respuesta,
      createdAt: new Date().toISOString(),
      nivel_espiritu_navideno: nivelEspirituNavideno,
    };

    return NextResponse.json(
      {
        carta: cartaPublica,
        respuestaSanta: respuesta,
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
