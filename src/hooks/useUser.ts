import { useState, useEffect } from 'react';
import { 
  trackUserRegistration, 
  trackUserLogin, 
  trackUserLogout,
  registrarUsuario,
  obtenerUsuario,
  actualizarVotoUsuario,
  registrarVotoUsuario,
  obtenerVotosUsuario,
  verificarVotoUsuario,
  actualizarUsuario,
  actualizarEstadoUsuario
} from '../FirebaseConfig';

interface User {
  username: string;
  password: string;
  hasVoted: boolean;
  votedSuggestionId?: string;
  voteType?: 'si' | 'no';
  voteTimestamp?: number;
}

export const useUser = () => {
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [votedSuggestionId, setVotedSuggestionId] = useState<string | null>(null);
  const [voteType, setVoteType] = useState<'si' | 'no' | null>(null);
  const [voteTimestamp, setVoteTimestamp] = useState<number | null>(null);
  const [showRegistration, setShowRegistration] = useState(false);

  // Función para verificar si el voto ha expirado (24 horas)
  const isVoteExpired = (timestamp: number) => {
    const now = Date.now();
    const twentyFourHours = 24 * 60 * 60 * 1000; // 24 horas en milisegundos
    return (now - timestamp) > twentyFourHours;
  };

  // Función para verificar y limpiar votos expirados
  const checkAndCleanExpiredVote = () => {
    if (voteTimestamp && isVoteExpired(voteTimestamp)) {
      // El voto ha expirado, resetear
      setHasVoted(false);
      setVotedSuggestionId(null);
      setVoteType(null);
      setVoteTimestamp(null);

      // Guardar en localStorage
      localStorage.setItem('userVoteInfo', JSON.stringify({
        hasVoted: false,
        votedSuggestionId: null,
        voteType: null,
        voteTimestamp: null
      }));

      // Actualizar en la lista de usuarios
      if (currentUser) {
        const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = existingUsers.findIndex((user: User) => user.username === currentUser);
        
        if (userIndex !== -1) {
          existingUsers[userIndex].hasVoted = false;
          existingUsers[userIndex].votedSuggestionId = null;
          existingUsers[userIndex].voteType = null;
          existingUsers[userIndex].voteTimestamp = null;
          localStorage.setItem('users', JSON.stringify(existingUsers));
        }
      }
    }
  };

  // Cargar usuario desde localStorage al iniciar
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedVoteInfo = localStorage.getItem('userVoteInfo');
    
    if (savedUser) {
      setCurrentUser(savedUser);
      // Verificar si el usuario existe en Firebase
      verificarUsuarioEnFirebase(savedUser);
    }
    
    if (savedVoteInfo) {
      const voteInfo = JSON.parse(savedVoteInfo);
      setHasVoted(voteInfo.hasVoted || false);
      setVotedSuggestionId(voteInfo.votedSuggestionId || null);
      setVoteType(voteInfo.voteType || null);
      setVoteTimestamp(voteInfo.voteTimestamp || null);
    }
  }, []);

  // Verificar votos expirados al cargar y cada hora
  useEffect(() => {
    // Verificar inmediatamente al cargar
    checkAndCleanExpiredVote();

    // Verificar cada hora
    const interval = setInterval(() => {
      checkAndCleanExpiredVote();
    }, 60 * 60 * 1000); // Cada hora

    return () => clearInterval(interval);
  }, [currentUser, voteTimestamp]);

  // Función para verificar si el usuario existe en Firebase
  const verificarUsuarioEnFirebase = async (username: string) => {
    try {
      const userData = await obtenerUsuario(username);
      if (!userData) {
        // Si no existe en Firebase, lo registramos
        const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const localUser = existingUsers.find((user: User) => user.username === username);
        if (localUser) {
          await registrarUsuario(username, localUser.password);
        }
      }
    } catch (error) {
      console.error('Error verificando usuario en Firebase:', error);
    }
  };

  const registerUser = async (username: string, password: string) => {
    // Verificar si el usuario ya existe
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const userExists = existingUsers.find((user: User) => user.username === username);
    
    if (userExists) {
      throw new Error('El usuario ya existe');
    }

    // Crear nuevo usuario
    const newUser: User = {
      username,
      password,
      hasVoted: false
    };

    // Guardar en localStorage
    existingUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(existingUsers));
    localStorage.setItem('currentUser', username);
    localStorage.setItem('userVoteInfo', JSON.stringify({
      hasVoted: false,
      votedSuggestionId: null,
      voteType: null,
      voteTimestamp: null
    }));

    setCurrentUser(username);
    setHasVoted(false);
    setVotedSuggestionId(null);
    setVoteType(null);
    setVoteTimestamp(null);
    setShowRegistration(false);

    // Registrar en Firebase
    try {
      await registrarUsuario(username, password);
      await actualizarEstadoUsuario(username, 'activo');
      trackUserRegistration(username);
    } catch (error) {
      console.error('Error registrando usuario en Firebase:', error);
    }
  };

  const loginUser = async (username: string, password: string) => {
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const user = existingUsers.find((user: User) => user.username === username && user.password === password);
    
    if (!user) {
      throw new Error('Usuario o contraseña incorrectos');
    }

    localStorage.setItem('currentUser', username);
    localStorage.setItem('userVoteInfo', JSON.stringify({
      hasVoted: user.hasVoted || false,
      votedSuggestionId: user.votedSuggestionId || null,
      voteType: user.voteType || null,
      voteTimestamp: user.voteTimestamp || null
    }));

    setCurrentUser(username);
    setHasVoted(user.hasVoted || false);
    setVotedSuggestionId(user.votedSuggestionId || null);
    setVoteType(user.voteType || null);
    setVoteTimestamp(user.voteTimestamp || null);
    setShowRegistration(false);

    // Verificar en Firebase y marcar como activo
    try {
      await verificarUsuarioEnFirebase(username);
      await actualizarEstadoUsuario(username, 'activo');
      trackUserLogin(username);
    } catch (error) {
      console.error('Error verificando login en Firebase:', error);
    }
  };

  const logoutUser = async () => {
    const username = currentUser;
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userVoteInfo');
    setCurrentUser(null);
    setHasVoted(false);
    setVotedSuggestionId(null);
    setVoteType(null);
    setVoteTimestamp(null);

    // Marcar como inactivo en Firebase
    if (username) {
      try {
        await actualizarEstadoUsuario(username, 'inactivo');
        trackUserLogout(username);
      } catch (error) {
        console.error('Error marcando usuario como inactivo:', error);
      }
    }
  };

  const hasVotedForSuggestion = (suggestionId: string) => {
    return hasVoted && votedSuggestionId === suggestionId && voteTimestamp && !isVoteExpired(voteTimestamp);
  };

  const canVote = () => {
    return currentUser && (!hasVoted || (voteTimestamp && isVoteExpired(voteTimestamp)));
  };

  const addVote = async (suggestionId: string, voteType: 'si' | 'no') => {
    if (!currentUser) return false;

    // Verificar si ya votó y el voto no ha expirado
    if (hasVoted && voteTimestamp && !isVoteExpired(voteTimestamp)) {
      return false;
    }

    const now = Date.now();

    // Guardar voto
    setHasVoted(true);
    setVotedSuggestionId(suggestionId);
    setVoteType(voteType);
    setVoteTimestamp(now);

    // Guardar en localStorage
    localStorage.setItem('userVoteInfo', JSON.stringify({
      hasVoted: true,
      votedSuggestionId: suggestionId,
      voteType: voteType,
      voteTimestamp: now
    }));

    // Actualizar en la lista de usuarios
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = existingUsers.findIndex((user: User) => user.username === currentUser);
    
    if (userIndex !== -1) {
      existingUsers[userIndex].hasVoted = true;
      existingUsers[userIndex].votedSuggestionId = suggestionId;
      existingUsers[userIndex].voteType = voteType;
      existingUsers[userIndex].voteTimestamp = now;
      localStorage.setItem('users', JSON.stringify(existingUsers));
    }

    // Guardar en Firebase
    try {
      await actualizarVotoUsuario(currentUser);
      await registrarVotoUsuario(currentUser, suggestionId, voteType);
    } catch (error) {
      console.error('Error guardando voto en Firebase:', error);
    }

    return true;
  };



  // Función para obtener el tiempo restante hasta el próximo voto
  const getTimeUntilNextVote = () => {
    if (!voteTimestamp) return null;
    
    const now = Date.now();
    const twentyFourHours = 24 * 60 * 60 * 1000;
    const timeElapsed = now - voteTimestamp;
    const timeRemaining = twentyFourHours - timeElapsed;
    
    if (timeRemaining <= 0) return null;
    
    const hours = Math.floor(timeRemaining / (60 * 60 * 1000));
    const minutes = Math.floor((timeRemaining % (60 * 60 * 1000)) / (60 * 1000));
    
    return { hours, minutes };
  };

  return {
    currentUser,
    hasVoted,
    votedSuggestionId,
    voteType,
    voteTimestamp,
    showRegistration,
    setShowRegistration,
    registerUser,
    loginUser,
    logoutUser,
    hasVotedForSuggestion,
    canVote,
    addVote,
    getTimeUntilNextVote
  };
};