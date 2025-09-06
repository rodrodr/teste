
import React, { useState, useEffect } from 'react';
import { COURSE_TITLE } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Descripción', href: '#about' },
    { name: 'Temario', href: '#syllabus' },
    { name: 'Ejemplos', href: '#examples' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-white tracking-tight">
          <a href="#" className="hover:text-cyan-400 transition-colors">{COURSE_TITLE.split(':')[0]}</a>
        </h1>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-gray-300 hover:text-cyan-400 transition-colors font-medium">
              {link.name}
            </a>
          ))}
        </nav>
        <a href="#enroll" className="hidden md:inline-block bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105">
          Inscríbete
        </a>
      </div>
    </header>
  );
};

export default Header;
