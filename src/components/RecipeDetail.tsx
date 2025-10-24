import React, { useState, useEffect } from 'react';
import { ArrowLeft, ChefHat, Clock, Heart, Users } from 'lucide-react';
import { dishes } from '../data/dishes';
import PortionCalculator from './PortionCalculator';
import YouTubeEmbed from './YouTubeEmbed';
import { useTranslation } from 'react-i18next';
import { trackRecipeView } from '../FirebaseConfig';
import { useDishLikes } from '../hooks/useDishLikes';
import { useUser } from '../hooks/useUser';

interface RecipeDetailProps {
  dishId: string;
  onBack: () => void;
}

const UNITS_TRANSLATIONS: Record<string, Record<string, string>> = {
  es: {
    'kg': 'kg',
    'g': 'g',
    'lt': 'lt',
    'unidades': 'unidades',
    'unidad': 'unidad',
    'diente': 'diente',
  },
  en: {
    'kg': 'kg',
    'g': 'g',
    'lt': 'lt',
    'unidades': 'units',
    'unidad': 'unit',
    'diente': 'clove',
  },
  pt: {
    'kg': 'kg',
    'g': 'g',
    'lt': 'lt',
    'unidades': 'unidades',
    'unidad': 'unidade',
    'diente': 'dente',
  },
  qu: {
    'kg': 'kg',
    'g': 'g',
    'lt': 'lt',
    'unidades': 'hukkunata',
    'unidad': 'huk',
    'diente': 'kiru',
  },
};

