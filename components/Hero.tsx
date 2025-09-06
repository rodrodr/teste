
import React from 'react';
import { COURSE_TITLE, COURSE_AUTHOR } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative text-white py-32 md:py-48 min-h-screen flex items-center">
      <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://picsum.photos/1600/900?random=1')" }}></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
      
      <div className="container mx-auto px-6 text-center z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-300">
          {COURSE_TITLE}
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
          Potencia tu creatividad, optimiza tu análisis y mejora el acompañamiento a tus estudiantes con las herramientas más innovadoras de Inteligencia Artificial.
        </p>
        <p className="text-md text-cyan-400 mb-12">Un curso de {COURSE_AUTHOR}</p>
        <a 
          href="#enroll" 
          className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold text-lg py-4 px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30"
        >
          ¡Inscríbete Ahora!
        </a>
      </div>
    </section>
  );
};

export default Hero;
