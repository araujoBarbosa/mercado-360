import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { APP_CONFIG } from '../../lib/config';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white font-bold text-xl">
                M
              </div>
              <span className="text-xl font-heading font-bold tracking-tight text-gray-900">
                {APP_CONFIG.name}
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Sua plataforma premium para comprar e vender. Experiência unificada, segura e rápida para todos os momentos.
            </p>
            <div className="flex items-center gap-4 text-gray-400">
               <a href={APP_CONFIG.socials.instagram} className="hover:text-primary-600 transition-colors"><Instagram size={20} /></a>
               <a href={APP_CONFIG.socials.twitter} className="hover:text-primary-600 transition-colors"><Twitter size={20} /></a>
               <a href={APP_CONFIG.socials.facebook} className="hover:text-primary-600 transition-colors"><Facebook size={20} /></a>
               <a href={APP_CONFIG.socials.linkedin} className="hover:text-primary-600 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="font-heading font-semibold text-gray-900 mb-6">Comprar</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-primary-600 transition-colors">Ofertas Flash</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Categorias</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Lojas Oficiais</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Novidades</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="font-heading font-semibold text-gray-900 mb-6">Suporte</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-primary-600 transition-colors">Central de Ajuda</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Como comprar</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Métodos de Pagamento</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Garantia {APP_CONFIG.shortName}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-gray-900 mb-6">Contato</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-600 shrink-0 mt-0.5" />
                <span>{APP_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-600 shrink-0" />
                <span>{APP_CONFIG.contactEmail}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary-600 shrink-0" />
                <span>0800 123 4567</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} {APP_CONFIG.name}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-gray-600">Privacidade</a>
            <a href="#" className="hover:text-gray-600">Termos</a>
            <a href="#" className="hover:text-gray-600">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};