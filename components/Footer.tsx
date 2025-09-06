
import React from 'react';
import { COURSE_TITLE, COURSE_AUTHOR } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900/50 border-t border-slate-800 py-8">
      <div className="container mx-auto px-6 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} {COURSE_TITLE.split(':')[0]}.</p>
        <p>Un curso de {COURSE_AUTHOR}.</p>
      </div>
    </footer>
  );
};

export default Footer;
