import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">🎓 Generador de Certificados</h1>
          <p className="text-xl text-purple-100">Crea, personaliza y visualiza certificados de manera fácil y rápida</p>
        </div>
      </header>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Editor Canvas</h3>
              <p className="text-gray-600 mb-4">Diseña certificados desde cero con un editor visual intuitivo</p>
              <ul className="text-left text-gray-600 space-y-2">
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Carga imágenes PNG/JPG</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Edita campos de texto</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Personaliza posiciones y estilos</span>
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Plantillas</h3>
              <p className="text-gray-600 mb-4">Utiliza plantillas predefinidas o crea las tuyas propias</p>
              <ul className="text-left text-gray-600 space-y-2">
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Múltiples dimensiones</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Fondos personalizables</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Gestión completa</span>
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">👁️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Visualización</h3>
              <p className="text-gray-600 mb-4">Consulta el estado y descarga tus certificados</p>
              <ul className="text-left text-gray-600 space-y-2">
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Búsqueda por ID</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Estado en tiempo real</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Descarga directa</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">¿Listo para comenzar?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/editor"
              className="px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              📝 Ir al Editor
            </Link>
            <Link
              to="/viewer"
              className="px-8 py-3 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              👁️ Ver Certificado
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 px-4 text-center">
        <p>&copy; 2026 Generador de Certificados. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
