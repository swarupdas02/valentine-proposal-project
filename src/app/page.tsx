"use client";

import { useState, useRef } from "react";

export default function Home() {
  const [noPosition, setNoPosition] = useState({ top: 60, left: 55 });
  const [saidYes, setSaidYes] = useState(false);
  const [yesScale, setYesScale] = useState(1);

  const musicRef = useRef<HTMLAudioElement | null>(null);
  const hoverSoundRef = useRef<HTMLAudioElement | null>(null);
  const popSoundRef = useRef<HTMLAudioElement | null>(null);

  const moveNo = () => {
    const randomTop = Math.floor(Math.random() * 75);
    const randomLeft = Math.floor(Math.random() * 75);

    setNoPosition({ top: randomTop, left: randomLeft });
    setYesScale((prev) => prev + 0.15);

    if (hoverSoundRef.current) {
      hoverSoundRef.current.currentTime = 0;
      hoverSoundRef.current.play();
    }

  };

  const handleYes = () => {
    setSaidYes(true);
    launchCelebration();
    musicRef.current?.play();
  };

  const launchCelebration = () => {
    const emojis = ["🐶", "🐕", "🐾", "🐱", "🐈", "💖", "✨"];

    const yesButton = document.getElementById("yes-btn");
    if (!yesButton) return;

    const rect = yesButton.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    for (let i = 0; i < 120; i++) {
      const el = document.createElement("div");
      el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
      el.className =
        "fixed text-3xl pointer-events-none select-none animate-explode";

      el.style.left = `${originX}px`;
      el.style.top = `${originY}px`;

      const angle = Math.random() * 2 * Math.PI;
      const distance = Math.random() * 400 + 100;

      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);

      document.body.appendChild(el);

      setTimeout(() => el.remove(), 1200);
    }
  };


  return (
    <main className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-blue-200 via-purple-300 to-pink-300 animate-gradient bg-[length:400%_400%] font-body">

      {/* Audio */}
      <audio
        ref={musicRef}
        src="https://assets.mixkit.co/active_storage/sfx/270/270-preview.mp3"
      />
      <audio
        ref={hoverSoundRef}
        src="https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3"
      />
      <audio
        ref={popSoundRef}
        src="https://assets.mixkit.co/active_storage/sfx/2020/2020-preview.mp3"
      />

      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <span
            key={i}
            className="absolute text-pink-500 opacity-70 animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 18 + 18}px`,
              animationDuration: `${Math.random() * 5 + 4}s`,
            }}
          >
            💖
          </span>
        ))}
      </div>

      {/* Card */}
      <div className="relative z-10 text-center bg-white/30 backdrop-blur-2xl px-14 py-16 rounded-[2rem] shadow-2xl border border-white/40 max-w-xl w-[90%]">

        {!saidYes ? (
          <>
            <h1 className="font-romantic text-6xl text-rose-700 mb-10 leading-tight drop-shadow-xl">
              Will you be my <br />
              forever Valentine? 💘
            </h1>

            <div className="relative h-40 flex items-center justify-center">
              {/* YES */}
              <button
                id={'yes-btn'}
                onClick={handleYes}
                onMouseEnter={() => {
                  if (popSoundRef.current) {
                    popSoundRef.current.currentTime = 0;
                    popSoundRef.current.play();
                  }

                }}
                style={{ transform: `scale(${yesScale})` }}
                className={`transition-all duration-300 px-12 py-5 text-xl font-semibold rounded-full 
                bg-blue-600 text-white shadow-xl
                hover:bg-blue-700 hover:shadow-blue-400/50
                hover:scale-110 active:scale-95`}
              >
                Yes 💙
              </button>

              {/* NO */}
              <button
                onMouseEnter={moveNo}
                style={{
                  position: "absolute",
                  top: `${noPosition.top}%`,
                  left: `${noPosition.left}%`,
                }}
                className={`px-8 py-3 text-lg font-semibold rounded-full 
                bg-white text-blue-600 shadow-lg border border-blue-200
                transition-all duration-300 hover:bg-blue-100`}
              >
                No 🙈
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="font-romantic text-7xl text-blue-700 drop-shadow-xl">
              HE SAID YES!!! 🐶💙🐱
            </h2>
            <p className="text-2xl font-semibold text-blue-800 animate-bounce">
              That’s my Valentine right there 😌✨
            </p>
          </div>
        )}
      </div>

      {/* Animations */}
      <style jsx global>{`
        .font-romantic { font-family: var(--font-romantic); }
        .font-body { font-family: var(--font-body); }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }

        @keyframes fly {
          0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }

          @keyframes explode {
  0% {
    transform: translate(0, 0) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(var(--x), var(--y)) scale(0.5);
    opacity: 0;
  }
}

        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }

        .animate-float { animation: float infinite ease-in-out; }
        .animate-fly { animation: fly 3.5s linear forwards; }
        .animate-gradient { animation: gradient 12s ease infinite; }
        .animate-fadeIn { animation: fadeIn 0.6s ease forwards; }
        .animate-explode {
  animation: explode 1.2s ease-out forwards;
}
      `}</style>
    </main>
  );
}
