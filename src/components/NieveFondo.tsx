interface ElementoFondoConfig {
  id: number;
  izquierda: string;
  tamano: string;
  duracion: string;
  retraso: string;
  tipo: "paleta" | "media";
  rotacion: string;
  soloEscritorio?: boolean;
}

const ELEMENTOS_FONDO: readonly ElementoFondoConfig[] = [
  { id: 1, izquierda: "4%", tamano: "22px", duracion: "14s", retraso: "-2s", tipo: "paleta", rotacion: "-12deg" },
  { id: 2, izquierda: "12%", tamano: "20px", duracion: "16s", retraso: "-7s", tipo: "media", rotacion: "10deg", soloEscritorio: true },
  { id: 3, izquierda: "21%", tamano: "24px", duracion: "12.5s", retraso: "-4s", tipo: "media", rotacion: "-8deg" },
  { id: 4, izquierda: "30%", tamano: "20px", duracion: "15.5s", retraso: "-9s", tipo: "paleta", rotacion: "14deg", soloEscritorio: true },
  { id: 5, izquierda: "39%", tamano: "22px", duracion: "13.5s", retraso: "-1s", tipo: "paleta", rotacion: "-10deg" },
  { id: 6, izquierda: "48%", tamano: "22px", duracion: "17s", retraso: "-11s", tipo: "media", rotacion: "12deg", soloEscritorio: true },
  { id: 7, izquierda: "57%", tamano: "24px", duracion: "14.5s", retraso: "-5s", tipo: "media", rotacion: "-14deg" },
  { id: 8, izquierda: "66%", tamano: "20px", duracion: "16.5s", retraso: "-3s", tipo: "paleta", rotacion: "8deg", soloEscritorio: true },
  { id: 9, izquierda: "74%", tamano: "22px", duracion: "13s", retraso: "-8s", tipo: "paleta", rotacion: "-6deg" },
  { id: 10, izquierda: "82%", tamano: "20px", duracion: "15s", retraso: "-6s", tipo: "media", rotacion: "11deg", soloEscritorio: true },
  { id: 11, izquierda: "90%", tamano: "24px", duracion: "12s", retraso: "-10s", tipo: "media", rotacion: "-9deg" },
  { id: 12, izquierda: "96%", tamano: "20px", duracion: "14.8s", retraso: "-2.5s", tipo: "paleta", rotacion: "15deg", soloEscritorio: true },
];

function PaletaNavidadSvg({ tamano }: { tamano: string }) {
  return (
    <svg
      viewBox="0 0 32 42"
      style={{ width: tamano, height: "auto" }}
      className="opacity-55"
    >
      <path
        d="M16 24v15"
        stroke="#4F3D31"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle
        cx="16"
        cy="14"
        r="10"
        fill="#FAF1DF"
        stroke="#221812"
        strokeWidth="2.2"
      />
      <path
        d="M16 14c0-3 3-4.5 5.5-3 3 1.8 3.2 6.5 0 8.8-4 2.8-10 1-11.3-3.6-1.4-5 2.5-9.8 7.6-9.8"
        fill="none"
        stroke="#7F1D1D"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MediaNavidadSvg({ tamano }: { tamano: string }) {
  return (
    <svg
      viewBox="0 0 36 42"
      style={{ width: tamano, height: "auto" }}
      className="opacity-55"
    >
      <path
        d="M11 10h12v13c0 3 4 4 6 6.5 2 2.6.8 6.5-2.8 7.5-4.2 1.2-10.2.8-13.2-1.8-2.4-2-2-5.5-2-8.2V10z"
        fill="#7F1D1D"
        stroke="#221812"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect
        x="9"
        y="4"
        width="16"
        height="7"
        rx="2.5"
        fill="#FAF1DF"
        stroke="#221812"
        strokeWidth="2.2"
      />
      <path
        d="M22 28c2.2 0 4 1.6 4.2 3.8"
        fill="none"
        stroke="#D4AF37"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Capa sutil de fondo: paletas y medias navideñas en modo claro sobre papel antiguo,
 * y copos de nieve blancos en modo oscuro. Optimizada con CSS GPU y reducida en móvil.
 */
export function NieveFondo() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Modo claro: paletas de caramelo y medias navideñas */}
      <div className="capa-adornos-claros">
        {ELEMENTOS_FONDO.map((item) => (
          <span
            key={`claro-${item.id}`}
            style={{
              left: item.izquierda,
              animationDuration: item.duracion,
              animationDelay: item.retraso,
            }}
            className={`anim-nieve-fondo absolute -top-10 ${
              item.soloEscritorio ? "hidden sm:block" : "block"
            }`}
          >
            <span style={{ transform: `rotate(${item.rotacion})` }} className="inline-block">
              {item.tipo === "paleta" ? (
                <PaletaNavidadSvg tamano={item.tamano} />
              ) : (
                <MediaNavidadSvg tamano={item.tamano} />
              )}
            </span>
          </span>
        ))}
      </div>

      {/* Modo oscuro: copos de nieve blancos */}
      <div className="capa-nieve-oscura">
        {ELEMENTOS_FONDO.map((item) => (
          <span
            key={`oscuro-${item.id}`}
            style={{
              left: item.izquierda,
              width: "7px",
              height: "7px",
              animationDuration: item.duracion,
              animationDelay: item.retraso,
            }}
            className={`anim-nieve-fondo absolute -top-4 rounded-full bg-white/90 shadow-[0_0_6px_rgba(255,255,255,0.8)] ${
              item.soloEscritorio ? "hidden sm:block" : "block"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
