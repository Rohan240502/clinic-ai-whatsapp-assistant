import { 
  Calendar, FileText, MessageCircle, Stethoscope, Clock, MapPin, 
  ShieldCheck, Users, Menu, X, Star, ChevronDown, Phone, Mail, 
  ChevronRight, ArrowRight, Quote, User, Sparkles
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';
import DoctorsSection from '@/components/DoctorsSection';
import LocationsSection from '@/components/LocationsSection';
import FaqSection from '@/components/FaqSection';

export default function Home() {
  const whatsappNumber = "919967569967";
  const getWaLink = (msg: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;

  return (
    <main className="flex min-h-screen flex-col relative text-[#111827] font-sans selection:bg-[#FFCCD5]">
      
      {/* 1. Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#FFF5F7]/90 backdrop-blur-md border-b border-[#F3F4F6] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white rounded-lg border border-[#F3F4F6]">
                <Sparkles className="w-8 h-8 text-[#FF4D6D]" />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#111827]">SkinCare Mumbai</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-sm font-medium text-[#6B7280] hover:text-[#FF2D55] transition-colors">Services</a>
              <a href="#doctors" className="text-sm font-medium text-[#6B7280] hover:text-[#FF2D55] transition-colors">Doctors</a>
              <a href="#contact" className="text-sm font-medium text-[#6B7280] hover:text-[#FF2D55] transition-colors">Contact</a>
              <Link 
                href="/dashboard" 
                className="text-sm font-medium text-[#FF2D55] hover:text-[#E11D48] border border-[#FFCCD5] bg-white px-5 py-2.5 rounded-lg transition-colors"
              >
                Staff Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-20">
        {/* 2. Hero Section */}
        <section className="relative bg-[#FFF5F7] text-[#111827] overflow-hidden border-b border-[#F3F4F6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-32 md:pb-32 flex flex-col-reverse md:flex-row items-center gap-12">
            
            {/* Left Content */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center justify-center space-x-2 px-4 py-2 bg-white border border-[#FBCFE8] rounded-full mb-8 shadow-sm">
                <div className="flex text-amber-500 text-sm">
                    <Star className="w-4 h-4 fill-current"/>
                    <Star className="w-4 h-4 fill-current"/>
                    <Star className="w-4 h-4 fill-current"/>
                    <Star className="w-4 h-4 fill-current"/>
                    <Star className="w-4 h-4 fill-current"/>
                </div>
                <span className="text-sm font-semibold text-[#111827]">4.8/5 Rating from 10,000+ Patients</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight text-[#111827]">
                Flawless skin <br className="hidden md:block"/>
                <span className="bg-gradient-to-r from-[#FF2D55] to-[#FF7A59] bg-clip-text text-transparent">starts on WhatsApp</span>
              </h1>
              
              <p className="text-xl text-[#6B7280] max-w-2xl mx-auto md:mx-0 leading-relaxed mb-10">
                Premium Dermatology Care. Skip the wait times. Book appointments, check symptoms, and upload reports instantly.
              </p>

              <div className="flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-4">
                <Link href={getWaLink("Hi, I want to book an appointment")} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-gradient-to-r from-[#FF2D55] to-[#FF7A59] rounded-xl hover:opacity-90 shadow-lg shadow-[#FF2D55]/30">
                  <MessageCircle className="w-6 h-6 mr-3" />
                  Chat on WhatsApp
                </Link>
                <Link href={getWaLink("Hi, I want to upload reports")} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-[#6B7280] transition-all duration-200 bg-white border border-[#E5E7EB] rounded-xl hover:bg-[#F9FAFB] shadow-sm">
                  <FileText className="w-6 h-6 mr-3 text-[#6B7280]" />
                  Upload Reports
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap justify-center md:justify-start gap-6 text-sm text-[#6B7280] font-medium">
                <span className="flex items-center"><ShieldCheck className="w-5 h-5 mr-2 text-[#FF4D6D]"/> 15+ Years Experience</span>
                <span className="flex items-center"><Users className="w-5 h-5 mr-2 text-[#FF4D6D]"/> 10k+ Patients Served</span>
                <span className="flex items-center"><Clock className="w-5 h-5 mr-2 text-[#FF4D6D]"/> 24/7 AI Assistant</span>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex-1 relative w-full max-w-md md:max-w-full mx-auto md:ml-auto">
              <div className="absolute top-8 -left-8 md:-left-12 bg-white p-4 rounded-2xl shadow-xl border border-[#FBCFE8] z-10 animate-bounce" style={{animationDuration: '3s'}}>
                 <div className="flex items-center space-x-3">
                   <div className="bg-[#FFF5F7] p-2 rounded-full"><ShieldCheck className="w-6 h-6 text-[#FF2D55]" /></div>
                   <div>
                     <p className="font-bold text-[#111827]">Verified</p>
                     <p className="text-xs text-[#6B7280]">Board Certified</p>
                   </div>
                 </div>
              </div>
              
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] md:aspect-square shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800" 
                  alt="Friendly Professional Doctor" 
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Services Section */}
        <section id="services" className="bg-[#FFFFFF] border-y border-[#F3F4F6] py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#111827]">Our Services</h2>
                <p className="text-lg text-[#6B7280]">Manage everything seamlessly via WhatsApp</p>
              </div>
            </FadeIn>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Calendar, title: "Instant Booking", desc: "Book or reschedule appointments 24/7 without calling.", msg: "Hi, I want to book an appointment" },
                { icon: FileText, title: "Report Analysis", desc: "Upload your lab reports and get an instant AI summary.", msg: "Hi, I want to upload a report" },
                { icon: Stethoscope, title: "Symptom Check", desc: "Describe your symptoms to know if you need an urgent visit.", msg: "Hi, I want a symptom consultation" }
              ].map((service, idx) => (
                <FadeIn key={idx} delay={idx * 150}>
                  <Link href={getWaLink(service.msg)} target="_blank" rel="noopener noreferrer" className="block group bg-[#FFFFFF] border border-[#F3F4F6] hover:border-[#FFCCD5] p-8 rounded-3xl hover:shadow-xl transition-all cursor-pointer h-full">
                    <service.icon className="w-12 h-12 text-[#FF4D6D] mb-6 group-hover:scale-110 transition-transform" />
                    <h3 className="text-2xl font-bold mb-4 text-[#111827]">{service.title}</h3>
                    <p className="text-[#6B7280] leading-relaxed mb-6">{service.desc}</p>
                    <div className="flex items-center text-[#FF2D55] font-bold">
                      Start on WhatsApp <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <DoctorsSection whatsappNumber={whatsappNumber} />

        {/* 6. Testimonials Section */}
        <section className="bg-[#FFFFFF] border-y border-[#F3F4F6] py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-[#111827]">Patient Stories</h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Priya Patel", review: "The WhatsApp booking was incredibly fast. Uploaded my reports before the visit, and Dr. Sharma already knew my history. Saved me an hour of waiting!" },
                { name: "Rahul Desai", review: "Their AI symptom checker told me my rash needed urgent attention. Booked a slot for the same day. Incredible technology and amazing clinic staff." },
                { name: "Anita Kapoor", review: "I love the automated medicine reminders on WhatsApp. The entire clinic experience is premium, from the front desk to the follow-up messages." }
              ].map((testimonial, idx) => (
                <FadeIn key={idx} delay={idx * 150}>
                  <div className="bg-[#FFFFFF] p-8 rounded-3xl border border-[#F3F4F6] hover:border-[#FFCCD5] shadow-sm relative h-full transition-colors">
                    <Quote className="w-10 h-10 text-[#FFCCD5] absolute top-6 right-6" />
                    <div className="flex text-[#FF7A59] mb-6">
                      <Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/>
                    </div>
                    <p className="text-[#6B7280] leading-relaxed mb-6 italic">"{testimonial.review}"</p>
                    <p className="font-bold text-[#111827]">— {testimonial.name}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Contact / Locations Section */}
        <LocationsSection />

        {/* 7. FAQ Section */}
        <FaqSection />

        {/* 8. Final CTA Section */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-r from-[#FF2D55] to-[#FF7A59]">
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <FadeIn direction="up">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-[#FFFFFF]">Ready for better skin?</h2>
              <p className="text-xl text-[#FFFFFF]/90 mb-10 font-medium">Book your slot now in less than 60 seconds.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href={getWaLink("Hi, I want to book an appointment")} target="_blank" rel="noopener noreferrer" className="px-8 py-4 text-lg font-bold text-[#FF2D55] bg-white hover:bg-[#FFF5F7] rounded-xl transition-colors shadow-xl">
                  Book on WhatsApp
                </Link>
                <Link href={getWaLink("Hi, I want to upload reports")} target="_blank" rel="noopener noreferrer" className="px-8 py-4 text-lg font-bold text-white bg-transparent border-2 border-white hover:bg-white/10 rounded-xl transition-colors">
                  Upload Reports
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      </div>

      {/* 9. Footer */}
      <footer className="bg-[#1F2937] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
             <div className="flex items-center space-x-2 mb-6">
              <Sparkles className="w-6 h-6 text-[#FF7A59]" />
              <span className="text-lg font-bold text-[#FFFFFF]">SkinCare Mumbai</span>
            </div>
            <p className="text-[#D1D5DB] max-w-sm mb-6 leading-relaxed">Advanced dermatology clinic bringing the future of patient care to WhatsApp.</p>
            <div className="text-[#6B7280] text-sm">© 2026 SkinCare Clinic. All rights reserved.</div>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-[#FFFFFF]">Links</h4>
            <ul className="space-y-3 text-[#D1D5DB] text-sm">
              <li><a href="#services" className="hover:text-[#FF7A59] transition-colors">Services</a></li>
              <li><a href="#doctors" className="hover:text-[#FF7A59] transition-colors">Our Doctors</a></li>
              <li><Link href="/dashboard" className="hover:text-[#FF7A59] transition-colors">Staff Portal</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-[#FFFFFF]">Legal</h4>
            <ul className="space-y-3 text-[#D1D5DB] text-sm">
              <li><a href="#" className="hover:text-[#FF7A59] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#FF7A59] transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </footer>

      {/* 10. Floating WhatsApp Button */}
      <Link 
        href={getWaLink("Hi, I want to book an appointment")}
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 p-4 bg-[#FF2D55] hover:bg-[#E11D48] text-[#FFFFFF] rounded-full shadow-2xl hover:scale-110 transition-transform cursor-pointer"
      >
        <MessageCircle className="w-8 h-8" />
      </Link>
    </main>
  );
}
