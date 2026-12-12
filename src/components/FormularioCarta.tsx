"use client";

import { useState, type FormEvent } from "react";
import {
  LIMITE_CARACTERES_CARTA,
  MENSAJES_APLICACION,
  SUGERENCIAS_CARTA,
} from "@/lib/constantes";
import { validarDatosCarta } from "@/lib/validacionCarta";
import type { DatosCarta, ErroresValidacionCarta } from "@/types/carta";

interface FormularioCartaProps {
  estaEnviando: boolean;
  errorServidor: string | null;
  erroresServidorCampos: ErroresValidacionCarta;
  onEnviarCarta: (datos: DatosCarta) => Promise<boolean>;
}

/**
 * Panel izquierdo con el formulario estilo Doodle para redactar y enviar una carta al Polo Norte.
 */
export function FormularioCarta({
  estaEnviando,
  errorServidor,
  erroresServidorCampos,
  onEnviarCarta,
}: FormularioCartaProps) {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [erroresLocales, setErroresLocales] = useState<ErroresValidacionCarta>({});

  const erroresVisibles: ErroresValidacionCarta = {
    ...erroresServidorCampos,
    ...erroresLocales,
  };

  function aplicarSugerencia(sugerencia: string): void {
    const nuevaCarta = carta.trim()
      ? `${carta.trim()} ${sugerencia}`.slice(0, LIMITE_CARACTERES_CARTA)
      : sugerencia.slice(0, LIMITE_CARACTERES_CARTA);

    setCarta(nuevaCarta);
    setErroresLocales((previos) => ({ ...previos, carta: undefined }));
  }

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>): Promise<void> {
    evento.preventDefault();

    const validacion = validarDatosCarta({ nombre, ciudad, carta });
    if (!validacion.esValida) {
      setErroresLocales(validacion.errores);
      return;
    }

    setErroresLocales({});
    const enviadaConExito = await onEnviarCarta(validacion.datosNormalizados);

    if (enviadaConExito) {
      setCarta("");
    }
  }

  const caracteresRestantes = LIMITE_CARACTERES_CARTA - carta.length;

  return (
    <section
      aria-labelledby="titulo-formulario"
      className="doodle-card bg-surface p-6 sm:p-8"
    >
      <div className="mb-6 border-b-2 border-dashed border-tinta/25 pb-4">
        <span className="inline-flex items-center gap-2 rounded-md border-2 border-borde-doodle bg-dorado-brillo/20 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-primary-texto uppercase">
          Oficina Postal · Polo Norte
        </span>
        <h2
          id="titulo-formulario"
          className="mt-3 text-2xl text-tinta sm:text-3xl"
        >
          Escribe tu carta para Santa
        </h2>
        <p className="mt-1 text-base leading-relaxed text-tinta-suave">
          Cuéntale tus deseos navideños y recibe una postal dibujada para ti.
        </p>
      </div>

      <form onSubmit={manejarEnvio} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="campo-nombre"
              className="block font-mono text-sm font-semibold tracking-wide text-tinta uppercase"
            >
              Tu nombre
            </label>
            <input
              id="campo-nombre"
              name="nombre"
              type="text"
              autoComplete="given-name"
              placeholder="Ej. Sofía Martínez"
              value={nombre}
              disabled={estaEnviando}
              onChange={(evento) => {
                setNombre(evento.target.value);
                setErroresLocales((previos) => ({ ...previos, nombre: undefined }));
              }}
              aria-invalid={Boolean(erroresVisibles.nombre)}
              className="doodle-input mt-1.5 w-full bg-papel-input px-3.5 py-2.5 text-base text-tinta placeholder:text-tinta-suave/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
            />
            {erroresVisibles.nombre ? (
              <p role="alert" className="mt-1.5 font-mono text-xs font-semibold text-danger">
                {erroresVisibles.nombre}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="campo-ciudad"
              className="block font-mono text-sm font-semibold tracking-wide text-tinta uppercase"
            >
              Tu ciudad
            </label>
            <input
              id="campo-ciudad"
              name="ciudad"
              type="text"
              autoComplete="address-level2"
              placeholder="Ej. Madrid"
              value={ciudad}
              disabled={estaEnviando}
              onChange={(evento) => {
                setCiudad(evento.target.value);
                setErroresLocales((previos) => ({ ...previos, ciudad: undefined }));
              }}
              aria-invalid={Boolean(erroresVisibles.ciudad)}
              className="doodle-input mt-1.5 w-full bg-papel-input px-3.5 py-2.5 text-base text-tinta placeholder:text-tinta-suave/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
            />
            {erroresVisibles.ciudad ? (
              <p role="alert" className="mt-1.5 font-mono text-xs font-semibold text-danger">
                {erroresVisibles.ciudad}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="campo-carta"
              className="block font-mono text-sm font-semibold tracking-wide text-tinta uppercase"
            >
              Tu carta para Santa
            </label>
            <span
              className={`font-mono text-xs font-semibold ${
                caracteresRestantes <= 40 ? "text-danger" : "text-tinta-suave"
              }`}
            >
              {carta.length}/{LIMITE_CARACTERES_CARTA}
            </span>
          </div>

          <textarea
            id="campo-carta"
            name="carta"
            rows={5}
            maxLength={LIMITE_CARACTERES_CARTA}
            placeholder="Querido Santa, este año quiero contarte..."
            value={carta}
            disabled={estaEnviando}
            onChange={(evento) => {
              setCarta(evento.target.value);
              setErroresLocales((previos) => ({ ...previos, carta: undefined }));
            }}
            aria-invalid={Boolean(erroresVisibles.carta)}
            className="doodle-input mt-1.5 w-full resize-y bg-papel-input px-3.5 py-3 text-base leading-relaxed text-tinta placeholder:text-tinta-suave/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
          />

          {erroresVisibles.carta ? (
            <p role="alert" className="mt-1.5 font-mono text-xs font-semibold text-danger">
              {erroresVisibles.carta}
            </p>
          ) : null}
        </div>

        <div>
          <p className="mb-2 font-mono text-xs font-semibold tracking-wider text-tinta-suave uppercase">
            Sugerencias rápidas
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGERENCIAS_CARTA.map((sugerencia) => (
              <button
                key={sugerencia}
                type="button"
                disabled={estaEnviando}
                onClick={() => aplicarSugerencia(sugerencia)}
                className="cursor-pointer rounded-md border-2 border-borde-doodle bg-pergamino px-3 py-1.5 text-left text-sm text-tinta shadow-[2px_2px_0_0_var(--color-borde-doodle)] transition-colors hover:bg-secondary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary active:translate-x-[1px] active:translate-y-[1px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                + {sugerencia}
              </button>
            ))}
          </div>
        </div>

        {errorServidor ? (
          <div
            role="alert"
            className="doodle-input bg-danger/10 px-4 py-3 font-mono text-xs font-semibold text-danger"
          >
            {errorServidor}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={estaEnviando}
          className="doodle-button flex w-full cursor-pointer items-center justify-center gap-2 bg-primary px-5 py-3.5 text-base font-semibold text-white hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-80"
        >
          {estaEnviando ? (
            <>
              <span
                aria-hidden="true"
                className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
              />
              <span>{MENSAJES_APLICACION.cargandoEnvio}</span>
            </>
          ) : (
            <span>Enviar carta al Polo Norte</span>
          )}
        </button>
      </form>
    </section>
  );
}
