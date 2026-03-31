import Image from "next/image";

export function Intro() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-2xl mx-auto flex flex-col items-center text-center">
        <div className="w-48 sm:w-56">
          <Image
            src="/image.png"
            alt="Fitbot"
            width={400}
            height={560}
            className="w-full h-auto mix-blend-lighten"
            priority
          />
        </div>
        <div className="mt-6">
          <p className="text-xl sm:text-2xl font-medium text-white tracking-[-0.02em]">
            ¡Hola! Soy Fitbot
          </p>
          <p className="mt-2 text-base sm:text-lg text-olive-300 font-light leading-relaxed">
            Encantado de conocerte.
            <br />
            ¿Preparado para el cambio?
          </p>
        </div>
      </div>
    </section>
  );
}
