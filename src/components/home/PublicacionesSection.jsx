import { useMemo } from 'react';
import { Megaphone } from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { HomeAPI } from '../../api/home';
import { GALLERY_CATEGORY } from '../../api/publicaciones';

function formatFecha(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch {
    return iso;
  }
}

// Convierte el contenidoCompleto (HTML enriquecido) a texto plano para la vista previa de la tarjeta.
function toPlainText(html) {
  if (!html) return '';
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent || div.innerText || '';
}

export default function PublicacionesSection({ onOpenItem }) {
  const { data, loading, error } = useFetch(() => HomeAPI.publicacionesPublicas({ page: 0, size: 24 }), []);

  const publicaciones = useMemo(() => {
    const content = data?.content || [];
    return content.filter((p) => (p.categoria || '').toLowerCase() !== GALLERY_CATEGORY);
  }, [data]);

  return (
    <section id="publicaciones" className="mt-6">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <Megaphone className="w-5 h-5 text-brand" />
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Publicaciones</h2>
        </div>
      </div>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-64 rounded-2xl bg-gray-100 dark:bg-dark-card animate-pulse" />
          <div className="h-64 rounded-2xl bg-gray-100 dark:bg-dark-card animate-pulse" />
        </div>
      )}

      {error && <p className="text-sm text-gray-400">No se pudieron cargar las publicaciones.</p>}

      {!loading && !error && publicaciones.length === 0 && (
        <p className="text-sm text-gray-400 py-6">Aún no hay publicaciones para mostrar.</p>
      )}

      {!loading && publicaciones.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publicaciones.map((post) => (
            <article
              key={post.id}
              onClick={() => onOpenItem(post)}
              className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-center mb-3">
                <div>
                  <p className="font-bold text-sm text-gray-800 dark:text-gray-100">{post.autor}</p>
                  <p className="text-xs text-gray-500">{formatFecha(post.fechaCreacion)}</p>
                </div>
                {post.categoria && (
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300 capitalize">
                    {post.categoria}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-850 dark:text-white">{post.titulo}</h3>
              {post.posicionImagen !== 'ABAJO' && post.imagenUrl && (
                <img
                  src={post.imagenUrl}
                  alt={post.titulo}
                  className="w-full h-40 object-cover rounded-xl mb-3"
                  loading="lazy"
                />
              )}
              <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
                {post.descripcionCorta || toPlainText(post.contenidoCompleto)}
              </p>
              {post.posicionImagen === 'ABAJO' && post.imagenUrl && (
                <img
                  src={post.imagenUrl}
                  alt={post.titulo}
                  className="w-full h-40 object-cover rounded-xl mt-3"
                  loading="lazy"
                />
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
