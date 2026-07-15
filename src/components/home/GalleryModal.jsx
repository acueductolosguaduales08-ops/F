import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { useReactions } from '../../hooks/useReactions';
import { useToast } from '../../context/ToastContext';
import logo from '../../assets/logo-losguaduales.png';

function formatFecha(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric' });
  } catch {
    return iso;
  }
}

export default function GalleryModal({ item, items = [], index = 0, onNavigate, onClose }) {
  const [zoomed, setZoomed] = useState(false);
  const { reacciones, misReacciones, toggle } = useReactions(item?.id);
  const { toast } = useToast();

  // Restablece el zoom cada vez que se cambia de imagen
  useEffect(() => setZoomed(false), [item?.id]);

  // Navegación con teclado
  useEffect(() => {
    if (!item) return;
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) goTo(index + 1);
      if (e.key === 'ArrowLeft' && items.length > 1) goTo(index - 1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [item, index, items]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!item) return null;

  const goTo = (newIndex) => {
    if (!items.length) return;
    const safeIndex = (newIndex + items.length) % items.length;
    onNavigate?.(items[safeIndex], safeIndex);
  };

  const handleToggle = async (emoji) => {
    const ok = await toggle(emoji);
    if (!ok) toast('No se pudo registrar tu reacción.', 'error');
  };

  return (
    <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-2 sm:p-6" onClick={onClose}>
      <div
        className="bg-[#171c26] w-full max-w-3xl rounded-2xl overflow-hidden relative shadow-2xl flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-3 right-4 text-white/80 hover:text-white z-20 text-2xl leading-none"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header: autor/fecha */}
        <div className="flex items-center gap-3 px-5 py-3 bg-black/20 shrink-0">
          <img src={logo} alt="Acueducto Los Guaduales" className="w-10 h-10 rounded-full object-cover" />
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-white">{item.autor || 'Acueducto Los Guaduales'}</span>
            <span className="text-xs text-gray-400">{formatFecha(item.fechaCreacion)}</span>
          </div>
        </div>

        {/* Imagen con zoom */}
        <div className="relative bg-black h-72 sm:h-96 overflow-hidden flex items-center justify-center shrink-0">
          <img
            src={item.imagenUrl}
            alt={item.titulo}
            onClick={() => setZoomed((v) => !v)}
            className={`max-w-full max-h-full transition-transform duration-300 cursor-zoom-in select-none ${
              zoomed ? 'scale-[2] cursor-zoom-out' : 'scale-100'
            }`}
          />

          <button
            onClick={() => setZoomed((v) => !v)}
            aria-label={zoomed ? 'Alejar imagen' : 'Acercar imagen'}
            className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
          >
            {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
          </button>

          {items.length > 1 && (
            <>
              <button
                onClick={() => goTo(index - 1)}
                aria-label="Anterior"
                className="nav-btn absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => goTo(index + 1)}
                aria-label="Siguiente"
                className="nav-btn absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Footer: título, descripción y reacciones */}
        <div className="px-5 py-4 overflow-y-auto">
          <h3 className="text-lg font-bold text-white mb-1">{item.titulo}</h3>
          <p className="text-sm text-gray-300">{item.descripcionCorta}</p>

          <ReactionBarDark reacciones={reacciones} misReacciones={misReacciones} onToggle={handleToggle} />
        </div>
      </div>
    </div>
  );
}

// Variante de ReactionBar con estética oscura fija, ya que este modal siempre usa fondo oscuro
// como en el diseño original de gallery.html, sin importar el modo claro/oscuro del sitio.
function ReactionBarDark({ reacciones, misReacciones, onToggle }) {
  return (
    <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-white/10">
      {reacciones
        .filter((r) => r.contador > 0)
        .map((r) => {
          const activo = misReacciones.includes(r.emoji);
          return (
            <button
              key={r.emoji}
              type="button"
              onClick={() => onToggle(r.emoji)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border transition-colors ${
                activo ? 'bg-blue-500/20 border-brand-light text-white' : 'bg-transparent border-white/20 text-gray-200 hover:bg-white/5'
              }`}
            >
              <span>{r.emoji}</span>
              <span>{r.contador}</span>
            </button>
          );
        })}
      <EmojiPickerDark onPick={onToggle} />
    </div>
  );
}

function EmojiPickerDark({ onPick }) {
  const [open, setOpen] = useState(false);
  const emojis = ['👍', '❤️', '😮', '😂', '😢', '🔥', '🙏', '🚀'];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Agregar reacción"
        className="w-9 h-9 flex items-center justify-center rounded-full border border-white/20 text-gray-300 hover:bg-white/10 transition-colors text-lg"
      >
        +
      </button>
      {open && (
        <div className="absolute bottom-full mb-2 left-0 bg-[#212936] shadow-xl rounded-2xl p-2 flex flex-wrap gap-1 w-56 z-20 border border-white/10">
          {emojis.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => {
                onPick(emoji);
                setOpen(false);
              }}
              className="w-9 h-9 flex items-center justify-center text-lg rounded-lg hover:bg-white/10 transition-colors"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
