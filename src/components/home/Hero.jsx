import logo from '../../assets/logo-losguaduales.png';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative w-full h-56 md:h-72 bg-gray-300 dark:bg-dark-muted md:rounded-3xl overflow-hidden shadow-sm group"
    >
      <img
        src={logo}
        alt="Acueducto Los Guaduales"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
      <svg
        className="absolute bottom-0 w-full h-12 text-gray-50 dark:text-dark-bg pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1440 320"
        fill="currentColor"
      >
        <path d="M0,224L120,213.3C240,203,480,181,720,186.7C960,192,1200,224,1320,240L1440,256L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"></path>
      </svg>
    </section>
  );
}
