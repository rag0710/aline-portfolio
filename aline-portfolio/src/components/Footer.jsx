import { useTranslation } from 'react-i18next';
import { Heart } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0b0e14] border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          {/* Logo and Copyright */}
          <div className="text-center md:text-left">
            <button
              onClick={scrollToTop}
              className="text-2xl font-bold text-white hover:text-white/80 transition-colors duration-200 mb-2"
            >
              ALINE
            </button>
            <p className="text-white/60 text-sm">
              {t('footer.copyright')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex items-center space-x-8">
            <button
              onClick={() => {
                const element = document.getElementById('projects');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-white/60 hover:text-white transition-colors duration-200 text-sm"
            >
              {t('navbar.projects')}
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('about');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-white/60 hover:text-white transition-colors duration-200 text-sm"
            >
              {t('navbar.about')}
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-white/60 hover:text-white transition-colors duration-200 text-sm"
            >
              {t('navbar.contact')}
            </button>
          </div>

          {/* Made with love */}
          <div className="flex items-center space-x-2 text-white/60 text-sm">
            <span>Feito com</span>
            <Heart className="text-red-400" size={16} fill="currentColor" />
            <span>e tecnologia</span>
          </div>
        </div>

        {/* Bottom border */}
        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-white/40 text-xs">
            Desenvolvido com React, Tailwind CSS e Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

