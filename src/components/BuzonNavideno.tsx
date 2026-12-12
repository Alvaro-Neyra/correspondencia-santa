"use client";

import { ListaCartasRecientes } from "@/components/ListaCartasRecientes";
import { PostalSanta } from "@/components/PostalSanta";
import type { CartaGuardada } from "@/types/carta";

export type PestanaBuzon = "postal" | "recientes";

interface BuzonNavidenoProps {
  pestanaActiva: PestanaBuzon;
  onCambiarPestana: (pestana: PestanaBuzon) => void;
  cartaActiva: CartaGuardada | null;
  cartasRecientes: CartaGuardada[];
  estaEnviando: boolean;
  estaCargandoRecientes: boolean;
  errorRecientes: string | null;
  onSeleccionarCartaReciente: (carta: CartaGuardada) => void;
}

/**
 * Panel derecho estilo Doodle que agrupa la postal de respuesta y el historial reciente.
 */
export function BuzonNavideno({
  pestanaActiva,
  onCambiarPestana,
  cartaActiva,
  cartasRecientes,
  estaEnviando,
  estaCargandoRecientes,
  errorRecientes,
  onSeleccionarCartaReciente,
}: BuzonNavidenoProps) {
  return (
    <section
      aria-labelledby="titulo-buzon"
      className="doodle-card flex flex-col bg-surface p-6 sm:p-8"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-tinta/25 pb-4">
        <h2 id="titulo-buzon" className="text-2xl text-tinta sm:text-3xl">
          Buzón Navideño
        </h2>

        <div
          role="tablist"
          aria-label="Vistas del buzón navideño"
          className="inline-flex gap-1.5 rounded-lg border-2 border-borde-doodle bg-pergamino p-1"
        >
          <button
            role="tab"
            type="button"
            aria-selected={pestanaActiva === "postal"}
            onClick={() => onCambiarPestana("postal")}
            className={`cursor-pointer rounded-md px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
              pestanaActiva === "postal"
                ? "border-2 border-borde-doodle bg-secondary text-white shadow-[2px_2px_0_0_var(--color-borde-doodle)]"
                : "text-tinta-suave hover:text-tinta"
            }`}
          >
            Postal de Santa
          </button>

          <button
            role="tab"
            type="button"
            aria-selected={pestanaActiva === "recientes"}
            onClick={() => onCambiarPestana("recientes")}
            className={`cursor-pointer rounded-md px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
              pestanaActiva === "recientes"
                ? "border-2 border-borde-doodle bg-secondary text-white shadow-[2px_2px_0_0_var(--color-borde-doodle)]"
                : "text-tinta-suave hover:text-tinta"
            }`}
          >
            Cartas recientes ({cartasRecientes.length})
          </button>
        </div>
      </div>

      <div className="flex-1">
        {pestanaActiva === "postal" ? (
          <PostalSanta cartaActiva={cartaActiva} estaEnviando={estaEnviando} />
        ) : (
          <ListaCartasRecientes
            cartas={cartasRecientes}
            estaCargando={estaCargandoRecientes}
            errorCarga={errorRecientes}
            onSeleccionarCarta={(carta) => {
              onSeleccionarCartaReciente(carta);
              onCambiarPestana("postal");
            }}
          />
        )}
      </div>
    </section>
  );
}
