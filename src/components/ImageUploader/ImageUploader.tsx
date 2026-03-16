import type { ChangeEvent } from 'react';
import { useState } from 'react';

interface ImageUploaderProps {
  onImageSelect: (imageData: {
    url: string;
    file: File;
    width: number;
    height: number;
  }) => void;
  disabled?: boolean;
  label?: string;
}

export function ImageUploader({
  onImageSelect,
  disabled = false,
  label = 'Cargar Imagen de Fondo',
}: ImageUploaderProps) {
  const [preview, setPreview] = useState<string>();
  const [fileName, setFileName] = useState<string>();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validar tipo de archivo
    const validTypes = ['image/png', 'image/jpeg'];
    if (!validTypes.includes(file.type)) {
      alert('Solo se permiten archivos PNG o JPG');
      return;
    }

    // Validar tamaño (máximo 10MB)
    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      alert('El archivo es demasiado grande (máximo 10MB)');
      return;
    }

    // Leer archivo como Data URL
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = e.target?.result as string;
      setPreview(imageData);
      setFileName(file.name);

      const image = new Image();
      image.onload = () => {
        onImageSelect({
          url: imageData,
          file,
          width: image.naturalWidth,
          height: image.naturalHeight,
        });
      };
      image.onerror = () => {
        alert('No se pudieron detectar las dimensiones de la imagen');
      };
      image.src = imageData;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <label className="block cursor-pointer">
        <input
          type="file"
          accept=".png,.jpg,.jpeg"
          onChange={handleFileChange}
          disabled={disabled}
          className="hidden"
        />
        <div className="rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 transition-colors p-4">
          {preview ? (
            <div className="flex items-center gap-4">
              <img src={preview} alt="Vista previa" className="w-24 h-24 object-cover rounded border border-gray-200" />
              <div className="space-y-2">
                <p className="text-sm font-semibold text-gray-800">{fileName}</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setPreview(undefined);
                    setFileName(undefined);
                  }}
                  className="px-3 py-1.5 text-sm rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                >
                  Cambiar imagen
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-1">
              <span className="text-2xl">🖼️</span>
              <p className="font-medium text-gray-800">{label}</p>
              <p className="text-sm text-gray-500">PNG o JPG (máximo 10MB)</p>
            </div>
          )}
        </div>
      </label>
    </div>
  );
}
