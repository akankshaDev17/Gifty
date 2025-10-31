import React, { useState, useEffect, useRef } from 'react';
import { Star, Smartphone, Download, ChevronRight, Quote } from 'lucide-react';
import App1 from '../assets/App1.png';
import App2 from '../assets/App2.png';


const AppLink = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  return (
    <section ref={sectionRef} className="relative bg-gradient-to-br from-[#1a0a2e] via-[#340E3A] to-[#1a0a2e] py-16 md:py-24 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(#FFD08D 1px, transparent 1px), linear-gradient(90deg, #FFD08D 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#FFD08D]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#FFD08D]/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 right-[10%] animate-float">
          <Smartphone className="w-12 h-12 text-[#FFD08D]/30" />
        </div>
        <div className="absolute bottom-32 left-[15%] animate-float animation-delay-1000">
          <Download className="w-10 h-10 text-[#FFD08D]/20" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className={`space-y-8 transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
            {/* Top Accent Line */}
            <div className="w-20 h-1 bg-gradient-to-r from-[#FFD08D] to-transparent rounded-full animate-pulse"></div>
            
            {/* Tagline */}
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                Happiness,{' '}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-[#FFD08D] to-[#ffd08dcc] bg-clip-text text-transparent">
                    wrapped in a
                  </span>
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#FFD08D]/50 rounded-full"></span>
                </span>{' '}
                Gifty Card
              </h2>
              {/* <p className="text-xl sm:text-2xl text-[#FFD08D]/90 font-medium italic">
                "Happiness, wrapped in a Gifty Card."
              </p> */}
            </div>

            {/* Testimonial */}
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 group hover:bg-white/10 transition-all duration-300">
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#FFD08D] rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                <Quote className="w-6 h-6 text-[#340E3A]" />
              </div>
              
              <div className="space-y-4">
                <p className="text-white/90 text-base sm:text-lg leading-relaxed italic">
                  "Gifty makes gifting so simple and thoughtful. I just add money and send it — my friends love choosing what they want. It's quick, easy, and always the perfect gift!"
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div>
                    <p className="text-[#FFD08D] font-bold">by Amaira</p>
                  </div>
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="w-5 h-5 text-[#FFD08D] fill-[#FFD08D] animate-pulse"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Download Buttons */}
            <div className="space-y-4">
              <p className="text-white/80 text-sm font-semibold tracking-wide">DOWNLOAD THE APP</p>
              <div className="flex flex-col sm:flex-row gap-4">
                {/* App Store Button */}
                <a 
                  href="#" 
                  className="group flex items-center space-x-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 rounded-2xl px-6 py-4 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                >
                  <div className="w-12 h-12 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-10 h-10 text-white fill-current">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="text-white/70 text-xs">Download on the</p>
                    <p className="text-white font-bold text-lg">App Store</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#FFD08D] group-hover:translate-x-1 transition-transform duration-300 ml-auto" />
                </a>

                {/* Google Play Button */}
                <a 
                  href="#" 
                  className="group flex items-center space-x-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 rounded-2xl px-6 py-4 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                >
                  <div className="w-12 h-12 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-10 h-10">
                      <path fill="#FFD08D" d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="text-white/70 text-xs">GET IT ON</p>
                    <p className="text-white font-bold text-lg">Google Play</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#FFD08D] group-hover:translate-x-1 transition-transform duration-300 ml-auto" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Content - Phone Mockups */}
          <div className={`relative transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
            <div className="relative flex justify-center items-center">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFD08D]/30 to-[#340E3A]/30 blur-3xl rounded-full animate-pulse"></div>
              
              {/* Phone 1 - Left */}
              <div className="relative z-20 transform -rotate-6 hover:rotate-0 transition-all duration-500 animate-float">
                <div className="relative group">
                  {/* Phone Frame */}
                  <div className="relative bg-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-800 overflow-hidden w-64 sm:w-72 md:w-80">
                    {/* Screen */}
                    <div className="relative rounded-[2.5rem] overflow-hidden bg-white">
                      <img
                        src={App1}
                        alt="Gifty App Screen 1"
                        className="w-full h-auto"
                      />
                      {/* Screen Shine */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                    
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-3xl"></div>
                  </div>
                  
                  {/* Floating Badge */}
                  {/* <div className="absolute -bottom-4 -left-4 bg-[#FFD08D] text-[#340E3A] px-4 py-2 rounded-full shadow-lg font-bold text-sm animate-bounce">
                    iOS
                  </div> */}
                </div>
              </div>

              {/* Phone 2 - Right (Overlapping) */}
              <div className="relative z-10 transform rotate-6 hover:rotate-0 transition-all duration-500 -ml-20 sm:-ml-24 animate-float animation-delay-1000">
                <div className="relative group">
                  {/* Phone Frame */}
                  <div className="relative bg-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-800 overflow-hidden w-64 sm:w-72 md:w-80">
                    {/* Screen */}
                    <div className="relative rounded-[2.5rem] overflow-hidden bg-white">
                      <img
                        src={App2}
                        alt="Gifty App Screen 2"
                        className="w-full h-auto"
                      />
                      {/* Screen Shine */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                    
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-3xl"></div>
                  </div>
                  
                  {/* Floating Badge */}
                  {/* <div className="absolute -bottom-4 -right-4 bg-[#FFD08D] text-[#340E3A] px-4 py-2 rounded-full shadow-lg font-bold text-sm animate-bounce animation-delay-500">
                    Android
                  </div> */}
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-10 left-0 w-20 h-20 border-4 border-[#FFD08D]/30 rounded-full animate-ping"></div>
              <div className="absolute bottom-10 right-0 w-16 h-16 border-4 border-[#FFD08D]/20 rounded-full animate-ping animation-delay-1000"></div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(var(--rotation, 0deg)); }
          50% { transform: translateY(-20px) rotate(var(--rotation, 0deg)); }
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .animation-delay-500 {
          animation-delay: 0.5s;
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

export default AppLink;