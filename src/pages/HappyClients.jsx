import React from 'react';
import { Star, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import BottomCTA from '../components/layout/BottomCTA';
import video1 from '../assets/videos/video1.webm';
import video2 from '../assets/videos/video2.webm';
import BridalMakeupImage from "../assets/home/bridal-makeup.webp";
import FaceCleansingImage from "../assets/home/face-cleansing.webp";
import BodyMassageImage from "../assets/home/body-massage.webp";
import HairWashingImage from "../assets/home/how-it-works/1.webp"
import WaxingImage from "../assets/home/how-it-works/2.webp"
import HairStylingImage from "../assets/home/hair-styling.webp"
import GlowImage from "../assets/home/glow.webp"

export default function HappyClients() {
  return (
    <div className="fade-in pt-[88px]">
      {/* 1. Page Header */}
      <section className="bg-parlor-blush py-20 text-center">
        <div className="container mx-auto px-4 max-w-4xl slide-up">
          <h1 className="text-5xl font-serif text-parlor-burgundy mb-6">Our Happy Clients</h1>
          <p className="text-gray-700 text-lg">Real stories, real results. See the Shyvora difference.</p>
        </div>
      </section>

      {/* 2. Video Testimonials (Mockup) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl font-serif text-center mb-16">Client Spotlight</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { src: video1, title: "Bridal Transformation" },
              { src: video2, title: "A Day of Ultimate Relaxation" }
            ].map((video, idx) => (
              <div key={idx} className="relative aspect-video rounded-2xl overflow-hidden group bg-gray-100 shadow-sm hover:shadow-xl transition-shadow">
                <video 
                  src={video.src} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors pointer-events-none"></div>
                <div className="absolute bottom-6 left-6 text-white pointer-events-none z-10">
                  <h3 className="text-xl font-medium drop-shadow-md text-white">{video.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Highlights */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl font-serif text-center mb-16">The Highlights of the Parlor</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Elegant Grid Layout */}
            <div className="relative group overflow-hidden rounded-xl aspect-square shadow-sm">
              <img src={HairStylingImage} alt="Gallery" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-medium tracking-widest uppercase">Hair Styling</span>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-xl aspect-square shadow-sm">
              <img src={FaceCleansingImage} alt="Gallery" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-medium tracking-widest uppercase">Facial Care</span>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-xl aspect-square shadow-sm">
              <img src={BodyMassageImage} alt="Gallery" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-medium tracking-widest uppercase">Massage</span>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-xl aspect-square shadow-sm hidden lg:block">
              <img src={BridalMakeupImage} alt="Gallery" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-medium tracking-widest uppercase">Bridal</span>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-xl aspect-[2/1] shadow-sm md:col-span-2">
              <img src={GlowImage} alt="Gallery" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-medium tracking-widest uppercase">Signature Glow</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Written Reviews */}
      <section className="py-24 bg-parlor-offwhite">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "Shyvora is my absolute favorite escape. The staff makes you feel like royalty.", name: "Megha Sharma", service: "Spa Day Package" },
              { text: "My skin has never looked so clear and radiant. The customized facial changed everything.", name: "Roohi Rawat", service: "Advanced Facial" },
              { text: "I trusted them with my wedding hair and makeup, and they exceeded all expectations.", name: "Priyanka Singhal", service: "Bridal Package" }
            ].map((review, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
                <div className="flex text-parlor-gold mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
                <div>
                  <p className="font-medium text-gray-900">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Client Perks / Membership */}
      <section className="py-20 bg-parlor-dark text-white text-center ml-2 mr-2 md:ml-20 md:mr-20 md:mb-20 lg:ml-20 lg:mr-20 lg:mb-20 mb-6 rounded-3xl">
        <div className="container mx-auto px-4 max-w-4xl">
          <HeartHandshake className="w-12 h-12 text-parlor-gold mx-auto mb-6" />
          <h2 className="text-3xl font-serif mb-6 text-parlor-gold">Join The Shyvora Family</h2>
          <p className="text-gray-400 mb-10 text-lg">
            Our most loyal clients enjoy exclusive benefits, priority booking, and complimentary add-ons with our VIP Membership program.
          </p>
          <Link to="/membership" className="text-parlor-gold font-medium hover:text-yellow-400 underline underline-offset-4 transition-colors">
            Learn more about memberships
          </Link>
        </div>
      </section>

      {/* 6. Instagram Feed (Mock)
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-2">Follow Our Journey</h2>
            <p className="text-gray-500">@Shyvora</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {[
              "1522337660859-02fbefca4702",
              "1560066984-138dadb4c035",
              "1570172619644-dfd03ed5d881",
              "1487412720507-e7ab37603c6f",
              "1544161515-4ab6ce6db874",
              "1595959183082-7b570b7e08e2"
            ].map((id, idx) => (
              <img 
                key={idx} 
                src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=300&q=80`} 
                alt={`Instagram post ${idx + 1}`} 
                className="w-full aspect-square object-cover hover:opacity-80 transition-opacity cursor-pointer"
              />
            ))}
          </div>
        </div>
      </section> */}

      {/* 7. Bottom CTA Section */}
      <BottomCTA 
        title="Ready for Your Glow Up?"
        subtitle="Experience the luxury and care that everyone is talking about."
        buttonText="Book Your Visit"
      />
    </div>
  );
}
