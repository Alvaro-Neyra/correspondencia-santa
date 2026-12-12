import type { CartaGuardada } from "@/types/carta";

interface PostalSantaProps {
  cartaActiva: CartaGuardada | null;
  estaEnviando: boolean;
}

const FIRMA_OFICIAL = "Santa Claus, Polo Norte";

function formatearFechaCorta(fechaIso: string): string {
  const fecha = new Date(fechaIso);
  if (Number.isNaN(fecha.getTime())) {
    return "Polo Norte";
  }

  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(fecha);
}

function separarCuerpoYFirma(respuesta: string): { cuerpo: string; firma: string } {
  const textoLimpio = respuesta.trim();
  if (textoLimpio.endsWith(FIRMA_OFICIAL)) {
    const cuerpoSinFirma = textoLimpio
      .slice(0, textoLimpio.length - FIRMA_OFICIAL.length)
      .trimEnd();
    return { cuerpo: cuerpoSinFirma, firma: FIRMA_OFICIAL };
  }

  return { cuerpo: textoLimpio, firma: FIRMA_OFICIAL };
}

/**
 * Renderiza la respuesta de Santa Claus con apariencia de postal real:
 * borde tipo sello postal, mensaje manuscrito y firma "Santa Claus, Polo Norte".
 */
export function PostalSanta({ cartaActiva, estaEnviando }: PostalSantaProps) {
  if (estaEnviando) {
    return (
      <div className="flex min-h-[340px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-tinta/40 bg-pergamino/70 p-8 text-center">
        <div
          aria-hidden="true"
          className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent"
        />
        <p className="text-xl text-tinta">
          Los elfos están entregando tu carta...
        </p>
        <p className="mt-1 font-mono text-xs text-tinta-suave">
          El trineo está preparando el sello postal del Polo Norte.
        </p>
      </div>
    );
  }

  if (!cartaActiva) {
    return (
      <div className="flex min-h-[340px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-tinta/40 bg-pergamino/70 p-8 text-center">
        <span
          aria-hidden="true"
          className="doodle-button mb-4 inline-flex h-14 w-14 items-center justify-center bg-secondary text-white"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </span>
        <h3 className="text-2xl text-tinta">Tu postal aparecerá aquí</h3>
        <p className="mt-2 max-w-sm text-base leading-relaxed text-tinta-suave">
          Completa el formulario de la izquierda y envíalo para recibir la respuesta
          personalizada de Santa Claus.
        </p>
      </div>
    );
  }

  const { cuerpo, firma } = separarCuerpoYFirma(cartaActiva.respuestaSanta);

  return (
    <article
      aria-label="Postal de respuesta de Santa Claus"
      className="borde-sello-postal rounded-lg border-2 border-borde-doodle shadow-[4px_4px_0_0_var(--color-borde-doodle)]"
    >
      <div className="overflow-hidden rounded-md border-2 border-borde-doodle bg-surface">
        <div className="h-2.5 w-full border-b-2 border-borde-doodle borde-postal-navideno" />

        <div className="p-5 sm:p-7">
          {/* Cabecera postal con destinatario y estampilla perforada */}
          <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b-2 border-dashed border-tinta/25 pb-4">
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest text-dorado uppercase">
                Via Correo Aéreo · Polo Norte
              </p>
              <p className="mt-1.5 text-base text-tinta-suave">
                Para:{" "}
                <span className="font-manuscrita text-2xl font-bold text-tinta">
                  {cartaActiva.nombre}
                </span>
              </p>
              <p className="font-mono text-xs text-tinta-suave">
                Destino: {cartaActiva.ciudad}
              </p>
            </div>

            <div className="relative flex items-center gap-2">
              {/* Ondas de matasellos postal */}
              <svg
                aria-hidden="true"
                viewBox="0 0 42 36"
                className="hidden h-9 w-10 text-tinta/40 sm:block"
              >
                <path
                  d="M2 8q7-4 14 0t14 0 10 0M2 18q7-4 14 0t14 0 10 0M2 28q7-4 14 0t14 0 10 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              <div className="estampilla-perforada -rotate-2 rounded-xs bg-dorado-brillo/20 px-3 py-1.5 text-center">
                <span className="block font-mono text-[10px] font-bold tracking-wider text-primary-texto uppercase">
                  Sello Postal
                </span>
                <span className="block font-mono text-[11px] font-bold text-tinta uppercase">
                  Polo Norte
                </span>
                <time
                  dateTime={cartaActiva.fechaCreacion}
                  className="mt-0.5 block font-mono text-[10px] text-tinta-suave"
                >
                  {formatearFechaCorta(cartaActiva.fechaCreacion)}
                </time>
              </div>
            </div>
          </div>

          {/* Cuerpo manuscrito de la postal */}
          <div className="font-manuscrita whitespace-pre-line text-2xl leading-snug font-medium text-tinta sm:text-[1.65rem]">
            {cuerpo}
          </div>

          {/* Firma oficial manuscrita */}
          <div className="mt-5 flex flex-col items-end border-t border-dashed border-tinta/20 pt-3">
            <p className="font-manuscrita -rotate-1 text-3xl font-bold text-primary-texto">
              {firma}
            </p>
            <svg
              aria-hidden="true"
              viewBox="0 0 140 12"
              className="mt-0.5 h-3 w-36 text-primary-texto/75"
            >
              <path
                d="M4 8c36-6 92-6 132-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <div className="h-2.5 w-full border-t-2 border-borde-doodle borde-postal-navideno" />
      </div>
    </article>
  );
}
