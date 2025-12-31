"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const PASSWORD = "mistu";

export default function Page() {
  const container = useRef();
  const audioRef = useRef(null);

  const [access, setAccess] = useState(false);
  const [input, setInput] = useState("");
  const [playing, setPlaying] = useState(false);
  const [midnight, setMidnight] = useState(false);

  /* Midnight secret */
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 0 && hour <= 4) setMidnight(true);
  }, []);

  useGSAP(
    () => {
      if (!access) return;

      /* HERO */
      gsap.from(".hero", {
        opacity: 0,
        y: 50,
        scale: 0.95,
        duration: 1.4,
        stagger: 0.3,
        ease: "power3.out",
      });

      /* HEART FLOAT */
      gsap.to(".heart", {
        y: -300,
        x: () => gsap.utils.random(-40, 40),
        opacity: 0,
        duration: () => gsap.utils.random(6, 10),
        repeat: -1,
        stagger: { each: 0.5, from: "random" },
        ease: "sine.out",
      });

      /* CHERRY BLOSSOMS */
      gsap.to(".blossom", {
        y: "110vh",
        x: () => gsap.utils.random(-80, 80),
        rotation: () => gsap.utils.random(-180, 180),
        duration: () => gsap.utils.random(10, 18),
        repeat: -1,
        ease: "none",
        stagger: {
          each: 0.4,
          from: "random",
        },
      });

      /* LETTER TEXT */
      const letter = document.querySelector(".letter-text");
      if (letter && !letter.dataset.split) {
        letter.dataset.split = true;
        const chars = letter.innerText.split("");
        letter.innerHTML = chars.map((c) => `<span>${c}</span>`).join("");

        gsap.fromTo(
          ".letter-text span",
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.025,
            scrollTrigger: {
              trigger: ".letter",
              start: "top 70%",
              end: "bottom 40%",
              scrub: true,
            },
          }
        );
      }

      /* MEMORY BLOCKS */
      gsap.utils.toArray(".memory-block").forEach((block) => {
        const img = block.querySelector("img");
        const text = block.querySelector("p");

        gsap.fromTo(
          img,
          { y: 120, scale: 0.9, opacity: 0 },
          {
            y: -30,
            scale: 1,
            opacity: 1,
            scrollTrigger: {
              trigger: block,
              start: "top 90%",
              end: "bottom 60%",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          text,
          { y: 60, opacity: 0 },
          {
            y: -20,
            opacity: 1,
            scrollTrigger: {
              trigger: block,
              start: "top 85%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: container, dependencies: [access] }
  );

  const toggleMusic = () => {
    if (!audioRef.current) return;
    playing ? audioRef.current.pause() : audioRef.current.play();
    setPlaying(!playing);
  };

  /* PASSWORD SCREEN */
  if (!access) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-leanear-to-br from-pink-600 to-pink-400 text-white text-center px-6">
        <h1 className="text-4xl font-bold mb-4">For Mistu Only 💖</h1>
        <p className="opacity-90 mb-8">A small key for a very special heart</p>
        <input
          type="password"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter the secret"
          className="px-6 py-3 rounded-full text-pink-600 text-center mb-4"
        />
        <button
          onClick={() => input === PASSWORD && setAccess(true)}
          className="bg-white text-pink-600 px-8 py-3 rounded-full font-semibold shadow-xl"
        >
          Enter 💗
        </button>
      </div>
    );
  }

  return (
    <main
      ref={container}
      className="relative overflow-hidden bg-linear-to-br from-[#FF2F92] via-pink-500 to-pink-300 text-white"
    >
      {/* FILM GRAIN */}
      <div className="pointer-events-none fixed inset-0 opacity-[0.08] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      {/* MUSIC */}
      <audio ref={audioRef} loop>
        <source src="/music/music.mp3" type="audio/mp3" />
      </audio>

      <button
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 bg-white text-pink-600 px-4 py-2 rounded-full text-sm shadow-lg"
      >
        {playing ? "Pause ⏸" : "Play 🎵"}
      </button>

      {/* 🌸 CHERRY BLOSSOMS */}
      <div className="pointer-events-none fixed inset-0 z-10">
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="blossom absolute top-[-10%] text-pink-200 opacity-70 text-2xl"
            style={{ left: `${Math.random() * 100}%` }}
          >
            🌸
          </span>
        ))}
      </div>

      {/* 💗 HEARTS */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {[...Array(14)].map((_, i) => (
          <span
            key={i}
            className="heart absolute bottom-0 text-pink-100 opacity-40 text-xl"
            style={{ left: `${Math.random() * 100}%` }}
          >
            ♥
          </span>
        ))}
      </div>

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative z-20">
        <h1 className="hero text-4xl md:text-6xl font-bold">
          Sampreeti <br />
          <span className="text-pink-200">my Mistu</span>
        </h1>
        <p className="hero mt-6 text-xl md:text-2xl max-w-xl">
          Two months with you — and my heart already knows.
        </p>
        <p className="hero mt-4 italic text-pink-100">
          I love you my kuchupuchupookiepie
        </p>
      </section>

      {/* LETTER */}
      <section className="letter py-36 px-6 bg-white/10 backdrop-blur-xl relative z-20">
        <p className="letter-text max-w-3xl mx-auto text-xl md:text-2xl text-center leading-relaxed">
          Mistu, even when the world feels cruel, when your thoughts feel messy
          and unspoken — you never have to carry them alone.
          <br />
          <br />I am here. I will listen. I will stay.
        </p>
      </section>

      {/* MEMORIES */}
      <section className="py-40 px-6 max-w-6xl mx-auto space-y-44 relative z-20">
        {[
          "Some moments quietly become forever.",
          "With you, time slows down.",
          "Your smile feels like comfort.",
          "Even ordinary days glow.",
          "I find pieces of home in you.",
          "Laughter looks good on us.",
          "Every memory feels soft.",
          "And I’d still choose you.",
        ].map((text, i) => (
          <div
            key={i}
            className="memory-block grid md:grid-cols-2 gap-16 items-center"
          >
            <img
              src={`/images/us${i + 1}.jpeg`}
              className="rounded-4xl shadow-2xl w-full object-cover"
            />
            <p className="text-xl md:text-2xl leading-relaxed text-pink-100">
              {text}
            </p>
          </div>
        ))}
      </section>

      {/* END */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative z-20">
        <h2 className="text-4xl font-bold mb-6">You are safe here.</h2>
        <p className="text-xl md:text-2xl max-w-xl">
          Whenever life feels heavy — come back to this place. Come back to me.
        </p>
        <p className="mt-10 italic text-pink-200">— Yours ❤️</p>
      </section>
    </main>
  );
}
