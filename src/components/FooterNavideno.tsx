import Image from "next/image";

interface CopoNieveConfig {
  id: number;
  izquierda: string;
  tamano: string;
  duracion: string;
  retraso: string;
}

const URL_PERFIL_GITHUB = "https://github.com/Alvaro-Neyra";

const COPOS_NIEVE: readonly CopoNieveConfig[] = [
  { id: 1, izquierda: "5%", tamano: "6px", duracion: "5.2s", retraso: "0s" },
  { id: 2, izquierda: "14%", tamano: "4px", duracion: "6.4s", retraso: "1.1s" },
  { id: 3, izquierda: "24%", tamano: "7px", duracion: "4.9s", retraso: "0.6s" },
  { id: 4, izquierda: "35%", tamano: "5px", duracion: "6.1s", retraso: "2.2s" },
  { id: 5, izquierda: "46%", tamano: "6px", duracion: "5.5s", retraso: "0.9s" },
  { id: 6, izquierda: "58%", tamano: "4px", duracion: "6.8s", retraso: "1.8s" },
  { id: 7, izquierda: "69%", tamano: "7px", duracion: "5.1s", retraso: "0.4s" },
  { id: 8, izquierda: "79%", tamano: "5px", duracion: "5.9s", retraso: "2.5s" },
  { id: 9, izquierda: "88%", tamano: "6px", duracion: "5.3s", retraso: "1.4s" },
  { id: 10, izquierda: "95%", tamano: "4px", duracion: "6.5s", retraso: "0.2s" },
];

/**
 * Pie de página nocturno navideño con nieve cayendo, Papá Noel volando en trineo
 * con renos (ilustración Nano Banana) y una estrella Doodle con el logo de GitHub.
 */
export function FooterNavideno() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-borde-doodle bg-[#162436] text-[#FAF1DF]">
      {/* Nieve animada en el cielo nocturno */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {COPOS_NIEVE.map((copo) => (
          <span
            key={copo.id}
            style={{
              left: copo.izquierda,
              width: copo.tamano,
              height: copo.tamano,
              animationDuration: copo.duracion,
              animationDelay: copo.retraso,
            }}
            className="anim-doodle-nieve absolute -top-3 rounded-full bg-white/85"
          />
        ))}
      </div>

      {/* Estrellitas nocturnas de fondo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-2 h-28 w-full opacity-85"
      >
        <circle cx="90" cy="24" r="2.5" fill="#FFFDF9" />
        <circle cx="210" cy="48" r="2" fill="#FBBF24" />
        <circle cx="340" cy="18" r="3" fill="#FFFDF9" />
        <circle cx="490" cy="40" r="2" fill="#FFFDF9" />
        <circle cx="640" cy="20" r="2.5" fill="#FBBF24" />
        <circle cx="790" cy="46" r="2" fill="#FFFDF9" />
        <circle cx="940" cy="22" r="3" fill="#FFFDF9" />
        <circle cx="1110" cy="34" r="2.5" fill="#FBBF24" />
      </svg>

      {/* Escena del trineo de Santa y sus renos volando */}
      <div aria-hidden="true" className="relative h-32 w-full overflow-hidden pt-2 sm:h-36">
        <div className="anim-doodle-trineo absolute top-2 left-0 w-72 sm:w-96">
          <Image
            src="/images/trineo-footer.png"
            alt=""
            width={1000}
            height={343}
            className="h-auto w-full select-none"
          />
        </div>
      </div>

      {/* Contenido inferior del footer con la estrella de GitHub */}
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/15 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-[#FAF1DF]/90">
          Servicio Postal del Polo Norte · Taller de Santa Claus
        </p>

        <a
          href={URL_PERFIL_GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visitar el perfil de GitHub de Alvaro-Neyra"
          className="group inline-flex items-center gap-3 rounded-xl border-2 border-borde-doodle bg-surface px-3.5 py-2 text-tinta shadow-[3px_3px_0_0_var(--color-borde-doodle)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dorado-brillo"
        >
          {/* Estrella Doodle con el SVG de GitHub en el centro */}
          <span className="anim-doodle-estrella relative inline-flex h-10 w-10 items-center justify-center">
            <svg aria-hidden="true" viewBox="0 0 64 64" className="h-10 w-10">
              <path
                d="M32 3l8.6 17.4 19.2 2.8-13.9 13.5 3.3 19.1L32 46.8l-17.2 9 3.3-19.1L4.2 23.2l19.2-2.8z"
                fill="#D4AF37"
                stroke="#221812"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              className="absolute h-4 w-4 fill-[#221812]"
            >
              <path d="M319.988 7.973C143.293 7.973 0 151.242 0 327.96c0 141.392 91.678 261.298 218.826 303.63 16.004 2.964 21.886-6.957 21.886-15.414 0-7.63-.319-32.835-.449-59.552-89.032 19.359-107.8-37.772-107.8-37.772-14.552-36.993-35.529-46.831-35.529-46.831-29.032-19.879 2.209-19.442 2.209-19.442 32.126 2.245 49.04 32.954 49.04 32.954 28.56 48.922 74.883 34.76 93.131 26.598 2.882-20.681 11.15-34.807 20.315-42.803-71.08-8.067-145.797-35.516-145.797-158.14 0-34.926 12.52-63.485 32.965-85.88-3.33-8.078-14.291-40.606 3.083-84.674 0 0 26.87-8.61 88.029 32.8 25.512-7.075 52.878-10.642 80.056-10.76 27.2.118 54.614 3.673 80.162 10.76 61.076-41.386 87.922-32.8 87.922-32.8 17.398 44.08 6.485 76.631 3.154 84.675 20.516 22.394 32.93 50.953 32.93 85.879 0 122.907-74.883 149.93-146.117 157.856 11.481 9.921 21.733 29.398 21.733 59.233 0 42.792-.366 77.28-.366 87.804 0 8.516 5.764 18.473 21.992 15.354 127.076-42.354 218.637-162.274 218.637-303.582 0-176.695-143.269-319.988-320-319.988l-.023.107z" />
            </svg>
          </span>

          <div className="flex flex-col text-left">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-dorado uppercase">
              Hecho con magia por
            </span>
            <span className="text-base leading-tight text-tinta group-hover:text-primary-texto">
              Alvaro-Neyra
            </span>
          </div>
        </a>
      </div>
    </footer>
  );
}
