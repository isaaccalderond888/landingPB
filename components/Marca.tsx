import Logo from "@/components/Logo";

/* Símbolo + nombre para la barra superior. El nombre va en Cardo: es la única
   excepción a Plus Jakarta Sans, junto con frases de cierre contadas. */
export default function Marca() {
  return (
    <span className="flex items-center gap-2.5 sm:gap-3 text-[#EEF2EC]">
      <Logo size={46} />
      <span className="font-nombre text-[21px] sm:text-2xl leading-none whitespace-nowrap">Isaac Calderón</span>
    </span>
  );
}
