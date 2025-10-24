import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { App as CapacitorApp } from '@capacitor/app';
import TabNavigation from './components/TabNavigation';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Suggestions from './pages/Suggestions';
import { trackPageView, trackLanguageChange } from './FirebaseConfig';

function App() {
  const [activeTab, setActiveTab] = useState(0);
  const { i18n } = useTranslation();
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [selectedDishId, setSelectedDishId] = useState<string | null>(null);
  const languages = [
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' },
    { code: 'qu', label: 'Quechua' },
    { code: 'pt', label: 'Português' },
  ];

  // Trackear cambios de página
  useEffect(() => {
    const pageNames = ['Home', 'Menu', 'Suggestions'];
    trackPageView(pageNames[activeTab]);
  }, [activeTab]);

  // Trackear cambios de idioma
  useEffect(() => {
    trackLanguageChange(i18n.language);
  }, [i18n.language]);

  // Manejar el botón atrás de Android
  useEffect(() => {
    const handleBackButton = () => {
      // Si hay una receta abierta, cerrarla primero
      if (selectedDishId) {
        setSelectedDishId(null);
        return;
      }
      
      // Si no estamos en la pestaña Home (índice 0), ir a Home
      if (activeTab !== 0) {
        setActiveTab(0);
        return;
      }
      
      // Si estamos en Home, permitir que la app se cierre
      // (pero solo después de confirmar)
      if (confirm('¿Estás seguro de que quieres salir de la app?')) {
        CapacitorApp.exitApp();
      }
    };

    // Escuchar el evento del botón atrás
    const backButtonListener = CapacitorApp.addListener('backButton', handleBackButton);

    // Cleanup al desmontar el componente
    return () => {
      backButtonListener.remove();
    };
  }, [activeTab, selectedDishId]);

  const renderContent = () => {
    switch (activeTab) {
      case 0:
        return <Home />;
      case 1:
        return <Menu selectedDishId={selectedDishId} setSelectedDishId={setSelectedDishId} />;
      case 2:
        return <Suggestions />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-amber-50">
      {/* Selector de idioma SOLO en Inicio, con menú desplegable */}
      {activeTab === 0 && (
        <div style={{position: 'fixed', top: 16, right: 16, zIndex: 1000}}>
          <button
            onClick={() => setShowLangMenu((v) => !v)}
            className="bg-white rounded-full shadow-lg border border-gray-200 p-2 flex items-center gap-2 hover:bg-orange-50 transition"
            aria-label="Seleccionar idioma"
          >
            <Globe className="text-orange-600" size={22} />
            <span className="font-bold text-orange-600">{languages.find(l => l.code === i18n.language)?.label || 'Español'}</span>
          </button>
          {showLangMenu && (
            <div className="absolute right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 py-2 flex flex-col min-w-[120px] animate-fadeIn">
              {languages.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => { i18n.changeLanguage(lang.code); setShowLangMenu(false); }}
                  className={`px-4 py-2 text-left hover:bg-orange-100 transition font-semibold ${i18n.language === lang.code ? 'text-orange-600' : 'text-gray-700'}`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="flex-1 pb-16">
        {renderContent()}
      </div>
      <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;