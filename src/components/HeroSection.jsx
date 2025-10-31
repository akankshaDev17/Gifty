import React, { useState, useEffect } from 'react';
import { Sparkles, Gift, Zap, ArrowRight } from 'lucide-react';
import giftyCard from "../assets/giftyCard.svg";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-[85vh] max-h-screen bg-gradient-to-br from-[#340E3A] via-[#4a1552] to-[#340E3A] overflow-hidden flex items-center py-6">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#FFD08D] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        
        {/* Dot Pattern */}
        <div className="absolute bottom-0 left-0 w-48 h-48 md:w-64 md:h-64 opacity-30">
          <div className="grid grid-cols-8 gap-2 md:gap-3 p-4">
            {[...Array(64)].map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#FFD08D] rounded-full animate-pulse"
                style={{
                  animationDelay: `${i * 0.05}s`,
                  animationDuration: '2s'
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content - Takes more space */}
          <div className={`lg:col-span-7 space-y-5 md:space-y-6 transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-[#FFD08D]/10 backdrop-blur-sm border border-[#FFD08D]/30 rounded-full px-4 py-2 animate-fadeInDown">
              <Sparkles className="w-3.5 h-3.5 text-[#FFD08D] animate-spin-slow" />
              <span className="text-[#FFD08D] text-xs md:text-sm font-semibold tracking-wide">Ultimate Gift Card Experience</span>
            </div>

            {/* Heading */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
                Meet{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-[#FFD08D] to-[#ffd08dcc] bg-clip-text text-transparent animate-gradient">
                    Gifty
                  </span>
                  <span className="absolute bottom-1 md:bottom-2 left-0 w-full h-3 md:h-4 bg-[#FFD08D]/30 -rotate-1 animate-pulse"></span>
                </span>
                <span className="inline-block animate-wave">👋</span>
              </h1>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <p className="text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed">
                Your ultimate gift card for any occasion.
              </p>
              <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed">
                It's the perfect way to give the gift of choice and allow your loved ones to pick something they truly desire. With Gifty, you can make every moment special.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-2 md:gap-3">
              {[
                { icon: Gift, text: 'Perfect for Any Occasion' },
                { icon: Zap, text: 'Instant Delivery' },
                { icon: Sparkles, text: 'Wide Selection' }
              ].map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 md:px-4 md:py-2 border border-white/20 hover:bg-white/20 transition-all duration-300 animate-fadeInUp"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <feature.icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#FFD08D]" />
                  <span className="text-xs md:text-sm text-white font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2">
              <button className="group relative bg-[#FFD08D] text-[#340E3A] px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-white transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg overflow-hidden">
                <span className="relative z-10 flex items-center justify-center">
                  Buy Now
                  <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </button>

              <button className="group relative bg-transparent text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg border-2 border-[#FFD08D] hover:bg-[#FFD08D] hover:text-[#340E3A] transition-all duration-300 transform hover:scale-105">
                Activate Card
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-4 md:space-x-6 pt-3 md:pt-4">
              <div className="text-center">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-[#FFD08D]">10K+</div>
                <div className="text-xs md:text-sm text-gray-300">Happy Customers</div>
              </div>
              <div className="w-px h-10 md:h-12 bg-gray-600"></div>
              <div className="text-center">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-[#FFD08D]">500+</div>
                <div className="text-xs md:text-sm text-gray-300">Brand Partners</div>
              </div>
              <div className="w-px h-10 md:h-12 bg-gray-600"></div>
              <div className="text-center">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-[#FFD08D]">4.9★</div>
                <div className="text-xs md:text-sm text-gray-300">User Rating</div>
              </div>
            </div>
          </div>

          {/* Right Content - Card Image - Takes less space */}
          <div className={`lg:col-span-5 relative transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
            <div className="relative w-full max-w-xs lg:max-w-sm mx-auto scale-90 lg:scale-95">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FFD08D]/30 to-purple-500/30 rounded-3xl blur-3xl animate-pulse"></div>
              
              {/* Card Container with 3D Effect */}
              <div 
                className="relative perspective-1000"
                style={{
                  transform: `rotateY(${mousePosition.x * 0.5}deg) rotateX(${-mousePosition.y * 0.5}deg)`,
                  transition: 'transform 0.2s ease-out'
                }}
              >
                {/* Main Card - Your SVG */}
                <div className="relative transform-gpu transition-transform duration-200 hover:scale-105">
                  {/* Card Image */}
                  <img 
                    src={giftyCard}
                    alt="Gifty Card" 
                    className="w-full h-auto rounded-2xl md:rounded-3xl shadow-2xl relative z-10"
                  />
                  
                  {/* Shine Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 rounded-2xl md:rounded-3xl animate-shine pointer-events-none"></div>
                </div>

                {/* Floating Cards Behind */}
                <div className="absolute top-3 -left-3 md:top-4 md:-left-4 w-full h-full rounded-2xl md:rounded-3xl opacity-40 -z-10 transform rotate-6 overflow-hidden">
                  <img 
                    src={giftyCard}
                    alt="" 
                    className="w-full h-full object-cover blur-sm"
                  />
                  <div className="absolute inset-0 bg-purple-600/50"></div>
                </div>
                <div className="absolute top-6 -left-6 md:top-8 md:-left-8 w-full h-full rounded-2xl md:rounded-3xl opacity-20 -z-20 transform rotate-12 overflow-hidden">
                  <img 
                    src="/assets/giftyCard.svg" 
                    alt="" 
                    className="w-full h-full object-cover blur-sm"
                  />
                  <div className="absolute inset-0 bg-pink-600/50"></div>
                </div>
              </div>

              {/* Floating Elements Around Card */}
              <div className="absolute -top-6 -right-6 md:-top-8 md:-right-8 w-12 h-12 md:w-16 md:h-16 bg-[#FFD08D] rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <Gift className="w-6 h-6 md:w-8 md:h-8 text-[#340E3A]" />
              </div>
              <div className="absolute -bottom-3 -left-3 md:-bottom-4 md:-left-4 w-10 h-10 md:w-12 md:h-12 bg-purple-500 rounded-full flex items-center justify-center shadow-lg animate-bounce animation-delay-1000">
                <Zap className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              
              {/* Sparkle Elements */}
              <div className="absolute top-8 right-8 md:top-10 md:right-10 animate-ping">
                <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-[#FFD08D]" />
              </div>
              <div className="absolute bottom-16 right-16 md:bottom-20 md:right-20 animate-ping animation-delay-1000">
                <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-[#FFD08D] rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 md:h-3 bg-[#FFD08D] rounded-full animate-scroll"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        
        @keyframes shine {
          0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
          100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        }
        
        @keyframes scroll {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(12px); opacity: 0; }
        }
        
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(20deg); }
          75% { transform: rotate(-20deg); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-blob { animation: blob 7s infinite; }
        .animate-shine { animation: shine 3s infinite; }
        .animate-scroll { animation: scroll 2s infinite; }
        .animate-wave { animation: wave 2s infinite; }
        .animate-gradient { 
          animation: gradient 3s ease infinite;
          background-size: 200% 200%;
        }
        .animate-spin-slow { animation: spin 8s linear infinite; }
        .animate-fadeInDown { animation: fadeInDown 0.6s ease-out; }
        .animate-fadeInUp { animation: fadeInUp 0.6s ease-out; }
        
        .animation-delay-1000 { animation-delay: 1s; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        
        .perspective-1000 { perspective: 1000px; }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;