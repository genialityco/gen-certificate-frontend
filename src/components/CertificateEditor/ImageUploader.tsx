import type { ChangeEvent } from 'react';

interface ImageUploaderProps {
  onImageSelect: (imageData: string) => void;
  disabled?: boolean;
}

export function ImageUploader({ onImageSelect, disabled = false }: ImageUploaderProps) {
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validar tipo de archivo
    const validTypes = ['image/png', 'image/jpeg'];
    if (!validTypes.includes(file.type)) {
      alert('Solo se permiten archivos PNG o JPG');
      return;
    }

    // Validar tamaño (máximo 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      alert('El archivo es demasiado grande (máximo 5MB)');
      return;
    }

    // Leer archivo como Data URL
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = e.target?.result as string;
      onImageSelect(imageData);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <label className="inline-flex items-center gap-2 cursor-pointer">
        <input
          type="file"
          accept=".png,.jpg,.jpeg"
          onChange={handleFileChange}
          disabled={disabled}
          className="hidden"
        />
        <span className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium">
          📁 Cargar Imagen PNG/JPG
        </span>
      </label>
    </div>
  );
}
