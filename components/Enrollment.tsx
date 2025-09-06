
import React from 'react';
import { ENROLLMENT_URL, COURSE_PRICE } from '../constants';

const Enrollment: React.FC = () => {
  return (
    <section id="enroll" className="py-20 md:py-28 bg-slate-900">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/30 rounded-lg p-8 md:p-12 mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Transforma tu Docencia con IA</h2>
            <p className="text-gray-300 text-lg mb-6">
              Aprende a crear materiales didácticos que capturarán la atención de tus estudiantes y te ahorrarán tiempo.
            </p>
            <div className="flex items-center justify-center space-x-4 mb-8">
                <span className="text-5xl font-bold text-white">{COURSE_PRICE}€</span>
                <span className="text-gray-400">Curso completo</span>
            </div>
            <a 
              href={ENROLLMENT_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold text-lg py-4 px-12 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30"
            >
              Inscríbete Ahora
            </a>
          </div>
          <div className="border-l-4 border-cyan-400 bg-slate-800/50 p-6 text-left rounded-r-lg">
            <h4 className="font-bold text-cyan-400 text-lg mb-2">Tip docente:</h4>
            <p className="text-gray-300 italic">"La IA no sustituye tu creatividad: la potencia. Usa cada herramienta con un propósito claro."</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Enrollment;
