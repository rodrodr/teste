
import React from 'react';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 text-center transform transition-transform duration-300 hover:-translate-y-2">
    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-cyan-500/10 text-cyan-400 mx-auto mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197" /></svg>
);

const BrainIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
);

const GlobeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h1a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.905 11h8.19M10 21h4M16.095 11a8.04 8.04 0 00-8.19 0" /></svg>
);


const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">¿A quién va dirigido este curso?</h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Este curso está diseñado para ser accesible y valioso para una amplia gama de profesionales de la educación.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
                icon={<UserIcon />} 
                title="Público"
                description="Profesores e investigadores en formación interesados en la aplicación de herramientas de Inteligencia Artificial (IA) en su proceso docente."
            />
            <FeatureCard 
                icon={<BrainIcon />} 
                title="Conocimientos Previos"
                description="No se exigen conocimientos previos. Las herramientas empleadas en el curso son accesibles a cualquier usuario promedio de internet."
            />
            <FeatureCard 
                icon={<GlobeIcon />}
                title="Enfoque Práctico"
                description="Aprende a través de la creación directa de materiales, desde pódcasts hasta rúbricas, con un enfoque en la aplicación real en el aula."
            />
        </div>
      </div>
    </section>
  );
};

export default About;
