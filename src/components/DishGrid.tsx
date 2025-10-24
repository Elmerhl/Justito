import React from 'react';
import { Dish } from '../types';
import { useTranslation } from 'react-i18next';
import { Heart, Users } from 'lucide-react';
import { useDishLikes } from '../hooks/useDishLikes';
import { useUser } from '../hooks/useUser';

interface DishGridProps {
  dishes: Dish[];
  onSelectDish?: (id: string) => void;
}

const DishGrid: React.FC<DishGridProps> = ({ dishes, onSelectDish }) => {
  const { i18n, t } = useTranslation();
  const { currentUser, setShowRegistration } = useUser();
  const { getLikesCount, hasUserLiked, toggleLike } = useDishLikes(currentUser);

  const handleLike = async (e: React.MouseEvent, dishId: string) => {
    e.stopPropagation(); // Evitar que se abra el plato
    e.preventDefault(); // Prevenir comportamiento por defecto
    
    if (!currentUser) {
      setShowRegistration(true);
      return;
    }

    await toggleLike(dishId);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {dishes.map((dish, index) => {
        const likesCount = getLikesCount(dish.id);
        const userHasLiked = hasUserLiked(dish.id);
        
        return (
          <div 
            key={dish.id}
            data-dish-id={dish.id}
            className="bg-white rounded-2xl shadow-2xl border border-red-300 overflow-hidden cursor-pointer group animate-slideUp"
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={onSelectDish ? () => onSelectDish(dish.id) : undefined}
          >
            <div className="relative h-48 sm:h-56 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10"></div>
              
              {/* Botón de like */}
              <button
                onClick={(e) => handleLike(e, dish.id)}
                title={userHasLiked ? 'Quitar like' : 'Dar like'}
                className={`absolute top-3 right-3 z-20 p-2 rounded-full backdrop-blur-sm transition-all duration-200 transform hover:scale-110 ${
                  userHasLiked 
                    ? 'bg-red-500/90 text-white shadow-lg' 
                    : 'bg-white/90 text-gray-600 hover:bg-red-50 hover:text-red-500 hover:shadow-md'
                }`}
              >
                <Heart 
                  size={20} 
                  fill={userHasLiked ? 'currentColor' : 'none'}
                  className="transition-all duration-200"
                />
              </button>
              
              {/* Contador de likes */}
              {likesCount > 0 && (
                <div className="absolute top-3 left-3 z-20 bg-black/50 text-white px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm flex items-center space-x-1">
                  <Users size={12} />
                  <span>{likesCount}</span>
                </div>
              )}
              
              <img 
                src={dish.image} 
                alt={dish.name[i18n.language] || dish.name['es']} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-gray-100 mb-2 sm:mb-3 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors duration-300">
                {dish.name[i18n.language] || dish.name['es']}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 leading-relaxed">
                {dish.description[i18n.language] || dish.description['es']}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-500 dark:bg-orange-400 rounded-full"></div>
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    {dish.ingredients.length} {t('ingredients', 'ingredientes')}
                  </span>
                </div>
                <div className="text-orange-600 dark:text-orange-400 font-bold text-sm">
                  {t('see_recipe', 'Ver receta')} →
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DishGrid;