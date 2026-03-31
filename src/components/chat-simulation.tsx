"use client";

import { useState, useEffect, useRef, useCallback } from "react";

type Message = {
  from: "bot" | "user";
  text: string;
  time: string;
};

type Scene = {
  messages: Message[];
};

const scenes: Scene[] = [
  {
    messages: [
      {
        from: "bot",
        text: "Buenos días 👋 Hoy para desayunar te toca tres huevos a la plancha con un café solo.",
        time: "08:00",
      },
      {
        from: "user",
        text: "Hola, buenos días, pero no tengo huevos.",
        time: "08:01",
      },
      {
        from: "bot",
        text: "No pasa nada, puedes cambiarlo por un bol de yogur con frutas y cereales como cornflakes. El resto de comidas las ajusto teniendo en cuenta que no tienes huevos.",
        time: "08:01",
      },
      {
        from: "user",
        text: "Vale, perfecto.",
        time: "08:02",
      },
    ],
  },
  {
    messages: [
      {
        from: "bot",
        text: "Se acerca la hora de entrenar 💪 Recuerda que hoy tienes empuje: pecho, hombro y tríceps.",
        time: "14:00",
      },
      {
        from: "user",
        text: "¿Puedes recordarme los ejercicios?",
        time: "14:01",
      },
      {
        from: "bot",
        text: "Aquí tienes tu rutina de hoy:\n\n1. Press banca — 4×10 (50kg)\n2. Press militar — 3×12 (30kg)\n3. Aperturas mancuernas — 3×12 (14kg)\n4. Elevaciones laterales — 3×15 (8kg)\n5. Fondos en paralelas — 3×10\n6. Extensión tríceps polea — 3×12 (20kg)\n\n📍 Basic-Fit Alcalá\n📊 Pesos de tu última sesión",
        time: "14:01",
      },
      {
        from: "bot",
        text: "Puedo explicarte cualquiera de ellos, incluso mandarte vídeos explicativos sobre la técnica.",
        time: "14:02",
      },
      {
        from: "user",
        text: "Tengo molestias en el hombro, me gustaría hoy no hacer press de banca.",
        time: "14:03",
      },
      {
        from: "bot",
        text: "De acuerdo, ajusto tu rutina de hoy con alternativas que no comprometan el hombro y te la mando de nuevo.",
        time: "14:03",
      },
    ],
  },
  {
    messages: [
      {
        from: "bot",
        text: "¡Hora de entrenar! 🏋️",
        time: "16:00",
      },
      {
        from: "bot",
        text: "¿Qué tal te ha ido ese entreno?",
        time: "17:30",
      },
      {
        from: "user",
        text: "Muy bien, gracias.",
        time: "17:31",
      },
      {
        from: "bot",
        text: "Recuerda ahora, después del entreno, al llegar a casa tomarte el batido de proteínas para cumplir con tus macros.",
        time: "17:31",
      },
      {
        from: "user",
        text: "Hecho ✅",
        time: "17:32",
      },
    ],
  },
];

// Time in ms for each message to appear, per scene
const timings = [
  [500, 2800, 5200, 8500],
  [500, 2500, 4500, 7500, 10000, 13000],
  [500, 3500, 5500, 7200, 10000],
];

const SCENE_DURATIONS = [11000, 15500, 12500];
const AUDIO_DELAY = 1000;

