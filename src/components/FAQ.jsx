import React, { useState, useEffect, useRef } from 'react';
import { Plus, Minus, HelpCircle, ChevronRight } from 'lucide-react';

const FAQ = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const faqs = [
    {
      question: "What is a Gifty Card and how does it work?",
      answer: "A Gifty Card is a versatile gift card that you can use to surprise your loved ones! You can choose between a virtual card, which is delivered instantly via email, or a physical card, which is shipped to your address. You can load money onto your Gifty Card and gift it to anyone — they can use it to shop at partnered stores or online platforms that accept Gifty."
    },
    {
      question: "What are the limits for adding money to a Gifty Card?",
      answer: "You can load up to ₹10,000 on a single Gifty Card. For virtual cards, the minimum balance required is ₹100. For physical cards, the minimum balance required is ₹500."
    },
    {
      question: "Is there any additional cost for a physical Gifty Card?",
      answer: "Yes, there's a ₹100 additional charge for physical cards to cover printing and delivery costs. Virtual cards are completely digital and do not include this charge."
    },
    {
      question: "How many Gifty Cards can I purchase in a month?",
      answer: "You can buy up to 50 Gifty Cards per month. This limit applies across both virtual and physical cards to ensure fair usage and availability for all customers."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="relative bg-gradient-to-b from-white via-purple-50/20 to-white py-16 md:py-24 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#FFD08D]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#340E3A]/5 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        
        {/* Floating Question Marks */}
        <div className="absolute top-32 right-[20%] animate-float opacity-20">
          <HelpCircle className="w-16 h-16 text-[#340E3A]" />
        </div>
        <div className="absolute bottom-40 left-[15%] animate-float animation-delay-1000 opacity-20">
          <HelpCircle className="w-12 h-12 text-[#FFD08D]" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Side - Title & CTA */}
          <div className={`lg:col-span-4 transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
            <div className="lg:sticky lg:top-32 space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-[#340E3A]/5 rounded-full px-5 py-2">
                <HelpCircle className="w-5 h-5 text-[#340E3A]" />
                <span className="text-[#340E3A] font-semibold text-sm tracking-wide">HELP CENTER</span>
              </div>

              {/* Title */}
              <div className="space-y-4">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#340E3A] leading-tight">
                  FAQ
                </h2>
                <p className="text-lg text-gray-600">
                  Find answers to commonly asked questions about Gifty Cards
                </p>
              </div>

              {/* Get Help Button */}
              <button className="group relative w-full sm:w-auto bg-transparent border-2 border-[#340E3A] text-[#340E3A] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#340E3A] hover:text-white transition-all duration-300 transform hover:scale-105 shadow-lg overflow-hidden">
                <span className="relative z-10 flex items-center justify-center">
                  Get Help
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>

              {/* Decorative Element */}
              <div className="hidden lg:block">
                <div className="w-full h-1 bg-gradient-to-r from-[#340E3A] via-[#FFD08D] to-transparent rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Right Side - FAQ Items */}
          <div className={`lg:col-span-8 space-y-4 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl border-2 border-gray-100 hover:border-[#FFD08D]/50 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left transition-all duration-300"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    {/* Circle Icon */}
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      openIndex === index 
                        ? 'bg-[#340E3A] scale-110' 
                        : 'bg-[#340E3A]/10 group-hover:bg-[#FFD08D]/30'
                    }`}>
                      {openIndex === index ? (
                        <Minus className="w-6 h-6 text-white" />
                      ) : (
                        <Plus className="w-6 h-6 text-[#340E3A]" />
                      )}
                    </div>
                    
                    {/* Question Text */}
                    <h3 className={`text-lg sm:text-xl font-bold transition-colors duration-300 ${
                      openIndex === index ? 'text-[#340E3A]' : 'text-gray-800 group-hover:text-[#340E3A]'
                    }`}>
                      {faq.question}
                    </h3>
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    openIndex === index
                      ? 'max-h-96 opacity-100'
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0">
                    <div className="pl-16 border-l-4 border-[#FFD08D] ml-6">
                      <p className="text-gray-600 leading-relaxed text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Border Animation */}
                <div className={`h-1 bg-gradient-to-r from-[#340E3A] to-[#FFD08D] transform origin-left transition-transform duration-500 ${
                  openIndex === index ? 'scale-x-100' : 'scale-x-0'
                }`}></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className={`mt-16 text-center transform transition-all duration-1000 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-gradient-to-br from-[#340E3A] to-[#4a1552] rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle, #FFD08D 1px, transparent 1px)`,
                backgroundSize: '30px 30px'
              }}></div>
            </div>

            <div className="relative z-10 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Still have questions?
              </h3>
              <p className="text-white/80 text-lg max-w-2xl mx-auto">
                Can't find the answer you're looking for? Our support team is here to help you.
              </p>
              <button className="group relative bg-[#FFD08D] text-[#340E3A] px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl overflow-hidden mt-6">
                <span className="relative z-10 flex items-center justify-center">
                  Contact Support
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
};

export default FAQ;