import React, { useState, useEffect } from 'react';
import { Photo } from '../../types';
import { photoService } from '../../services/photoService';

const PhotoHistory: React.FC = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPhotoHistory();
  }, []);

  const loadPhotoHistory = async () => {
    try {
      const photoHistory = await photoService.getPhotoHistory();
      setPhotos(photoHistory);
    } catch (error) {
      console.error('Error cargando historial:', error);
      alert('Error al cargar el historial de fotos.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-6">Historial de Fotos</h2>
      
      {photos.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No hay fotos en tu historial. ¡Sube tu primera foto!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo) => (
            <div key={photo.id} className="border rounded-lg overflow-hidden shadow-sm">
              <img
                src={`http://localhost:5000a${photo.file_path}`}
                alt={`Photo ${photo.id}`}
                className="w-full h-48 object-cover"
              />
              <div className="p-3">
                <p className="text-sm text-gray-600">
                  Camiseta: {photo.shirt_selected}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(photo.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PhotoHistory;