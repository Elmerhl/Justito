import React, { useState } from 'react';
import SuggestionCard from '../components/SuggestionCard';
import UserStatus from '../components/UserStatus';
import LoginModal from '../components/LoginModal';
import RegisterModal from '../components/RegisterModal';
import UserCounter from '../components/UserCounter';
import { useSugerencias } from '../hooks/useSugerencias';
import { useUser } from '../hooks/useUser';
import { Suggestion } from '../types';
import { useTranslation } from 'react-i18next';


const Suggestions: React.FC = () => {
  const { sugerencias, loading } = useSugerencias();
  const { t } = useTranslation();
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  
  const {
    currentUser,
    hasVoted,
    votedSuggestionId,
    voteType,
    showRegistration,
    setShowRegistration,
    registerUser,
    loginUser,
    logoutUser,
    hasVotedForSuggestion,
    canVote,
    addVote,

    getTimeUntilNextVote
  } = useUser();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center animate-fadeIn">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">{t('cargandoSugerencias')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* UserStatus fijo en la parte superior */}
      <UserStatus
        currentUser={currentUser}
        onShowLogin={() => setShowLogin(true)}
        onShowRegistration={() => setShowRegister(true)}
        onLogout={logoutUser}
      />
      
      <div className="px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8 animate-fadeIn relative max-w-4xl mx-auto pt-16 sm:pt-20">
        {/* Contador de usuarios registrados */}
        <div className="mb-4 sm:mb-6">
          <UserCounter />
        </div>
        
      <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-gradient mb-2 sm:mb-3">{t('sugerenciasDePlatos')}</h1>
          <div className="w-24 sm:w-32 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mb-4"></div>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            {t('descripcionSugerencias')}
          </p>
          
          {/* Mensaje sobre voto único */}
          {currentUser && (
            <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-2xl">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">!</span>
                </div>
                <p className="text-purple-700 font-semibold text-sm">
                  {hasVoted 
                    ? t('votedMessage24h') 
                    : t('oneVotePerDayMessage')
                  }
        </p>
      </div>
            </div>
          )}
        </div>
        


        <div className="space-y-3 sm:space-y-4 md:space-y-6 pb-6 sm:pb-8">
        {sugerencias.map((suggestion: Suggestion, index: number) => (
          <div 
            key={suggestion.id}
            className="animate-slideUp"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
              <SuggestionCard 
                suggestion={suggestion}
                currentUser={currentUser}
                hasVoted={hasVoted}
                hasVotedForThisSuggestion={hasVotedForSuggestion(suggestion.id)}
                canVote={canVote()}
                onVote={addVote}

                onShowRegistration={() => setShowRegistration(true)}
                getTimeUntilNextVote={getTimeUntilNextVote}
              />
          </div>
        ))}
        </div>

        {/* Modales de autenticación */}
        <LoginModal
          onLogin={(username, password) => {
            loginUser(username, password);
            setShowLogin(false);
          }}
          onClose={() => setShowLogin(false)}
          onSwitchToRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
          isVisible={showLogin}
        />
        
        <RegisterModal
          onRegister={(username, password) => {
            registerUser(username, password);
            setShowRegister(false);
          }}
          onClose={() => setShowRegister(false)}
          onSwitchToLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
          isVisible={showRegister}
        />
      </div>
    </div>
  );
};

export default Suggestions;