import { useEffect, useState } from 'react';
import logo from '../../assets/logo-losguaduales.png';

const TEXT = 'Acueducto Los Guaduales';
const TYPING_SPEED = 65;

export default function Intro({ onFinish }) {
  const [typed, setTyped] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    let i = 0;
    let typingTimer;
    const startTimer = setTimeout(() => {
      typingTimer = setInterval(() => {
        i += 1;
        setTyped(TEXT.slice(0, i));
        if (i >= TEXT.length) {
          clearInterval(typingTimer);
          setTimeout(() => setShowCursor(false), 500);
          setTimeout(() => setFadeOut(true), 1400);
          setTimeout(() => onFinish?.(), 1900);
        }
      }, TYPING_SPEED);
    }, 1100);

    return () => {
      clearTimeout(startTimer);
      clearInterval(typingTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#0F1012] transition-opacity duration-500 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex items-center justify-center select-none">
        <div className="intro-logo flex items-center justify-end">
          <img
            src={logo}
            alt="Logo Acueducto Los Guaduales"
            className="w-11 h-11 object-contain rounded-full drop-shadow-[0_0_20px_rgba(56,189,248,0.55)]"
          />
        </div>

        <div className="intro-divider w-px bg-white/15 mx-6" />

        <div className="flex items-center min-w-[260px] h-10">
          <span className="text-base md:text-lg font-light tracking-wider text-slate-200">{typed}</span>
          {showCursor && <span className="intro-cursor inline-block w-0.5 h-5 bg-sky-400 ml-1" />}
        </div>
      </div>
    </div>
  );
}
