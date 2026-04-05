import { useState, useEffect } from 'react';
import type { Template, TemplateField } from '../../types';
import { templateService } from '../../services/templateService';
import { templateFieldService } from '../../services/templateFieldService';

interface CertificateEditorProps {
  onSave?: (certificateData: Record<string, unknown>) => void;
}

const INPUT_TYPE_MAP: Record<TemplateField['type'], string> = {
  text: 'text',
  email: 'email',
  date: 'date',
  number: 'number',
};

export function CertificateEditor({ onSave }: CertificateEditorProps) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [templateFields, setTemplateFields] = useState<TemplateField[]>([]);
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [loadingFields, setLoadingFields] = useState(false);
  const [format, setFormat] = useState<'PNG' | 'PDF'>('PNG');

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

  const handleTemplateSelect = async (templateId: string) => {
    const template = templates.find((t) => t._id === templateId);
    if (!template) {
      setSelectedTemplate(null);
      setTemplateFields([]);
      setFieldValues({});
      return;
    }

    setSelectedTemplate(template);
    setTemplateFields([]);
    setFieldValues({});
    setLoadingFields(true);

    try {
      const fields = await templateFieldService.getByTemplate(
        templateId,
        template.width,
        template.height,
      );
      setTemplateFields(fields);
      const initialValues: Record<string, string> = {};
      fields.forEach((f) => {
        initialValues[f.name] = '';
      });
      setFieldValues(initialValues);
    } catch (error) {
      console.error('Error cargando campos del template:', error);
    } finally {
      setLoadingFields(false);
    }
  };

  const handleSave = () => {
    if (!selectedTemplate?._id) return;

    // Validar campos requeridos
    const missing = templateFields.filter(
      (f) => f.required && !fieldValues[f.name]?.trim(),
    );
    if (missing.length > 0) {
      alert(`Completa los campos obligatorios: ${missing.map((f) => f.label).join(', ')}`);
      return;
    }

    onSave?.({
      templateId: selectedTemplate._id,
      format,
      data: fieldValues,
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Generar Certificado</h1>

      {/* Selector de plantillas */}
      <div className="space-y-2">
        <label htmlFor="template-select" className="text-sm font-semibold text-gray-700">
          Plantilla *
        </label>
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

      {selectedTemplate && (
        <>
          {/* Preview de la plantilla */}
          <div className="rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
            <img
              src={selectedTemplate.backgroundUrl}
              alt={selectedTemplate.name}
              className="w-full max-h-48 object-contain"
            />
          </div>

          {/* Formato */}
          <div className="space-y-2">
            <label htmlFor="format-select" className="text-sm font-semibold text-gray-700">
              Formato de salida
            </label>
            <select
              id="format-select"
              value={format}
              onChange={(e) => setFormat(e.target.value as 'PNG' | 'PDF')}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-500"
            >
              <option value="PNG">PNG</option>
              <option value="PDF">PDF</option>
            </select>
          </div>

          {/* Campos dinámicos del template */}
          {loadingFields ? (
            <p className="text-gray-500 text-sm">Cargando campos...</p>
          ) : templateFields.length === 0 ? (
            <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-yellow-800 text-sm">
              Esta plantilla no tiene campos configurados.
            </div>
          ) : (
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Datos del certificado
              </h2>
              {templateFields.map((field) => (
                <div key={field.name} className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                  <input
                    type={INPUT_TYPE_MAP[field.type] ?? 'text'}
                    value={fieldValues[field.name] ?? ''}
                    onChange={(e) =>
                      setFieldValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    placeholder={field.placeholder || field.label}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-500"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Botón guardar */}
          <button
            onClick={handleSave}
            disabled={loadingFields || templateFields.length === 0}
            className="w-full inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold hover:from-purple-700 hover:to-purple-800 transition-all disabled:opacity-50"
          >
            🎓 Generar Certificado
          </button>
        </>
      )}
    </div>
  );
}
