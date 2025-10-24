import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../FirebaseConfig";
import { suggestions as localSuggestions } from "../data/suggestions";
// Función para limpiar votos locales antiguos movida aquí
function cleanOldLocalVotes() {
  const now = Date.now();
  const oneHour = 60 * 60 * 1000; // 1 hora en milisegundos
  
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith('votos_')) {
      try {
        const data = JSON.parse(localStorage.getItem(key) || '{}');
        if (data.timestamp && (now - data.timestamp) > oneHour) {
          localStorage.removeItem(key);
        }
      } catch (error) {
        // Si hay error parseando, eliminar el item corrupto
        localStorage.removeItem(key);
      }
    }
  });
}

export function useSugerencias() {
  const [sugerencias, setSugerencias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Limpiar votos locales antiguos (más de 1 hora)
    cleanOldLocalVotes();
    
    const q = query(collection(db, "Sugerencias"), orderBy("votosSi", "desc"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const firebaseData = querySnapshot.docs.map(doc => {
        const data = doc.data();

        return {
          id: data.id,
          nombre: data.nombre,
          descripcion: data.descripcion,
          imagen: data.imagen || data.image, // Probar ambos campos
          votosSi: data.votosSi || 0,
          votosNo: data.votosNo || 0,
        };
      });

      // Usar SIEMPRE datos locales + votos de Firebase
      const sugerenciasConVotos = localSuggestions.map(localSuggestion => {
        // Buscar votos de Firebase para esta sugerencia
        const firebaseSuggestion = firebaseData.find(fb => fb.id === localSuggestion.id);
        
        // IMPORTANTE: Verificar si hay votos locales pendientes
        const votosLocales = localStorage.getItem(`votos_${localSuggestion.id}`);
        let votosSi = firebaseSuggestion?.votosSi || 0;
        let votosNo = firebaseSuggestion?.votosNo || 0;
        
        if (votosLocales) {
          const datosLocal = JSON.parse(votosLocales);
          votosSi = Math.max(votosSi, datosLocal.votosSi || 0);
          votosNo = Math.max(votosNo, datosLocal.votosNo || 0);
        }
        
        const resultado = {
          ...localSuggestion,
          votosSi: votosSi,
          votosNo: votosNo,
        };
        
        return resultado;
      });

      setSugerencias(sugerenciasConVotos);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return { sugerencias, loading };
}