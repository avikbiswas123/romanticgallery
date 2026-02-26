import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";

import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";
import img3 from "./assets/img3.jpeg";
import img4 from "./assets/img4.jpeg";
import img5 from "./assets/img5.jpeg";


export default function App() {
  const images = [img1, img2, img3, img4, img5];

  const containerRef = useRef(null);
  const noBtnRef = useRef(null);
  const noBtnRef2 = useRef(null);

  const [step, setStep] = useState(1);

  // Rotate Gallery
  useEffect(() => {
  gsap.to(containerRef.current, {
    rotateY: 360,
    duration: 30,
    repeat: -1,
    ease: "linear",
  });
}, []);

  // Make NO button run away
  const moveButton = (btnRef) => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;

    gsap.to(btnRef.current, {
      x,
      y,
      duration: 0.3,
    });
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-b from-pink-200 to-rose-300 overflow-hidden px-4">

      {/* 3D Gallery */}
      <div className="w-full h-[60vh] flex items-center justify-center bg-gradient-to-b from-pink-200 to-rose-300 overflow-hidden">

  <div
    className="w-full flex items-center justify-center h-full"
    style={{ perspective: "1500px" }}
  >
    <div
      ref={containerRef}
      className="relative h-full aspect-[3/4]"
      style={{ transformStyle: "preserve-3d" }}
    >
      {images.map((img, index) => (
        <div
          key={index}
          className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl"
          style={{
            transform: `rotateY(${index * 60}deg) translateZ(40vh)`,
          }}
        >
          <img
            src={img}
            alt={`memory-${index}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  </div>
</div>
  

      {/* POPUPS */}
      {step === 1 && (
        <div className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-xl text-center w-[90%] max-w-md transition-all duration-500">
          <h2 className="text-xl md:text-2xl font-semibold text-rose-600 mb-6">
            Please forgive me 🥺
          </h2>

          <div className="flex justify-center gap-6 relative">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-2 bg-rose-500 text-white rounded-full hover:scale-105 transition"
            >
              Yes
            </button>

            <button
              ref={noBtnRef}
              onMouseEnter={() => moveButton(noBtnRef)}
              className="px-6 py-2 bg-gray-400 text-white rounded-full absolute"
            >
              No
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-xl text-center w-[90%] max-w-md transition-all duration-500">
          <h2 className="text-xl md:text-2xl font-semibold text-rose-600 mb-6">
            Going out for a cup of tea? ☕
          </h2>

          <div className="flex justify-center gap-6 relative">
            <button
              onClick={() => setStep(3)}
              className="px-6 py-2 bg-rose-500 text-white rounded-full hover:scale-105 transition"
            >
              Yes
            </button>

            <button
              ref={noBtnRef2}
              onMouseEnter={() => moveButton(noBtnRef2)}
              className="px-6 py-2 bg-gray-400 text-white rounded-full absolute"
            >
              No
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white p-8 rounded-2xl shadow-2xl text-center w-[90%] max-w-md animate-fadeIn">
          <h2 className="text-2xl md:text-3xl font-bold text-rose-600 mb-4">
            I love you amar lokkhi ❤️
          </h2>
          <p className="text-gray-700">
            I know I am a little annoying sometimes, but I promise to always make you smile and be there for you always.I am always here for you, through thick and thin. I love you more than words can express, and I am so grateful to have you in my life.
          </p>
        </div>
      )}
    </div>
  );
}