import React from "react";
import {
  Award,
  Users,
  Target,
  Heart,
  CheckCircle2,
  Flower2,
} from "lucide-react";
import BottomCTA from "../components/layout/BottomCTA";
import MehndiThread, { SectionDivider } from "../components/ui/MehndiThread";
import Image1 from "../assets/about-us/image1.webp";
import Team1 from "../assets/about-us/team1.webp";
import Team2 from "../assets/about-us/team2.webp";
import Team3 from "../assets/about-us/team3.webp";

const TEAM = [
  {
    name: "Mahima Sharma",
    role: "Master Colorist",
    img: Team1,
  },
  {
    name: "Ananya Chauhan",
    role: "Lead Stylist",
    img: Team2,
  },
  {
    name: "Shweta Rai",
    role: "Skin Specialist",
    img: Team3,
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Consultation",
    desc: "Understanding your unique needs and desires.",
  },
  {
    step: "02",
    title: "Preparation",
    desc: "Setting the stage with premium, gentle products.",
  },
  {
    step: "03",
    title: "Execution",
    desc: "Artistic application by our seasoned experts.",
  },
  {
    step: "04",
    title: "Reveal",
    desc: "The final touches and your beautiful transformation.",
  },
];

export default function About() {
  return (
    <div className="fade-in pt-[88px]">
      {/* 1. Page Header */}
      <section className="relative bg-parlor-burgundy py-12 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-parlor-gold/10 rounded-full mix-blend-multiply filter blur-3xl -translate-y-1/2"></div>
        <div className="container mx-auto px-4 max-w-4xl slide-up relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Flower2 className="w-4 h-4 text-parlor-gold" />
            <span className="text-parlor-gold font-bold tracking-widest uppercase text-sm">
              Since 2010
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-serif text-white mb-6">
            Our Story
          </h1>
          <p className="text-white text-lg">
            A legacy of beauty, built on passion and precision.
          </p>
          <MehndiThread
            variant="wave"
            tone="text-parlor-gold/40"
            className="w-40 h-10 mx-auto mt-8"
          />
        </div>
      </section>

      {/* 2. Our Origin */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-parlor-gold font-medium tracking-widest uppercase text-sm">
                  Our Origin
                </span>
              </div>
              <h2 className="text-4xl font-serif text-gray-900 mb-6">
                How It All Began
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Founded in 2010, Shyvora started with a simple vision: to create
                a sanctuary where beauty meets absolute relaxation. What began
                as a boutique salon has blossomed into the city's premier
                destination for luxury beauty treatments.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We believe that every individual possesses a unique radiance.
                Our mission has always been to provide the tools, expertise, and
                environment necessary to let that natural beauty shine through
                effortlessly.
              </p>
            </div>
            <div className="order-1 md:order-2 relative">
              <img
                src={Image1}
                alt="Shyvora salon interior, seating and treatment area"
                className="w-full rounded-2xl shadow-xl relative z-10"
              />
              <div className="absolute -inset-3 border border-parlor-gold/30 rounded-2xl -z-0 hidden md:block"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision — redesigned as one continuous thread instead of
          two stacked, disconnected quote blocks. The mission is where we
          stand; the vision is what we're reaching for — so a single line
          runs from one into the other, rather than two identical cards
          repeating the same icon-then-quote formula. */}
      <section className="py-28 bg-parlor-dark relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="grid md:grid-cols-[1fr_auto_1fr] gap-10 md:gap-0 items-center">
            {/* Mission — grounded, left, solid weight */}
            <div className="text-center md:text-right md:pr-10">
              <Target className="w-8 h-8 text-parlor-gold mx-auto md:ml-auto md:mr-0 mb-6 opacity-80" />
              <span className="text-parlor-gold/70 text-xs tracking-widest uppercase mb-3 block">
                Where We Stand
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-white mb-4 tracking-wide">
                Our Mission
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                To empower our clients through transformative beauty
                experiences, using the highest quality products and unparalleled
                professional expertise.
              </p>
            </div>

            {/* the connecting thread — vertical on desktop, horizontal on mobile */}
            <div className="hidden md:flex justify-center px-6">
              <MehndiThread
                variant="stem"
                tone="text-parlor-gold/50"
                className="w-10 h-40"
              />
            </div>
            <div className="flex md:hidden justify-center">
              <MehndiThread
                variant="drop"
                tone="text-parlor-gold/50"
                className="w-24 h-10 rotate-90"
              />
            </div>

            {/* Vision — aspirational, right, lighter weight, italic */}
            <div className="text-center md:text-left md:pl-10">
              <Heart className="w-8 h-8 text-parlor-gold mx-auto md:mr-auto md:ml-0 mb-6 opacity-80" />
              <span className="text-parlor-gold/70 text-xs tracking-widest uppercase mb-3 block">
                Where We're Reaching
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-white mb-4 tracking-wide italic">
                Our Vision
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed font-light italic">
                To be the globally recognized standard for luxury beauty and
                wellness, continuously innovating while remaining rooted in
                classic elegance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider tone="text-parlor-gold/30" />

      {/* 4. The Team */}
      <section className="py-20 bg-parlor-offwhite">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h2 className="text-4xl font-serif text-gray-900 mb-4">
            Meet the Artisans
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-16">
            The masterminds behind your perfect look.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {TEAM.map((staff, idx) => (
              <div key={idx} className="group">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 relative">
                  <img
                    src={staff.img}
                    alt={`${staff.name}, ${staff.role} at Shyvora`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-xl font-medium text-gray-900">
                  {staff.name}
                </h3>
                <p className="text-parlor-burgundy">{staff.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Process — numbering kept: this is a genuine ordered sequence */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="w-12 h-[1px] bg-parlor-gold"></span>
              <span className="text-parlor-gold font-medium tracking-widest uppercase text-sm">
                Start to Finish
              </span>
              <span className="w-12 h-[1px] bg-parlor-gold"></span>
            </div>
            <h2 className="text-4xl font-serif text-gray-900">
              The Shyvora Experience
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {PROCESS.map((item, idx) => (
              <div
                key={idx}
                className="relative p-6 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-parlor-gold/40 transition-all"
              >
                <span className="absolute -top-6 left-6 text-5xl font-serif text-parlor-blush font-bold z-0">
                  {item.step}
                </span>
                <div className="relative z-10 pt-4">
                  <h4 className="text-xl font-medium text-gray-900 mb-3">
                    {item.title}
                  </h4>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
                {idx < PROCESS.length - 1 && (
                  <span className="hidden md:block absolute top-1/2 -right-4 w-8 h-[1px] bg-parlor-gold/40"></span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Awards & Recognition */}
      <section className="py-8 md:py-16 bg-pink-200 ml-2 mr-2 mb-10 md:mb-10 md:ml-20 md:mr-20 lg:mb-10 lg:ml-20 lg:mr-20 rounded-3xl">
        <div className="container mx-auto px-4 max-w-5xl flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-70">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-gray-800" />
            <span className="font-serif text-lg text-gray-800">
              Best Salon 2023
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-gray-800" />
            <span className="font-serif text-lg text-gray-800">
              Top Rated Spa
            </span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-gray-800" />
            <span className="font-serif text-lg text-gray-800">
              Premium Certified
            </span>
          </div>
        </div>
      </section>

      {/* 7. Bottom CTA */}
      <BottomCTA
        title="Experience the Magic"
        subtitle="Join the thousands of happy clients who have discovered their best selves at Shyvora."
        buttonText="Begin Your Journey"
      />
    </div>
  );
}
