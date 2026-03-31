const features = [
  {
    title: "Habla natural",
    description:
      "Como chatear con cualquier persona. Sin apps, sin curva de aprendizaje.",
  },
  {
    title: "Se adapta a ti",
    description:
      "Ajusta entrenamientos, hábitos y recomendaciones según tu nivel y objetivos.",
  },
  {
    title: "Seguimiento real",
    description:
      "Registra tu progreso, te recuerda lo que toca y te guía paso a paso.",
  },
  {
    title: "Siempre disponible",
    description:
      "Tu entrenador personal 24/7. En cualquier momento, en cualquier lugar.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-32 px-6">
      <div className="max-w-xl mx-auto">
        <p className="text-xs tracking-[0.2em] uppercase text-olive-500 font-light">
          Cómo funciona
        </p>
        <h2 className="mt-3 text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white">
          Entrenar nunca fue tan simple
        </h2>

        <div className="mt-14 space-y-10">
          {features.map((feature, i) => (
            <div key={feature.title} className="flex gap-5 items-baseline">
              <span className="shrink-0 text-xs tabular-nums text-olive-500 font-light">
                0{i + 1}
              </span>
              <div>
                <h3 className="text-base font-medium text-olive-100">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm text-olive-400 leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
