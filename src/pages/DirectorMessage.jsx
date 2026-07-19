import React, { useEffect, useRef, useState } from "react";
import { Quote, Sparkles, HeartHandshake, Gem, Flower2 } from "lucide-react";
import BottomCTA from "../components/layout/BottomCTA";
import Director from "../assets/directors-message/director.webp";

function useDrawOnView(threshold = 0.35) {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, drawn];
}

function MehndiThread({
  variant = "wave",
  className = "",
  tone = "text-parlor-gold",
}) {
  const [ref, drawn] = useDrawOnView();

  const paths = {
    wave: "M4 40 C 60 4, 120 4, 160 40 C 190 68, 240 68, 270 38 C 292 16, 330 16, 356 40",
    coil: "M6 20 C 40 20, 40 60, 74 60 C 108 60, 108 20, 142 20 C 176 20, 176 60, 210 60 C 244 60, 244 20, 278 20",
    drop: "M4 8 C 30 8, 40 30, 30 46 C 20 62, -2 58, 4 40 C 8 30, 20 26, 28 34 M60 32 Q 160 4 260 32 T 356 32",
  };

  return (
    <svg
      ref={ref}
      viewBox="0 0 360 80"
      fill="none"
      className={`${className} ${tone}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d={paths[variant]}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        pathLength="1"
        style={{
          strokeDasharray: 1,
          strokeDashoffset: drawn ? 0 : 1,
          transition: "stroke-dashoffset 1.4s cubic-bezier(0.65, 0, 0.35, 1)",
        }}
      />
      <circle
        cx="356"
        cy={variant === "coil" ? 20 : variant === "drop" ? 32 : 40}
        r="2.5"
        fill="currentColor"
        style={{ opacity: drawn ? 1 : 0, transition: "opacity 0.3s ease 1.2s" }}
      />
    </svg>
  );
}

const PRINCIPLES = [
  {
    icon: Flower2,
    title: "Authenticity",
    desc: "We celebrate your natural features and work to enhance what makes you uniquely you.",
  },
  {
    icon: Gem,
    title: "Excellence",
    desc: "We never compromise on the quality of our products or the continuous education of our staff.",
  },
  {
    icon: HeartHandshake,
    title: "Compassion",
    desc: "Every interaction is handled with kindness, patience, and complete discretion.",
  },
];

export default function DirectorMessage() {
  return (
    <div className="fade-in pt-[88px]">
      {/* 1. Page Header */}
      <section className="bg-parlor-burgundy py-32 text-center">
        <div className="container mx-auto px-4 max-w-4xl slide-up">
          <h1 className="text-5xl font-serif text-white mb-6">
            Director's Message
          </h1>
          <p className="text-parlor-gold/80 text-lg">
            A personal note from our founder.
          </p>
        </div>
      </section>

      {/* 2. Portrait & Welcome */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5 relative">
              <div className="aspect-[3/4] rounded-tr-[100px] rounded-bl-[100px] overflow-hidden shadow-2xl">
                <img
                  src={Director}
                  alt="Mayra Kapoor, Founder and Creative Director of Shyvora"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-parlor-gold/20 rounded-full -z-10" />
            </div>
            <div className="md:col-span-7 md:pl-10">
              <Quote className="w-12 h-12 text-parlor-burgundy mb-3 opacity-50" />
              <h2 className="text-xl font-serif text-gray-900 mb-3 leading-tight">
                "Beauty is an expression of self-love. It is our privilege to
                help you express it."
              </h2>
              <p className="text-xl text-parlor-burgundy font-medium">
                Mayra Kapoor
              </p>
              <p className="text-gray-500 mb-8">
                Founder &amp; Creative Director
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Journey */}
      <section className="py-24 bg-parlor-offwhite">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-gray-600 text-lg leading-relaxed space-y-6">
            <p className="first-letter:font-serif first-letter:text-6xl first-letter:text-parlor-burgundy first-letter:mr-3 first-letter:float-left first-letter:leading-[0.85]">
              Welcome to Shyvora. When I first opened our doors over a decade
              ago, my goal was entirely centered around a single concept:
              creating a haven where the chaos of the outside world melted away
              the moment you stepped inside.
            </p>
            <p>
              I had spent years traveling, learning from the master
              aestheticians of Paris, Tokyo, and New York. I realized that the
              best beauty treatments weren't just about the physical result;
              they were about how the client felt during and after the process.
              True luxury is feeling completely cared for.
            </p>
            <p>
              Every detail of our parlor — from the lighting to the scent in the
              air, from the plush chairs to the curated products — has been
              hand-selected by me to ensure your experience is nothing short of
              extraordinary.
            </p>
          </div>
        </div>
      </section>

      <div className="flex justify-center bg-white py-2">
        <MehndiThread
          variant="wave"
          tone="text-parlor-gold/50"
          className="w-44 h-9"
        />
      </div>

      {/* 4. Core Values — no numbering: these aren't steps, they're standing
          principles held at once, so the thread ties them together
          horizontally instead of ordering them. */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <span className="text-parlor-gold font-medium tracking-widest uppercase text-sm">
            What Guides Us
          </span>
          <h2 className="text-2xl md:text-4xl font-serif text-gray-900 mt-4 mb-16">
            The Principles We Stand By
          </h2>

          <div className="grid md:grid-cols-3 gap-x-12 gap-y-16 relative">
            <div className="hidden md:block absolute top-8 left-[16.5%] right-[16.5%] h-px bg-gradient-to-r from-parlor-gold/0 via-parlor-gold/30 to-parlor-gold/0" />

            {PRINCIPLES.map((p, idx) => (
              <div key={idx} className="relative">
                <div className="w-16 h-16 bg-parlor-blush rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 shadow-sm">
                  <p.icon
                    className="w-6 h-6 text-parlor-burgundy"
                    strokeWidth={1.75}
                  />
                </div>
                <h3 className="text-xl font-serif text-gray-900 mb-3">
                  {p.title}
                </h3>
                <p className="text-gray-600 leading-relaxed max-w-xs mx-auto">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Future Vision */}
      <section className="py-24 bg-parlor-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
          <MehndiThread
            variant="coil"
            tone="text-white"
            className="w-full h-full"
          />
        </div>
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <Sparkles className="w-10 h-10 text-parlor-gold mx-auto mb-6" />
          <h2 className="text-3xl font-serif mb-8">Looking Forward</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-0">
            As we step into the future, we remain dedicated to our core
            philosophy while embracing the latest sustainable, cruelty-free
            innovations in beauty tech. We are constantly evolving so that we
            can continue to offer you nothing but the best.
          </p>
        </div>
      </section>

      {/* 6. Signature */}
      <section className="py-16 bg-white text-center">
        <div className="container mx-auto px-4">
          <p className="text-gray-600 mb-6">With deepest gratitude,</p>
          <div className="font-signature text-5xl text-parlor-burgundy italic font-medium mb-4">
            Mayra
          </div>
          <MehndiThread
            variant="drop"
            tone="text-parlor-gold/60"
            className="w-24 h-8 mx-auto"
          />
        </div>
      </section>

      {/* 7. Bottom CTA Section */}
      <BottomCTA
        title="Book a Consultation"
        subtitle="Let our team help you realize your personal beauty goals."
        buttonText="Schedule Today"
      />
    </div>
  );
}
  