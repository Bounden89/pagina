// src/components/user/GarmentCatalog.jsx
import React, { useState, useMemo } from 'react';
import GarmentCard from './GarmentCard';
import { tempGarments } from '../../data/tempGarments';

const GarmentCatalog = ({ onSelectGarment }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Obtener categorías únicas
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(tempGarments.map(g => g.category))];
    return uniqueCategories;
  }, []);

  // Filtrar prendas
  const filteredGarments = useMemo(() => {
    return tempGarments.filter(garment => {
      const matchesCategory = selectedCategory === 'all' || garment.category === selectedCategory;
      const matchesSearch = garment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           garment.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch && garment.isActive;
    });
  }, [selectedCategory, searchTerm]);

  const handleTryOn = (garment) => {
    if (onSelectGarment) {
      onSelectGarment(garment);
    } else {
      // Redirigir a la página de upload con la prenda seleccionada
      window.location.href = '/dashboard?section=upload&garment=' + garment.id;
    }
  };

  return (
    <div className="space-y-6">
      {/* Barra de búsqueda y filtros */}
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          {/* Búsqueda */}
          <div className="flex-1 w-full md:w-auto">
            <input
              type="text"
              placeholder="Buscar prendas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          
          {/* Filtro por categoría */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Todas
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contador de resultados */}
      <div className="text-white">
        <p className="text-gray-400">
          Mostrando {filteredGarments.length} de {tempGarments.filter(g => g.isActive).length} prendas
        </p>
      </div>

      {/* Grid de prendas */}
      {filteredGarments.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGarments.map(garment => (
            <GarmentCard
              key={garment.id}
              garment={garment}
              onTryOn={handleTryOn}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-800 rounded-lg">
          <div className="text-gray-400 text-6xl mb-4">👕</div>
          <h3 className="text-xl font-semibold text-white mb-2">
            No se encontraron prendas
          </h3>
          <p className="text-gray-400">
            Intenta con otros términos de búsqueda o categorías
          </p>
        </div>
      )}
    </div>
  );
};

export default GarmentCatalog;