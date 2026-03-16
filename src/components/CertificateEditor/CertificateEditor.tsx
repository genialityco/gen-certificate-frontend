import { useState, useEffect } from 'react';
import { CertificateCanvas } from './CertificateCanvas';
import { ImageUploader } from './ImageUploader';
import type { Template } from '../../types';
import { templateService } from '../../services/templateService';

interface CertificateEditorProps {
  onSave?: (certificateData: Record<string, unknown>) => void;
}

export function CertificateEditor({ onSave }: CertificateEditorProps) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [backgroundImage, setBackgroundImage] = useState<string>();
  const [fieldsData, setFieldsData] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  // Cargar plantillas disponibles
  useEffect(() => {
    const fetchTemplates = async () => {
      setLoading(true);
      try {
        const data = await templateService.getActive();
        setTemplates(data);
      } catch (error) {
        console.error('Error cargando plantillas:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  // Cuando se selecciona una plantilla
  const handleTemplateSelect = (templateId: string) => {
    const template = templates.find((t) => t._id === templateId);
    if (template) {
      setSelectedTemplate(template);
      setBackgroundImage(template.backgroundUrl);
    }
  };

  // Cuando se sube una imagen
  const handleImageSelect = (imageData: string) => {
    setBackgroundImage(imageData);
  };

  // Cuando cambian los datos de los campos
  const handleFieldsChange = (fields: Record<string, string>) => {
    setFieldsData(fields);
  };

  // Guardar certificado
  const handleSave = () => {
    const certificateData = {
      templateId: selectedTemplate?._id || '',
      data: fieldsData,
      backgroundImage,
    };
    onSave?.(certificateData);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Editor de Certificados</h1>

      {/* Selector de plantillas */}
      <div className="space-y-2">
        <label htmlFor="template-select" className="text-sm font-semibold text-gray-700">Seleccionar Plantilla:</label>
        <select
          id="template-select"
          value={selectedTemplate?._id || ''}
          onChange={(e) => handleTemplateSelect(e.target.value)}
          disabled={loading}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-500"
        >
          <option value="">-- Selecciona una plantilla --</option>
          {templates.map((template) => (
            <option key={template._id} value={template._id}>
              {template.name} ({template.width}x{template.height})
            </option>
          ))}
        </select>
      </div>

      {/* Cargar imagen personalizada o usar plantilla */}
      {selectedTemplate && (
        <>
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-blue-900 text-sm space-y-1">
            <p>
              Plantilla seleccionada: <strong>{selectedTemplate.name}</strong>
            </p>
            <p>
              Dimensiones: {selectedTemplate.width}x{selectedTemplate.height}px
            </p>
          </div>

          <ImageUploader onImageSelect={handleImageSelect} />

          {/* Canvas de edición */}
          <CertificateCanvas
            width={selectedTemplate.width}
            height={selectedTemplate.height}
            backgroundImage={backgroundImage}
            onFieldsChange={handleFieldsChange}
          />

          {/* Botón guardar */}
          <button onClick={handleSave} className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold hover:from-purple-700 hover:to-purple-800 transition-all">
            💾 Guardar Certificado
          </button>
        </>
      )}
    </div>
  );
}
