// src/pages/DashboardPage.jsx - CORREGIDO
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext'; // ✅ Ruta corregida
import UploadPhoto from '../components/photos/UploadPhoto'; // ✅ Ruta corregida
import PhotoHistory from '../components/photos/PhotoHistory'; // ✅ Ruta corregida
import GarmentCatalog from '../components/user/GarmentCatalog'; // ✅ Ruta corregida

const DashboardPage = () => {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('catalog');
  const [selectedGarment, setSelectedGarment] = useState(null);

  // Si hay un garment seleccionado, ir a la sección de upload
  useEffect(() => {
    if (selectedGarment) {
      setActiveSection('upload');
    }
  }, [selectedGarment]);

  const handleGarmentSelect = (garment) => {
    setSelectedGarment(garment);
  };

  const handleBackToCatalog = () => {
    setSelectedGarment(null);
    setActiveSection('catalog');
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            ¡Bienvenido a Savage Mode, {user?.name}! 🚀
          </h1>
          <p className="text-gray-400">
            Explora nuestra colección exclusiva y prueba las prendas virtualmente
          </p>
        </div>

        {/* Navegación */}
        <div className="border-b border-gray-700 mb-8">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'catalog', label: '🏪 Catálogo Savage' },
              { id: 'upload', label: '📸 Probar Prenda' },
              { id: 'history', label: '🕐 Mi Historial' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  if (tab.id === 'catalog') setSelectedGarment(null);
                  setActiveSection(tab.id);
                }}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeSection === tab.id
                    ? 'border-red-500 text-red-500'
                    : 'border-transparent text-gray-400 hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Contenido Dinámico */}
        <div className="animate-fade-in">
          {activeSection === 'catalog' && (
            <GarmentCatalog onSelectGarment={handleGarmentSelect} />
          )}
          
          {activeSection === 'upload' && (
            <div className="space-y-6">
              {/* Header de la prenda seleccionada */}
              {selectedGarment && (
                <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={selectedGarment.imageUrl}
                      alt={selectedGarment.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                      <h3 className="text-white font-semibold">
                        Probando: {selectedGarment.name}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {selectedGarment.category} • ${selectedGarment.price}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleBackToCatalog}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Cambiar Prenda
                  </button>
                </div>
              )}
              
              <UploadPhoto selectedGarment={selectedGarment} />
            </div>
          )}
          
          {activeSection === 'history' && <PhotoHistory />}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;