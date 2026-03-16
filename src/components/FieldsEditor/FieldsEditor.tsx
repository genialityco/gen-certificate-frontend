import { useState, useRef } from 'react';
import type { TemplateField } from '../../types';

interface FieldsEditorProps {
  fields: TemplateField[];
  maxWidth: number;
  maxHeight: number;
  templateImageUrl: string;
  onFieldsChange: (fields: TemplateField[]) => void;
}

const FIELD_TYPES = [
  { value: 'text', label: 'Texto' },
  { value: 'email', label: 'Email' },
  { value: 'date', label: 'Fecha' },
  { value: 'number', label: 'Número' },
];

export function FieldsEditor({
  fields,
  maxWidth,
  maxHeight,
  templateImageUrl,
  onFieldsChange,
}: FieldsEditorProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isPositioning, setIsPositioning] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const [formData, setFormData] = useState<TemplateField>({
    name: '',
    label: '',
    type: 'text',
    placeholder: '',
    required: true,
    xPosition: 0,
    yPosition: 0,
    fontSize: 16,
    color: '#000000',
  });

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current || !isPositioning) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    
    setFormData({
      ...formData,
      xPosition: Math.max(0, Math.min(100, x)),
      yPosition: Math.max(0, Math.min(100, y)),
    });
    setIsPositioning(false);
  };

  const handleAddField = () => {
    if (!formData.name || !formData.label) {
      alert('Por favor completa Nombre y Etiqueta del campo');
      return;
    }
    
    const newField: TemplateField = {
      ...formData,
      _id: `${Date.now()}`,
    };
    onFieldsChange([...fields, newField]);
    setIsAdding(false);
    setFormData({
      name: '',
      label: '',
      type: 'text',
      placeholder: '',
      required: true,
      xPosition: 0,
      yPosition: 0,
      fontSize: 16,
      color: '#000000',
    });
  };

  const handleUpdate = () => {
    if (!editingId) return;
    if (!formData.name || !formData.label) {
      alert('Por favor completa Nombre y Etiqueta del campo');
      return;
    }
    const updated = fields.map((f) => (f._id === editingId ? formData : f));
    onFieldsChange(updated);
    setEditingId(null);
    setFormData({
      name: '',
      label: '',
      type: 'text',
      placeholder: '',
      required: true,
      xPosition: 0,
      yPosition: 0,
      fontSize: 16,
      color: '#000000',
    });
  };

  const handleDelete = (id: string | undefined) => {
    if (!id) return;
    onFieldsChange(fields.filter((f) => f._id !== id));
  };

  const handleEdit = (field: TemplateField) => {
    setFormData(field);
    setEditingId(field._id || null);
  };

  const resetForm = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      name: '',
      label: '',
      type: 'text',
      placeholder: '',
      required: true,
      xPosition: 0,
      yPosition: 0,
      fontSize: 16,
      color: '#000000',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-900">Campos del Certificado</h3>
          {!isAdding && !editingId && (
            <button
              onClick={() => setIsAdding(true)}
              className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 font-semibold text-sm"
            >
              ➕ Agregar Campo
            </button>
          )}
        </div>

        {/* Form para agregar/editar */}
        {(isAdding || editingId) && (
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg mb-4">
            <h4 className="font-bold text-gray-900 mb-4">
              {isAdding ? 'Nuevo Campo' : 'Editar Campo'}
            </h4>

            {/* Canvas interactivo para posicionamiento */}
            <div className="mb-6 p-4 bg-white border-2 border-blue-300 rounded-lg">
              <p className="text-sm font-semibold text-gray-700 mb-3">
                {isPositioning 
                  ? '👆 Haz clic en la imagen para posicionar el campo'
                  : `Posición: (${formData.xPosition}%, ${formData.yPosition}%)`}
              </p>
              <div
                onClick={handleImageClick}
                className={`relative w-full bg-gray-100 rounded-lg overflow-hidden ${
                  isPositioning ? 'cursor-crosshair border-2 border-blue-500' : 'cursor-default'
                }`}
                style={{ aspectRatio: maxWidth / maxHeight }}
              >
                <img
                  ref={imageRef}
                  src={templateImageUrl}
                  alt="template"
                  className="w-full h-full object-contain"
                />
                
                {/* Preview del campo posicionado */}
                {formData.label && (
                  <div
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 px-2 py-1 bg-red-500 text-white rounded pointer-events-none"
                    style={{
                      left: formData.xPosition + '%',
                      top: formData.yPosition + '%',
                      fontSize: Math.max(12, (formData.fontSize / 16) * 12) + 'px',
                      color: formData.color,
                      textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {formData.label}
                  </div>
                )}
              </div>
              
              <button
                type="button"
                onClick={() => setIsPositioning(!isPositioning)}
                className={`mt-3 px-4 py-2 rounded-md font-semibold transition-all ${
                  isPositioning
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isPositioning ? '✕ Cancelar Posicionamiento' : '📍 Establecer Posición'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Nombre del Campo *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="ej: nombre"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Label */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Etiqueta *
                </label>
                <input
                  type="text"
                  value={formData.label}
                  onChange={(e) => {
                    setFormData({ ...formData, label: e.target.value });
                  }}
                  placeholder="ej: Nombre Completo"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Tipo
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      type: e.target.value as TemplateField['type'],
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                >
                  {FIELD_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Required */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Requerido
                </label>
                <select
                  value={formData.required ? 'true' : 'false'}
                  onChange={(e) =>
                    setFormData({ ...formData, required: e.target.value === 'true' })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                >
                  <option value="true">Sí</option>
                  <option value="false">No</option>
                </select>
              </div>

              {/* Font Size */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Tamaño de Fuente
                </label>
                <input
                  type="number"
                  min="8"
                  max="72"
                  value={formData.fontSize}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      fontSize: Math.min(72, Math.max(8, parseInt(e.target.value) || 16)),
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Color */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Color
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={formData.color}
                    onChange={(e) =>
                      setFormData({ ...formData, color: e.target.value })
                    }
                    className="w-12 h-10 border border-gray-300 rounded-md cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.color}
                    onChange={(e) =>
                      setFormData({ ...formData, color: e.target.value })
                    }
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 font-mono text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Placeholder */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Placeholder
              </label>
              <input
                type="text"
                value={formData.placeholder}
                onChange={(e) =>
                  setFormData({ ...formData, placeholder: e.target.value })
                }
                placeholder="ej: Juan Pérez"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
              <button
                onClick={isAdding ? handleAddField : handleUpdate}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-semibold"
              >
                {isAdding ? '✓ Agregar' : '✓ Actualizar'}
              </button>
              <button
                onClick={resetForm}
                className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500 font-semibold"
              >
                ✕ Cancelar
              </button>
            </div>
          </div>
        )}

        {/* List */}
        {fields.length === 0 ? (
          <div className="bg-gray-50 p-8 rounded-lg border-2 border-dashed border-gray-300 text-center">
            <p className="text-gray-500">No hay campos agregados</p>
            <p className="text-gray-400 text-sm mt-1">Agrega campos que se rellenarán con datos externos</p>
          </div>
        ) : (
          <div className="space-y-2">
            {fields.map((field) => (
              <div
                key={field._id}
                className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg hover:border-gray-400"
              >
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{field.label}</p>
                  <p className="text-sm text-gray-600">
                    {field.name} • {FIELD_TYPES.find((t) => t.value === field.type)?.label}
                    {field.required && ' • Requerido'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Posición: ({field.xPosition}%, {field.yPosition}%) • Font: {field.fontSize}px
                  </p>
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleEdit(field)}
                    className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-semibold"
                  >
                    ✏️ Editar
                  </button>
                  <button
                    onClick={() => handleDelete(field._id)}
                    className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm font-semibold"
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
