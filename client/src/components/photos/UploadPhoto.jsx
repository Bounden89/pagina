// src/components/photos/UploadPhoto.jsx - MODIFICADO
import React from 'react';

const UploadPhoto = ({ selectedGarment }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h2 className="text-2xl font-bold text-white mb-4">
        {selectedGarment ? `Probar: ${selectedGarment.name}` : 'Subir Foto para Probar Prenda'}
      </h2>
      
      {selectedGarment ? (
        <div className="text-center space-y-6">
          <div className="bg-gray-700 rounded-lg p-6 max-w-md mx-auto">
            <img
              src={selectedGarment.imageUrl}
              alt={selectedGarment.name}
              className="w-32 h-32 object-cover mx-auto rounded-lg mb-4"
            />
            <h3 className="text-white font-semibold text-lg">{selectedGarment.name}</h3>
            <p className="text-gray-400">{selectedGarment.description}</p>
            <p className="text-red-500 font-bold text-xl mt-2">${selectedGarment.price}</p>
          </div>
          
          <p className="text-gray-400">
            Sube tu foto para probarte esta prenda virtualmente usando IA
          </p>
          
          {/* Aquí va el componente de subida de foto existente */}
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center">
            <div className="text-gray-400 text-4xl mb-4">📸</div>
            <p className="text-white mb-2">Arrastra tu foto aquí o haz clic para seleccionar</p>
            <p className="text-gray-400 text-sm">Formatos: JPG, PNG, WEBP (Máx. 5MB)</p>
            <button className="mt-4 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg">
              Seleccionar Foto
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <div className="text-gray-400 text-6xl mb-4">👕</div>
          <h3 className="text-xl font-semibold text-white mb-2">
            Primero selecciona una prenda del catálogo
          </h3>
          <p className="text-gray-400 mb-4">
            Ve al catálogo y elige la prenda que quieres probar virtualmente
          </p>
          <button
            onClick={() => window.location.href = '/dashboard?section=catalog'}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
          >
            Ir al Catálogo
          </button>
        </div>
      )}
    </div>
  );
};

export default UploadPhoto;