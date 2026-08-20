"use client";

import Header from "../../component/layout/head";
import Footer from "../../component/layout/footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState, FormEvent } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col font-sans text-neutral-900">
      <Header />
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest text-[#9C7A4F] uppercase">
              Get In Touch
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-neutral-900 mt-2">
              Contact Us
            </h1>
            <p className="mt-4 text-base text-neutral-600 max-w-lg mx-auto">
              Have a question or need assistance? Reach out to us directly through email or phone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Details Card */}
            <div className="bg-white rounded-2xl p-8 border border-neutral-200/70 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold font-serif text-neutral-900 mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#9C7A4F]/10 rounded-xl text-[#9C7A4F] shrink-0">
                      <Mail size={22} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider">
                        Email Address
                      </p>
                      <a
                        href="mailto:xintrallaba@gmail.com"
                        className="text-base font-semibold text-neutral-900 hover:text-[#9C7A4F] transition-colors"
                      >
                        xintrallaba@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#9C7A4F]/10 rounded-xl text-[#9C7A4F] shrink-0">
                      <Phone size={22} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider">
                        Phone / WhatsApp
                      </p>
                      <a
                        href="tel:+923120031236"
                        className="text-base font-semibold text-neutral-900 hover:text-[#9C7A4F] transition-colors"
                      >
                        +92 312 0031236
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#9C7A4F]/10 rounded-xl text-[#9C7A4F] shrink-0">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider">
                        Location
                      </p>
                      <p className="text-base font-semibold text-neutral-900">
                        221B Baker Street, London
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-100">
                <p className="text-sm text-neutral-500">
                  We are available for inquiries. Send us a message and we will respond as soon as possible.
                </p>
              </div>
            </div>

            {/* Quick Message Form */}
            <div className="bg-white rounded-2xl p-8 border border-neutral-200/70 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
              <h2 className="text-xl font-bold font-serif text-neutral-900 mb-6">
                Send a Message
              </h2>

              {submitted ? (
                <div className="bg-green-50 text-green-800 p-6 rounded-xl text-center">
                  <h3 className="font-semibold text-lg mb-1">Thank You!</h3>
                  <p className="text-sm">Your message has been sent successfully. We will get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-600 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-[#9C7A4F]/30 focus:border-[#9C7A4F] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-[#9C7A4F]/30 focus:border-[#9C7A4F] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600 mb-1">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Write your message here..."
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-[#9C7A4F]/30 focus:border-[#9C7A4F] text-sm resize-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#9C7A4F] hover:bg-[#8A6A41] text-white py-3 rounded-xl font-medium text-sm transition-colors"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
