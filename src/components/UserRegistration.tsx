import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { User, Lock, Eye, EyeOff, LogIn, UserPlus, X } from 'lucide-react';

interface UserRegistrationProps {
  onRegister: (username: string, password: string) => void;
  onLogin: (username: string, password: string) => void;
  onCancel: () => void;
  isVisible: boolean;
}

const UserRegistration: React.FC<UserRegistrationProps> = ({ onRegister, onLogin, onCancel, isVisible }) => {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError(t('errorUsernameRequired'));
      return;
    }

    if (!password.trim()) {
      setError(t('errorPasswordRequired'));
      return;
    }

    if (!isLoginMode && password.length < 4) {
      setError(t('errorPasswordTooShort'));
      return;
    }

    try {
      if (isLoginMode) {
        onLogin(username.trim(), password);
      } else {
        onRegister(username.trim(), password);
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : t('errorGeneric'));
    }
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setError('');
    setUsername('');
    setPassword('');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white rounded-t-3xl p-6 pb-4 relative z-10">
          <button
            onClick={onCancel}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-2"
          >
            <X size={24} />
          </button>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
              {isLoginMode ? <LogIn className="text-white" size={32} /> : <UserPlus className="text-white" size={32} />}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
              {isLoginMode ? t('loginAccount') : t('createUserAccount')}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              {isLoginMode ? t('loginDescription') : t('createUserDescription')}
            </p>
          </div>
        </div>

        {/* Contenido */}
        <div className="p-6 pt-0">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t('username')}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-base"
                  placeholder={t('usernamePlaceholder')}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t('password')}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-base"
                  placeholder={t('passwordPlaceholder')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-red-700 text-sm">
                {error}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 py-3 px-6 border-2 border-gray-300 text-gray-700 rounded-2xl font-semibold hover:bg-gray-50 transition-all duration-200 text-base"
              >
                {t('cancel')}
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 active:scale-95 text-base"
              >
                {isLoginMode ? t('login') : t('createAccount')}
              </button>
            </div>

            <div className="text-center pt-4 pb-4">
              <button
                type="button"
                onClick={toggleMode}
                className="text-orange-600 hover:text-orange-700 font-semibold text-sm transition-colors"
              >
                {isLoginMode ? t('dontHaveAccount') : t('alreadyHaveAccount')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserRegistration; 