
import React, { useState } from 'react';
import { syllabusData } from '../constants';
import type { Session } from '../types';

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
);

const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-cyan-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);

const SessionItem: React.FC<{ session: Session; isOpen: boolean; onToggle: () => void }> = ({ session, isOpen, onToggle }) => {
  return (
    <div className="border border-slate-700 rounded-lg overflow-hidden mb-4 bg-slate-800/50">
      <button
        onClick={onToggle}
        className="w-full p-6 text-left flex justify-between items-center hover:bg-slate-800 transition-colors"
      >
        <div className="flex items-center">
            <span className="text-cyan-400 font-bold text-2xl mr-4">{`0${session.id}`}</span>
            <div>
                <h3 className="text-xl font-bold text-white">{session.title}</h3>
                <p className="text-sm text-gray-400">{`Fecha: ${session.date} | Duración: ${session.duration}`}</p>
            </div>
        </div>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
            <ChevronDownIcon />
        </span>
      </button>
      <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-6 border-t border-slate-700">
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-white mb-3">Objetivos</h4>
            <ul className="space-y-2">
              {session.objectives.map((obj, i) => (
                <li key={i} className="flex items-start text-gray-300"><CheckCircleIcon /> {obj}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Contenidos</h4>
            {session.contents.map((content, i) => (
              <div key={i} className="mb-4">
                <p className="font-semibold text-gray-200 mb-2">{content.title}</p>
                <ul className="list-disc list-inside space-y-1 pl-4 text-gray-400">
                  {content.points.map((point, j) => (
                    <li key={j}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


const Syllabus: React.FC = () => {
  const [openSessionId, setOpenSessionId] = useState<number | null>(1);

  const handleToggle = (id: number) => {
    setOpenSessionId(openSessionId === id ? null : id);
  };

  return (
    <section id="syllabus" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Temario del Curso</h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Un recorrido práctico y completo en cuatro sesiones para dominar la IA en tu docencia.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          {syllabusData.map(session => (
            <SessionItem 
              key={session.id} 
              session={session} 
              isOpen={openSessionId === session.id} 
              onToggle={() => handleToggle(session.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Syllabus;
