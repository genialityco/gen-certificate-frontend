import type { Certificate } from '../../types';

interface CertificateViewerProps {
  certificate: Certificate;
  userData?: Record<string, any>;
  certificateImage?: string;
}

export function CertificateViewer({
  certificate,
  userData,
  certificateImage,
}: CertificateViewerProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return '#4caf50';
      case 'PENDING':
        return '#ff9800';
      case 'FAILED':
        return '#f44336';
      default:
        return '#999';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return '✓ Completado';
      case 'PENDING':
        return '⏳ Pendiente';
      case 'FAILED':
        return '✗ Error';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-4">
      {/* Preview */}
      <div>
        <h3 className="text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide">Previsualización</h3>
        {certificateImage ? (
          <div className="bg-gray-100 rounded-lg overflow-hidden border border-gray-200 p-2">
            <img
              src={certificateImage}
              alt="Certificado"
              className="w-full max-h-48 object-contain"
            />
          </div>
        ) : (
          <div className="flex items-center justify-center h-32 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <p className="text-gray-500 text-center">📋 No hay imagen disponible</p>
          </div>
        )}
      </div>

      {/* Status Info */}
      <div>
        <h3 className="text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide">Estado</h3>
        <div
          className="inline-block px-3 py-2 rounded-lg text-white font-semibold text-sm"
          style={{ backgroundColor: getStatusColor(certificate.status) }}
        >
          {getStatusText(certificate.status)}
        </div>
      </div>

      {/* User Data */}
      {userData && Object.keys(userData).length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide">Datos Personales</h3>
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-2">
            {Object.entries(userData).map(([key, value]) => (
              <div key={key} className="text-sm">
                <span className="font-semibold text-gray-700">{key}:</span>
                <span className="text-gray-600 ml-2">{String(value) || '-'}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
