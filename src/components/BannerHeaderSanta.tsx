import Image from "next/image";
import { SelectorTema } from "@/components/SelectorTema";

/**
 * Banner superior estilo Doodle con ilustración de Papá Noel recostado
 * con los brazos abiertos y animado señalando hacia abajo.
 */
export function BannerHeaderSanta() {
  return (
    <header className="relative overflow-hidden border-b-2 border-borde-doodle bg-surface">
      <div className="mx-auto flex max-w-6xl justify-end px-4 pt-4 sm:px-6 lg:px-8">
        <SelectorTema />
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 pt-3 pb-6 sm:px-6 md:flex-row lg:px-8 lg:pb-7">
        <div className="flex max-w-xl flex-col items-center text-center md:items-start md:text-left">
          <div className="inline-flex items-center gap-2 rounded-md border-2 border-borde-doodle bg-secondary px-3 py-1 font-mono text-xs font-semibold tracking-wider text-white uppercase shadow-[2px_2px_0_0_var(--color-borde-doodle)]">
            <span aria-hidden="true" className="text-dorado-brillo">❄</span>
            <span>Edición Navideña · Polo Norte</span>
          </div>

          <h1 className="mt-3 text-3xl font-normal tracking-tight text-tinta sm:text-[2.5rem] sm:leading-tight">
            La Correspondencia de Santa
          </h1>

          <p className="mt-2 text-base leading-relaxed text-tinta-suave sm:text-lg">
            ¡Santa está listo y sorprendido esperando tu mensaje! Cuéntale tus deseos
            aquí abajo y recibe una postal del Polo Norte.
          </p>

          <a
            href="#zona-cartas"
            className="doodle-button mt-4 inline-flex items-center gap-2.5 bg-primary px-4 py-2 font-mono text-xs font-semibold tracking-wide text-white uppercase hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>¡Empieza tu carta abajo!</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="anim-doodle-flecha h-4 w-4"
            >
              <path d="M12 4v15" />
              <path d="m6 13 6 6 6-6" />
            </svg>
          </a>
        </div>

        <div className="relative flex flex-col items-center">
          <div className="mb-1 -rotate-2 rounded-lg border-2 border-borde-doodle bg-pergamino px-3 py-1 font-mono text-xs font-bold text-primary-texto shadow-[2px_2px_0_0_var(--color-borde-doodle)]">
            ¡Jo, jo, jo! ¡Mira abajo!
          </div>

          <div className="anim-doodle-santa relative">
            <Image
              src="/images/santa-banner.png"
              alt="Papá Noel recostado con los brazos abiertos y expresión de sorpresa señalando hacia abajo"
              width={840}
              height={505}
              priority
              className="h-auto w-64 sm:w-80"
            />
          </div>

          <div
            aria-hidden="true"
            className="anim-doodle-flecha -mt-1 flex items-center gap-24 text-primary-texto sm:gap-32"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <path d="M12 4v15" />
              <path d="m6 13 6 6 6-6" />
            </svg>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-secondary"
            >
              <path d="M12 4v15" />
              <path d="m6 13 6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}