const RecipeDetail: React.FC<RecipeDetailProps> = ({ dishId, onBack }) => {
  const [portions, setPortions] = useState(2);
  const { i18n, t } = useTranslation();
  const { currentUser, setShowRegistration } = useUser();
  const { getLikesCount, hasUserLiked, toggleLike } = useDishLikes(currentUser);
  const dish = dishes.find(d => d.id === dishId);

  // Trackear visualización de receta
  useEffect(() => {
    if (dish) {
      const dishName = typeof dish.name === 'string' ? dish.name : (dish.name['es'] || dish.name.es);
      trackRecipeView(dishName);
    }
  }, [dish]);

  const handleLike = async () => {
    if (!currentUser) {
      setShowRegistration(true);
      return;
    }

    if (dish) {
      await toggleLike(dish.id);
    }
  };

  if (!dish) {
    return (
      <div className="min-h-screen flex items-center justify-center animate-fadeIn">
        <div className="text-center">
          <div className="text-6xl mb-4">🍽️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Plato no encontrado</h2>
          <p className="text-gray-600">El plato que buscas no existe en nuestro menú.</p>
        </div>
      </div>
    );
  }

  const calculateIngredientAmount = (amount: number) => {
    const ratio = portions / dish.defaultPortions;
    return (amount * ratio).toFixed(1).replace('.0', '');
  };

  return (
    <div className="px-2 sm:px-6 py-4 sm:py-8 pb-24 animate-fadeIn">
      <div className="sticky top-0 z-30 bg-white pt-4 sm:pt-6 pb-4 -mx-2 sm:-mx-6 mb-4 sm:mb-8 shadow-xl border-b border-white/30 flex justify-start pl-2 sm:pl-6">
        <button 
          onClick={onBack}
          className="btn-primary flex items-center gap-3"
        >
          <ArrowLeft size={24} />
          <span>{t('back_to_menu', 'Volver al menú')}</span>
        </button>
      </div>
      
      <div className="card overflow-hidden mb-4 sm:mb-8">
        <div className="relative h-48 sm:h-80 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10"></div>
          <img 
            src={dish.image} 
            alt={dish.name[i18n.language] || dish.name['es']} 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      
      <div className="mb-4 sm:mb-8">
        <div className="flex items-start justify-between mb-4">
          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-gradient flex-1">{dish.name[i18n.language] || dish.name['es']}</h1>
          
          {/* Botón de like con contador */}
          <div className="flex flex-col items-center ml-2 sm:ml-6">
            <button
              onClick={handleLike}
              title={hasUserLiked(dish.id) ? 'Quitar like' : 'Dar like'}
              className={`p-3 rounded-full transition-all duration-200 transform hover:scale-110 mb-2 ${
                hasUserLiked(dish.id)
                  ? 'bg-red-500 text-white shadow-lg' 
                  : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-500 shadow-md border-2 border-gray-200'
              }`}
            >
              <Heart 
                size={24} 
                fill={hasUserLiked(dish.id) ? 'currentColor' : 'none'}
                className="transition-all duration-200"
              />
            </button>
            
            {/* Contador de likes */}
            {getLikesCount(dish.id) > 0 && (
              <div className="bg-gray-800 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                <Users size={12} />
                <span>{getLikesCount(dish.id)}</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="w-32 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mb-6"></div>
        <p className="text-gray-600 text-lg leading-relaxed">{dish.description[i18n.language] || dish.description['es']}</p>
      </div>
      
      <div className="card p-6 mb-8">
        <PortionCalculator 
          portions={portions} 
          setPortions={setPortions} 
          defaultPortions={dish.defaultPortions}
          categoryId={dish.categoryId}
        />
      </div>
      <div className="card p-4 sm:p-8 mb-4 sm:mb-8">
        <div className="flex items-center mb-4 sm:mb-6">
          <ChefHat className="text-orange-600 mr-2 sm:mr-3" size={24} />
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">{t('ingredients_title', 'Ingredientes')}</h2>
        </div>
        <div className="grid grid-cols-1 gap-2">
          {dish.ingredients.map((ingredient, index) => (
            <div key={index} className="flex items-center p-2 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-100">
              <span className="font-semibold text-gray-800 text-sm mr-2">{typeof ingredient.name === 'object' ? ingredient.name[i18n.language] || ingredient.name['es'] : ingredient.name}</span>
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-2 py-1 rounded-lg font-bold text-sm">
                = {calculateIngredientAmount(ingredient.amount)} {UNITS_TRANSLATIONS[i18n.language]?.[ingredient.unit] || ingredient.unit}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="card p-4 sm:p-8 mb-4 sm:mb-8">
        <div className="flex items-center mb-4 sm:mb-6">
          <Clock className="text-orange-600 mr-2 sm:mr-3" size={24} />
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">{t('preparation_title', 'Preparación')}</h2>
        </div>
        <div className="space-y-4 sm:space-y-6">
          {dish.steps.map((step, index) => (
            <div key={index} className="flex items-start space-x-3 sm:space-x-4">
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm flex-shrink-0">
                {index + 1}
              </div>
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg">{typeof step === 'object' ? step[i18n.language] || step['es'] : step}</p>
            </div>
          ))}
        </div>
      </div>
      
      {dish.videoUrl && (
        <div className="card p-4 sm:p-8 mb-4 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">{t('video_preparation', 'Video de preparación')}</h2>
          <YouTubeEmbed videoUrl={dish.videoUrl} />
          {dish.videoCredit && (
            <div className="mt-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                <span className="font-semibold">Créditos:</span> {dish.videoCredit}
              </p>
            </div>
          )}
          {dish.name['es'] === 'Arroz con Leche' && (
            <div className="mt-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                <span className="font-semibold">Créditos:</span> DE COCINA A COCINA
              </p>
            </div>
          )}
          {dish.name['es'] === 'Sopa de Arroz' && (
            <div className="mt-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                <span className="font-semibold">Créditos:</span> Achiote
              </p>
            </div>
          )}
          {dish.name['es'] === 'Saice' && (
            <div className="mt-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                <span className="font-semibold">Créditos:</span> CocinaSolo
              </p>
            </div>
          )}
          {dish.name['es'] === 'Picante de Gallina Criolla' && (
            <div className="mt-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                <span className="font-semibold">Créditos:</span> RISSOLEE
              </p>
            </div>
          )}
          {dish.name['es'] === 'Humintas' && (
            <div className="mt-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                <span className="font-semibold">Créditos:</span> Cocinandotelo
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RecipeDetail;