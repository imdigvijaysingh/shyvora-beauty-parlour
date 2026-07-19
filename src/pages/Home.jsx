import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Star,
  Clock,
  ShieldCheck,
  Sparkles,
  Gem,
  Flower2,
  CalendarCheck,
  Wand2,
  PartyPopper,
  Cloud,
  Moon,
  Leaf,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import BottomCTA from "../components/layout/BottomCTA";
import { Button } from "../components/ui/Button";
import StatCounter from "../components/ui/StatCounter";
import HeroImg from "../assets/hero.webp";
import Image1 from "../assets/home/image-philosophy.webp";
import BridalMakeupImage from "../assets/home/bridal-makeup.webp";
import FaceCleansingImage from "../assets/home/face-cleansing.webp";
import BodyMassageImage from "../assets/home/body-massage.webp";
import HairWashingImage from "../assets/home/how-it-works/1.webp"
import WaxingImage from "../assets/home/how-it-works/2.webp"
import HairStylingImage from "../assets/home/hair-styling.webp"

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
        cx={variant === "drop" ? 356 : 356}
        cy={variant === "coil" ? 20 : variant === "drop" ? 32 : 40}
        r="2.5"
        fill="currentColor"
        style={{
          opacity: drawn ? 1 : 0,
          transition: "opacity 0.3s ease 1.2s",
        }}
      />
    </svg>
  );
}

const SERVICES = [
  {
    category: "Bridal",
    title: "Bridal Makeup",
    desc: "A complete hair, makeup and drape package built around your day, timed to the hour.",
    duration: "4–6 hrs",
    img: BridalMakeupImage,
  },
  {
    category: "Facial",
    title: "Deep Cleansing & Scrub",
    desc: "Deep cleansing is to remove the dead skin cells, while a scrub is used to exfoliate the skin, removing the dead skin cells",
    duration: "60 min",
    img: FaceCleansingImage,
  },
  {
    category: "Body",
    title: "Body Massage",
    desc: "Relax and rejuvenate with our body massage services, designed to melt away stress and leave you feeling refreshed.",
    duration: "75 min",
    img: BodyMassageImage,
  },
];

const JOURNEY = [
  {
    icon: CalendarCheck,
    label: "Consultation",
    desc: "We map your look against your outfit, venue light, and the hours you'll wear it — usually two to three weeks out.",
  },
  {
    icon: Wand2,
    label: "The Sitting",
    desc: "Hair, skin, and drape happen in one unhurried session, so nothing feels stitched together at the last minute.",
  },
  {
    icon: PartyPopper,
    label: "The Reveal",
    desc: "A final mirror check with your artist beside you, then touch-up kit in hand as you walk out the door.",
  },
];

