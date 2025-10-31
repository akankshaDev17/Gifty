import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import logo from "../assets/logo.svg";


// Header Component
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn] = useState(false); // Change this to true when user is logged in

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'HOME', path: '/' },
    { name: 'CONTACT US', path: '/contact' },
    { name: 'ABOUT US', path: '/about' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#340E3A] shadow-lg' : 'bg-[#340E3A]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
         <div className="flex-shrink-0 flex items-center h-20 py-2 transform hover:scale-105 transition-transform duration-300">
  <a href="/" className="flex items-center">
    <img
      src={logo}
      alt="App Logo"
      className="h-16 object-contain"  // adjust height as needed
    />
  </a>
</div>


          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <a
                key={item.name}
                href={item.path}
                className="text-[#FFD08D] hover:text-white font-medium text-sm tracking-wide transition-all duration-300 relative group"
                style={{
                  animation: `fadeInDown 0.5s ease-out ${index * 0.1}s both`
                }}
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FFD08D] group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
            
            {/* Login/Profile Button */}
            {!isLoggedIn ? (
              <a
                href="/login"
                className="bg-[#FFD08D] text-[#340E3A] px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-white transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-xl"
                style={{
                  animation: 'fadeInDown 0.5s ease-out 0.3s both'
                }}
              >
                LOGIN / SIGNUP
              </a>
            ) : (
              <div className="relative group">
                <button className="flex items-center space-x-2 bg-[#FFD08D] text-[#340E3A] px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-white transform hover:scale-105 transition-all duration-300 shadow-md">
                  <span>MY PROFILE</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {/* Dropdown menu for profile - to be implemented */}
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#FFD08D] hover:text-white transition-colors duration-300"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.path}
                className="block text-[#FFD08D] hover:text-white font-medium text-sm tracking-wide py-2 px-4 rounded-lg hover:bg-[#4a1552] transition-all duration-300"
              >
                {item.name}
              </a>
            ))}
            <a
              href="/login"
              className="block text-center bg-[#FFD08D] text-[#340E3A] px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-white transition-all duration-300 mx-4"
            >
              {isLoggedIn ? 'MY PROFILE' : 'LOGIN / SIGNUP'}
            </a>
          </nav>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  );
};
export default Header;
