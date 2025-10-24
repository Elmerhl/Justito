import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { User, Lock, Eye, EyeOff, LogIn, X } from 'lucide-react';

interface LoginModalProps {
  onLogin: (username: string, password: string) => void;
  onClose: () => void;
  onSwitchToRegister: () => void;
  isVisible: boolean;
}

const LoginModal: React.FC<LoginModalProps> = ({ onLogin, onClose, onSwitchToRegister, isVisible }) => {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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

    try {
      onLogin(username.trim(), password);
    } catch (error) {
      setError(error instanceof Error ? error.message : t('errorGeneric'));
    }
  };

  const handleClose = () => {
    setUsername('');
    setPassword('');
    setError('');
    setShowPassword(false);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 p-2 sm:p-4 pt-4 sm:pt-8 overflow-y-auto">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md mx-2 sm:mx-4 my-4 sm:my-8 animate-in slide-in-from-bottom-4 duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 sm:p-6 text-white relative">
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white hover:text-orange-200 transition-colors p-1"
          >
            <X size={20} className="sm:w-6 sm:h-6" />
          </button>
          <div className="flex items-center space-x-2 sm:space-x-3 pr-8">
            <LogIn size={24} className="sm:w-7 sm:h-7" />
            <h2 className="text-xl sm:text-2xl font-bold">{t('login')}</h2>
          </div>
          <p className="text-orange-100 mt-1 sm:mt-2 text-sm sm:text-base">{t('loginSubtitle')}</p>
        </div>

        {/* Form */}
        <div className="p-4 sm:p-6">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Username */}
            <div>
              <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                {t('username')}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 sm:py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-base"
                  placeholder={t('usernamePlaceholder')}
                  autoComplete="username"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                {t('password')}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 sm:py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-base"
                  placeholder={t('passwordPlaceholder')}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 sm:py-4 px-4 rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg text-base"
            >
              <span className="flex items-center justify-center space-x-2">
                <LogIn size={18} className="sm:w-5 sm:h-5" />
                <span>{t('login')}</span>
              </span>
            </button>
          </form>

          {/* Switch to Register */}
          <div className="mt-4 sm:mt-6 text-center">
            <p className="text-gray-600 text-sm sm:text-base">
              {t('noAccount')}{' '}
              <button
                onClick={onSwitchToRegister}
                className="text-orange-600 hover:text-orange-700 font-medium transition-colors"
              >
                {t('createAccount')}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;