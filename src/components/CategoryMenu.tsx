import React from 'react';
import { TranslatedText } from '../types';
import '../index.css'; // Asegura que se importe el CSS global
import { useTranslation } from 'react-i18next';

export interface Category {
  id: string;
  name: TranslatedText;
  icon?: React.ReactNode;
}

interface CategoryMenuProps {
  categories: Category[];
  selectedCategory: string;
  onSelect: (id: string) => void;
}

const CategoryMenu: React.FC<CategoryMenuProps> = ({ categories, selectedCategory, onSelect }) => {
  const { i18n } = useTranslation();
  return (
    <div className="flex gap-3 justify-start mb-6 overflow-x-auto whitespace-nowrap py-3 px-3 hide-scrollbar items-center bg-gradient-to-r from-orange-50 via-white to-orange-100 rounded-2xl shadow-xl">
      {categories.map((cat) => (
          <button
          key={cat.id}
          className={`px-4 py-3 sm:py-2 rounded-xl text-base font-semibold border-2 flex items-center justify-center whitespace-nowrap min-h-[44px] min-w-[100px] sm:min-w-[130px] shadow-md transition-all duration-200
            ${selectedCategory === cat.id
              ? 'bg-gradient-to-r from-orange-500 to-orange-400 text-white border-orange-600 scale-105 shadow-lg'
              : 'bg-white text-orange-600 border-orange-200 hover:bg-orange-100 hover:scale-105'}
          `}
          style={{ fontSize: '1.08rem', display: 'inline-flex' }}
          onClick={() => onSelect(cat.id)}
          >
          {cat.icon && <span className="mr-1">{cat.icon}</span>}
          {cat.name[i18n.language] || cat.name.es}
          </button>
        ))}
    </div>
  );
};

export default CategoryMenu;