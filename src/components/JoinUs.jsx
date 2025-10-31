import React, { useState, useEffect, useRef } from 'react';
import { Facebook, Linkedin, Instagram, Youtube, Share2, Heart, Sparkles } from 'lucide-react';
import smile_img from "../assets/smile.jpg"

const JoinUs = () => {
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

  const socialLinks = [
    { 
      icon: Facebook, 
      name: 'Facebook', 
      url: '#',
      color: 'hover:bg-[#1877F2]'
    },
    { 
      icon: Linkedin, 
      name: 'LinkedIn', 
      url: '#',
      color: 'hover:bg-[#0A66C2]'
    },
    { 
      icon: Instagram, 
      name: 'Instagram', 
      url: '#',
      color: 'hover:bg-gradient-to-br hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737]'
    },
    { 
      icon: Youtube, 
      name: 'YouTube', 
      url: '#',
      color: 'hover:bg-[#FF0000]'
    }
  ];

  return (
    <section ref={sectionRef} className="relative bg-gradient-to-br from-gray-50 via-white to-purple-50/30 py-16 md:py-24 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Hearts */}
        <div className="absolute top-20 left-[10%] animate-float opacity-20">
          <Heart className="w-12 h-12 text-[#FFD08D] fill-[#FFD08D]" />
        </div>
        <div className="absolute bottom-32 right-[15%] animate-float animation-delay-1000 opacity-20">
          <Sparkles className="w-10 h-10 text-[#340E3A]" />
        </div>
        <div className="absolute top-1/2 right-[8%] animate-float animation-delay-2000 opacity-20">
          <Share2 className="w-8 h-8 text-[#FFD08D]" />
        </div>
        
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#FFD08D]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#340E3A]/5 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Image */}
          <div className={`relative transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
            <div className="relative group">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-br from-[#FFD08D]/30 to-[#340E3A]/30 rounded-3xl blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition-all duration-500">
                <img 
                  src={smile_img}
                  alt="Happy couple sharing smiles" 
                  className="w-full h-auto object-cover"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#340E3A]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#FFD08D] to-[#ffd08dcc] text-[#340E3A] p-6 rounded-full shadow-2xl animate-bounce">
                  <Heart className="w-10 h-10 fill-[#340E3A]" />
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-4 border-[#FFD08D]/30 rounded-full animate-spin-slow"></div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 border-4 border-[#340E3A]/20 rounded-full animate-spin-reverse"></div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className={`space-y-8 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-[#340E3A]/5 rounded-full px-5 py-2.5 animate-fadeInDown">
              <Share2 className="w-4 h-4 text-[#340E3A]" />
              <span className="text-[#340E3A] font-semibold text-sm tracking-wide">CONNECT WITH US</span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                Join us to{' '}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-[#340E3A] to-[#4a1552] bg-clip-text text-transparent">
                    share a smile
                  </span>
                  <span className="absolute -bottom-2 left-0 w-full h-1.5 bg-gradient-to-r from-[#FFD08D] to-[#ffd08d80] rounded-full"></span>
                </span>
              </h2>
            </div>

            {/* Description */}
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              Tag us on social after you make 'em show their pearly whites — because sharing is caring!
            </p>

            {/* Social Media Icons */}
            <div className="space-y-4">
              <p className="text-sm font-semibold text-gray-500 tracking-wide uppercase">Follow us on social media</p>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative w-16 h-16 bg-[#340E3A] ${social.color} rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transform hover:scale-110 hover:-translate-y-2 transition-all duration-300`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                    aria-label={social.name}
                  >
                    <social.icon className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                    
                    {/* Hover Effect Ring */}
                    <div className="absolute inset-0 rounded-full border-2 border-[#FFD08D] opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-110 transition-all duration-300"></div>
                    
                    {/* Tooltip */}
                    <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                      {social.name}
                      <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Additional CTA */}
            <div className="pt-6">
              <div className="bg-gradient-to-br from-[#340E3A]/5 to-[#FFD08D]/10 rounded-2xl p-6 border border-[#340E3A]/10 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#FFD08D] rounded-full flex items-center justify-center animate-pulse">
                    <Sparkles className="w-6 h-6 text-[#340E3A]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#340E3A] mb-2">Spread the Joy!</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Share your Gifty moments with us and inspire others to spread happiness. Your stories matter!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hashtag */}
            <div className="flex items-center space-x-3 pt-4">
              <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-[#340E3A] to-[#4a1552] rounded-lg flex items-center justify-center transform rotate-12">
                <span className="text-white font-bold text-xl">#</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#340E3A] to-[#4a1552] bg-clip-text text-transparent">
                GiftyMoments
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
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
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-spin-reverse {
          animation: spin-reverse 15s linear infinite;
        }

        .animate-fadeInDown {
          animation: fadeInDown 0.6s ease-out;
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

export default JoinUs;