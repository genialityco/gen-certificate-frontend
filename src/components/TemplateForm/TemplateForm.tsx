import { useState, useEffect } from 'react';
import { ImageUploader } from '../ImageUploader/ImageUploader';
import { CanvasFieldsEditor } from '../FieldsEditor/CanvasFieldsEditor';
import { storageService } from '../../services/storageService';
import type { Template, TemplateField } from '../../types';

const EMPTY_FIELDS: TemplateField[] = [];

interface TemplateFormProps {
  template?: Template;
  initialFields?: TemplateField[];
  onSubmit: (data: TemplateFormData) => void;
  onCancel?: () => void;
  loading?: boolean;
}

export interface TemplateFormData {
  name: string;
  description?: string;
  backgroundUrl: string;
  width: number;
  height: number;
  status: 'ACTIVE' | 'INACTIVE';
  fields?: TemplateField[];
}

export function TemplateForm({
  template,
  initialFields = EMPTY_FIELDS,
  onSubmit,
  onCancel,
  loading = false,
}: TemplateFormProps) {
  const [formData, setFormData] = useState<TemplateFormData>({
    name: template?.name || '',
    description: template?.description || '',
    backgroundUrl: template?.backgroundUrl || '',
    width: template?.width || 1000,
    height: template?.height || 600,
    status: template?.status as 'ACTIVE' | 'INACTIVE' || 'ACTIVE',
    fields: initialFields,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    const nextData: TemplateFormData = {
      name: template?.name || '',
      description: template?.description || '',
      backgroundUrl: template?.backgroundUrl || '',
      width: template?.width || 1000,
      height: template?.height || 600,
      status: (template?.status as 'ACTIVE' | 'INACTIVE') || 'ACTIVE',
      fields: initialFields,
    };

    setFormData((prev) => {
      const sameBase =
        prev.name === nextData.name &&
        prev.description === nextData.description &&
        prev.backgroundUrl === nextData.backgroundUrl &&
        prev.width === nextData.width &&
        prev.height === nextData.height &&
        prev.status === nextData.status;

      const prevFields = prev.fields || EMPTY_FIELDS;
      const nextFields = nextData.fields || EMPTY_FIELDS;
      const sameFields =
        prevFields.length === nextFields.length &&
        prevFields.every((field, index) => {
          const next = nextFields[index];
          return (
            field._id === next?._id &&
            field.name === next?.name &&
            field.label === next?.label &&
            field.type === next?.type &&
            field.placeholder === next?.placeholder &&
            field.required === next?.required &&
            field.xPosition === next?.xPosition &&
            field.yPosition === next?.yPosition &&
            field.fontSize === next?.fontSize &&
            field.color === next?.color
          );
        });

      if (sameBase && sameFields) return prev;
      return nextData;
    });
  }, [template, initialFields]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }
    if (!formData.backgroundUrl) {
      newErrors.backgroundUrl = 'La imagen es requerida';
    }
    if (formData.width < 100) {
      newErrors.width = 'Ancho mínimo: 100px';
    }
    if (formData.height < 100) {
      newErrors.height = 'Alto mínimo: 100px';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      const sanitizedFields = (formData.fields || []).map(({ _id, ...field }) => ({
        ...field,
        name: field.name.trim(),
        label: field.label.trim(),
      }));

      onSubmit({
        ...formData,
        fields: sanitizedFields,
      });
    }
  };

  const handleImageSelect = async (imageData: {
    url: string;
    file: File;
    width: number;
    height: number;
  }) => {
    try {
      setUploadingImage(true);
      const uploadedUrl = await storageService.uploadImageToServer(imageData.file);
      setFormData((prev) => ({
        ...prev,
        backgroundUrl: uploadedUrl,
        width: imageData.width,
        height: imageData.height,
      }));
      if (errors.backgroundUrl) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.backgroundUrl;
          return newErrors;
        });
      }
    } catch (error) {
      console.error('Error subiendo imagen:', error);
      alert('No se pudo subir la imagen a Firebase Storage');
    } finally {
      setUploadingImage(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
          Nombre de la Plantilla *
        </label>
        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, name: e.target.value }))
          }
          placeholder="Ej: Certificado de Participación"
          disabled={loading}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.name && <span className="text-sm text-red-600 mt-1 block">{errors.name}</span>}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
          Descripción
        </label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, description: e.target.value }))
          }
          placeholder="Descripción de la plantilla (opcional)"
          disabled={loading}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
        />
      </div>

      {/* Image */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Imagen de Fondo *
        </label>
        <ImageUploader
          onImageSelect={handleImageSelect}
          disabled={loading || uploadingImage}
        />
        {uploadingImage && (
          <p className="text-sm text-gray-600 mt-2">Subiendo imagen a Firebase...</p>
        )}
        {errors.backgroundUrl && (
          <span className="text-sm text-red-600 mt-1 block">{errors.backgroundUrl}</span>
        )}
      </div>

      {/* Width & Height */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="width" className="block text-sm font-semibold text-gray-700 mb-2">
            Ancho (px) *
          </label>
          <input
            id="width"
            type="number"
            value={formData.width}
            min="100"
            max="5000"
            readOnly
            disabled={loading}
            title="Se ajusta automáticamente según la imagen cargada"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 ${
              errors.width ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.width && <span className="text-sm text-red-600 mt-1 block">{errors.width}</span>}
        </div>

        <div>
          <label htmlFor="height" className="block text-sm font-semibold text-gray-700 mb-2">
            Alto (px) *
          </label>
          <input
            id="height"
            type="number"
            value={formData.height}
            min="100"
            max="5000"
            readOnly
            disabled={loading}
            title="Se ajusta automáticamente según la imagen cargada"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 ${
              errors.height ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.height && <span className="text-sm text-red-600 mt-1 block">{errors.height}</span>}
        </div>
      </div>
      <p className="text-xs text-gray-500 -mt-2">
        El ancho y alto se toman automáticamente de la imagen de fondo.
      </p>

      {/* Status */}
      <div>
        <label htmlFor="status" className="block text-sm font-semibold text-gray-700 mb-2">
          Estado
        </label>
        <select
          id="status"
          value={formData.status}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              status: e.target.value as 'ACTIVE' | 'INACTIVE',
            }))
          }
          disabled={loading}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
        >
          <option value="ACTIVE">Activa</option>
          <option value="INACTIVE">Inactiva</option>
        </select>
      </div>

      {/* Fields Editor */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Campos del Certificado</h3>
        <CanvasFieldsEditor
          fields={formData.fields || []}
          maxWidth={formData.width}
          maxHeight={formData.height}
          templateImageUrl={formData.backgroundUrl}
          onFieldsChange={(fields: TemplateField[]) =>
            setFormData((prev) => ({ ...prev, fields }))
          }
        />
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading || uploadingImage}
          className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all font-semibold disabled:opacity-50"
        >
          {uploadingImage
            ? '⏳ Subiendo imagen...'
            : loading
              ? '⏳ Guardando...'
              : '✓ Guardar Plantilla'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 bg-gray-300 text-gray-900 rounded-lg hover:bg-gray-400 transition-all font-semibold disabled:opacity-50"
          >
            ✕ Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
