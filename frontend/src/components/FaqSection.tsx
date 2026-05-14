"use client";

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import FadeIn from './FadeIn';

const FAQS = [
  { q: "How do I book an appointment?", a: "Simply click on any 'Chat on WhatsApp' button on this site. Our AI bot will instantly show you available slots and confirm your booking within seconds." },
  { q: "Can I upload my previous reports?", a: "Yes, you can send pictures or PDFs of your reports directly on WhatsApp. Our system reads them instantly." },
  { q: "Is online consultation available?", a: "Yes, once you start the chat, select the 'Online Consultation' option from the menu." },
  { q: "Do you accept insurance?", a: "We provide all necessary receipts and documents required for you to claim reimbursement from your insurance provider." }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="bg-[#FFFFFF] py-24 border-t border-[#F3F4F6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <h2 className="text-3xl font-bold mb-12 text-center text-[#111827]">Frequently Asked Questions</h2>
        </FadeIn>
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <FadeIn key={idx} delay={idx * 100}>
                <div 
                  className={`bg-[#FFFFFF] border rounded-2xl shadow-sm transition-all duration-300 overflow-hidden ${
                    isOpen ? 'border-[#FFCCD5] ring-4 ring-[#FFF5F7]' : 'border-[#F3F4F6] hover:border-[#FFCCD5]'
                  }`}
                >
                  <button 
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                  >
                    <h4 className={`font-bold text-lg transition-colors ${isOpen ? 'text-[#FF2D55]' : 'text-[#111827]'}`}>
                      {faq.q}
                    </h4>
                    <div className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#FF2D55]' : 'text-[#6B7280]'}`}>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>
                  
                  <div 
                    className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100 pb-6 px-6' : 'max-h-0 opacity-0 px-6'}`}
                  >
                    <p className="text-[#6B7280] leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
