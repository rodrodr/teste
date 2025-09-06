
import React from 'react';
import { COURSE_AUTHOR } from '../constants';

const Instructor: React.FC = () => {
  return (
    <section id="instructor" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center bg-slate-800/50 border border-slate-700 rounded-lg p-10">
          <img 
            src="https://picsum.photos/200/200?random=2" 
            alt="Instructor" 
            className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-cyan-400 shadow-lg"
          />
          <h3 className="text-2xl font-bold text-white mb-2">Impartido por</h3>
          <p className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-300 mb-4">
            {COURSE_AUTHOR}
          </p>
          <p className="text-gray-400">
            Experto en metodologías de enseñanza innovadoras y la integración de tecnología en el ámbito educativo, con un enfoque en potenciar la creatividad y el pensamiento crítico a través de la IA.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Instructor;