export function ChatSimulation() {
  const [currentScene, setCurrentScene] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const chatRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const timeoutsRef = useRef<NodeJS.Timeout[]>([]);
  const sceneStartRef = useRef(0);
  const elapsedRef = useRef(0);
  const currentSceneRef = useRef(0);

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  const addTimeout = useCallback((fn: () => void, delay: number) => {
    const id = setTimeout(fn, delay);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  const scheduleScene = useCallback(
    (sceneIndex: number, offsetMs: number = 0) => {
      currentSceneRef.current = sceneIndex;
      setCurrentScene(sceneIndex);
      if (offsetMs === 0) {
        setVisibleMessages(0);
        setIsTyping(false);
      }
      setIsFading(false);
      sceneStartRef.current = Date.now() - offsetMs;

      const sceneMsgs = scenes[sceneIndex].messages;
      const sceneTimings = timings[sceneIndex];

      sceneMsgs.forEach((msg, i) => {
        const msgTime =
          sceneTimings[i] + (msg.from === "bot" ? 600 : 0);

        // Typing indicator before bot messages
        if (msg.from === "bot") {
          const typingTime =
            i === 0 ? sceneTimings[i] : sceneTimings[i] - 600;
          if (typingTime > offsetMs) {
            addTimeout(() => setIsTyping(true), typingTime - offsetMs);
          }
        }

        // Show message
        if (msgTime > offsetMs) {
          addTimeout(() => {
            setIsTyping(false);
            setVisibleMessages(i + 1);
          }, msgTime - offsetMs);
        }
      });

      // Transition to next scene
      const sceneDuration = SCENE_DURATIONS[sceneIndex];
      if (sceneIndex < scenes.length - 1) {
        if (sceneDuration - 500 > offsetMs) {
          addTimeout(
            () => setIsFading(true),
            sceneDuration - 500 - offsetMs
          );
        }
        if (sceneDuration > offsetMs) {
          addTimeout(
            () => scheduleScene(sceneIndex + 1),
            sceneDuration - offsetMs
          );
        }
      } else {
        // End: reset to initial state
        if (sceneDuration - 500 > offsetMs) {
          addTimeout(
            () => setIsFading(true),
            sceneDuration - 500 - offsetMs
          );
        }
        if (sceneDuration > offsetMs) {
          addTimeout(() => {
            setIsPlaying(false);
            setHasStarted(false);
            setVisibleMessages(0);
            setIsTyping(false);
            setIsFading(false);
            setCurrentScene(0);
            currentSceneRef.current = 0;
            elapsedRef.current = 0;
          }, sceneDuration - offsetMs);
        }
      }
    },
    [addTimeout]
  );

  const handleClick = useCallback(() => {
    if (!hasStarted) {
      // First click: start from beginning
      setHasStarted(true);
      setIsPlaying(true);
      // Audio starts 1s later
      addTimeout(() => {
        audioRef.current?.play().catch(() => {});
      }, AUDIO_DELAY);
      scheduleScene(0);
    } else if (isPlaying) {
      // Pause
      const elapsed = Date.now() - sceneStartRef.current;
      elapsedRef.current = elapsed;
      clearAllTimeouts();
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      // Resume
      setIsPlaying(true);
      audioRef.current?.play().catch(() => {});
      scheduleScene(currentSceneRef.current, elapsedRef.current);
    }
  }, [hasStarted, isPlaying, clearAllTimeouts, addTimeout, scheduleScene]);

  // Auto-scroll chat
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [visibleMessages, isTyping]);

  // Cleanup
  useEffect(() => {
    return () => clearAllTimeouts();
  }, [clearAllTimeouts]);

  const scene = scenes[currentScene];

  return (
    <div className="relative cursor-pointer select-none" onClick={handleClick}>
      {/* Phone frame */}
      <div className="relative rounded-[2.8rem] border-[5px] border-olive-700/25 bg-[#0a0d07] p-1 shadow-xl shadow-black/50">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#0a0d07] rounded-b-xl z-20" />

        {/* Screen */}
        <div className="rounded-[2.3rem] overflow-hidden bg-olive-950 flex flex-col h-[520px] sm:h-[570px]">
          {/* Header */}
          <div className="bg-olive-900/80 px-4 pt-8 pb-2.5 flex items-center gap-2.5 shrink-0 border-b border-olive-800/20">
            <div className="w-8 h-8 rounded-full bg-olive-800 flex items-center justify-center text-[10px] font-medium text-olive-300">
              F
            </div>
            <div>
              <p className="text-white text-xs font-medium">Fitbot</p>
              <p className="text-olive-500 text-[9px] font-light">en línea</p>
            </div>
          </div>

          {/* Chat area */}
          <div
            ref={chatRef}
            className={`flex-1 overflow-y-auto px-2.5 py-2.5 space-y-1.5 transition-opacity duration-500 ${
              isFading ? "opacity-0" : "opacity-100"
            }`}
          >
            {scene.messages.slice(0, visibleMessages).map((msg, i) => (
              <div
                key={`${currentScene}-${i}`}
                className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] px-2.5 py-1.5 rounded-lg text-[11px] leading-[1.5] animate-msg-in ${
                    msg.from === "user"
                      ? "bg-olive-700/40 text-olive-200 rounded-br-sm"
                      : "bg-olive-800/50 text-olive-300 rounded-bl-sm"
                  }`}
                >
                  <p className="whitespace-pre-line font-light">{msg.text}</p>
                  <p className="text-[8px] mt-0.5 text-olive-600 text-right font-light">
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-olive-800/50 px-3 py-2.5 rounded-lg rounded-bl-sm flex gap-1 items-center">
                  <span className="w-1 h-1 bg-olive-500 rounded-full animate-typing-1" />
                  <span className="w-1 h-1 bg-olive-500 rounded-full animate-typing-2" />
                  <span className="w-1 h-1 bg-olive-500 rounded-full animate-typing-3" />
                </div>
              </div>
            )}
          </div>

          {/* Input bar */}
          <div className="px-2.5 py-2 flex items-center gap-2 shrink-0 border-t border-olive-800/15">
            <div className="flex-1 bg-olive-800/30 rounded-full px-3 py-1.5">
              <p className="text-olive-600 text-[10px] font-light">Mensaje</p>
            </div>
            <div className="w-6 h-6 rounded-full bg-olive-800/30 flex items-center justify-center">
              <svg className="w-3 h-3 text-olive-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.4 20.4l17.45-7.48a1 1 0 000-1.84L3.4 3.6a.993.993 0 00-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Home indicator */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-20 h-0.5 bg-olive-600/20 rounded-full" />
      </div>

      {/* Play/Pause overlay */}
      {!isPlaying && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/30 rounded-[2.8rem] transition-opacity">
          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
            <svg className="w-5 h-5 text-olive-950 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}

      {/* Audio */}
      <audio ref={audioRef} preload="auto">
        <source src="/audio.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
}
