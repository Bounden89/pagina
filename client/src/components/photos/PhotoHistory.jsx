import { History, Image } from 'lucide-react';

const PhotoHistory = ({ photos, loading }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <History className="h-5 w-5 mr-2" />
          Historial
        </h3>
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="flex space-x-3">
              <div className="bg-gray-200 h-16 w-16 rounded-md"></div>
              <div className="flex-1 space-y-2">
                <div className="bg-gray-200 h-4 rounded"></div>
                <div className="bg-gray-200 h-3 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <History className="h-5 w-5 mr-2" />
        Historial ({photos.length})
      </h3>

      {photos.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Image className="h-12 w-12 mx-auto mb-3 text-gray-400" />
          <p>No hay fotos subidas aún</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <img
                src={`http://localhost:5000${photo.file_path}`}
                alt="Foto procesada"
                className="h-16 w-16 object-cover rounded-md"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {photo.shirt_selected || 'Sin prenda seleccionada'}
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