function TrendingCard({ title, description, price, originalPrice, duration, discount, tag, image, imageAlt }) {
  return (
    <div className="min-w-[280px] md:min-w-[320px] bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex justify-between gap-4 snap-center hover:shadow-md transition-shadow">
      <div className="flex flex-col flex-1 justify-center">
        <h3 className="font-semibold text-gray-900 text-sm md:text-base leading-tight mb-1">{title}</h3>
        <p className="text-xs text-gray-500 mb-2">{description}</p>
        <div className="flex items-center gap-2 mt-auto">
          <span className="font-bold text-gray-900">{price}</span>
          {originalPrice && <span className="text-xs text-gray-400 line-through">{originalPrice}</span>}
          {duration && <span className="text-xs text-gray-500">{duration}</span>}
          {discount && <span className="text-xs font-semibold text-green-600">{discount}</span>}
        </div>
      </div>
      <div className="flex justify-center items-center shrink-0 pl-2">
        <div className="w-24 h-24 md:w-28 md:h-28 bg-gray-100 rounded-xl overflow-hidden relative">
           {tag && <span className="absolute top-0 left-0 bg-gray-600 text-white text-[8px] px-1 py-0.5 rounded-br-md z-10">{tag}</span>}
           <img src={image} alt={imageAlt} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}

function SectionDivider({ tone = "text-parlor-gold/50", variant = "wave" }) {
  return (
    <div className="flex justify-center py-3">
      <MehndiThread variant={variant} tone={tone} className="w-44 h-9" />
    </div>
  );
}

const TESTIMONIALS_DATA = [
  {
    quote: "I've never felt more beautiful. The team at Shyvora transformed not just my look, but my entire day. Absolute perfection from start to finish.",
    name: "Yashika Rathore",
    type: "Bridal Client",
    image: BridalMakeupImage,
  },
  {
    quote: "The HydraGlo facial is a game changer! My skin has never felt this hydrated and glowing. The staff is incredibly professional.",
    name: "Priya Sharma",
    type: "Skincare Client",
    image: FaceCleansingImage,
  },
  {
    quote: "Such a relaxing experience. The body massage melted all my stress away. I will definitely be returning next month.",
    name: "Anjali Gupta",
    type: "Spa Client",
    image: BodyMassageImage,
  },
];

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Salon for Women (Hair styling, cutting)");
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isTestimonialFading, setIsTestimonialFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTestimonialFading(true);
      setTimeout(() => {
        setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
        setIsTestimonialFading(false);
      }, 500); // 500ms fade duration
    }, 2500); // 2000ms visible + 500ms fading
    return () => clearInterval(interval);
  }, []);

  const openModal = (category) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  return (
    <div className="fade-in">
      {/* 1. Hero */}
      <section className="relative min-h-[55vh] md:min-h-screen flex items-center overflow-hidden bg-parlor-blush">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={HeroImg}
            alt="Interior of the Shyvora bridal atelier in Saharanpur"
            className="w-full h-full object-cover object-center opacity-95 animate-ken-burns origin-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent md:bg-gradient-to-r md:from-white md:via-white/60 md:to-transparent" />
        </div>

        <div className="absolute top-0 right-0 w-1/2 aspect-square bg-parlor-gold/20 rounded-full mix-blend-multiply filter blur-3xl -translate-y-1/2 translate-x-1/3" />

        <MehndiThread
          variant="wave"
          tone="text-parlor-burgundy/25"
          className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 w-[420px] h-24 z-10"
        />

        <div className="container mx-auto px-6 md:px-8 max-w-8xl relative z-10 slide-up flex flex-col items-start text-left">
          <div className="max-w-3xl pt-16 md:pt-10 lg:pt-10">
            <div className="flex items-center justify-start mb-4 md:mb-6">
              {/* <Flower2 className="w-4 h-4 text-parlor-burgundy" /> */}
              <span className="text-parlor-burgundy font-bold tracking-widest uppercase text-xs md:text-sm">
                Saharanpur's Bridal Atelier
              </span>
            </div>

            <h1 className="text-2xl md:text-6xl lg:text-7xl text-gray-900 font-serif mb-6 md:mb-4 leading-tight">
              Flawless Bridal <br />
              <span className="text-parlor-burgundy italic pr-1 md:pr-4">
                & Beauty
              </span> Makeovers
            </h1>

            <p className="hidden md:block text-gray-800 text-md md:text-xl mb-12 max-w-lg leading-relaxed font-medium">
              Step into Saharanpur's most trusted luxury destination. We
              specialize in stunning bridal transformations, expert hair
              styling, and radiant skin treatments.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 items-start md:items-center self-start w-full md:w-auto mt-16 md:mt-0">
              <Link
                to="/contact"
                className="w-auto"
              >
                <Button
                  size="lg"
                  className="w-auto h-9 px-5 md:h-14 md:px-8 rounded-full text-xs md:text-lg shadow-xl shadow-parlor-burgundy/40 hover:shadow-2xl hover:shadow-parlor-burgundy/60 hover:-translate-y-1 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-parlor-burgundy"
                >
                  Book Consultation
                </Button>
              </Link>
              <Link
                to="/about"
                className="hidden sm:block w-3/5 max-w-xs sm:max-w-none sm:w-auto"
              >
                {/* <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-12 md:h-14 rounded-full text-sm md:text-lg border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white hover:-translate-y-1 transition-all duration-300 bg-white/20 backdrop-blur-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
                >
                  Our Story
                </Button> */}
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-2 md:bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl z-20">
          <div className="bg-white/30 backdrop-blur-md border border-white/40 rounded-full ml-1 mr-1 py-2 px-4 md:px-8 flex justify-between items-center shadow-lg text-gray-900 font-medium text-xs md:text-sm">
            <div className="flex items-center gap-2"><Cloud className="w-3 h-3 md:w-5 md:h-5 lg:w-7 lg:h-7 text-gray-700"/> <span className="hidden sm:inline">Stress Relief</span><span className="sm:hidden">Relief</span></div>
            <div className="flex items-center gap-2"><Moon className="w-3 h-3 md:w-5 md:h-5 lg:w-7 lg:h-7 text-gray-700"/> <span className="hidden sm:inline">Better Sleep</span><span className="sm:hidden">Sleep</span></div>
            <div className="flex items-center gap-2"><Leaf className="w-3 h-3 md:w-5 md:h-5 lg:w-7 lg:h-7 text-gray-700"/> <span className="hidden sm:inline">Muscle Relaxation</span><span className="sm:hidden">Relaxation</span></div>
          </div>
        </div>
      </section>

      {/* Explore Our Categories */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-10 px-2 md:px-0">Explore Our Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 px-2 md:px-0">
            {/* Salon for Women */}
            <div className="flex flex-col items-center cursor-pointer group" onClick={() => openModal("Salon for Women (Hair styling, cutting)")}>
              <div className="w-full aspect-square bg-[#E8F3FA] rounded-3xl overflow-hidden mb-3 md:mb-4 shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
                 <img src={HairStylingImage} alt="Salon for Women" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-[13px] md:text-base font-medium text-gray-900 text-center leading-snug group-hover:text-parlor-burgundy transition-colors">Salon for<br/>Women</h3>
            </div>
            {/* Spa for Women */}
            <div className="flex flex-col items-center cursor-pointer group" onClick={() => openModal("Spa for Women (Body massage, scrub)")}>
              <div className="w-full aspect-square bg-[#E8F3FA] rounded-3xl overflow-hidden mb-3 md:mb-4 shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
                 <img src={BodyMassageImage} alt="Spa for Women" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-[13px] md:text-base font-medium text-gray-900 text-center leading-snug group-hover:text-parlor-burgundy transition-colors">Spa for<br/>Women</h3>
            </div>
            {/* HydraGlo Facials */}
            <div className="flex flex-col items-center cursor-pointer group" onClick={() => openModal("HydraGlo Facials (Deep cleansing, peeling)")}>
              <div className="w-full aspect-square bg-[#E8F3FA] rounded-3xl overflow-hidden mb-3 md:mb-4 shadow-sm border border-gray-100 relative group-hover:shadow-md transition-shadow">
                 <span className="absolute top-3 right-0 bg-[#0099FF] text-white text-[10px] md:text-xs font-semibold px-2 py-1 rounded-l-md z-10 shadow-sm">Most Booked</span>
                 <img src={FaceCleansingImage} alt="HydraGlo Facials" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-[13px] md:text-base font-medium text-gray-900 text-center leading-snug group-hover:text-parlor-burgundy transition-colors">HydraGlo Facials</h3>
            </div>
            {/* Makeup & Styling */}
            <div className="flex flex-col items-center cursor-pointer group" onClick={() => openModal("Makeup & Styling (Bridal, party)")}>
              <div className="w-full aspect-square bg-[#E8F3FA] rounded-3xl overflow-hidden mb-3 md:mb-4 shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
                 <img src={BridalMakeupImage} alt="Makeup & Styling" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-[13px] md:text-base font-medium text-gray-900 text-center leading-snug group-hover:text-parlor-burgundy transition-colors">Makeup &<br/>Styling</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Near You */}
      <section className="py-6 md:py-10 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 px-2 md:px-0">Trending Near You</h2>

          {/* Trending Cards */}
          <div className="flex overflow-x-auto gap-4 md:gap-6 pb-6 pt-2 px-2 md:px-0 snap-x hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>

            {/* Card 1 */}
            <TrendingCard
              title="Stripless Rica Wax"
              description="Buttocks not included"
              price="₹803"
              duration="1hr"
              discount="46% Off"
              tag="Rica Wax"
              image={WaxingImage}
              imageAlt="Waxing"
            />

            {/* Card 2 */}
            <TrendingCard
              title="Full Arms, Underarms Wax"
              description="Korean BHA used for sensitive skin"
              price="₹849"
              originalPrice="₹1100"
              image={WaxingImage}
              imageAlt="Arms Wax"
            />
            
            {/* Card 3 */}
            <TrendingCard
              title="Deep Cleansing Facial"
              description="Includes blackhead removal"
              price="₹349"
              duration="45m"
              discount="20% Off"
              image={FaceCleansingImage}
              imageAlt="Facial"
            />

          </div>

          {/* Promotional Banners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-2 md:px-0 mt-4">
            <div className="bg-[#EBF3FC] rounded-2xl overflow-hidden relative min-h-[160px] md:min-h-[200px] flex items-center p-2 shadow-sm group cursor-pointer hover:shadow-md transition-all">
              <div className="relative z-10 max-w-[60%]">
                <p className="text-xs font-medium text-gray-600 mb-1">Have questions about</p>
                <h3 className="text-xl md:text-2xl font-bold text-[#0055A5] mb-4 leading-tight">HydraGlo<br/>Facial?</h3>
                <button className="bg-[#0055A5] hover:bg-[#004488] text-white text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-2 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                  Get Quick Answers
                </button>
              </div>
              <img src={FaceCleansingImage} alt="HydraGlo Facial" className="absolute right-0 top-0 h-full w-1/2 object-cover rounded-l-full mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-500" />
            </div>

            <div className="bg-[#FFF4E6] rounded-2xl overflow-hidden relative min-h-[160px] md:min-h-[200px] flex items-center p-2 shadow-sm group cursor-pointer hover:shadow-md transition-all">
              <div className="relative z-10 max-w-[60%]">
                <p className="text-[10px] font-bold text-[#B07030] bg-white/50 px-2 py-1 rounded-full inline-block mb-2 uppercase tracking-wide">Full Arms, Full Legs & Underarms</p>
                <h3 className="text-lg md:text-2xl font-bold text-[#804000] mb-2 leading-tight">Korean Waxing</h3>
                <p className="text-xs text-[#905010] font-medium flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" /> 4.8 Rating
                </p>
              </div>
              <img src={BodyMassageImage} alt="Korean Waxing" className="absolute right-0 top-0 h-full w-1/2 object-cover rounded-l-[100px] opacity-90 group-hover:scale-105 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Credential strip */}
      <section className="bg-white border-y border-gray-100">
        <div className="container mx-auto px-4 max-w-8xl">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-200">
            {[
              { icon: Star, value: "500+", label: "Happy Brides" },
              { icon: ShieldCheck, value: "10+", label: "Years Expert" },
              { icon: Gem, value: "20+", label: "Signature Treatments" },
              { icon: Sparkles, value: "4.9", label: "Average Rating" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center gap-2 py-8 px-4 text-center"
              >
                <stat.icon className="w-5 h-5 text-parlor-gold" />
                <span className="font-serif text-2xl md:text-3xl text-gray-900 flex items-center justify-center">
                  <StatCounter
                    end={stat.value.replace("+", "")}
                    suffix={stat.value.includes("+") ? "+" : ""}
                  />
                </span>
                <span className="text-xs uppercase tracking-widest text-gray-500">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Philosophy */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-parlor-gold/5 rounded-full mix-blend-multiply filter blur-3xl -translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="flex flex-col-reverse md:grid md:grid-cols-2 gap-16 items-center">
            <div className="relative mt-2 md:mt-0 px-4 md:px-0">
              <div className="aspect-[3/4] w-full rounded-tr-[5rem] rounded-bl-[5rem] overflow-hidden shadow-2xl relative z-10">
                <img
                  src={Image1}
                  alt="Therapist performing a facial treatment at Shyvora"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-4 left-4 w-4/5 aspect-[3/4] rounded-tr-[5rem] rounded-bl-[5rem] border border-parlor-gold/40 -z-10" />
              <MehndiThread
                variant="drop"
                tone="text-parlor-burgundy/40"
                className="absolute -bottom-6 left-8 w-32 h-10 -rotate-6 z-30"
              />
            </div>

            <div className="md:pl-10">
              <div className="flex items-center gap-4 mb-4">
                <span className="w-8 h-[1px] bg-parlor-gold" />
                <span className="text-parlor-gold font-medium tracking-widest uppercase text-sm">
                  Our Philosophy
                </span>
              </div>
              <h2 className="text-2xl md:text-5xl font-serif text-gray-900 mb-8 leading-tight">
                Artistry. Elegance.{" "}
                <span className="italic text-parlor-burgundy">Perfection.</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                At Shyvora, we believe that true beauty stems from inner
                wellness and confidence. Our bespoke treatments are designed not
                just to enhance your physical appearance, but to rejuvenate your
                spirit.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-10">
                Step into our sanctuary and let our expert artisans craft a
                personalized experience tailored exactly to your unique needs.
                We bring out the radiance that is already within you.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center justify-center w-auto h-12 px-8 bg-white border border-parlor-burgundy text-parlor-burgundy font-medium rounded-full hover:bg-parlor-burgundy hover:text-white transition-all duration-300 shadow-sm hover:shadow-md group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-parlor-burgundy"
              >
                Discover the Shyvora Way
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider variant="wave" />

      {/* 3. Signature Treatments */}
      <section className="py-20 bg-[#FAF9F6]">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
              Signature Treatments
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Indulge in our most requested services, meticulously curated by
              our master aestheticians.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <div
                key={idx}
                className="group flex flex-col bg-[#FDFBF7] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-parlor-gold/20 transition-all duration-500 border border-[#F0EBE1] hover:border-parlor-gold/50 hover:-translate-y-2 relative"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-parlor-gold via-yellow-200 to-parlor-gold opacity-0 group-hover:opacity-100 transition-opacity z-20" />

                <div className="aspect-[4/3] overflow-hidden relative shrink-0">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 z-20 text-[11px] uppercase tracking-widest text-parlor-gold bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm font-semibold">
                    {service.category}
                  </span>
                  <span className="absolute top-4 right-4 z-20 flex items-center gap-1 text-[11px] text-gray-800 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm font-semibold">
                    <Clock className="w-3 h-3 text-parlor-gold" />
                    {service.duration}
                  </span>
                </div>
                <div className="p-8 text-center bg-[#FDFBF7] relative z-20 flex-grow flex flex-col">
                  <h3 className="text-2xl font-serif text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-8 leading-relaxed">{service.desc}</p>
                  <Button
                    variant="outline"
                    className="w-full mt-auto border-[#E5DACE] text-pink-100 bg-parlor-burgundy hover:bg-parlor-gold hover:text-white hover:border-parlor-gold transition-colors duration-300 shadow-sm"
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Bridal Journey — a real sequence, so it earns numbered structure */}
      <section className="py-24 bg-parlor-burgundy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
          <MehndiThread
            variant="coil"
            tone="text-white"
            className="w-full h-full"
          />
        </div>

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="text-center mb-20">
            <span className="text-parlor-gold font-medium tracking-widest uppercase text-sm">
              How It Works
            </span>
            <h2 className="text-4xl font-serif text-white mt-4 mb-6">
              Your Day, in Three Sittings
            </h2>
            <p className="text-white/70 text-lg max-w-xl mx-auto">
              Bridal prep isn't one appointment — it's a small arc. Here's how
              we walk it with you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* connecting thread, desktop only */}
            <div className="hidden md:block absolute top-8 left-[16.5%] right-[16.5%] h-px bg-gradient-to-r from-parlor-gold/0 via-parlor-gold/40 to-parlor-gold/0" />

            {JOURNEY.map((step, idx) => (
              <div key={idx} className="relative text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-white/10 border border-parlor-gold/30 flex items-center justify-center mb-6 relative z-10 shadow-inner">
                  <step.icon className="text-parlor-gold w-6 h-6" />
                </div>
                <span className="text-xs uppercase tracking-widest text-parlor-gold/80 mb-2 block">
                  Sitting {idx + 1}
                </span>
                <h3 className="font-serif text-2xl text-white mb-3">
                  {step.label}
                </h3>
                <p className="text-white/70 leading-relaxed max-w-xs mx-auto">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-20">
            <img
              src={HairWashingImage}
              alt="Client receiving a hair wash"
              className="rounded-xl w-full h-74 object-cover"
            />
            <img
              src={WaxingImage}
              alt="Clean and less painful waxing"
              className="rounded-xl w-full h-74 object-cover md:mt-8"
            />
          </div>
        </div>
      </section>

      {/* 5. Gallery / Happy Clients */}
      <section className="py-16 px-2 bg-white">
        <div className="container mx-auto px-4 mb-10 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900">
            Happy Clients
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            {
              src: BodyMassageImage,
              alt: "Client during a spa treatment",
              lift: false,
            },
            {
              src: BridalMakeupImage,
              alt: "Bride after her makeover",
              lift: true,
            },
            {
              src: HairStylingImage,
              alt: "Client having hair styled",
              lift: false,
            },
            {
              src: FaceCleansingImage,
              alt: "Client enjoying a facial",
              lift: true,
            },
          ].map((img, idx) => (
            <img
              key={idx}
              src={img.src}
              alt={img.alt}
              className={`w-full h-56 md:h-72 object-cover hover:opacity-90 transition-opacity rounded-lg ${
                img.lift ? "md:mt-10" : ""
              }`}
            />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/clients">
            <Button variant="outline">View more</Button>
          </Link>
        </div>
      </section>

      {/* 6. Testimonial */}
      <section className="py-10 bg-parlor-burgundy relative overflow-hidden text-white mx-4 md:mx-10 mb-16 rounded-[35px]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-parlor-gold/10 rounded-full mix-blend-screen filter blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full mix-blend-screen filter blur-2xl" />

        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <span className="text-parlor-gold font-medium tracking-widest uppercase text-sm">
            Testimonials
          </span>
          <MehndiThread
            variant="wave"
            tone="text-parlor-gold/70"
            className="w-32 h-9 mx-auto mt-6 mb-8"
          />
          <div className={`transition-opacity duration-500 ease-in-out ${isTestimonialFading ? 'opacity-0' : 'opacity-100'}`}>
            <h2 className="text-lg md:text-3xl lg:text-4xl font-serif text-white mb-12 leading-relaxed italic min-h-[120px] md:min-h-[160px] flex items-center justify-center">
              "{TESTIMONIALS_DATA[testimonialIndex].quote}"
            </h2>

            <div className="flex items-center justify-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 border-2 border-parlor-gold rounded-full scale-110" />
                <img
                  src={TESTIMONIALS_DATA[testimonialIndex].image}
                  alt={`Portrait of ${TESTIMONIALS_DATA[testimonialIndex].name}`}
                  className="w-16 h-16 rounded-full object-cover relative z-10"
                />
              </div>
              <div className="text-left">
                <h4 className="font-medium text-lg text-white">{TESTIMONIALS_DATA[testimonialIndex].name}</h4>
                <p className="text-sm text-parlor-gold/80">{TESTIMONIALS_DATA[testimonialIndex].type}</p>
              </div>
            </div>
          </div>

          <Link
            to="/clients"
            className="inline-block mt-14 text-parlor-gold font-medium hover:text-white transition-colors border-b border-parlor-gold/30 hover:border-white pb-1 tracking-wide uppercase text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-parlor-gold"
          >
            Read More Client Stories
          </Link>
        </div>
      </section>

      {/* 7. Bottom CTA */}
      <BottomCTA
        title="Ready to Transform?"
        subtitle="Book your appointment today and step into a world of elegance and self-care."
        buttonText="Reserve Your Time"
      />

      {/* Appointment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-md relative shadow-2xl">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-2xl font-serif text-gray-900 mb-2">Book Appointment</h3>
            <p className="text-gray-600 mb-6 text-sm">Please fill in your details and we will get back to you to confirm your slot.</p>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input type="text" required className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-parlor-gold focus:border-parlor-gold outline-none transition-all" placeholder="Enter your full name" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" required className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-parlor-gold focus:border-parlor-gold outline-none transition-all" placeholder="Enter your phone number" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
                <select 
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-parlor-gold focus:border-parlor-gold outline-none transition-all"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="Salon for Women (Hair styling, cutting)">Salon for Women (Hair styling, cutting)</option>
                  <option value="Spa for Women (Body massage, scrub)">Spa for Women (Body massage, scrub)</option>
                  <option value="HydraGlo Facials (Deep cleansing, peeling)">HydraGlo Facials (Deep cleansing, peeling)</option>
                  <option value="Makeup & Styling (Bridal, party)">Makeup & Styling (Bridal, party)</option>
                </select>
              </div>
              
              <Button type="submit" className="w-full mt-4 h-12 rounded-xl text-lg shadow-lg hover:shadow-xl transition-shadow">
                Confirm Booking
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
