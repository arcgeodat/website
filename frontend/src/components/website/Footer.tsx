import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import type { Translations } from '../../translations';

interface FooterProps {
  translations: Translations;
}

const Footer: React.FC<FooterProps> = ({ translations }) => {
  const location = useLocation();

  const handleServicesScroll = () => {
    if (location.pathname !== '/') return;
    const element = document.getElementById('services');
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center space-x-3 mb-6">
              <img
                src="/logo-removebg.webp"
                alt="Arcgeodat Moldova"
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
                className="w-20 h-20 object-contain bg-white rounded-xl p-1"
              />
              <div>
                <p className="text-gray-300 text-sm font-medium">{translations.tagline}</p>
              </div>
            </Link>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              {translations.footer.description}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">{translations.footer.services}</h4>
            <ul className="space-y-3">
              {[
                translations.services.cadastral.title,
                translations.services.surveying.title,
                translations.services.topographic.title,
                translations.services.modeling.title,
                translations.services.consulting.title,
              ].map((serviceTitle, idx) => (
                <li key={idx}>
                  <Link
                    to="/#services"
                    onClick={handleServicesScroll}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {serviceTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">
              <Link to="/contact" className="hover:text-blue-400 transition-colors">
                {translations.footer.contact}
              </Link>
            </h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <a href="tel:+37368534760" className="text-gray-300 hover:text-blue-400 transition-colors">
                  +373 68 534 760
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <a href="mailto:arcgeodat@gmail.com" className="text-gray-300 hover:text-blue-400 transition-colors">
                  arcgeodat@gmail.com
                </a>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  str. Miron Costin 25, of. 116
                  <br />
                  Chișinău, Moldova
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2009 - {new Date().getFullYear()} Arcgeodat SRL. {translations.footer.rights}
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/contact" className="text-gray-400 hover:text-white text-sm transition-colors">
              {translations.nav.contact}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
