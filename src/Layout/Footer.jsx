import{useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Facebook, Instagram, Twitter, Mail } from 'lucide-react';
const Footer = () => {
  const aboutLinks = [
    { name: 'HOME', path: '/' },
    { name: 'Careers', path: '/careers' },
    { name: 'Corporate Bulk Buy', path: '/bulk-buy' },
    { name: 'Customer Reviews', path: '/reviews' },
    { name: 'Giftcards Canada', path: '/canada' },
    { name: 'Gift Card Store UK', path: '/uk' },
    { name: 'Giftcards.com Rewards', path: '/rewards' },
    { name: 'About Us', path: '/about' },
    { name: 'Become an Affiliate', path: '/affiliate' }
  ];

  const supportLinks = [
    { name: 'Cardholder Agreements', path: '/agreements' },
    { name: 'Lost Gift Card', path: '/lost-card' },
    { name: 'FAQs', path: '/faqs' },
    { name: 'Activate Card', path: '/activate' },
    { name: 'Check Balance', path: '/balance' },
    { name: 'Order Status', path: '/order-status' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'GiftCardMall Customers', path: '/giftcardmall' },
    { name: 'More Support Options', path: '/support' }
  ];

  const legalLinks = [
    { name: 'Terms of Use', path: '/terms' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Cookie Policy', path: '/cookies' },
    { name: 'Accessibility', path: '/accessibility' },
    { name: 'Open Loop Consumer Disclosure', path: '/disclosure' }
  ];

  return (
    <footer className="bg-[#340E3A] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Section */}
          <div className="space-y-4 animate-fadeIn">
            <h3 className="text-[#FFD08D] text-lg font-bold tracking-wide mb-6">ABOUT</h3>
            <ul className="space-y-3">
              {aboutLinks.map((link, index) => (
                <li key={link.name} style={{ animationDelay: `${index * 0.05}s` }} className="animate-slideIn">
                  <a
                    href={link.path}
                    className="text-sm hover:text-[#FFD08D] transition-colors duration-300 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Section */}
          <div className="space-y-4 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-[#FFD08D] text-lg font-bold tracking-wide mb-6">SUPPORT</h3>
            <ul className="space-y-3">
              {supportLinks.map((link, index) => (
                <li key={link.name} style={{ animationDelay: `${(index + 10) * 0.05}s` }} className="animate-slideIn">
                  <a
                    href={link.path}
                    className="text-sm hover:text-[#FFD08D] transition-colors duration-300 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Section */}
          <div className="space-y-4 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-[#FFD08D] text-lg font-bold tracking-wide mb-6">LEGAL</h3>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <li key={link.name} style={{ animationDelay: `${(index + 20) * 0.05}s` }} className="animate-slideIn">
                  <a
                    href={link.path}
                    className="text-sm hover:text-[#FFD08D] transition-colors duration-300 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Section */}
          <div className="space-y-4 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-white text-lg font-bold tracking-wide mb-6">Subscribe to our newsletter</h3>
            <div className="mb-6">
              <label className="text-sm mb-2 block">Email:</label>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter e-mail"
                  className="flex-1 px-4 py-3 rounded-l-lg bg-white text-[#340E3A] focus:outline-none focus:ring-2 focus:ring-[#FFD08D]"
                />
                <button className="bg-[#FFD08D] text-[#340E3A] px-6 py-3 rounded-r-lg hover:bg-white transition-colors duration-300 transform hover:scale-105">
                  <span className="font-bold">›</span>
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-white text-sm font-semibold mb-4">Follow us on social media</h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-[#FFD08D] transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
                >
                  <Facebook className="w-6 h-6 text-[#340E3A]" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-[#FFD08D] transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
                >
                  <Instagram className="w-6 h-6 text-[#340E3A]" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-[#FFD08D] transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
                >
                  <Twitter className="w-6 h-6 text-[#340E3A]" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-[#FFD08D] transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
                >
                  <Mail className="w-6 h-6 text-[#340E3A]" />
                </a>
              </div>
            </div>

            <button className="mt-6 w-full bg-white text-[#340E3A] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#FFD08D] transition-all duration-300 transform hover:scale-105">
              Cookie Preferences
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#4a1552] pt-8 text-center">
          <p className="text-sm text-gray-300">
            © 2025 | PaulPayGifty, Inc. All rights reserved.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out both;
        }
        
        .animate-slideIn {
          animation: slideIn 0.4s ease-out both;
        }
      `}</style>
    </footer>
  );
};
export default Footer;