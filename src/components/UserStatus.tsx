import React from 'react';
import { useTranslation } from 'react-i18next';
import { User, LogOut, LogIn, UserPlus } from 'lucide-react';

interface UserStatusProps {
  currentUser: string | null;
  onShowLogin: () => void;
  onShowRegistration: () => void;
  onLogout: () => void;
}

const UserStatus: React.FC<UserStatusProps> = ({ currentUser, onShowLogin, onShowRegistration, onLogout }) => {
  const { t } = useTranslation();

  return (
    <div className="fixed top-4 right-4 z-40">
      {currentUser ? (
        <div className="flex items-center space-x-2 sm:space-x-3 bg-white/90 backdrop-blur-sm rounded-2xl px-3 sm:px-4 py-2 shadow-lg border border-white/20">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
            <User className="text-white" size={14} />
          </div>
          <span className="text-xs sm:text-sm font-semibold text-gray-800 max-w-[100px] sm:max-w-none truncate">{currentUser}</span>
          <button
            onClick={onLogout}
            className="p-1 text-gray-500 hover:text-red-600 transition-colors"
            title={t('logout')}
          >
            <LogOut size={14} />
          </button>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
          {/* Login Button */}
          <button
            onClick={onShowLogin}
            className="flex items-center space-x-1 sm:space-x-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 active:scale-95"
          >
            <LogIn size={12} />
            <span className="text-xs sm:text-sm">{t('login')}</span>
          </button>
          
          {/* Register Button */}
          <button
            onClick={onShowRegistration}
            className="flex items-center space-x-1 sm:space-x-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 active:scale-95"
          >
            <UserPlus size={12} />
            <span className="text-xs sm:text-sm">{t('createAccount')}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default UserStatus; 