import { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Send, Download } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const details = detailsRef.current;
    const form = formRef.current;
    const image = imageRef.current;

    if (!section || !title || !details || !form || !image) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        title,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Details animation with stagger
      gsap.fromTo(
        details.children,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: details,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Form animation
      gsap.fromTo(
        form,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Image parallax
      gsap.fromTo(
        image,
        { y: 40 },
        {
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-[70] bg-[#F4F1EA] min-h-screen"
    >
      <div className="py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-start">
            {/* Left Column - Content */}
            <div ref={contentRef}>
              <h2
                ref={titleRef}
                className="heading-display text-[clamp(28px,8vw,64px)] text-[#0B0F17] mb-4 sm:mb-6"
              >
                Book your stay
              </h2>
              <p className="text-[#4A4A4A] text-base sm:text-lg mb-8 sm:mb-12 max-w-md">
                Reach us directly or send a request—we'll confirm within the hour.
              </p>

              {/* Contact Details */}
              <div ref={detailsRef} className="space-y-4 sm:space-y-6 mb-8 sm:mb-12">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0B0F17] flex items-center justify-center flex-shrink-0">
                    <MapPin size={16} className="text-[#D4A14C] sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <div>
                    <span className="text-micro text-[#6B6B6B] block mb-0.5 sm:mb-1">
                      ADDRESS
                    </span>
                    <p className="text-[#0B0F17] font-medium text-sm sm:text-base">
                      Makkah almukarama Road, Muqdisho
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0B0F17] flex items-center justify-center flex-shrink-0">
                    <Phone size={16} className="text-[#D4A14C] sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <div>
                    <span className="text-micro text-[#6B6B6B] block mb-0.5 sm:mb-1">
                      PHONE
                    </span>
                    <p className="text-[#0B0F17] font-medium text-sm sm:text-base">
                      +252 61 7667792
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0B0F17] flex items-center justify-center flex-shrink-0">
                    <Mail size={16} className="text-[#D4A14C] sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <div>
                    <span className="text-micro text-[#6B6B6B] block mb-0.5 sm:mb-1">
                      EMAIL
                    </span>
                    <p className="text-[#0B0F17] font-medium text-sm sm:text-base">
                      hello@wardheere.hotel
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div>
                  <label className="text-micro text-[#6B6B6B] block mb-1.5 sm:mb-2">
                    NAME
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-white border border-[#E0DDD6] rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-[#0B0F17] placeholder:text-[#9B9B9B] focus:outline-none focus:border-[#D4A14C] focus:ring-1 focus:ring-[#D4A14C] transition-all text-sm sm:text-base"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label className="text-micro text-[#6B6B6B] block mb-1.5 sm:mb-2">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-white border border-[#E0DDD6] rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-[#0B0F17] placeholder:text-[#9B9B9B] focus:outline-none focus:border-[#D4A14C] focus:ring-1 focus:ring-[#D4A14C] transition-all text-sm sm:text-base"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="text-micro text-[#6B6B6B] block mb-1.5 sm:mb-2">
                    MESSAGE
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={4}
                    className="w-full bg-white border border-[#E0DDD6] rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-[#0B0F17] placeholder:text-[#9B9B9B] focus:outline-none focus:border-[#D4A14C] focus:ring-1 focus:ring-[#D4A14C] transition-all resize-none text-sm sm:text-base"
                    placeholder="Tell us about your stay..."
                    required
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
                  <button
                    type="submit"
                    className="btn-gold flex items-center justify-center gap-2 text-xs sm:text-sm py-3 sm:py-3.5"
                    disabled={isSubmitted}
                  >
                    {isSubmitted ? (
                      'Message Sent!'
                    ) : (
                      <>
                        <Send size={14} className="sm:w-4 sm:h-4" />
                        Send Inquiry
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    className="flex items-center justify-center gap-2 px-4 sm:px-6 py-3 border border-[#0B0F17] text-[#0B0F17] rounded-lg font-medium text-xs sm:text-sm uppercase tracking-wider hover:bg-[#0B0F17] hover:text-white transition-all"
                  >
                    <Download size={14} className="sm:w-4 sm:h-4" />
                    Download Fact Sheet
                  </button>
                </div>
              </form>
            </div>

            {/* Right Column - Image */}
            <div ref={imageRef} className="relative">
              <div className="relative rounded-[22px] overflow-hidden shadow-2xl">
                <img
                  src="/contact_detail.jpg"
                  alt="Wardheere Hotel Interior"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/30 to-transparent" />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-[#0B0F17] text-white p-6 rounded-2xl shadow-xl">
                <span className="text-micro text-[#D4A14C] block mb-1">
                  RATING
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold">4.7</span>
                  <span className="text-[#B8B2AA] text-sm">/ 5</span>
                </div>
                <p className="text-[#B8B2AA] text-sm mt-1">Based on 9 reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#0B0F17] py-10 sm:py-12 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6 sm:gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-[#F7F7F5] text-xl sm:text-2xl font-semibold mb-1 sm:mb-2">
                Wardheere
              </h3>
              <p className="text-[#B8B2AA] text-xs sm:text-sm">
                Boutique stays in the center of everything.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              <a href="#home" className="nav-link text-xs sm:text-sm">
                Home
              </a>
              <a href="#rooms" className="nav-link text-xs sm:text-sm">
                Rooms
              </a>
              <a href="#dining" className="nav-link text-xs sm:text-sm">
                Dining
              </a>
              <a href="#contact" className="nav-link text-xs sm:text-sm">
                Contact
              </a>
            </div>

            <div className="text-center lg:text-right">
              <p className="text-[#6B6B6B] text-xs sm:text-sm">
                © 2026 Wardheere Hotel. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
