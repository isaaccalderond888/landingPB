"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";

/**
 * Botón «Verificar» para credenciales sin registro público del emisor:
 * en vez de enlazar a un folio, amplía el certificado sobre la página.
 *
 * Usa <dialog> nativo: el foco queda contenido, Escape cierra y al cerrar
 * el foco vuelve al botón sin código adicional.
 */

interface VerCertificadoProps {
  src: string;
  /** Descripción del certificado para lectores de pantalla. */
  alt: string;
  /** Nombre corto de la credencial. */
  titulo: string;
  width: number;
  height: number;
}

const ENTRADA = "cubic-bezier(.22,1,.36,1)";
const TRANSICION = "cubic-bezier(.65,0,.35,1)";

const sinMovimiento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function VerCertificado({ src, alt, titulo, width, height }: VerCertificadoProps) {
  const boton = useRef<HTMLButtonElement>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const velo = useRef<HTMLDivElement>(null);
  const lamina = useRef<HTMLDivElement>(null);
  const cerrando = useRef(false);

  /** Transformación que coloca la lámina, encogida, sobre el botón. */
  const desdeBoton = useCallback(() => {
    const b = boton.current!.getBoundingClientRect();
    const l = lamina.current!.getBoundingClientRect();
    const dx = b.left + b.width / 2 - (l.left + l.width / 2);
    const dy = b.top + b.height / 2 - (l.top + l.height / 2);
    return `translate(${dx}px, ${dy}px) scale(${Math.max(b.width / l.width, 0.08)})`;
  }, []);

  const abrir = () => {
    const d = dialogo.current;
    if (!d || d.open) return;
    d.showModal();
    document.documentElement.style.overflow = "hidden";
    if (sinMovimiento()) return;
    velo.current!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: ENTRADA });
    lamina.current!.animate(
      [
        { transform: desdeBoton(), opacity: 0 },
        { opacity: 1, offset: 0.35 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 420, easing: ENTRADA },
    );
  };

  const cerrar = useCallback(async () => {
    const d = dialogo.current;
    if (!d?.open || cerrando.current) return;
    if (sinMovimiento()) {
      d.close();
      return;
    }
    cerrando.current = true;
    const opciones: KeyframeAnimationOptions = {
      duration: 240,
      easing: TRANSICION,
      fill: "forwards",
    };
    const animaciones = [
      velo.current!.animate([{ opacity: 1 }, { opacity: 0 }], opciones),
      lamina.current!.animate(
        [
          { transform: "none", opacity: 1 },
          { transform: desdeBoton(), opacity: 0 },
        ],
        opciones,
      ),
    ];
    await Promise.allSettled(animaciones.map((a) => a.finished));
    d.close();
    animaciones.forEach((a) => a.cancel());
    cerrando.current = false;
  }, [desdeBoton]);

  // Si se navega con el certificado abierto, la página recupera el scroll.
  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
    },
    [],
  );

  // La imagen es diferida; se adelanta en cuanto hay intención de abrirla.
  const precargar = () => {
    new window.Image().src = src;
  };

  return (
    <>
      <button
        ref={boton}
        type="button"
        onClick={abrir}
        onPointerEnter={precargar}
        onFocus={precargar}
        aria-haspopup="dialog"
        aria-label={`Verificar: ampliar el certificado ${titulo}`}
        className="group inline-flex items-center gap-1.5 rounded-sm py-2 text-xs text-interactive-text hover:underline underline-offset-4"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        >
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.5 15.5 21 21M10.5 8v5M8 10.5h5" />
        </svg>
        Verificar
      </button>

      <dialog
        ref={dialogo}
        aria-label={`Certificado: ${titulo}`}
        onCancel={(e) => {
          e.preventDefault();
          cerrar();
        }}
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
        className="fixed inset-0 m-0 h-[100dvh] w-screen max-h-none max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent"
      >
        <div ref={velo} aria-hidden="true" className="velo-agua absolute inset-0 overflow-hidden">
          <div className="curvas-hero absolute inset-0" />
        </div>

        {/* Un clic en cualquier punto fuera de la lámina cierra. */}
        <div
          className="relative flex h-full w-full items-center justify-center p-4 md:p-12"
          onClick={(e) => {
            if (e.target === e.currentTarget) cerrar();
          }}
        >
          <div
            ref={lamina}
            className="overflow-hidden rounded-[10px] bg-white shadow-[0_24px_80px_rgba(0,0,0,0.45)] ring-1 ring-brand-mint/30"
            style={{
              aspectRatio: `${width} / ${height}`,
              width: `min(100%, 1200px, calc((100dvh - 8rem) * ${width / height}))`,
            }}
          >
            {/* Sin optimizar: el archivo ya es WebP y la letra chica del
                diploma no aguanta una segunda compresión. */}
            <Image src={src} alt={alt} width={width} height={height} unoptimized className="h-full w-full" />
          </div>

          <button
            type="button"
            onClick={cerrar}
            aria-label="Cerrar certificado"
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-brand-night/80 text-[#EEF2EC] transition-colors hover:border-brand-gold/60 hover:text-brand-gold"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      </dialog>
    </>
  );
}
