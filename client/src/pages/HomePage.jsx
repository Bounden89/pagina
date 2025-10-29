import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shirt, Camera, Zap, Users, Sparkles } from 'lucide-react';

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <Zap className="h-12 w-12 text-red-500" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            ACTIVA TU
            <span className="text-red-500 block">SAVAGE MODE</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Prueba ropa de manera épica con inteligencia artificial. 
            Descubre tu estilo más salvaje antes de comprar.
          </p>
          
          {user ? (
            <Link
              to="/dashboard"
              className="bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition-colors inline-flex items-center"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Ir al Dashboard
            </Link>
          ) : (
            <div className="space-x-4">
              <Link
                to="/register"
                className="bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Activar Modo Savage
              </Link>
              <Link
                to="/login"
                className="border border-red-600 text-red-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-600 hover:text-white transition-colors"
              >
                Ingresar
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              ¿CÓMO FUNCIONA?
            </h2>
            <p className="text-lg text-gray-300">
              Tres pasos para activar tu estilo más salvaje
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center p-6">
              <div className="bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                1. SUBE TU FOTO
              </h3>
              <p className="text-gray-300">
                Sube una foto donde se vea tu actitud salvaje
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center p-6">
              <div className="bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shirt className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                2. ELIGE PRENDAS
              </h3>
              <p className="text-gray-300">
                Selecciona entre ropa con actitud y estilo único
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center p-6">
              <div className="bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                3. VE EL RESULTADO
              </h3>
              <p className="text-gray-300">
                Nuestra IA superpone la ropa en tiempo real
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-red-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            ¿LISTO PARA SER SALVAJE?
          </h2>
          <p className="text-xl text-red-100 mb-8">
            Únete a la comunidad que redefine el estilo
          </p>
          {!user && (
            <Link
              to="/register"
              className="bg-white text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Activar Savage Mode
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;