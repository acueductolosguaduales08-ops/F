import { Video, PlayCircle } from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { HomeAPI } from '../../api/home';

export default function VideosSection() {
  const { data, loading, error } = useFetch(() => HomeAPI.videosPublicos(), []);
  const videos = data || [];

  if (!loading && !error && videos.length === 0) return null;

  return (
    <section id="videos" className="mt-6">
      <div className="flex items-center gap-2 mb-4">
        <Video className="w-5 h-5 text-brand" />
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Videos</h2>
      </div>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="h-40 rounded-2xl bg-gray-100 dark:bg-dark-card animate-pulse" />
          <div className="h-40 rounded-2xl bg-gray-100 dark:bg-dark-card animate-pulse" />
        </div>
      )}

      {error && <p className="text-sm text-gray-400">No se pudieron cargar los videos.</p>}

      {!loading && videos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {videos.map((v) => (
            <a
              key={v.id}
              href={v.url || v.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="relative bg-white dark:bg-dark-card rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 group"
            >
              <div className="w-full h-40 bg-gray-200 dark:bg-dark-muted flex items-center justify-center">
                {v.miniaturaUrl ? (
                  <img src={v.miniaturaUrl} alt={v.titulo} className="w-full h-full object-cover" />
                ) : (
                  <PlayCircle className="w-10 h-10 text-gray-400" />
                )}
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100 truncate">{v.titulo}</h3>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
