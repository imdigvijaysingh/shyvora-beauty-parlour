import React, { useState } from 'react';
import { Button } from '../ui/Button';
import AppointmentModal from '../ui/AppointmentModal';

export default function BottomCTA({ title, subtitle, buttonText = "Book Appointment" }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="py-20 bg-parlor-blush relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-yellow-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 transform translate-x-1/3 translate-y-1/3"></div>
        
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif text-parlor-burgundy mb-6">
            {title}
          </h2>
          <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
          <Button size="lg" onClick={() => setIsModalOpen(true)} className="shadow-xl shadow-pink-200/50">
            {buttonText}
          </Button>
        </div>
      </section>

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
