import React, { useState, useMemo } from 'react';
import { categories, departments } from '../data/categories';
import { dishes } from '../data/dishes';
import CategoryMenu from '../components/CategoryMenu';
import DepartmentMenu from '../components/DepartmentMenu';
import DishGrid from '../components/DishGrid';
import RecipeDetail from '../components/RecipeDetail';
import EmptyCategoryMessage from '../components/EmptyCategoryMessage';
import { useDishLikes } from '../hooks/useDishLikes';
import { useUser } from '../hooks/useUser';

import { useTranslation } from 'react-i18next';

interface MenuProps {
  selectedDishId?: string | null;
  setSelectedDishId?: (id: string | null) => void;
}

const Menu: React.FC<MenuProps> = ({ selectedDishId: externalSelectedDishId, setSelectedDishId: externalSetSelectedDishId }) => {
  const { t, i18n } = useTranslation();
  const { currentUser } = useUser();
  const { getLikesCount } = useDishLikes(currentUser);
  const [selectedDepartment, setSelectedDepartment] = useState('tarija');
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);
  const [internalSelectedDishId, setInternalSelectedDishId] = useState<string | null>(null);
  
  // Usar el estado externo si se proporciona, sino usar el interno
  const selectedDishId = externalSelectedDishId !== undefined ? externalSelectedDishId : internalSelectedDishId;
  const setSelectedDishId = externalSetSelectedDishId || setInternalSelectedDishId;

  const handleDepartmentChange = (id: string) => {
    setSelectedDepartment(id);
    setSelectedDishId(null);
  };
  const handleCategoryChange = (id: string) => {
    setSelectedCategory(id);
    setSelectedDishId(null);
  };

  // Filtrar y ordenar platos por departamento, categoría y popularidad
  const filteredDishes = useMemo(() => {
    const filtered = dishes.filter(
      (dish) =>
        dish.department === selectedDepartment &&
        (selectedCategory === 'todos' || dish.categoryId === selectedCategory)
    );

    // Ordenar por likes reales de Firebase (más populares primero)
    const sorted = filtered.sort((a, b) => {
      const likesA = getLikesCount(a.id);
      const likesB = getLikesCount(b.id);
      return likesB - likesA; // Más likes primero
    });

    return sorted;
  }, [selectedDepartment, selectedCategory, getLikesCount, i18n.language]);

  // Verificar si la categoría seleccionada no tiene recetas en el departamento seleccionado
  const isCategoryEmpty = selectedCategory !== 'todos' && filteredDishes.length === 0;

  // Obtener nombres para el mensaje
  const selectedCategoryData = categories.find(cat => cat.id === selectedCategory);
  const selectedDepartmentData = departments.find(dep => dep.id === selectedDepartment);
  
  const categoryName = selectedCategoryData ? 
    (selectedCategoryData.name[i18n.language as keyof typeof selectedCategoryData.name] || selectedCategoryData.name.es) : 
    selectedCategory;
  const departmentName = selectedDepartmentData ? selectedDepartmentData.name : selectedDepartment;



  return (
    <div className="min-h-screen bg-gray-50 px-2 sm:px-6 py-6 sm:py-8 animate-fadeIn">
      <div className="max-w-4xl mx-auto">
        {selectedDishId ? (
          <RecipeDetail
            dishId={selectedDishId}
            onBack={() => setSelectedDishId(null)}
          />
        ) : (
          <>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-gradient mb-3">{t('our_menu')}</h1>
            <div className="w-24 sm:w-32 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mb-6"></div>
            {/* Menú de departamentos */}
            <DepartmentMenu
              departments={departments}
              selectedDepartment={selectedDepartment}
              onSelect={handleDepartmentChange}
            />
            {/* Menú de categorías */}
            <CategoryMenu
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={handleCategoryChange}
            />
            {/* Mostrar mensaje motivacional si la categoría está vacía, o platos si hay contenido */}
            {isCategoryEmpty ? (
              <EmptyCategoryMessage 
                categoryName={categoryName} 
                departmentName={departmentName} 
              />
            ) : (
              <DishGrid dishes={filteredDishes} onSelectDish={(id) => setSelectedDishId(id)} />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Menu;
