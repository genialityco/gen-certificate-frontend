import { CertificateViewer } from '../components/CertificateViewer/CertificateViewer';
import type { Certificate } from '../types';

export function ViewerPage() {
  const mockCertificate: Certificate = {
    _id: '',
    templateId: '',
    status: 'COMPLETED',
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Visor de Certificado</h1>
        <CertificateViewer certificate={mockCertificate} />
      </div>
    </div>
  );
}
