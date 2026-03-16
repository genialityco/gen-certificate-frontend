import { useState, useRef, useEffect } from 'react';
import type { TemplateField } from '../../types';

interface CanvasFieldsEditorProps {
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

interface DraggingState {
  fieldId: string;
  startX: number;
  startY: number;
  startFieldX: number;
  startFieldY: number;
}

interface ResizingState {
  fieldId: string;
  startX: number;
  startY: number;
  startWidth: number;
  startHeight: number;
}

export function CanvasFieldsEditor({
  fields,
  maxWidth,
  maxHeight,
  templateImageUrl,
  onFieldsChange,
}: CanvasFieldsEditorProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  const [dragging, setDragging] = useState<DraggingState | null>(null);
  const [resizing, setResizing] = useState<ResizingState | null>(null);
  const [showNewFieldForm, setShowNewFieldForm] = useState(false);
  const [newFieldData, setNewFieldData] = useState<TemplateField>({
    name: '',
    label: 'Nuevo Campo',
    type: 'text',
    placeholder: '',
    required: true,
    xPosition: 50,
    yPosition: 50,
    fontSize: 18,
    color: '#000000',
  });

  const selectedField = selectedFieldId ? fields.find(f => f._id === selectedFieldId) : null;

  const getFieldBoxWidth = (field: TemplateField) => {
    const scaledFont = Math.max(10, (field.fontSize / 16) * 12);
    const textLength = (field.label || field.name || 'Campo').length;
    return Math.max(70, Math.round(textLength * (scaledFont * 0.62) + 22));
  };

  // Handle mouse down on field (drag or select)
  const handleFieldMouseDown = (
    e: React.MouseEvent<HTMLDivElement>,
    fieldId: string,
    isResizeHandle: boolean
  ) => {
    e.stopPropagation();
    setSelectedFieldId(fieldId);

    if (isResizeHandle) {
      const field = fields.find(f => f._id === fieldId);
      if (field) {
        setResizing({
          fieldId,
          startX: e.clientX,
          startY: e.clientY,
          startWidth: field.fontSize,
          startHeight: field.fontSize,
        });
      }
    } else {
      const field = fields.find(f => f._id === fieldId);
      if (field) {
        setDragging({
          fieldId,
          startX: e.clientX,
          startY: e.clientY,
          startFieldX: field.xPosition,
          startFieldY: field.yPosition,
        });
      }
    }
  };

  // Handle mouse move for drag/resize
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!canvasRef.current) return;

      if (dragging) {
        const canvas = canvasRef.current.getBoundingClientRect();
        const deltaX = ((e.clientX - dragging.startX) / canvas.width) * 100;
        const deltaY = ((e.clientY - dragging.startY) / canvas.height) * 100;

        const newX = Math.max(0, Math.min(100, dragging.startFieldX + deltaX));
        const newY = Math.max(0, Math.min(100, dragging.startFieldY + deltaY));

        onFieldsChange(
          fields.map(f =>
            f._id === dragging.fieldId
              ? { ...f, xPosition: newX, yPosition: newY }
              : f
          )
        );
      }

