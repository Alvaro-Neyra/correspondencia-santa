"use client";

import { useEffect, useSyncExternalStore } from "react";

export type PreferenciaTema = "claro" | "oscuro" | "sistema";

const CLAVE_TEMA_STORAGE = "tema-correspondencia-santa";
const EVENTO_CAMBIO_TEMA = "correspondencia-santa-cambio-tema";

interface OpcionTema {
  valor: PreferenciaTema;
  etiqueta: string;
  titulo: string;
}

const OPCIONES_TEMA: readonly OpcionTema[] = [
  { valor: "claro", etiqueta: "Claro", titulo: "Tema claro (papel antiguo)" },
  { valor: "oscuro", etiqueta: "Oscuro", titulo: "Tema oscuro (noche navideña)" },
  { valor: "sistema", etiqueta: "Sistema", titulo: "Usar tema del sistema" },
];

function esPreferenciaValida(valor: string | null): valor is PreferenciaTema {
  return valor === "claro" || valor === "oscuro" || valor === "sistema";
}

function obtenerPreferenciaActual(): PreferenciaTema {
  if (typeof window === "undefined") {
    return "sistema";
  }

  try {
    const guardado = window.localStorage.getItem(CLAVE_TEMA_STORAGE);
    return esPreferenciaValida(guardado) ? guardado : "sistema";
  } catch {
    return "sistema";
  }
}

function suscribirCambiosTema(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const consultaMedia = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("storage", callback);
  window.addEventListener(EVENTO_CAMBIO_TEMA, callback);
  consultaMedia.addEventListener("change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENTO_CAMBIO_TEMA, callback);
    consultaMedia.removeEventListener("change", callback);
  };
}

function aplicarTemaEnDocumento(preferencia: PreferenciaTema): void {
  if (typeof window === "undefined") {
    return;
  }

  const prefiereOscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const temaEfectivo =
    preferencia === "sistema" ? (prefiereOscuro ? "oscuro" : "claro") : preferencia;

  document.documentElement.dataset.tema = temaEfectivo;
}

/**
 * Selector de tema estilo Doodle para alternar entre Claro, Oscuro y Sistema.
 */
export function SelectorTema() {
  const preferencia = useSyncExternalStore<PreferenciaTema>(
    suscribirCambiosTema,
    obtenerPreferenciaActual,
    () => "sistema"
  );

  useEffect(() => {
    aplicarTemaEnDocumento(preferencia);
  }, [preferencia]);

  function seleccionarTema(nuevaPreferencia: PreferenciaTema): void {
    try {
      window.localStorage.setItem(CLAVE_TEMA_STORAGE, nuevaPreferencia);
    } catch {
      // Ignorar si el almacenamiento está bloqueado por privacidad del navegador
    }

    aplicarTemaEnDocumento(nuevaPreferencia);
    window.dispatchEvent(new Event(EVENTO_CAMBIO_TEMA));
  }

  return (
    <div
      role="group"
      aria-label="Selector de tema de color"
      className="inline-flex items-center gap-1 rounded-lg border-2 border-borde-doodle bg-pergamino p-1 shadow-[2px_2px_0_0_var(--color-borde-doodle)]"
    >
      {OPCIONES_TEMA.map((opcion) => {
        const estaActivo = preferencia === opcion.valor;

        return (
          <button
            key={opcion.valor}
            type="button"
            title={opcion.titulo}
            aria-pressed={estaActivo}
            onClick={() => seleccionarTema(opcion.valor)}
            className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dorado ${
              estaActivo
                ? "border border-borde-doodle bg-secondary text-white"
                : "text-tinta-suave hover:text-tinta"
            }`}
          >
            {opcion.etiqueta}
          </button>
        );
      })}
    </div>
  );
}
