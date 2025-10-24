import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, logEvent, setUserId, setUserProperties } from "firebase/analytics";
import { doc, updateDoc, increment, setDoc, getDoc, onSnapshot, collection, query, where, getDocs, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA6yM2EKZpLV_xlvRgNPZv4ADo8ENwfe4Q",
  authDomain: "justito-f0623.firebaseapp.com",
  projectId: "justito-f0623",
  storageBucket: "justito-f0623.appspot.com",
  messagingSenderId: "474284576080",
  appId: "1:474284576080:web:a3aafcd34f8db44b8ab055",
  measurementId: "G-L0E7D67F7P"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

// ===== COLECCIÓN 'usuarios' =====
// Almacena: nombre, contraseña, total de votos, fecha del último voto

export async function registrarUsuario(username: string, password: string) {
  const userRef = doc(db, "usuarios", username);
  await setDoc(userRef, {
    username: username,
    password: password,
    total_votos: 0,
    fecha_ultimo_voto: null,
    fecha_registro: new Date().toISOString(),
    estado: 'activo'
  });
  
  // Trackear evento de registro
  trackUserRegistration(username);
}

export async function actualizarUsuario(username: string, data: any) {
  const userRef = doc(db, "usuarios", username);
  await updateDoc(userRef, {
    ...data,
    ultima_actualizacion: new Date().toISOString()
  });
}

export async function obtenerUsuario(username: string) {
  const userRef = doc(db, "usuarios", username);
  const userDoc = await getDoc(userRef);
  
  if (userDoc.exists()) {
    return userDoc.data();
  }
  return null;
}

export async function actualizarVotoUsuario(username: string) {
  const userRef = doc(db, "usuarios", username);
  await updateDoc(userRef, {
    total_votos: increment(1),
    fecha_ultimo_voto: new Date().toISOString()
  });
}

// ===== COLECCIÓN 'usuarios_2' =====
// Almacena: historial completo de votos por usuario + estado

export async function registrarVotoUsuario(username: string, platoId: string, voto: 'si' | 'no') {
  const userVotesRef = collection(db, "usuarios_2");
  await addDoc(userVotesRef, {
    username: username,
    plato_id: platoId,
    voto: voto,
    fecha_voto: new Date().toISOString(),
    estado: 'activo'
  });
}

export async function obtenerVotosUsuario(username: string) {
  const userVotesRef = collection(db, "usuarios_2");
  const q = query(userVotesRef, where("username", "==", username));
  const querySnapshot = await getDocs(q);
  
  const votos: any[] = [];
  querySnapshot.forEach((doc) => {
    votos.push({
      id: doc.id,
      ...doc.data()
    });
  });
  
  return votos;
}

export async function verificarVotoUsuario(username: string, platoId: string) {
  const userVotesRef = collection(db, "usuarios_2");
  const q = query(
    userVotesRef, 
    where("username", "==", username),
    where("plato_id", "==", platoId)
  );
  const querySnapshot = await getDocs(q);
  
  if (!querySnapshot.empty) {
    const votoDoc = querySnapshot.docs[0];
    return {
      existe: true,
      voto: votoDoc.data().voto,
      fecha: votoDoc.data().fecha_voto
    };
  }
  
  return { existe: false };
}

// Función para marcar usuario como activo/inactivo en usuarios_2
export async function actualizarEstadoUsuario(username: string, estado: 'activo' | 'inactivo') {
  const userVotesRef = collection(db, "usuarios_2");
  const q = query(userVotesRef, where("username", "==", username));
  const querySnapshot = await getDocs(q);
  
  // Actualizar todos los documentos del usuario
  const updatePromises = querySnapshot.docs.map(doc => {
    return updateDoc(doc.ref, {
      estado: estado,
      ultima_actividad: new Date().toISOString()
    });
  });
  
  await Promise.all(updatePromises);
}

// ===== FUNCIONES DE VOTOS PARA SUGERENCIAS =====

export async function votarSugerenciaPositiva(id: string) {
  const ref = doc(db, "Sugerencias", id);
  
  try {
    // Leer documento actual
    let votosSiActual = 0;
    let votosNoActual = 0;
    
    try {
      const docSnap = await getDoc(ref);
      if (docSnap.exists()) {
        const data = docSnap.data();
        votosSiActual = data.votosSi || 0;
        votosNoActual = data.votosNo || 0;
      }
    } catch (readError) {
      // Usar valores por defecto si no se puede leer
    }
    
    // Crear/actualizar con setDoc
    await setDoc(ref, {
      id: id,
      nombre: id,
      descripcion: `Sugerencia ${id}`,
      imagen: '',
      votosSi: votosSiActual + 1,
      votosNo: votosNoActual,
      lastUpdated: Date.now()
    });
  } catch (error: any) {
    throw error;
  }
  
  // Trackear evento de voto positivo
  try {
    logEvent(analytics, 'voto_sugerencia', {
      tipo_voto: 'positivo',
      sugerencia_id: id
    });
  } catch (analyticsError) {
    console.warn('Error en analytics:', analyticsError);
  }
}

export async function votarSugerenciaNegativa(id: string) {
  const ref = doc(db, "Sugerencias", id);
  
  try {
    // Leer documento actual
    let votosSiActual = 0;
    let votosNoActual = 0;
    
    try {
      const docSnap = await getDoc(ref);
      if (docSnap.exists()) {
        const data = docSnap.data();
        votosSiActual = data.votosSi || 0;
        votosNoActual = data.votosNo || 0;
      }
    } catch (readError) {
      // Usar valores por defecto si no se puede leer
    }
    
    // Crear/actualizar con setDoc
    await setDoc(ref, {
      id: id,
      nombre: id,
      descripcion: `Sugerencia ${id}`,
      imagen: '',
      votosSi: votosSiActual,
      votosNo: votosNoActual + 1,
      lastUpdated: Date.now()
    });
  } catch (error: any) {
    throw error;
  }
  
  // Trackear evento de voto negativo
  try {
    logEvent(analytics, 'voto_sugerencia', {
      tipo_voto: 'negativo',
      sugerencia_id: id
    });
  } catch (analyticsError) {
    console.warn('Error en analytics:', analyticsError);
  }
}

// Función genérica para mantener compatibilidad
export async function votarSugerencia(id: string) {
  await votarSugerenciaPositiva(id);
}



// ===== FUNCIONES DE ANALYTICS =====

export function trackUserRegistration(username: string) {
  logEvent(analytics, 'user_registration', {
    username: username,
    timestamp: new Date().toISOString()
  });
  
  // Establecer ID de usuario para analytics
  setUserId(analytics, username);
  setUserProperties(analytics, {
    user_type: 'registered',
    registration_date: new Date().toISOString()
  });
}

export function trackUserLogin(username: string) {
  logEvent(analytics, 'user_login', {
    username: username,
    timestamp: new Date().toISOString()
  });
  
  // Establecer ID de usuario para analytics
  setUserId(analytics, username);
}

export function trackUserLogout(username: string) {
  logEvent(analytics, 'user_logout', {
    username: username,
    timestamp: new Date().toISOString()
  });
}

export function trackPageView(pageName: string) {
  logEvent(analytics, 'page_view', {
    page_name: pageName,
    timestamp: new Date().toISOString()
  });
}

export function trackRecipeView(recipeName: string) {
  logEvent(analytics, 'recipe_view', {
    recipe_name: recipeName,
    timestamp: new Date().toISOString()
  });
}

export function trackLanguageChange(language: string) {
  logEvent(analytics, 'language_change', {
    language: language,
    timestamp: new Date().toISOString()
  });
}

// ===== FUNCIONES DE COMPATIBILIDAD (simplificadas) =====

// Función para obtener contador de usuarios (desde colección 'usuarios')
export async function obtenerContadorUsuarios(): Promise<number> {
  try {
    const usuariosRef = collection(db, "usuarios");
    const querySnapshot = await getDocs(usuariosRef);
    return querySnapshot.size;
  } catch (error) {
    console.error("Error obteniendo contador de usuarios:", error);
    return 0;
  }
}

// Función para escuchar cambios en tiempo real (desde colección 'usuarios')
export function suscribirseAContadorUsuarios(callback: (count: number) => void) {
  const usuariosRef = collection(db, "usuarios");
  
  return onSnapshot(usuariosRef, (snapshot) => {
    callback(snapshot.size);
  }, (error) => {
    console.error("Error escuchando contador de usuarios:", error);
    callback(0);
  });
}

// Funciones de compatibilidad para mantener el código existente
export async function registrarUsuarioActivo(username: string) {
  // Registrar en usuarios y marcar como activo en usuarios_2
  const userData = await obtenerUsuario(username);
  if (!userData) {
    await registrarUsuario(username, "password"); // Contraseña temporal
  }
  await actualizarEstadoUsuario(username, 'activo');
}

export async function actualizarActividadUsuario(username: string) {
  // Actualizar última actividad en usuarios
  await actualizarUsuario(username, {
    ultima_actividad: new Date().toISOString()
  });
  // Marcar como activo en usuarios_2
  await actualizarEstadoUsuario(username, 'activo');
}

export async function desactivarUsuario(username: string) {
  // Marcar como inactivo en usuarios_2
  await actualizarEstadoUsuario(username, 'inactivo');
}

// ===== FUNCIONES DE LIKES PARA PLATOS (COPIADO DE SUGERENCIAS) =====

export async function votarPlatoPositivo(dishId: string) {
  const ref = doc(db, "DishStats", dishId);
  try {
    await updateDoc(ref, {
      totalLikes: increment(1)
    });
    console.log('✅ Like de plato actualizado en Firebase');
  } catch (error: any) {
    if (error.code === 'not-found') {
      console.log('⚠️ Documento no existe, creando nuevo...');
      try {
        await setDoc(ref, {
          dishId: dishId,
          totalLikes: 1,
          lastUpdated: Date.now()
        });
        console.log('✅ Nuevo documento creado con like');
      } catch (createError: any) {
        console.error('❌ Error creando documento:', createError);
        throw createError;
      }
    } else {
      console.error('❌ Error dando like en Firebase:', error);
      throw error;
    }
  }
}

export async function votarPlatoNegativo(dishId: string) {
  const ref = doc(db, "DishStats", dishId);
  try {
    await updateDoc(ref, {
      totalLikes: increment(-1)
    });
    console.log('✅ Unlike de plato actualizado en Firebase');
  } catch (error: any) {
    if (error.code === 'not-found') {
      console.log('⚠️ Documento no existe, creando con 0 likes...');
      try {
        await setDoc(ref, {
          dishId: dishId,
          totalLikes: 0,
          lastUpdated: Date.now()
        });
        console.log('✅ Nuevo documento creado con 0 likes');
      } catch (createError: any) {
        console.error('❌ Error creando documento:', createError);
        throw createError;
      }
    } else {
      console.error('❌ Error quitando like en Firebase:', error);
      throw error;
    }
  }
}
