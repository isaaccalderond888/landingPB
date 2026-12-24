import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import CalendlyAccordion from "@/components/CalendlyAccordion";
import AgendarPresencial from "@/components/AgendarPresencial";
import Hilo from "@/components/Hilo";
import Marca from "@/components/Marca";

const WA = "https://wa.me/524424752806?text=Hola%20Isaac%2C%20me%20interesa%20saber%20m%C3%A1s%20sobre%20tu%20trabajo";

export const metadata = { alternates: { canonical: "https://www.isaaccalderon.me/" } };

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.isaaccalderon.me/#isaac",
      "name": "Isaac Calderón Derat",
      "url": "https://www.isaaccalderon.me",
      "image": "https://www.isaaccalderon.me/isaac.jpg",
      "jobTitle": "Psicólogo y psicoterapeuta transpersonal",
      "knowsLanguage": "es",
      "subjectOf": {
        "@type": "WebPage",
        "url": "https://www.isaaccalderon.me/formacion"
      }
    },
    {
      "@type": "MedicalBusiness",
      "@id": "https://www.isaaccalderon.me/#consulta",
      "name": "Consulta de Isaac Calderón Derat",
      "url": "https://www.isaaccalderon.me",
      "employee": {
        "@id": "https://www.isaaccalderon.me/#isaac"
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Avenida Paseo de las Palmas 765, interior 202",
        "addressLocality": "Ciudad de México",
        "addressCountry": "MX"
      },
      "description": "Consulta presencial de psicoterapia en Clínica Newman y atención en línea."
    }
  ]
};

