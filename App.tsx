
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Syllabus from './components/Syllabus';
import Examples from './components/Examples';
import Instructor from './components/Instructor';
import Enrollment from './components/Enrollment';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative overflow-x-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gray-900 via-slate-900 to-black z-[-1]"></div>
      <div className="absolute top-[-20rem] left-[-20rem] w-[50rem] h-[50rem] bg-cyan-500/10 rounded-full filter blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-[-20rem] right-[-20rem] w-[50rem] h-[50rem] bg-purple-500/10 rounded-full filter blur-3xl opacity-50 animate-pulse animation-delay-4000"></div>
      
      <Header />
      <main>
        <Hero />
        <About />
        <Syllabus />
        <Examples />
        <Instructor />
        <Enrollment />
      </main>
      <Footer />
    </div>
  );
};

export default App;
