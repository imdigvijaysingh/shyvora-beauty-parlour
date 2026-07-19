import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '../components/ui/Button';
import BottomCTA from '../components/layout/BottomCTA';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', time: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', time: '', service: '', message: '' });
    }, 3000);
  };

  return (
    <div className="fade-in pt-[88px]">
      {/* 1. Page Header */}
      <section className="bg-parlor-burgundy py-20 text-center">
        <div className="container mx-auto px-4 max-w-4xl slide-up">
          <h1 className="text-5xl font-serif text-white mb-6">Contact Us</h1>
          <p className="text-pink-100 text-lg">We'd love to hear from you. Reach out to schedule a consultation.</p>
        </div>
      </section>

      {/* 2. Contact Information Cards */}
      <section className="py-24 bg-white relative z-10 -mt-10">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-xl text-center">
              <div className="w-16 h-16 bg-parlor-blush rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="text-parlor-burgundy w-8 h-8" />
              </div>
              <h3 className="text-xl font-medium mb-3">Location</h3>
              <p className="text-gray-600">123 Elegance Boulevard,<br/>Fashion District, NY 10001</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl text-center transform md:-translate-y-4">
              <div className="w-16 h-16 bg-parlor-blush rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="text-parlor-burgundy w-8 h-8" />
              </div>
              <h3 className="text-xl font-medium mb-3">Phone</h3>
              <p className="text-gray-600 mb-2">+1 (555) 123-4567</p>
              <p className="text-sm text-gray-500">Mon - Sat, 9am - 8pm</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl text-center">
              <div className="w-16 h-16 bg-parlor-blush rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="text-parlor-burgundy w-8 h-8" />
              </div>
              <h3 className="text-xl font-medium mb-3">Email</h3>
              <p className="text-gray-600">hello@shyvora.com</p>
              <p className="text-gray-600">bookings@shyvora.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Direct Appointment Form */}
      <section className="py-24 bg-parlor-offwhite">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-3xl font-serif text-center mb-8">Direct Booking</h2>
            
            {submitted ? (
              <div className="text-center py-16 fade-in">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-medium text-gray-900 mb-4">Request Sent Successfully!</h3>
                <p className="text-gray-600">Thank you for choosing Shyvora. Our team will contact you shortly to confirm your preferred time.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input 
                      type="text" required 
                      className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-parlor-burgundy focus:ring-2 focus:ring-parlor-blush outline-none transition-all"
                      placeholder="Jane Doe"
                      value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" required 
                      className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-parlor-burgundy focus:ring-2 focus:ring-parlor-blush outline-none transition-all"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Timing</label>
                    <select 
                      required 
                      className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-parlor-burgundy focus:ring-2 focus:ring-parlor-blush outline-none transition-all"
                      value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})}
                    >
                      <option value="" disabled>Select a time slot</option>
                      <option value="Morning">Morning (9AM - 12PM)</option>
                      <option value="Afternoon">Afternoon (12PM - 4PM)</option>
                      <option value="Evening">Evening (4PM - 8PM)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Service of Interest</label>
                    <select 
                      required 
                      className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-parlor-burgundy focus:ring-2 focus:ring-parlor-blush outline-none transition-all"
                      value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})}
                    >
                      <option value="" disabled>Select a service</option>
                      <option value="Hair Styling">Hair Styling & Color</option>
                      <option value="Facial">Skin & Facial Treatments</option>
                      <option value="Massage">Relaxation Massage</option>
                      <option value="Bridal">Bridal Package</option>
                      <option value="Other">Other / Consultation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes (Optional)</label>
                  <textarea 
                    rows={4}
                    className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-parlor-burgundy focus:ring-2 focus:ring-parlor-blush outline-none transition-all"
                    placeholder="Any specific requests or conditions we should know about?"
                    value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <Button type="submit" size="lg" className="w-full text-lg h-14">
                  Request Appointment
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4. Business Hours */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Clock className="w-12 h-12 text-parlor-gold mx-auto mb-6" />
          <h2 className="text-3xl font-serif mb-10">Opening Hours</h2>
          <div className="max-w-md mx-auto space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600 font-medium">Monday - Friday</span>
              <span className="text-gray-900">9:00 AM - 8:00 PM</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600 font-medium">Saturday</span>
              <span className="text-gray-900">9:00 AM - 6:00 PM</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-gray-600 font-medium">Sunday</span>
              <span className="text-parlor-burgundy font-medium">Closed</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Map */}
      <section className="h-[400px] bg-gray-200 relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.6175406798033!2d-73.98782352355448!3d40.74844443538466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9aeb1c6b5%3A0x35af10ce3c0c1c87!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1704260000000!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Shyvora Beauty Parlour Location"
          className="absolute inset-0"
        ></iframe>
      </section>

      {/* 6. FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-serif text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">Do I need an appointment?</h4>
              <p className="text-gray-600">While we accept walk-ins based on availability, we highly recommend booking an appointment in advance to secure your preferred time.</p>
            </div>
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">What is your cancellation policy?</h4>
              <p className="text-gray-600">We ask that you provide at least 24 hours notice for cancellations to avoid a 50% cancellation fee.</p>
            </div>
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">Do you offer parking?</h4>
              <p className="text-gray-600">Yes, complimentary valet parking is available for all our clients right in front of the parlor.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bottom CTA Section */}
      <BottomCTA 
        title="Can't find what you're looking for?"
        subtitle="Give us a call directly. Our concierge team is happy to assist you."
        buttonText="Call Now"
      />
    </div>
  );
}