const ENFOQUE = [
  {
    titulo: "Trauma",
    enfoques: "Psicotraumatología, trabajo con partes y reprocesamiento",
    texto: "Lo que hoy te estorba quizá un día te protegió: estar alerta, desconectarte, complacer, controlar. Escuchamos esas partes de ti sin pelear con ellas. No necesitas contarlo todo ni revivirlo. Vamos en dosis que puedas sostener, y siempre podemos parar.",
    hilo: { viewBox: "5 305 695 235", desde: 0, hasta: 0.36 },
  },
  {
    titulo: "Cuerpo",
    enfoques: "Dimensión somática, Danza\u00a0Primal y neurofeedback",
    texto: "El peligro pasó, pero tu cuerpo puede seguir respondiendo igual. Aprendemos a reconocerlo y a regularlo; cuando hace falta, con neurofeedback. Y con Danza Primal, el movimiento, la respiración y el sonido se vuelven un puente: del cuerpo hacia la conciencia.",
    hilo: { viewBox: "700 305 640 235", desde: 0.33, hasta: 0.62 },
  },
  {
    titulo: "Conciencia",
    enfoques: "Psicología transpersonal y terapia asistida con psicodélicos",
    texto: "Eres más que tu historia y tus síntomas. Con meditación y, en algunos casos, estados ampliados de conciencia, exploramos lo que te da sentido y lo que va más allá de ti. Acompaño la preparación y la integración, en un contexto clínico y ético.",
    hilo: { viewBox: "1340 45 860 480", desde: 0.58, hasta: 1 },
  },
];

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen">

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\u003c") }} />

      {/* NAV */}
      <nav aria-label="Navegación principal" className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between gap-2 px-4 sm:px-6 md:px-12 py-2.5 md:py-3 bg-brand-night/90 text-[#EEF2EC] backdrop-blur-md border-b border-white/10 shadow-[0_4px_24px_rgba(11,24,48,0.18)]">
        <Marca />
        <div className="flex items-center gap-2 md:gap-8">
          <a href="#enfoque" className="rounded-sm text-xs tracking-widest uppercase text-white/60 hover:text-[#69A5BB] transition-colors hidden md:block">Enfoque</a>
          <a href="#proceso" className="rounded-sm text-xs tracking-widest uppercase text-white/60 hover:text-[#69A5BB] transition-colors hidden md:block">Proceso</a>
          <a href="#agendar" className="rounded-sm text-xs tracking-widest uppercase text-white/60 hover:text-[#69A5BB] transition-colors inline-flex min-h-11 items-center px-2">Agendar</a>
          <ThemeToggle />
        </div>
      </nav>

      {/* SECCIÓN 1 — HERO */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-20 pt-24 pb-14 bg-gradient-to-br from-brand-night via-brand-navy to-brand-night noise-texture radial-glow relative overflow-hidden">
        {/* Curvas de nivel al pie del hero — el mismo motivo que la portada de
            la guía descargable. Decorativo: no lleva texto ni interacción. */}
        <div
          aria-hidden="true"
          className="curvas-hero pointer-events-none absolute inset-x-0 bottom-0 h-[44%] z-0"
        />

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center relative z-10">
          <div className="space-y-6 order-2 md:order-1">
            <div className="space-y-3">
              <p className="text-xs tracking-widest uppercase text-brand-gold opacity-90">
                Psicólogo · Psicoterapeuta Transpersonal
              </p>
              <h1 className="font-display text-[clamp(3rem,14.5vw,4rem)] md:text-6xl lg:text-7xl leading-none tracking-[-0.02em] text-[#EEF2EC]">
                Psicoterapia
              </h1>
              <p className="text-[clamp(1.2rem,6vw,1.6rem)] md:text-2xl lg:text-3xl font-medium leading-tight whitespace-nowrap text-brand-mint">
                trauma · cuerpo · conciencia
              </p>
            </div>

            <p className="text-xl md:text-2xl leading-snug text-[#EEF2EC] max-w-md text-balance">
              Trabajo con el cuerpo, el sistema nervioso y lo que no
              pudo ser procesado.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-white/70 max-w-md">
              Acompañamiento terapéutico presencial en Ciudad de México y
              en línea para hispanohablantes.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#agendar"
                className="inline-block bg-brand-gold text-brand-night px-6 py-3 text-sm tracking-widest uppercase font-medium hover:bg-brand-gold/90 transition-colors duration-300"
              >
                Agendar sesión
              </a>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 text-white/70 px-6 py-3 text-sm tracking-widest uppercase hover:border-white/50 hover:text-white transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

          <div className="flex order-1 md:order-2 items-center justify-center teal-glow">
            <Image
              src="/isaac.jpg"
              alt="Isaac Calderón Derat, psicoterapeuta transpersonal en Ciudad de México"
              width={520}
              height={520}
              className="aspect-[4/5] object-cover object-center w-32 sm:w-40 md:w-full max-w-[420px] rounded-[20px] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.28)] relative z-10"
              sizes="(max-width: 639px) 128px, (max-width: 767px) 160px, 420px"
              priority
            />
          </div>
        </div>
      </section>

      {/* SECCIÓN 2 — ENFOQUE */}
      <section id="enfoque" className="fondo-enfoque relative overflow-hidden scroll-mt-16 px-6 md:px-12 lg:px-20 pt-16 pb-16 md:pt-20 md:pb-20">
        <div aria-hidden="true" className="curvas-enfoque pointer-events-none absolute inset-x-0 bottom-0 h-3/4" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl leading-tight tracking-[-0.02em]">
            Cómo trabajo
          </h2>

          {/* Escritorio: un solo hilo sobre las tres columnas. */}
          <Hilo viewBox="0 45 2200 495" className="hidden md:block w-full h-auto -mt-14 lg:-mt-20 text-interactive-text dark:text-brand-gold" />

          <div className="mt-2 md:mt-10 grid md:grid-cols-3 gap-14 md:gap-8 lg:gap-12">
            {ENFOQUE.map((e) => (
              <div key={e.titulo}>
                {/* Teléfono: el mismo hilo sale por un borde y sigue en la siguiente. */}
                <Hilo {...e.hilo} duracion={2.6} className="md:hidden block w-screen max-w-none -mx-6 h-auto mb-6 text-interactive-text dark:text-brand-gold" />
                <h3 className="font-display text-4xl lg:text-5xl leading-tight tracking-[-0.02em]">{e.titulo}</h3>
                <p className="mt-3 font-semibold leading-snug text-interactive-text dark:text-brand-gold md:min-h-[4.2em] lg:min-h-[2.8em] text-balance">
                  {e.enfoques}
                </p>
                <p className="mt-4 leading-[1.7] text-foreground/90">{e.texto}</p>
              </div>
            ))}
          </div>

          <p className="mt-14 md:mt-16 text-center font-nombre text-2xl lg:text-[28px] leading-snug text-balance text-interactive-text dark:text-brand-mint">
            No hay un orden fijo. A veces avanzamos, a veces volvemos al mismo nudo desde otro lugar.
          </p>
        </div>
      </section>

      {/* SECCIÓN 3 — EL PROCESO */}
      <section id="proceso" className="relative overflow-hidden scroll-mt-20 px-6 md:px-12 lg:px-20 py-14 bg-brand-navy">
        {/* Lleva texto corrido encima, así que aquí el motivo va al borde
            derecho y muy apagado: acompaña, no compite. */}
        <div aria-hidden="true" className="curvas-lateral pointer-events-none absolute inset-y-0 right-0 w-1/3" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-xs tracking-widest uppercase text-[#69A5BB] mb-8">
            El proceso
          </h2>
          <div className="space-y-0 divide-y divide-white/10">

            <div className="py-7 space-y-2">
              <h3 className="font-display text-lg text-white flex items-baseline gap-3">
                Entrevista informativa
                <span className="font-sans text-xs text-brand-gold tracking-wide">20 min · sin costo</span>
              </h3>
              <p className="text-sm leading-relaxed text-white/60">
                Una conversación breve para entender qué te trae y definir
                juntos qué línea de trabajo tiene más sentido para ti.
                Sin compromiso.
              </p>
            </div>

            <div className="py-7 space-y-2">
              <h3 className="font-display text-lg text-white">Sesión inicial</h3>
              <p className="text-sm leading-relaxed text-white/60">
                Evaluamos el punto de partida: tu historia, tus síntomas,
                lo que ya has intentado. Definimos el encuadre y la
                dirección del proceso.
              </p>
            </div>

            <div className="py-7 space-y-2">
              <h3 className="font-display text-lg text-white">Proceso terapéutico</h3>
              <p className="text-sm leading-relaxed text-white/60">
                No hay fórmula fija. Cada proceso encuentra su propia
                forma — desde lo fisiológico hasta las creencias, el
                sentido y lo que trasciende lo personal.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* SECCIÓN 4 — AGENDAR */}
      <section id="agendar" className="scroll-mt-20 px-6 md:px-12 lg:px-20 py-14 bg-background">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xs tracking-widest uppercase text-brand-teal opacity-70 mb-4">
            Agenda una sesión
          </h2>
          <p className="font-display text-2xl md:text-3xl mb-7">
            ¿Cuándo empezamos?
          </p>
          <CalendlyAccordion />
          {/* Presencial va junto a lo online, no aparte: quien busca cita no
              debería tener que averiguar cuál sistema le toca. */}
          <AgendarPresencial />
        </div>
      </section>

      {/* SECCIÓN 5 — CONTEXTO COLABORATIVO */}
      <section className="px-6 md:px-12 lg:px-20 py-10 border-t border-foreground/10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xs tracking-widest uppercase text-interactive-text mb-8">
            Dónde más trabajo
          </h2>
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            <a href="https://ayam.world" target="_blank" rel="noopener noreferrer" className="text-sm text-foreground/60 hover:text-interactive-text transition-colors">Ayam Studio ↗</a>
            <a href="https://newman.institute" target="_blank" rel="noopener noreferrer" className="text-sm text-foreground/60 hover:text-interactive-text transition-colors">Neuroclínica Newman ↗</a>
            <a href="https://cienciapsicodelica.com" target="_blank" rel="noopener noreferrer" className="text-sm text-foreground/60 hover:text-interactive-text transition-colors">Ciencia Psicodélica ↗</a>
            <a href="https://terrasana.pro/products/25-27-septiembre-enteogenesis-retiro-de-exploracion-interior" target="_blank" rel="noopener noreferrer" className="text-sm text-foreground/60 hover:text-interactive-text transition-colors">Enteogénesis ↗</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-12 lg:px-20 py-10 border-t border-foreground/10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <p className="text-sm text-foreground/60">Ciudad de México</p>
            <a href="mailto:psic@isaaccalderon.me" className="text-sm text-foreground/60 hover:text-interactive-text transition-colors">psic@isaaccalderon.me</a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="text-sm text-foreground/60 hover:text-interactive-text transition-colors">WhatsApp ↗</a>
            <a href="/formacion" className="text-sm text-foreground/60 hover:text-interactive-text transition-colors">Formación</a>
            <a href="/privacidad" className="text-sm text-foreground/60 hover:text-interactive-text transition-colors">Aviso de privacidad</a>
          </div>
          <p className="text-xs text-foreground/40">© Isaac Calderón Derat</p>
        </div>
      </footer>

    </div>
  );
}
