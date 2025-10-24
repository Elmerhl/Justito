import { useState, useEffect, useCallback } from "react";
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../FirebaseConfig';
import { votarPlatoPositivo, votarPlatoNegativo } from '../FirebaseConfig';

export function useDishLikes(currentUser: string | null) {
  const [dishLikes, setDishLikes] = useState<{[dishId: string]: number}>({});
  const [userLikes, setUserLikes] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cargar likes específicos del usuario actual desde localStorage
    if (currentUser) {
      try {
        const userLikesKey = `user_dish_likes_${currentUser}`;
        const userLikesData = localStorage.getItem(userLikesKey);
        if (userLikesData) {
          const likes = JSON.parse(userLikesData);
          setUserLikes(new Set(likes));
          console.log(`💾 Likes del usuario ${currentUser} cargados:`, likes);
        } else {
          console.log(`💾 No hay likes guardados para usuario ${currentUser}`);
          setUserLikes(new Set());
        }
      } catch (error) {
        console.error('❌ Error cargando likes del usuario:', error);
        setUserLikes(new Set());
      }
    } else {
      // Si no hay usuario, limpiar likes
      setUserLikes(new Set());
      console.log('👤 No hay usuario logueado, limpiando likes');
    }
    setLoading(false);
  }, [currentUser]);

  // Escuchar contadores globales desde Firebase
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "DishStats"),
      (querySnapshot) => {
        const globalCounts: {[dishId: string]: number} = {};
        
        querySnapshot.docs.forEach(doc => {
          const data = doc.data();
          globalCounts[data.dishId] = data.totalLikes || 0;
        });

        setDishLikes(globalCounts);
        setLoading(false);
      },
      (error) => {
        console.error('❌ Error de Firebase en DishStats listener:', error);
        setDishLikes({});
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const toggleLike = async (dishId: string): Promise<boolean> => {
    if (!currentUser) {
      return false;
    }

    const hasLiked = userLikes.has(dishId);
    const newUserLikes = new Set(userLikes);

    // Actualizar estado del usuario
    if (hasLiked) {
      newUserLikes.delete(dishId);
      console.log(`💔 Unlike: ${dishId}`);
    } else {
      newUserLikes.add(dishId);
      console.log(`❤️ Like: ${dishId}`);
    }

    setUserLikes(newUserLikes);
    
    // Guardar en localStorage con clave específica del usuario
    try {
      const userLikesKey = `user_dish_likes_${currentUser}`;
      localStorage.setItem(userLikesKey, JSON.stringify(Array.from(newUserLikes)));
      console.log(`💾 Likes guardados para usuario ${currentUser}`);
    } catch (error) {
      console.error('❌ Error guardando likes:', error);
    }

    // Actualizar contador global en Firebase
    try {
      if (hasLiked) {
        await votarPlatoNegativo(dishId);
      } else {
        await votarPlatoPositivo(dishId);
      }
    } catch (error: any) {
      console.error('❌ Error actualizando Firebase:', error);
      // Revertir cambio local si Firebase falla
      if (hasLiked) {
        newUserLikes.add(dishId);
      } else {
        newUserLikes.delete(dishId);
      }
      setUserLikes(newUserLikes);
      
      try {
        const userLikesKey = `user_dish_likes_${currentUser}`;
        localStorage.setItem(userLikesKey, JSON.stringify(Array.from(newUserLikes)));
      } catch (localError) {
        console.error('❌ Error revirtiendo likes en localStorage:', localError);
      }
    }

    return true;
  };

  const getLikesCount = useCallback((dishId: string): number => {
    const count = dishLikes[dishId] || 0;
    return count;
  }, [dishLikes]);

  const hasUserLiked = (dishId: string): boolean => {
    return userLikes.has(dishId);
  };

  return {
    userLikes,
    loading,
    toggleLike,
    getLikesCount,
    hasUserLiked
  };
}