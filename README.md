# 🍲 App Justito - Recetas Tradicionales de Bolivia

[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://vercel.com)
[![React](https://img.shields.io/badge/React-18.2.0-blue?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-11.9.1-orange?logo=firebase)](https://firebase.google.com)

**App Justito** es una aplicación móvil y web que recopila y preserva las recetas tradicionales de Bolivia, organizadas por departamentos y categorías.

## ✨ Características

- 🗺️ **9 Departamentos**: Recetas de Tarija, Cochabamba, La Paz, Santa Cruz, Beni, Pando, Oruro, Potosí y Chuquisaca
- 🍽️ **6 Categorías**: Sopas, Segundos, Repostería, Postres y Bebidas
- 🌍 **4 Idiomas**: Español, English, Português y Quechua
- 📱 **Multi-plataforma**: Web y Android (Capacitor)
- ❤️ **Sistema de likes**: Los usuarios pueden guardar sus recetas favoritas
- 📊 **Cálculo automático**: Ajusta cantidades según el número de porciones
- 🎥 **Videos integrados**: Cada receta incluye un video tutorial de YouTube
- 🔥 **Firebase**: Base de datos en tiempo real para likes y estadísticas

## 🚀 Tecnologías

- **Frontend**: React + TypeScript + Vite
- **Estilos**: TailwindCSS
- **Routing**: React Router DOM
- **Internacionalización**: i18next
- **Base de datos**: Firebase Firestore
- **Móvil**: Capacitor
- **Iconos**: Lucide React

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/TU-USUARIO/TU-REPOSITORIO.git

# Navegar al proyecto
cd TU-REPOSITORIO

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Vista previa de la build
npm preview
```

## 📱 Estructura del Proyecto

```
project/
├── src/
│   ├── components/      # Componentes React reutilizables
│   ├── pages/          # Páginas principales (Home, Menu, Suggestions)
│   ├── data/           # Datos de recetas, categorías y departamentos
│   ├── hooks/          # Custom hooks (useDishLikes, useUser, etc.)
│   ├── locales/        # Traducciones (es, en, pt, qu)
│   ├── FirebaseConfig.ts # Configuración de Firebase
│   └── types.ts        # Tipos TypeScript
├── public/
│   └── images/         # Imágenes de recetas
├── android/            # Proyecto Android (Capacitor)
└── vercel.json         # Configuración de Vercel
```

## 🌐 Despliegue

La aplicación está configurada para desplegarse automáticamente en Vercel.

Ver instrucciones completas en: [DEPLOY_INSTRUCTIONS.md](./DEPLOY_INSTRUCTIONS.md)

## 🔥 Firebase Setup

1. Crear un proyecto en [Firebase Console](https://console.firebase.google.com)
2. Habilitar Firestore Database
3. Configurar las credenciales en `src/FirebaseConfig.ts`
4. Configurar reglas de seguridad en Firestore

## 📊 Estadísticas

- **50+ Recetas** tradicionales bolivianas
- **9 Departamentos** representados
- **4 Idiomas** soportados
- **Sistema de likes** con Firebase
- **Cálculo automático** de porciones

## 🤝 Contribuir

¿Tienes una receta tradicional boliviana? ¡Contribuye!

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-receta`)
3. Agrega tu receta en `src/data/dishes.ts`
4. Commit tus cambios (`git commit -m 'feat: agregar [nombre receta]'`)
5. Push a la rama (`git push origin feature/nueva-receta`)
6. Abre un Pull Request

## 📝 Formato de Recetas

Cada receta debe incluir:
- Nombre en 4 idiomas
- Descripción
- Categoría
- Departamento
- Ingredientes con cantidades
- Pasos de preparación
- Imagen (en `public/images/`)
- Video de YouTube (opcional)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Desarrollado con ❤️ para preservar la gastronomía boliviana.

## 🙏 Agradecimientos

- A todas las cocineras y cocineros que preservan las recetas tradicionales
- A los creadores de contenido de YouTube que comparten sus conocimientos
- A la comunidad boliviana que mantiene viva nuestra cultura gastronómica

---

⭐ Si te gusta este proyecto, dale una estrella en GitHub!

