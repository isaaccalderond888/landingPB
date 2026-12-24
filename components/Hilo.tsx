"use client";

import { useEffect, useId, useRef, useState } from "react";
import { TRAMOS } from "@/lib/hilo";

interface HiloProps {
  /** Ventana del dibujo: "x y ancho alto" sobre el lienzo de 2200 × 600. */
  viewBox: string;
  /** Segundos que tarda en dibujarse el tramo visible. */
  duracion?: number;
  /** Porción del hilo (0 a 1) que se ve en esta ventana. */
  desde?: number;
  hasta?: number;
  className?: string;
}

/* Decorativo. Sin JavaScript o con «reducir movimiento» se ve completo. */
export default function Hilo({ viewBox, duracion = 4.5, desde = 0, hasta = 1, className = "" }: HiloProps) {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId().replace(/:/g, "");
  const [estado, setEstado] = useState<"completo" | "espera" | "dibuja">("completo");

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Si ya pasó de largo (enlace directo más abajo), se queda completo.
    if (el.getBoundingClientRect().bottom < 0) return;
    setEstado("espera");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setEstado("dibuja");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const tramo = hasta - desde;
  return (
    <svg ref={ref} viewBox={viewBox} className={className} fill="currentColor" aria-hidden="true" focusable="false">
      {TRAMOS.map((t, i) => (
        <g key={i}>
          <mask id={`${id}-${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width="2200" height="600">
            <path
              d={t.guia}
              fill="none"
              stroke="#fff"
              strokeWidth={16}
              pathLength={1}
              strokeDasharray="1 2"
              strokeLinecap="butt"
              style={{
                strokeDashoffset: estado === "espera" ? 1.01 : 0,
                transition:
                  estado === "dibuja"
                    ? `stroke-dashoffset ${((t.parte / tramo) * duracion).toFixed(2)}s linear ${(((t.inicio - desde) / tramo) * duracion).toFixed(2)}s`
                    : "none",
              }}
            />
          </mask>
          <path d={t.forma} mask={estado === "completo" ? undefined : `url(#${id}-${i})`} />
        </g>
      ))}
    </svg>
  );
}
