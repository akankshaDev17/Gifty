import React, { useState, useEffect, useRef } from 'react';
import { Gift, Sparkles, Heart, PartyPopper, ChevronRight } from 'lucide-react';
import BirthdayImg from '../assets/Birthday.jpg';
import CongratsImg from '../assets/Congrats.jpg';
import WeddingImg from '../assets/wedding.jpg';
import CelebrateImg from '../assets/celebrate_img.webp';

const Celebration = () => {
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

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const occasions = [
    { name: 'Birthday', image: BirthdayImg },
    { name: 'Congratulations', image: CongratsImg },
    { name: 'Wedding', image: WeddingImg },
  ];

  const features = [
    '- Birthday & Anniversary',
    '- Thank You & Get Well Soon',
    '- Holidays & Congratulations',
    '- And plenty more!',
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-to-b from-white via-purple-50/30 to-white py-16 md:py-24 overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-[#FFD08D]/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-[#340E3A]/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>

      {/* Floating Icons */}
      <div className="absolute top-10 left-[10%] animate-float">
        <Gift className="w-8 h-8 text-[#FFD08D]/40" />
      </div>
      <div className="absolute top-32 right-[15%] animate-float animation-delay-1000">
        <Sparkles className="w-6 h-6 text-[#340E3A]/40" />
      </div>
      <div className="absolute bottom-20 right-[20%] animate-float animation-delay-2000">
        <Heart className="w-7 h-7 text-[#FFD08D]/40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Heading */}
        <div
          className={`text-center mb-12 md:mb-16 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="inline-flex items-center space-x-2 bg-[#340E3A]/5 rounded-full px-6 py-2 mb-6">
            <PartyPopper className="w-5 h-5 text-[#340E3A]" />
            <span className="text-[#340E3A] font-semibold text-sm tracking-wide">
              GIFTY FOR EVERY OCCASION
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#340E3A] mb-4">
            Turn Any Day into a{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#340E3A] to-[#4a1552] bg-clip-text text-transparent">
                Celebration
              </span>
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#FFD08D] to-[#ffd08d80] rounded-full"></span>
            </span>
          </h2>
          <h3 className="text-xl sm:text-2xl text-[#340E3A]/80 font-medium">
            with a Gifty Card
          </h3>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Image */}
          <div
            className={`relative transform transition-all duration-1000 delay-200 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
            }`}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFD08D]/30 to-[#340E3A]/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition-all duration-500">
                <img
                  src={CelebrateImg}
                  alt="Celebration"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#340E3A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div
            className={`space-y-6 transform transition-all duration-1000 delay-400 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
            }`}
          >
           <div className="space-y-4">
  <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
    Whether it's a birthday, a big win or a simple thank you, a{' '}
    <span className="font-semibold text-[#340E3A]">Gifty Card</span>{' '}
    turns any occasion into a celebration. It’s the easiest way to share joy —
    simply{' '}
    <span className="font-bold text-[#340E3A]">
      add money to your Gifty Card
    </span>{' '}
    and gift it to your loved ones. No wrapping, no guessing — just the{' '}
    <span className="font-semibold text-[#340E3A]">
      freedom to choose what they love
    </span>
    . It can be used{' '}
    <span className="font-bold text-[#340E3A]">
      anywhere for just about anything
    </span>
    , making every moment a reason to celebrate.
  </p>
</div>

            <div className="bg-gradient-to-br from-[#340E3A]/5 to-[#FFD08D]/10 rounded-2xl p-6 border border-[#340E3A]/10">
              <div className="space-y-3">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 transform transition-all duration-300 hover:translate-x-2"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-2 h-2 bg-[#FFD08D] rounded-full animate-pulse"></div>
                    <span className="text-[#340E3A] font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-[#340E3A] to-[#4a1552] rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
              <p className="text-base sm:text-lg leading-relaxed">
                Add money and gift freedom of choice with a Gifty Card.
              </p>
            </div>

            <button className="group relative bg-[#340E3A] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#4a1552] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl overflow-hidden w-full sm:w-auto">
              <span className="relative z-10 flex items-center justify-center">
                Shop Gifty Cards
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFD08D]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </button>
          </div>
        </div>

        {/* Card Carousel */}
        <div
          className={`mt-16 transform transition-all duration-1000 delay-600 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            {occasions.map((occasion, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="aspect-[1.6/1] overflow-hidden relative rounded-2xl">
                  <img
                    src={occasion.image}
                    alt={occasion.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#340E3A]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                <div className="p-4 text-center bg-gradient-to-r from-[#340E3A] to-[#4a1552]">
                  <h4 className="text-white font-bold text-lg">
                    {occasion.name}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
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

export default Celebration;
