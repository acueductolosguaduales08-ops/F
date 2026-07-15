import { useState } from 'react';
import { X, Info, AlertTriangle, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { HomeAPI } from '../../api/home';

const WAVE_PATH =
  'M0,256L11.4,240C22.9,224,46,192,69,192C91.4,192,114,224,137,234.7C160,245,183,235,206,213.3C228.6,192,251,160,274,149.3C297.1,139,320,149,343,181.3C365.7,213,389,267,411,282.7C434.3,299,457,277,480,250.7C502.9,224,526,192,549,181.3C571.4,171,594,181,617,208C640,235,663,277,686,256C708.6,235,731,149,754,122.7C777.1,96,800,128,823,165.3C845.7,203,869,245,891,224C914.3,203,937,117,960,112C982.9,107,1006,181,1029,197.3C1051.4,213,1074,171,1097,144C1120,117,1143,107,1166,133.3C1188.6,160,1211,224,1234,218.7C1257.1,213,1280,139,1303,133.3C1325.7,128,1349,192,1371,192C1394.3,192,1417,128,1429,96L1440,64L1440,320L1428.6,320Z';

const PRIORIDAD_STYLE = {
  ALTA: { cls: 'ntf-alta', Icon: ShieldAlert },
  MEDIA: { cls: 'ntf-media', Icon: AlertTriangle },
  BAJA: { cls: 'ntf-baja', Icon: CheckCircle2 },
};

function formatFecha(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch {
    return iso;
  }
}

export default function NotificationsDrawer({ open, onClose }) {
  const [dismissed, setDismissed] = useState([]);

  const { data, loading, error } = useFetch(
    () => HomeAPI.notificacionesPublicas({ page: 0, size: 5 }),
    []
  );

  const notificaciones = (data?.content || []).filter((n) => !dismissed.includes(n.id));

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} aria-hidden="true" />}
      <div
        className={`fixed top-0 right-0 h-screen w-full sm:w-96 bg-white dark:bg-dark-card shadow-2xl z-50 transform transition-transform duration-300 pt-16 px-4 overflow-y-auto border-l border-gray-200 dark:border-gray-800 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center mb-6 mt-4">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Notificaciones</h2>
          <button
            onClick={onClose}
            className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            <X className="w-5 h-5 text-gray-700 dark:text-gray-200" />
          </button>
        </div>

        <div className="flex flex-col gap-4 items-center pb-8">
          {loading && (
            <>
              <div className="ntf-item animate-pulse bg-gray-100 dark:bg-gray-800" />
              <div className="ntf-item animate-pulse bg-gray-100 dark:bg-gray-800" />
            </>
          )}

          {error && (
            <p className="text-sm text-gray-400 text-center py-8">No se pudieron cargar las notificaciones.</p>
          )}

          {!loading && !error && notificaciones.length === 0 && (
            <p className="text-sm text-gray-400 text-center py-8">No hay notificaciones por ahora.</p>
          )}

          {!loading &&
            notificaciones.map((n) => {
              const { cls, Icon } = PRIORIDAD_STYLE[n.prioridad] || PRIORIDAD_STYLE.BAJA;
              return (
                <div key={n.id} className={`ntf-item ${cls}`}>
                  <svg className="wave" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
                    <path d={WAVE_PATH} fillOpacity="1" />
                  </svg>
                  <div className="icon-container">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col justify-center items-start flex-grow overflow-hidden">
                    <p className="font-bold text-sm text-gray-800 dark:text-gray-100 truncate w-full">{n.titulo}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate w-full">{n.descripcionCorta}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">{formatFecha(n.fechaPublicacion)}</p>
                  </div>
                  <button
                    onClick={() => setDismissed((prev) => [...prev, n.id])}
                    aria-label="Cerrar notificación"
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
        </div>
      </div>
    </>
  );
}
