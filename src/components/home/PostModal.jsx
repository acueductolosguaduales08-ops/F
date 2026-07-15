import { useState } from 'react';
import { X, ZoomIn, ZoomOut } from 'lucide-react';
import { useReactions } from '../../hooks/useReactions';
import { useToast } from '../../context/ToastContext';
import ReactionBar from './ReactionBar';

function formatFecha(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric' });
  } catch {
    return iso;
  }
}

export default function PostModal({ post, onClose }) {
  const [zoomed, setZoomed] = useState(false);
  const { reacciones, misReacciones, toggle } = useReactions(post?.id);
  const { toast } = useToast();

  if (!post) return null;

  const handleToggle = async (emoji) => {
    const ok = await toggle(emoji);
    if (!ok) toast('No se pudo registrar tu reacción.', 'error');
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex justify-center items-start overflow-y-auto p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-dark-card w-full max-w-2xl rounded-2xl overflow-hidden relative shadow-2xl my-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {post.imagenUrl && post.posicionImagen !== 'ABAJO' && (
          <div className="relative bg-black overflow-hidden flex items-center justify-center h-72">
            <img
              src={post.imagenUrl}
              alt={post.titulo}
              onClick={() => setZoomed((v) => !v)}
              className={`max-w-full max-h-full transition-transform duration-300 cursor-zoom-in select-none ${
                zoomed ? 'scale-[1.8] cursor-zoom-out' : 'scale-100'
              }`}
            />
            <button
              onClick={() => setZoomed((v) => !v)}
              aria-label={zoomed ? 'Alejar imagen' : 'Acercar imagen'}
              className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
            >
              {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            </button>
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 pb-5 mb-5 border-b border-gray-100 dark:border-gray-700">
            <div>
              <h4 className="font-bold text-gray-800 dark:text-white">{post.autor}</h4>
              <span className="text-xs text-gray-500 dark:text-gray-400">{formatFecha(post.fechaCreacion)}</span>
            </div>
            {post.categoria && (
              <span className="ml-auto bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300 capitalize">
                {post.categoria}
              </span>
            )}
          </div>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">{post.titulo}</h2>

          {/* Contenido HTML enriquecido: tablas, listas, alineaciones, enlaces, etc. */}
          <div
            className="prose-content text-gray-700 dark:text-gray-300 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.contenidoCompleto || post.descripcionCorta || '' }}
          />

          {post.imagenUrl && post.posicionImagen === 'ABAJO' && (
            <div className="relative bg-black overflow-hidden flex items-center justify-center h-64 rounded-xl mt-4">
              <img
                src={post.imagenUrl}
                alt={post.titulo}
                onClick={() => setZoomed((v) => !v)}
                className={`max-w-full max-h-full transition-transform duration-300 cursor-zoom-in select-none ${
                  zoomed ? 'scale-[1.8] cursor-zoom-out' : 'scale-100'
                }`}
              />
            </div>
          )}

          {(post.etiquetas || []).length > 0 && (
            <div className="flex flex-wrap gap-2 mt-5">
              {post.etiquetas.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded-full capitalize"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <ReactionBar reacciones={reacciones} misReacciones={misReacciones} onToggle={handleToggle} />
        </div>
      </div>
    </div>
  );
}
