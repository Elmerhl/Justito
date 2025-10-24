import React from 'react';
import { useTranslation } from 'react-i18next';
import { ChefHat, Heart, Users } from 'lucide-react';

interface EmptyCategoryMessageProps {
  categoryName: string;
  departmentName: string;
}

const EmptyCategoryMessage: React.FC<EmptyCategoryMessageProps> = ({ categoryName, departmentName }) => {
  const { t, i18n } = useTranslation();

  const messages = {
    es: {
      title: `¡Aún no tenemos recetas de ${categoryName.toLowerCase()} de ${departmentName}!`,
      subtitle: '¿Tienes una receta tradicional que quieras compartir?',
      description: 'Ayúdanos a enriquecer nuestra colección de recetas bolivianas con tus conocimientos culinarios.',
      callToAction: '¡Comparte tu receta!',
      features: [
        'Preserva tradiciones culinarias',
        'Ayuda a otros a descubrir sabores únicos',
        'Contribuye a la cultura gastronómica boliviana'
      ]
    },
    en: {
      title: `We don't have ${categoryName.toLowerCase()} recipes from ${departmentName} yet!`,
      subtitle: 'Do you have a traditional recipe you\'d like to share?',
      description: 'Help us enrich our collection of Bolivian recipes with your culinary knowledge.',
      callToAction: 'Share your recipe!',
      features: [
        'Preserve culinary traditions',
        'Help others discover unique flavors',
        'Contribute to Bolivian gastronomic culture'
      ]
    },
    pt: {
      title: `Ainda não temos receitas de ${categoryName.toLowerCase()} de ${departmentName}!`,
      subtitle: 'Você tem uma receita tradicional que gostaria de compartilhar?',
      description: 'Ajude-nos a enriquecer nossa coleção de receitas bolivianas com seu conhecimento culinário.',
      callToAction: 'Compartilhe sua receita!',
      features: [
        'Preserve tradições culinárias',
        'Ajude outros a descobrir sabores únicos',
        'Contribua para a cultura gastronômica boliviana'
      ]
    },
    qu: {
      title: `¡${departmentName}mantapacha ${categoryName.toLowerCase()} mikuykunata mana kanchu!`,
      subtitle: '¿Tradicional mikuy kachkanchu apaykuyta munasqayki?',
      description: 'Bolivia mikuykunata yanapaykuy, mikuy yachaykiwan.',
      callToAction: '¡Mikuyki apaykuy!',
      features: [
        'Mikuy tradiciones waqaychay',
        'Hukkunata yanapay sumaq mikuy tarinankupaq',
        'Bolivia gastronomía culturapi yanapay'
      ]
    }
  };

  const currentMessages = messages[i18n.language as keyof typeof messages] || messages.es;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center animate-fadeIn">
      {/* Icono principal */}
      <div className="mb-6">
        <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-amber-200 rounded-full flex items-center justify-center shadow-lg">
          <ChefHat className="text-orange-600" size={48} />
        </div>
      </div>

      {/* Título y subtítulo */}
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
        {currentMessages.title}
      </h2>
      <p className="text-lg text-orange-600 font-semibold mb-4">
        {currentMessages.subtitle}
      </p>

      {/* Descripción */}
      <p className="text-gray-600 text-base sm:text-lg max-w-2xl mb-8 leading-relaxed">
        {currentMessages.description}
      </p>

      {/* Características */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-4xl">
        {currentMessages.features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center p-4 bg-white rounded-xl shadow-md border border-orange-100">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mb-3">
              {index === 0 && <ChefHat className="text-white" size={24} />}
              {index === 1 && <Heart className="text-white" size={24} />}
              {index === 2 && <Users className="text-white" size={24} />}
            </div>
            <p className="text-gray-700 text-sm font-medium text-center">
              {feature}
            </p>
          </div>
        ))}
      </div>

      {/* Llamada a la acción */}
      <a 
        href="https://docs.google.com/forms/d/e/1FAIpQLSfLogUIFb2fjnCDoy9SBu8Tg9n4Zezd8yULE3OG-BfcD5Gq8Q/viewform?usp=header"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer inline-block"
      >
        <div className="flex items-center space-x-2">
          <ChefHat size={24} />
          <span className="font-bold text-lg">
            {currentMessages.callToAction}
          </span>
        </div>
      </a>

      {/* Información de contacto */}
      <div className="mt-8 p-4 bg-gradient-to-r from-gray-50 to-orange-50 rounded-xl border border-orange-200">
        <p className="text-gray-600 text-sm">
          <span className="font-semibold">Formulario:</span> Al hacer clic en el botón de arriba, se abrirá un formulario donde podrás compartir tu receta tradicional con todos los detalles necesarios.
        </p>
      </div>
    </div>
  );
};

export default EmptyCategoryMessage; 