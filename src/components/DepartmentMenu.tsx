import React from 'react';
import '../index.css'; // Asegura que se importe el CSS global

export interface Department {
  id: string;
  name: string;
}

interface DepartmentMenuProps {
  departments: Department[];
  selectedDepartment: string;
  onSelect: (id: string) => void;
}

const DepartmentMenu: React.FC<DepartmentMenuProps> = ({ departments, selectedDepartment, onSelect }) => {
  return (
    <div className="flex gap-3 justify-start mb-6 overflow-x-auto whitespace-nowrap py-3 px-3 items-center bg-gradient-to-r from-orange-50 via-white to-orange-100 rounded-2xl shadow-xl department-scroll" style={{ scrollbarWidth: 'thin', scrollbarColor: '#f97316 #fef3c7' }}>
      {departments.map((dep) => (
        <button
          key={dep.id}
          className={`px-4 py-3 sm:py-2 rounded-xl text-base font-semibold border-2 flex items-center justify-center whitespace-nowrap min-h-[44px] min-w-[100px] sm:min-w-[130px] shadow-md transition-all duration-200
            ${selectedDepartment === dep.id
              ? 'bg-gradient-to-r from-orange-500 to-orange-400 text-white border-orange-600 scale-105 shadow-lg'
              : 'bg-white text-orange-600 border-orange-200 hover:bg-orange-100 hover:scale-105'}
          `}
          style={{ fontSize: '1.08rem', display: 'inline-flex' }}
          onClick={() => onSelect(dep.id)}
        >
          {dep.name}
        </button>
      ))}
    </div>
  );
};

export default DepartmentMenu; 