      if (resizing) {
        const deltaX = e.clientX - resizing.startX;
        const newFontSize = Math.max(8, Math.min(72, resizing.startWidth + deltaX / 2));

        onFieldsChange(
          fields.map(f =>
            f._id === resizing.fieldId
              ? { ...f, fontSize: Math.round(newFontSize) }
              : f
          )
        );
      }
    };

    const handleMouseUp = () => {
      setDragging(null);
      setResizing(null);
    };

    if (dragging || resizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [dragging, resizing, fields, onFieldsChange]);

  const handleAddNewField = () => {
    if (!newFieldData.name) {
      alert('Por favor ingresa un Nombre para el campo');
      return;
    }

    const field: TemplateField = {
      ...newFieldData,
      _id: `${Date.now()}`,
    };
    onFieldsChange([...fields, field]);
    setShowNewFieldForm(false);
    setNewFieldData({
      name: '',
      label: 'Nuevo Campo',
      type: 'text',
      placeholder: '',
      required: true,
      xPosition: 50,
      yPosition: 50,
      fontSize: 18,
      color: '#000000',
    });
    if (field._id) setSelectedFieldId(field._id);
  };

  const handleDeleteField = (fieldId: string) => {
    onFieldsChange(fields.filter(f => f._id !== fieldId));
    setSelectedFieldId(null);
  };

  const handleUpdateSelectedField = (updates: Partial<TemplateField>) => {
    if (!selectedFieldId) return;
    onFieldsChange(
      fields.map(f =>
        f._id === selectedFieldId
          ? { ...f, ...updates }
          : f
      )
    );
  };

  const aspectRatio = maxWidth / maxHeight;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Canvas - Imagen editor */}
      <div className="lg:col-span-3">
        <div className="bg-white rounded-lg border-2 border-gray-300 overflow-hidden shadow-lg">
          <div
            ref={canvasRef}
            className="relative bg-gray-100 cursor-move select-none"
            style={{ aspectRatio }}
          >
            {/* Imagen de fondo */}
            {templateImageUrl ? (
              <img
                src={templateImageUrl}
                alt="Certificate Template"
                className="w-full h-full object-contain"
                draggable={false}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-sm text-gray-500">
                Carga una imagen para posicionar los campos
              </div>
            )}

            {/* Fields como cajas posicionables */}
            {fields.map((field) => {
              if (!field._id) return null;
              return (
              <div
                key={field._id}
                onClick={() => field._id && setSelectedFieldId(field._id)}
                onMouseDown={(e) => field._id && handleFieldMouseDown(e, field._id, false)}
                className={`absolute cursor-grab active:cursor-grabbing text-center transform -translate-x-1/2 -translate-y-1/2 group transition-all ${
                  selectedFieldId === field._id
                    ? 'ring-2 ring-blue-500'
                    : 'ring-1 ring-gray-400 hover:ring-2 hover:ring-blue-300'
                } rounded px-2 py-1`}
                style={{
                  left: `${field.xPosition}%`,
                  top: `${field.yPosition}%`,
                  fontSize: `${Math.max(10, (field.fontSize / 16) * 12)}px`,
                  color: field.color,
                  backgroundColor: selectedFieldId === field._id
                    ? 'rgba(255, 255, 255, 0.28)'
                    : 'rgba(255, 255, 255, 0.14)',
                  width: `${getFieldBoxWidth(field)}px`,
                  whiteSpace: 'nowrap',
                  border: '1px dashed rgba(17, 24, 39, 0.35)',
                  backdropFilter: 'blur(1px)',
                }}
              >
                <div className="text-xs font-semibold">{field.label}</div>

                {/* Resize handle */}
                {selectedFieldId === field._id && (
                  <div
                    onMouseDown={(e) => field._id && handleFieldMouseDown(e, field._id, true)}
                    className="absolute bottom-0 right-0 w-3 h-3 bg-blue-500 cursor-se-resize rounded-full transform translate-x-1/2 translate-y-1/2 hover:bg-blue-700"
                    title="Arrastra para redimensionar"
                  />
                )}
              </div>
            );
            })}
          </div>

          {/* Botones de acción para el canvas */}
          <div className="p-4 bg-gray-50 border-t border-gray-200 flex gap-2">
            <button
              type="button"
              onClick={() => setShowNewFieldForm(true)}
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold text-sm"
            >
              ➕ Agregar Campo
            </button>
            {selectedFieldId && (
              <button
                type="button"
                onClick={() => handleDeleteField(selectedFieldId)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold text-sm"
              >
                🗑️ Eliminar
              </button>
            )}
          </div>
        </div>

        {fields.length === 0 && (
          <div className="text-center text-gray-500 text-sm mt-4">
            <p>No hay campos agregados. ➕ Haz clic en "Agregar Campo" para comenzar.</p>
          </div>
        )}
        {fields.length > 0 && (
          <div className="text-xs text-gray-500 mt-3 bg-white/90 border border-gray-200 rounded px-3 py-2">
            Los campos se ajustan automáticamente al texto y se guardan definitivamente cuando presionas <strong>Guardar Plantilla</strong>.
          </div>
        )}
      </div>

      {/* Panel de propiedades - Lateral */}
      <div className="lg:col-span-1">
        {showNewFieldForm ? (
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg sticky top-4">
            <h3 className="font-bold text-gray-900 mb-4">Nuevo Campo</h3>

            <div className="space-y-3">
              {/* Nombre */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Nombre *
                </label>
                <input
                  type="text"
                  value={newFieldData.name}
                  onChange={(e) => setNewFieldData({ ...newFieldData, name: e.target.value })}
                  placeholder="ej: nombre"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Etiqueta */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Etiqueta (texto visible)
                </label>
                <input
                  type="text"
                  value={newFieldData.label}
                  onChange={(e) => setNewFieldData({ ...newFieldData, label: e.target.value })}
                  placeholder="ej: Nombre Completo"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Tipo */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Tipo</label>
                <select
                  value={newFieldData.type}
                  onChange={(e) =>
                    setNewFieldData({
                      ...newFieldData,
                      type: e.target.value as TemplateField['type'],
                    })
                  }
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                >
                  {FIELD_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Color */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={newFieldData.color}
                    onChange={(e) => setNewFieldData({ ...newFieldData, color: e.target.value })}
                    className="w-10 h-8 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={newFieldData.color}
                    onChange={(e) => setNewFieldData({ ...newFieldData, color: e.target.value })}
                    className="flex-1 px-2 py-1.5 text-xs border border-gray-300 rounded focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              {/* Tamaño de fuente */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Tamaño {newFieldData.fontSize}px
                </label>
                <input
                  type="range"
                  min="8"
                  max="72"
                  value={newFieldData.fontSize}
                  onChange={(e) =>
                    setNewFieldData({
                      ...newFieldData,
                      fontSize: parseInt(e.target.value),
                    })
                  }
                  className="w-full"
                />
              </div>

              {/* Requerido */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="required"
                  checked={newFieldData.required}
                  onChange={(e) => setNewFieldData({ ...newFieldData, required: e.target.checked })}
                  className="rounded"
                />
                <label htmlFor="required" className="ml-2 text-sm text-gray-700">
                  Requerido
                </label>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleAddNewField}
                  className="flex-1 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold text-sm"
                >
                  Crear
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewFieldForm(false)}
                  className="flex-1 px-3 py-2 bg-gray-400 text-white rounded hover:bg-gray-500 font-semibold text-sm"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        ) : selectedField ? (
          <div className="bg-gray-50 border-l-4 border-purple-600 p-4 rounded-lg sticky top-4">
            <h3 className="font-bold text-gray-900 mb-4">
              Propiedades
              <span className="block text-xs text-gray-500 font-normal mt-1">{selectedField.label}</span>
            </h3>

            <div className="space-y-3">
              {/* Etiqueta */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Etiqueta
                </label>
                <input
                  type="text"
                  value={selectedField.label}
                  onChange={(e) => handleUpdateSelectedField({ label: e.target.value })}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-purple-500"
                />
              </div>

              {/* Tipo */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Tipo</label>
                <select
                  value={selectedField.type}
                  onChange={(e) =>
                    handleUpdateSelectedField({
                      type: e.target.value as TemplateField['type'],
                    })
                  }
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-purple-500"
                >
                  {FIELD_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Posición X */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  X: {selectedField.xPosition}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={selectedField.xPosition}
                  onChange={(e) =>
                    handleUpdateSelectedField({ xPosition: parseInt(e.target.value) })
                  }
                  className="w-full"
                />
              </div>

              {/* Posición Y */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Y: {selectedField.yPosition}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={selectedField.yPosition}
                  onChange={(e) =>
                    handleUpdateSelectedField({ yPosition: parseInt(e.target.value) })
                  }
                  className="w-full"
                />
              </div>

              {/* Tamaño */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Tamaño: {selectedField.fontSize}px
                </label>
                <input
                  type="range"
                  min="8"
                  max="72"
                  value={selectedField.fontSize}
                  onChange={(e) =>
                    handleUpdateSelectedField({ fontSize: parseInt(e.target.value) })
                  }
                  className="w-full"
                />
              </div>

              {/* Color */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={selectedField.color}
                    onChange={(e) => handleUpdateSelectedField({ color: e.target.value })}
                    className="w-10 h-8 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={selectedField.color}
                    onChange={(e) => handleUpdateSelectedField({ color: e.target.value })}
                    className="flex-1 px-2 py-1.5 text-xs border border-gray-300 rounded focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
              </div>

              {/* Requerido */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="selected-required"
                  checked={selectedField.required}
                  onChange={(e) => handleUpdateSelectedField({ required: e.target.checked })}
                  className="rounded"
                />
                <label htmlFor="selected-required" className="ml-2 text-sm text-gray-700">
                  Requerido
                </label>
              </div>

              <button
                type="button"
                onClick={() => handleDeleteField(selectedField._id || '')}
                className="w-full px-3 py-2 mt-4 bg-red-600 text-white rounded hover:bg-red-700 font-semibold text-sm"
              >
                🗑️ Eliminar Campo
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-gray-50 border-l-4 border-gray-400 p-4 rounded-lg sticky top-4">
            <p className="text-sm text-gray-600">
              👆 Haz clic en un campo en la imagen para ver/editar sus propiedades
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
