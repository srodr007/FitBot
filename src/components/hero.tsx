import Image from "next/image";
import { WhatsAppIcon } from "./icons";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-olive-900 via-olive-950 to-olive-950" />

      <div className="relative z-10 w-full max-w-4xl mx-auto">
        <div className="flex flex-col items-center sm:flex-row sm:justify-center gap-8 sm:gap-10">
          {/* Left: text */}
          <div className="text-center sm:text-left max-w-md">
            <div className="animate-fade-in-up delay-100">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-olive-600/25 text-olive-300 text-xs tracking-wide uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-olive-400 animate-pulse" />
                Próximamente
              </span>
            </div>

            <h1 className="animate-fade-in-up delay-200 mt-6 text-5xl sm:text-7xl font-medium tracking-[-0.04em] text-white">
              Fitbot
            </h1>

            <p className="animate-fade-in-up delay-300 mt-2 text-sm sm:text-base text-olive-400 tracking-[0.2em] uppercase font-light">
              Entrenamiento personal
            </p>

            <p className="animate-fade-in-up delay-400 mt-8 text-base sm:text-lg text-olive-300 leading-relaxed font-light">
              Tu entrenador personal con inteligencia artificial, directamente en WhatsApp. Se adapta a ti, a tus objetivos y a tu ritmo.
            </p>

            <div className="animate-fade-in-up delay-500 mt-8 flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <a
                href="#demo"
                className="flex items-center gap-2.5 px-6 py-3 rounded-full bg-olive-200 text-olive-950 text-sm font-medium transition-colors duration-200 hover:bg-white"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Ver demo
              </a>
              <a
                href="#features"
                className="px-6 py-3 rounded-full border border-olive-700/50 text-olive-300 text-sm font-light transition-colors duration-200 hover:border-olive-500/50 hover:text-olive-200"
              >
                Saber más
              </a>
            </div>
          </div>

          {/* Right: mascot + speech bubble */}
          <div className="animate-fade-in-up delay-300 shrink-0 relative">
            <div className="w-44 sm:w-64">
              <Image
                src="/image.png"
                alt="Fitbot"
                width={400}
                height={560}
                className="w-full h-auto mix-blend-lighten"
                priority
              />
            </div>
            {/* Speech bubbles - chat style */}
            <div className="mt-3 sm:mt-0 sm:absolute sm:top-2 sm:-right-56 flex flex-col items-start gap-2 max-w-[210px]">
              {/* Message 1 */}
              <div className="relative animate-msg-pop delay-800 bg-olive-800/60 border border-olive-700/25 rounded-2xl rounded-bl-none px-3.5 py-2.5">
                <p className="text-xs sm:text-sm text-white font-medium">
                  ¡Hola! Soy Fitbot 💪
                </p>
                {/* Tail */}
                <div className="absolute bottom-0 -left-2 w-0 h-0 border-t-[8px] border-t-transparent border-r-[10px] border-r-olive-800/60 border-b-[0px]" />
              </div>
              {/* Message 2 */}
              <div className="relative animate-msg-pop delay-1400 bg-olive-800/60 border border-olive-700/25 rounded-2xl rounded-bl-none px-3.5 py-2.5">
                <p className="text-[10px] sm:text-xs text-olive-200 font-light leading-relaxed">
                  Encantado de conocerte.
                  <br />
                  ¿Preparado para el cambio?
                </p>
                {/* Tail */}
                <div className="absolute bottom-0 -left-2 w-0 h-0 border-t-[8px] border-t-transparent border-r-[10px] border-r-olive-800/60 border-b-[0px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
