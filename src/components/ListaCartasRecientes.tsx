import type { CartaGuardada } from "@/types/carta";

interface ListaCartasRecientesProps {
  cartas: CartaGuardada[];
  estaCargando: boolean;
  errorCarga: string | null;
  onSeleccionarCarta: (carta: CartaGuardada) => void;
}

function formatearHora(fechaIso: string): string {
  const fecha = new Date(fechaIso);
  if (Number.isNaN(fecha.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(fecha);
}

/**
 * Lista las cartas enviadas recientemente con estética Doodle y permite abrir su postal.
 */
export function ListaCartasRecientes({
  cartas,
  estaCargando,
  errorCarga,
  onSeleccionarCarta,
}: ListaCartasRecientesProps) {
  if (estaCargando) {
    return (
      <div className="flex min-h-[340px] items-center justify-center rounded-lg border-2 border-dashed border-tinta/35 bg-pergamino/60 p-8 font-mono text-sm text-tinta-suave">
        Abriendo el buzón del Polo Norte...
      </div>
    );
  }

  if (errorCarga) {
    return (
      <div
        role="alert"
        className="doodle-input bg-danger/10 p-5 font-mono text-xs font-semibold text-danger"
      >
        {errorCarga}
      </div>
    );
  }

  if (cartas.length === 0) {
    return (
      <div className="flex min-h-[340px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-tinta/35 bg-pergamino/60 p-8 text-center">
        <p className="text-xl text-tinta">El buzón aún está vacío</p>
        <p className="mt-1.5 max-w-xs text-base text-tinta-suave">
          Sé la primera persona en enviar una carta al Polo Norte desde este buzón.
        </p>
      </div>
    );
  }

  return (
    <ul className="max-h-[460px] space-y-3 overflow-y-auto pr-1 pb-1">
      {cartas.map((elemento) => (
        <li
          key={elemento.id}
          className="rounded-lg border-2 border-borde-doodle bg-papel-input p-4 shadow-[2px_2px_0_0_var(--color-borde-doodle)] transition-colors hover:bg-pergamino/60"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-base text-tinta">
              {elemento.nombre}{" "}
              <span className="font-mono text-xs text-tinta-suave">
                desde {elemento.ciudad}
              </span>
            </p>
            <time
              dateTime={elemento.fechaCreacion}
              className="font-mono text-xs font-medium text-tinta-suave"
            >
              {formatearHora(elemento.fechaCreacion)}
            </time>
          </div>

          <p className="mt-2 line-clamp-3 text-base leading-relaxed text-tinta-suave">
            {elemento.carta}
          </p>

          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() => onSeleccionarCarta(elemento)}
              className="cursor-pointer font-mono text-xs font-semibold text-dorado underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dorado"
            >
              Ver postal de Santa →
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
