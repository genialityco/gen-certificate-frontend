import { useState } from 'react';
import { CertificateEditor } from '../components/CertificateEditor/CertificateEditor';
import { certificateService } from '../services/certificateService';
import type { CreateCertificatePayload } from '../types';

export function EditorPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedId, setGeneratedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSaveCertificate = async (certificateData: Record<string, unknown>) => {
    try {
      setIsGenerating(true);
      setError(null);

      const payload: CreateCertificatePayload = {
        templateId: certificateData.templateId as string,
        format: (certificateData.format as 'PNG' | 'PDF') || 'PNG',
        data: certificateData.data as Record<string, unknown>,
      };

      const result = await certificateService.generate(payload);
      setGeneratedId(result._id);

      // Mensaje de éxito simple
      alert('¡Certificado generado exitosamente! 🎉');
    } catch (error: any) {
      const message =
        error.response?.data?.message || 'Error al generar el certificado';
      setError(message);
      alert(`Error: ${message}`);
      console.error('Error:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-4">
      <CertificateEditor onSave={handleSaveCertificate} />

      {generatedId && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-800">
          <h3 className="font-bold">✓ Certificado Generado</h3>
          <p className="mt-1">ID: <code className="bg-white px-1.5 py-0.5 rounded border border-green-200">{generatedId}</code></p>
          <p className="text-sm mt-1">Puedes consultar el estado del certificado en la página "Ver Certificado"</p>
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          <p>{error}</p>
        </div>
      )}

      {isGenerating && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-800 font-medium">Generando certificado...</p>
          </div>
        </div>
      )}
    </div>
  );
}
