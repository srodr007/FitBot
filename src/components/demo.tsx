import { ChatSimulation } from "./chat-simulation";

export function Demo() {
  return (
    <section id="demo" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.2em] uppercase text-olive-500 font-light">
            Demo
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white">
            Mira cómo funciona
          </h2>
          <p className="mt-3 text-sm text-olive-400 font-light">
            Una conversación real con Fitbot en WhatsApp.
          </p>
        </div>

        <div className="mx-auto w-[272px] sm:w-[288px]">
          <ChatSimulation />
        </div>

        <p className="text-center mt-10 text-olive-600 text-xs font-light">
          Demostración. La versión final puede variar.
        </p>
      </div>
    </section>
  );
}
