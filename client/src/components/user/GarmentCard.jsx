// src/components/user/GarmentCard.jsx
import React from 'react';

const GarmentCard = ({ garment, onTryOn }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105">
      {/* Imagen de la prenda */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={garment.imageUrl}
          alt={garment.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = '/garments/placeholder.jpg'; // Imagen de respaldo
          }}
        />
        <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-sm font-semibold">
          ${garment.price}
        </div>
      </div>
      
      {/* Información de la prenda */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-white">{garment.name}</h3>
          <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded">
            {garment.category}
          </span>
        </div>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {garment.description}
        </p>
        
        <button
          onClick={() => onTryOn && onTryOn(garment)}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors duration-200"
        >
          Probar Virtualmente
        </button>
      </div>
    </div>
  );
};

export default GarmentCard;