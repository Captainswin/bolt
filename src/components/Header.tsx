import { useState, useEffect } from 'react';
import { Menu, X, Scissors } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-gray-900 shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className="bg-amber-500 p-2 rounded-lg">
              <Scissors className="w-6 h-6 text-gray-900" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Poltu Saloon</h1>
              <p className="text-xs text-amber-500">Premium Men's Grooming</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-amber-500 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="text-white hover:text-amber-500 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-white hover:text-amber-500 transition-colors">
              Gallery
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white hover:text-amber-500 transition-colors">
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-amber-500 text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-amber-400 transition-colors"
            >
              Book Now
            </button>
          </nav>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden bg-gray-900 overflow-hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col space-y-4 px-4 py-6">
          <button onClick={() => scrollToSection('home')} className="text-white hover:text-amber-500 transition-colors text-left">
            Home
          </button>
          <button onClick={() => scrollToSection('services')} className="text-white hover:text-amber-500 transition-colors text-left">
            Services
          </button>
          <button onClick={() => scrollToSection('gallery')} className="text-white hover:text-amber-500 transition-colors text-left">
            Gallery
          </button>
          <button onClick={() => scrollToSection('about')} className="text-white hover:text-amber-500 transition-colors text-left">
            About
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-amber-500 text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-amber-400 transition-colors text-center"
          >
            Book Now
          </button>
        </nav>
      </div>
    </header>
  );
}
