import type { Certificate } from '../../types';

interface CertificateStatusProps {
  certificate: Certificate;
}

export function CertificateStatus({ certificate }: CertificateStatusProps) {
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
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm p-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-bold text-gray-900">Estado del Certificado</h3>
          <div
            className="px-3 py-1 rounded-full text-white text-sm font-semibold"
            style={{ backgroundColor: getStatusColor(certificate.status) }}
          >
            {getStatusText(certificate.status)}
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-1 md:gap-3">
            <label className="font-semibold text-gray-600">ID del Certificado:</label>
            <span className="font-mono text-gray-800 break-all">{certificate._id}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-1 md:gap-3">
            <label className="font-semibold text-gray-600">Formato:</label>
            <span className="text-gray-800">{certificate.format}</span>
          </div>

          {certificate.generatedAt && (
            <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-1 md:gap-3">
              <label className="font-semibold text-gray-600">Generado el:</label>
              <span className="text-gray-800">{new Date(certificate.generatedAt).toLocaleString('es-MX')}</span>
            </div>
          )}

          {certificate.errorMessage && (
            <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-1 md:gap-3 rounded-md bg-red-50 border border-red-200 p-3">
              <label className="font-semibold text-red-700">Mensaje de Error:</label>
              <span className="text-red-700">{certificate.errorMessage}</span>
            </div>
          )}

          {certificate.fileUrl && (
            <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-1 md:gap-3">
              <label className="font-semibold text-gray-600">URL del archivo:</label>
              <a className="text-purple-600 hover:text-purple-700 underline" href={certificate.fileUrl} target="_blank" rel="noopener noreferrer">
                Descargar
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
