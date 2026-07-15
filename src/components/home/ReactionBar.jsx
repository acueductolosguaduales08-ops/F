import { useState, useRef, useEffect } from 'react';
import { SmilePlus } from 'lucide-react';

// Emojis rápidos sugeridos en el picker; el usuario puede elegir cualquier otro
// desde el selector nativo del sistema operativo (input con emoji keyboard).
const EMOJIS_SUGERIDOS = ['👍', '❤️', '😮', '😂', '😢', '🔥', '🙏', '🚀'];

export default function ReactionBar({ reacciones, misReacciones, onToggle }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [animEmoji, setAnimEmoji] = useState(null);
  const pickerRef = useRef(null);

  useEffect(() => {
    if (!pickerOpen) return;
    const handler = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) setPickerOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [pickerOpen]);

  const handleReact = (emoji) => {
    onToggle(emoji);
    setAnimEmoji(emoji);
    setTimeout(() => setAnimEmoji(null), 400);
    setPickerOpen(false);
  };

  return (
    <div className="reaction-bar flex flex-wrap items-center gap-2 mt-2 pt-3 border-t border-gray-200 dark:border-gray-700">
      {reacciones
        .filter((r) => r.contador > 0)
        .map((r) => {
          const activo = misReacciones.includes(r.emoji);
          return (
            <button
              key={r.emoji}
              type="button"
              onClick={() => handleReact(r.emoji)}
              className={`reaction-btn flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border transition-colors ${
                activo
                  ? 'bg-blue-500/10 border-brand text-brand-dark dark:text-brand-light'
                  : 'bg-transparent border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <span className={animEmoji === r.emoji ? 'emoji-anim inline-block' : 'inline-block'}>{r.emoji}</span>
              <span>{r.contador}</span>
            </button>
          );
        })}

      <div className="relative" ref={pickerRef}>
        <button
          type="button"
          onClick={() => setPickerOpen((v) => !v)}
          aria-label="Agregar reacción"
          className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <SmilePlus className="w-4 h-4" />
        </button>

        {pickerOpen && (
          <div className="absolute bottom-full mb-2 left-0 bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-2 flex flex-wrap gap-1 w-56 z-20 border border-gray-100 dark:border-gray-700">
            {EMOJIS_SUGERIDOS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => handleReact(emoji)}
                className="w-9 h-9 flex items-center justify-center text-lg rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
