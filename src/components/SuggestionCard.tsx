import React, { useState, useEffect } from 'react';
import { votarSugerenciaPositiva, votarSugerenciaNegativa } from "../FirebaseConfig";
import { ThumbsUp, ThumbsDown, CheckCircle, User, AlertCircle, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface SuggestionCardProps {
  suggestion: {
    id: string;
    name: import('../types').TranslatedText;
    description: import('../types').TranslatedText;
    image: string;
    votosSi?: number;
    votosNo?: number;
  };
  currentUser: string | null;
  hasVoted: boolean;
  hasVotedForThisSuggestion: boolean;
  canVote: boolean;
  onVote: (suggestionId: string, voteType: 'si' | 'no') => boolean;

  onShowRegistration: () => void;
  getTimeUntilNextVote: () => { hours: number; minutes: number } | null;
}

const SuggestionCard: React.FC<SuggestionCardProps> = ({ 
  suggestion, 
  currentUser, 
  hasVoted,
  hasVotedForThisSuggestion,
  onVote, 

  onShowRegistration,
  getTimeUntilNextVote
}) => {
  const { i18n, t } = useTranslation();
  const lang = i18n.language.split('-')[0] || 'es';
  

  const [timeRemaining, setTimeRemaining] = useState<{ hours: number; minutes: number } | null>(null);

  // Actualizar tiempo restante cada minuto
  useEffect(() => {
    const updateTimeRemaining = () => {
      setTimeRemaining(getTimeUntilNextVote());
    };

    updateTimeRemaining();
    const interval = setInterval(updateTimeRemaining, 60000); // Cada minuto

    return () => clearInterval(interval);
  }, [getTimeUntilNextVote]);

  const handleVoteClick = async (tipo: "si" | "no") => {
    if (!currentUser) {
      onShowRegistration();
      return;
    }

    if (hasVoted && !hasVotedForThisSuggestion && timeRemaining) {
      // Usuario ya votó en otra sugerencia y aún no ha pasado 24 horas
      return;
    }

    if (hasVotedForThisSuggestion && timeRemaining) {
      // Usuario ya votó en esta sugerencia específica y aún no ha pasado 24 horas
      return;
    }

    // REGISTRAR VOTO LOCAL PRIMERO para evitar múltiples clics
    const voteSuccess = onVote(suggestion.id, tipo);
    if (!voteSuccess) {
      console.warn('⚠️ No se pudo registrar el voto local');
      return;
    }

    console.log('✅ Voto local registrado - bloqueando interfaz');

    // Después intentar votar en Firebase (sin bloquear si falla)
    try {
      if (tipo === "si") {
        await votarSugerenciaPositiva(suggestion.id);
      } else {
        await votarSugerenciaNegativa(suggestion.id);
      }
      
      console.log('✅ Voto registrado en Firebase exitosamente');
      
      // NO eliminar voto local - mantener para consistencia
      // localStorage.removeItem(`votos_${suggestion.id}`); // COMENTADO - causa problemas

    } catch (error: any) {
      console.warn('⚠️ Error en Firebase:', error?.message);
      
      // GUARDAR VOTO LOCAL TEMPORAL para que no se pierda
      const votoLocal = {
        votosSi: (suggestion.votosSi || 0) + (tipo === "si" ? 1 : 0),
        votosNo: (suggestion.votosNo || 0) + (tipo === "no" ? 1 : 0),
        timestamp: Date.now()
      };
      
      localStorage.setItem(`votos_${suggestion.id}`, JSON.stringify(votoLocal));
      console.log('💾 Voto guardado localmente y se sincronizará cuando sea posible');
      
      // Voto guardado localmente, se sincronizará automáticamente
    }
  };





  const formatTimeRemaining = () => {
    if (!timeRemaining) return '';
    
    if (timeRemaining.hours > 0) {
      return t('timeRemainingHours', { hours: timeRemaining.hours, minutes: timeRemaining.minutes });
    } else {
      return t('timeRemainingMinutes', { minutes: timeRemaining.minutes });
    }
  };

  return (
    <div className="card overflow-hidden group hover:shadow-2xl transition-all duration-300 bg-white rounded-2xl sm:rounded-3xl">
      <div className="flex flex-col sm:flex-row lg:flex-row">
        <div className="sm:w-2/5 lg:w-2/5 h-48 sm:h-40 md:h-48 lg:h-auto relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
          <img 
            src={suggestion.image || "https://via.placeholder.com/150"} 
            alt={suggestion.name[lang] || suggestion.name['es']} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={(e) => {
              e.currentTarget.src = "https://via.placeholder.com/150?text=Imagen+No+Disponible";
            }}
          />
        </div>
        <div className="sm:w-3/5 lg:w-3/5 p-4 sm:p-3 md:p-4 lg:p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2 sm:mb-3 group-hover:text-orange-600 transition-colors duration-300">
              {suggestion.name[lang] || suggestion.name['es']}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed mb-3 sm:mb-4 md:mb-6 line-clamp-3">
              {suggestion.description[lang] || suggestion.description['es']}
            </p>
          </div>
          
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between bg-gradient-to-r from-orange-50 to-amber-50 p-3 sm:p-4 rounded-2xl border border-orange-100">
              <div className="flex items-center space-x-4 sm:space-x-6">
                <div className="flex items-center space-x-2">
                  <ThumbsUp className="text-green-600" size={18} />
                  <span className="text-green-600 font-bold text-base sm:text-lg">{suggestion.votosSi || 0}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ThumbsDown className="text-red-600" size={18} />
                  <span className="text-red-600 font-bold text-base sm:text-lg">{suggestion.votosNo || 0}</span>
                </div>
              </div>
            </div>

            {/* Mensaje de voto único con tiempo */}
            {currentUser && !hasVoted && (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-3 sm:p-4 text-blue-700 flex items-center justify-center space-x-2">
                <AlertCircle className="text-blue-600" size={20} />
                <span className="font-bold text-base sm:text-lg">{t('oneVotePerDay')}</span>
              </div>
            )}

            {!currentUser ? (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-3 sm:p-4 text-blue-700 flex items-center justify-center space-x-2">
                <User className="text-blue-600" size={20} />
                <span className="font-bold text-base sm:text-lg">{t('loginToVote')}</span>
              </div>
            ) : hasVotedForThisSuggestion ? (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-3 sm:p-4 text-green-700 flex items-center justify-center space-x-2">
                <CheckCircle className="text-green-600" size={20} />
                <span className="font-bold text-base sm:text-lg">{t('graciasPorTuVoto')}</span>
              </div>
            ) : hasVoted && timeRemaining ? (
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 border-2 border-orange-200 rounded-2xl p-3 sm:p-4 text-orange-700">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Clock className="text-orange-600" size={20} />
                  <span className="font-bold text-base sm:text-lg">{t('alreadyVoted')}</span>
                </div>
                <div className="text-center text-sm">
                  <span className="text-orange-600">{formatTimeRemaining()}</span>
                </div>

              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 sm:py-4 px-4 sm:px-6 rounded-2xl font-bold text-base sm:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 active:scale-95 flex items-center justify-center space-x-2"
                  onClick={() => handleVoteClick("si")}
                >
                  <ThumbsUp size={18} />
                  <span>{t('siMeGusta')}</span>
                </button>
                <button
                  className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white py-3 sm:py-4 px-4 sm:px-6 rounded-2xl font-bold text-base sm:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 active:scale-95 flex items-center justify-center space-x-2"
                  onClick={() => handleVoteClick("no")}
                >
                  <ThumbsDown size={18} />
                  <span>{t('noMeConvence')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>


    </div>
  );
};

export default SuggestionCard;