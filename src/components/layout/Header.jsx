import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Bell, Moon, Sun, LogIn, LogOut, ShieldCheck } from 'lucide-react';
import logo from '../../assets/logo-losguaduales.png';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import NotificationsDrawer from './NotificationsDrawer';
import LoginModal from '../common/LoginModal';

// type: 'anchor' navega al Home y baja a la sección; 'route' navega a otra página.
const MENU_ITEMS = [
  { name: 'Inicio', type: 'route', to: '/', roles: ['ASOCIADO', 'TESORERO', 'ADMINISTRADOR', null] },
  { name: 'Consultar estado del servicio', type: 'anchor', to: '#consulta', roles: ['ASOCIADO', 'TESORERO', 'ADMINISTRADOR', null] },
  { name: 'Galería', type: 'anchor', to: '#galeria', roles: ['ASOCIADO', 'TESORERO', 'ADMINISTRADOR', null] },
  { name: 'Publicaciones', type: 'anchor', to: '#publicaciones', roles: ['ASOCIADO', 'TESORERO', 'ADMINISTRADOR', null] },
  { name: 'Encuestas', type: 'route', to: '/encuestas', roles: ['ASOCIADO', 'TESORERO', 'ADMINISTRADOR', null] },
];

export default function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const { theme, toggleTheme, isDark } = useTheme();
  const { isAuthenticated, usuario, rol, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const closeSidebar = () => setSidebarOpen(false);

  const handleMenuClick = (item) => {
    closeSidebar();
    if (item.type === 'route') {
      navigate(item.to);
      return;
    }
    // Ancla dentro del Home: si no estamos ahí, navega primero y luego hace scroll.
    const sectionId = item.to.replace('#', '');
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md shadow-sm">
        <div className="flex items-center justify-between px-4 py-3 max-w-6xl mx-auto relative">
          <div className="flex items-center gap-3">
            <button
              aria-label={sidebarOpen ? 'Cerrar menú' : 'Abrir menú'}
              className={`burger ${sidebarOpen ? 'is-open' : ''}`}
              onClick={() => setSidebarOpen((v) => !v)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            <button onClick={() => navigate('/')} className="shrink-0">
              <img src={logo} alt="Acueducto Los Guaduales" className="w-9 h-9 rounded-full object-cover" />
            </button>
            <h1 className="font-bold text-base sm:text-lg tracking-wide text-gray-800 dark:text-white">
              {location.pathname === '/encuestas' ? 'Encuestas' : 'Home'}
            </h1>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleTheme}
              aria-label="Cambiar modo de color"
              className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setNotifOpen(true)}
              aria-label="Ver notificaciones"
              className="relative p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <Bell className="w-5 h-5" />
            </button>

            {!isAuthenticated ? (
              <button
                onClick={() => setLoginOpen(true)}
                className="ml-1 flex items-center gap-2 px-3 py-2 bg-brand hover:bg-brand-dark text-white text-sm font-semibold rounded-xl transition-colors"
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">Iniciar sesión</span>
              </button>
            ) : (
              <button
                onClick={logout}
                className="ml-1 flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm font-semibold rounded-xl transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Salir</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Fondo oscuro al abrir sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30" onClick={closeSidebar} aria-hidden="true" />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-72 bg-white dark:bg-gray-900 shadow-2xl pt-20 px-6 z-40 overflow-y-auto flex flex-col transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">
          <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Menú de navegación</h2>
          <ul className="space-y-1">
            {MENU_ITEMS.filter((item) => item.roles.includes(rol)).map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => handleMenuClick(item)}
                  className="w-full text-left block p-3 text-sm font-medium rounded-lg text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <h2 className="text-lg font-bold mb-4 border-b border-gray-200 dark:border-gray-700 pb-2 text-gray-800 dark:text-white">
          Configuración
        </h2>

        <div className="flex items-center justify-between mb-6">
          <span className="font-medium text-sm text-gray-700 dark:text-gray-200">Modo oscuro</span>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 focus:outline-none"
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-gray-700" />}
          </button>
        </div>

        {isAuthenticated ? (
          <div className="mt-2 w-full flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 text-brand-dark dark:text-blue-300 rounded-xl text-sm font-bold">
            <ShieldCheck className="w-5 h-5" />
            <span className="truncate">
              {usuario?.username} · {rol}
            </span>
          </div>
        ) : (
          <button
            onClick={() => {
              closeSidebar();
              setLoginOpen(true);
            }}
            className="mt-2 w-full flex items-center gap-3 p-3 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 text-brand-dark dark:text-blue-300 rounded-xl text-sm font-bold transition-colors"
          >
            <LogIn className="w-5 h-5" />
            Iniciar sesión (Admin / Tesorero)
          </button>
        )}
      </aside>

      <NotificationsDrawer open={notifOpen} onClose={() => setNotifOpen(false)} />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
