import React, { useState, useEffect } from 'react';
import { Users, TrendingUp } from 'lucide-react';
import { suscribirseAContadorUsuarios, obtenerContadorUsuarios } from '../FirebaseConfig';

const UserCounter: React.FC = () => {
  const [userCount, setUserCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Obtener contador inicial
    const obtenerContadorInicial = async () => {
      try {
        const count = await obtenerContadorUsuarios();
        setUserCount(count);
        setLoading(false);
      } catch (error) {
        console.error('Error obteniendo contador inicial:', error);
        setLoading(false);
      }
    };

    obtenerContadorInicial();

    // Suscribirse a cambios en tiempo real
    const unsubscribe = suscribirseAContadorUsuarios((count) => {
      setUserCount(count);
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-3 sm:p-4 shadow-lg border border-orange-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Users className="text-white" size={16} />
            </div>
            <div>
              <p className="text-white/80 text-xs sm:text-sm font-medium">Usuarios Registrados</p>
              <div className="w-8 h-4 bg-white/30 rounded animate-pulse"></div>
            </div>
          </div>
          <div className="flex items-center space-x-1 text-white/80">
            <TrendingUp size={14} />
            <span className="text-xs sm:text-sm font-medium hidden sm:block">Activos</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-3 sm:p-4 shadow-lg border border-orange-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Users className="text-white" size={16} />
          </div>
          <div>
            <p className="text-white/80 text-xs sm:text-sm font-medium">Usuarios Registrados</p>
            <p className="text-white text-xl sm:text-2xl font-bold">{userCount}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1 text-white/80">
          <TrendingUp size={14} />
          <span className="text-xs sm:text-sm font-medium hidden sm:block">Activos</span>
        </div>
      </div>
    </div>
  );
};

export default UserCounter; 