interface CertificatePreviewProps {
  imageUrl?: string;
  title?: string;
}

export function CertificatePreview({ imageUrl, title = 'previsualización' }: CertificatePreviewProps) {
  if (!imageUrl) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 p-6 text-center text-gray-500">
        <p>📋 No hay certificado para mostrar</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden">
      <div className="border-b border-gray-200 px-4 py-3 bg-gray-50">
        <h3 className="font-semibold text-gray-800 capitalize">{title}</h3>
      </div>
      <div className="p-3">
        <img src={imageUrl} alt="Previsualización del certificado" className="w-full max-h-72 object-contain rounded" />
      </div>
    </div>
  );
}
