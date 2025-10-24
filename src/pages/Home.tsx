import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Logo from '../components/Logo';
import UserCounter from '../components/UserCounter';
import { UtensilsCrossed, BookOpen, Star } from 'lucide-react';

const Home: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [fadeKey, setFadeKey] = useState(i18n.language);

  useEffect(() => {
    setFadeKey(i18n.language + '-' + Date.now()); // fuerza re-render y animación
  }, [i18n.language]);

  return (
    <div className="min-h-screen flex flex-col items-center px-4 sm:px-6 py-6 sm:py-8">
      <div className="w-full max-w-2xl">
        <Logo />
        {/* Contador de usuarios registrados */}
        <div className="mt-4 sm:mt-6 mb-6 sm:mb-8">
          <UserCounter />
        </div>
        <div className="mt-8 sm:mt-12 w-full">
          <div key={fadeKey + '-howto'} className="card p-4 sm:p-8 animate-fadeIn bg-gradient-to-br from-orange-50 to-amber-100 border-2 border-orange-200 shadow-xl rounded-2xl mb-6 sm:mb-8">
            <h3 className="text-base sm:text-lg font-bold mb-4 sm:mb-6">{t('how_to_use')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="flex flex-col items-center bg-white rounded-xl shadow p-4 sm:p-6 border border-orange-100">
                <UtensilsCrossed size={28} className="text-orange-500 mb-2 sm:mb-3" />
                <h4 className="font-bold text-center mb-2 text-sm sm:text-base">{t('explore_menu')}</h4>
                <p className="text-center text-gray-600 text-xs sm:text-sm">{t('explore_menu_desc')}</p>
              </div>
              <div className="flex flex-col items-center bg-white rounded-xl shadow p-4 sm:p-6 border border-orange-100">
                <BookOpen size={28} className="text-orange-500 mb-2 sm:mb-3" />
                <h4 className="font-bold text-center mb-2 text-sm sm:text-base">{t('discover_recipes')}</h4>
                <p className="text-center text-gray-600 text-xs sm:text-sm">{t('discover_recipes_desc')}</p>
              </div>
              <div className="flex flex-col items-center bg-white rounded-xl shadow p-4 sm:p-6 border border-orange-100">
                <Star size={28} className="text-orange-500 mb-2 sm:mb-3" />
                <h4 className="font-bold text-center mb-2 text-sm sm:text-base">{t('rate_suggestions')}</h4>
                <p className="text-center text-gray-600 text-xs sm:text-sm">{t('rate_suggestions_desc')}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 sm:mt-6 w-full">
          <div key={fadeKey + '-contact'} className="card p-4 sm:p-8 animate-fadeIn bg-gradient-to-br from-orange-50 to-amber-100 border-2 border-orange-200 shadow-xl rounded-2xl">
            <div className="flex flex-col items-center mb-4">
              <span className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-orange-100 border-2 border-orange-300 mb-2 shadow">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 sm:h-10 sm:w-10 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8s-9-3.582-9-8 4.03-8 9-8 9 3.582 9 8z" /></svg>
              </span>
              <h2 className="text-lg sm:text-2xl font-bold text-center text-orange-700 mb-1 drop-shadow">{t('share_recipe_title')}</h2>
            </div>
            <p className="text-center text-gray-700 mb-4 text-base sm:text-lg font-medium">
              {t('share_recipe_desc')}
            </p>
            <div className="flex flex-col items-center gap-3 mb-2">
              <span className="text-orange-600 font-semibold text-base sm:text-lg">{t('contact')}</span>
              
              {/* Contacto 1 */}
              <a href="https://api.whatsapp.com/send?phone=59163781901&text=Hola,%20quisiera%20compartir%20mi%20receta%20y%20que%20se%20pueda%20ver%20en%20la%20app%20Justito%20%C2%BFC%C3%B3mo%20la%20puedo%20enviar?" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white border border-orange-300 rounded-full px-4 py-3 text-orange-700 font-bold shadow hover:bg-orange-100 transition text-sm sm:text-base hover:scale-105 transform">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.785"/>
                </svg>
                {t('contact_1')}
              </a>

              {/* Contacto 2 */}
              <a href="https://api.whatsapp.com/send?phone=59173301029&text=Hola,%20quisiera%20compartir%20mi%20receta%20y%20que%20se%20pueda%20ver%20en%20la%20app%20Justito%20%C2%BFC%C3%B3mo%20la%20puedo%20enviar?" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white border border-orange-300 rounded-full px-4 py-3 text-orange-700 font-bold shadow hover:bg-orange-100 transition text-sm sm:text-base hover:scale-105 transform">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.785"/>
                </svg>
                {t('contact_2')}
              </a>
            </div>
            <p className="text-center text-gray-500 text-xs sm:text-sm mt-2">{t('contact_note')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;