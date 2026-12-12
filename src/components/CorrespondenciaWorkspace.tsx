"use client";

import { useEffect, useState } from "react";
import { BuzonNavideno, type PestanaBuzon } from "@/components/BuzonNavideno";
import { FormularioCarta } from "@/components/FormularioCarta";
import {
  MENSAJES_APLICACION,
  TIEMPO_ENTREGA_ELFOS_MS,
} from "@/lib/constantes";
import type {
  CartaGuardada,
  DatosCarta,
  ErroresValidacionCarta,
  RespuestaErrorApi,
} from "@/types/carta";

const RUTA_API_CARTA = "/api/carta";

interface RespuestaListaCartas {
  cartas: CartaGuardada[];
  totalCartas?: number;
}

interface RespuestaEnvioCarta {
  carta: CartaGuardada;
  respuestaSanta: string;
  totalCartas?: number;
}

function esperarMs(milisegundos: number): Promise<void> {
  return new Promise((resolver) => {
    setTimeout(resolver, milisegundos);
  });
}

/**
 * Coordina el estado del formulario y del buzón navideño en dos paneles responsivos.
 */
export function CorrespondenciaWorkspace() {
  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [cartaActiva, setCartaActiva] = useState<CartaGuardada | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaGuardada[]>([]);
  const [totalCartas, setTotalCartas] = useState(0);
  const [estaEnviando, setEstaEnviando] = useState(false);
  const [estaCargandoRecientes, setEstaCargandoRecientes] = useState(true);
  const [errorEnvio, setErrorEnvio] = useState<string | null>(null);
  const [erroresCampos, setErroresCampos] = useState<ErroresValidacionCarta>({});
  const [errorRecientes, setErrorRecientes] = useState<string | null>(null);

  useEffect(() => {
    let cancelado = false;

    async function obtenerIniciales(): Promise<void> {
      try {
        const respuesta = await fetch(RUTA_API_CARTA, { cache: "no-store" });
        if (!respuesta.ok) {
          throw new Error(MENSAJES_APLICACION.errorCargarRecientes);
        }

        const datos = (await respuesta.json()) as RespuestaListaCartas;
        if (!cancelado) {
          const lista = Array.isArray(datos.cartas) ? datos.cartas : [];
          setCartasRecientes(lista);
          setTotalCartas(
            typeof datos.totalCartas === "number" ? datos.totalCartas : lista.length
          );
          setErrorRecientes(null);
        }
      } catch (error) {
        console.error("Error al obtener cartas recientes:", error);
        if (!cancelado) {
          setErrorRecientes(MENSAJES_APLICACION.errorCargarRecientes);
        }
      } finally {
        if (!cancelado) {
          setEstaCargandoRecientes(false);
        }
      }
    }

    void obtenerIniciales();

    return () => {
      cancelado = true;
    };
  }, []);

  async function manejarEnvioCarta(datos: DatosCarta): Promise<boolean> {
    setEstaEnviando(true);
    setErrorEnvio(null);
    setErroresCampos({});
    setPestanaActiva("postal");

    try {
      const [respuesta] = await Promise.all([
        fetch(RUTA_API_CARTA, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(datos),
        }),
        esperarMs(TIEMPO_ENTREGA_ELFOS_MS),
      ]);

      if (!respuesta.ok) {
        const cuerpoError = (await respuesta.json()) as RespuestaErrorApi;
        setErrorEnvio(cuerpoError.error || MENSAJES_APLICACION.errorGenericoEnvio);
        setErroresCampos(cuerpoError.erroresCampos ?? {});
        return false;
      }

      const resultado = (await respuesta.json()) as RespuestaEnvioCarta;
      setCartaActiva(resultado.carta);
      setCartasRecientes((previas) => [resultado.carta, ...previas]);
      setTotalCartas((previo) =>
        typeof resultado.totalCartas === "number" ? resultado.totalCartas : previo + 1
      );
      return true;
    } catch (error) {
      console.error("Error de red al enviar la carta:", error);
      setErrorEnvio(MENSAJES_APLICACION.errorGenericoEnvio);
      return false;
    } finally {
      setEstaEnviando(false);
    }
  }

  return (
    <div className="space-y-6">
      <div
        aria-live="polite"
        className="doodle-card flex flex-wrap items-center justify-between gap-3 bg-surface px-5 py-3.5"
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-borde-doodle bg-dorado-brillo/25 text-primary-texto"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </span>
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-dorado uppercase">
              Oficina Postal del Polo Norte
            </p>
            <p className="text-base text-tinta sm:text-lg">
              Cartas recibidas por Santa hasta ahora
            </p>
          </div>
        </div>

        <span className="inline-flex items-center rounded-lg border-2 border-borde-doodle bg-secondary px-4 py-1.5 font-mono text-base font-bold text-white shadow-[2px_2px_0_0_var(--color-borde-doodle)]">
          {estaCargandoRecientes ? "..." : totalCartas}{" "}
          {totalCartas === 1 ? "carta" : "cartas"}
        </span>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
        <FormularioCarta
          estaEnviando={estaEnviando}
          errorServidor={errorEnvio}
          erroresServidorCampos={erroresCampos}
          onEnviarCarta={manejarEnvioCarta}
        />

        <BuzonNavideno
          pestanaActiva={pestanaActiva}
          onCambiarPestana={setPestanaActiva}
          cartaActiva={cartaActiva}
          cartasRecientes={cartasRecientes}
          estaEnviando={estaEnviando}
          estaCargandoRecientes={estaCargandoRecientes}
          errorRecientes={errorRecientes}
          onSeleccionarCartaReciente={setCartaActiva}
        />
      </div>
    </div>
  );
}
