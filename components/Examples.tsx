
import React from 'react';
import { SPOTIFY_URL } from '../constants';

const ExampleCard: React.FC<{ imageUrl: string; title: string; description: string; link?: string }> = ({ imageUrl, title, description, link }) => (
    <div className="bg-slate-800/50 rounded-lg overflow-hidden border border-slate-700 group transform transition-transform duration-300 hover:-translate-y-2">
      <div className="aspect-w-16 aspect-h-9 overflow-hidden">
        <img src={imageUrl} alt={title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-400 mb-4">{description}</p>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="inline-block text-cyan-400 font-semibold hover:text-cyan-300 transition-colors">
            Ver más &rarr;
          </a>
        )}
      </div>
    </div>
);

const Examples: React.FC = () => {
    return (
        <section id="examples" className="py-20 md:py-28 bg-slate-900">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">¿Qué crearás en el curso?</h2>
                    <p className="text-lg text-gray-400 max-w-3xl mx-auto">
                        Estos son algunos ejemplos del tipo de material que aprenderás a diseñar y producir.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <ExampleCard
                        imageUrl="https://picsum.photos/400/300?random=10"
                        title="Pódcast Educativo"
                        description="Escucha un ejemplo de pódcast generado con IA para apoyar una clase teórica, combinando narración y fragmentos de entrevistas."
                        link={SPOTIFY_URL}
                    />
                    <ExampleCard
                        imageUrl="https://picsum.photos/400/300?random=11"
                        title="Espacio de Trabajo Autónomo"
                        description="Explora un entorno de aprendizaje guiado para estudiantes, con resúmenes, guías de interacción y mapas conceptuales."
                    />
                    <ExampleCard
                        imageUrl="https://picsum.photos/400/300?random=12"
                        title="Ejercicio Interactivo"
                        description="Un ejemplo de práctica diseñada con ejecución humana y corrección asistida por IA para potenciar el diálogo y el debate en clase."
                    />
                    <ExampleCard
                        imageUrl="https://picsum.photos/400/300?random=13"
                        title="Feedback Automatizado"
                        description="Observa cómo una rúbrica puede generar retroalimentación formativa, personalizada y detallada para cada estudiante."
                    />
                </div>
            </div>
        </section>
    );
};

export default Examples;
