import { useState, useEffect } from 'react';
import { templateService } from '../services/templateService';
import { templateFieldService } from '../services/templateFieldService';
import { TemplateForm, type TemplateFormData } from '../components/TemplateForm/TemplateForm';
import type { Template, TemplateField } from '../types';

export function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [editingFields, setEditingFields] = useState<TemplateField[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await templateService.getAll();
      setTemplates(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al cargar plantillas');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (formData: TemplateFormData) => {
    if (saving) return;
    try {
      setSaving(true);
      const { fields = [], ...templatePayload } = formData;
      const createdTemplate = await templateService.create(templatePayload);
      await templateFieldService.replaceForTemplate(createdTemplate._id, fields, createdTemplate.width, createdTemplate.height);
      await loadTemplates();
      setIsCreating(false);
      alert('Plantilla creada exitosamente');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error al crear plantilla');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = async (formData: TemplateFormData) => {
    if (saving) return;
    if (!editingId) return;
    try {
      setSaving(true);
      const { fields = [], ...templatePayload } = formData;
      await templateService.update(editingId, templatePayload);
      await templateFieldService.replaceForTemplate(editingId, fields, formData.width, formData.height);
      await loadTemplates();
      setEditingId(null);
      setEditingTemplate(null);
      setEditingFields([]);
      alert('Plantilla actualizada exitosamente');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error al actualizar plantilla');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Estás seguro que quieres eliminar esta plantilla?')) {
      return;
    }
    try {
      await templateService.delete(id);
      await loadTemplates();
      alert('Plantilla eliminada exitosamente');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error al eliminar plantilla');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Plantillas</h1>
        {!isCreating && !editingId && (
          <button
            onClick={() => setIsCreating(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all font-semibold"
          >
            ➕ Nueva Plantilla
          </button>
        )}
      </div>

      {/* Error Alert */}
      {error && (
        <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Create Form */}
      {isCreating && (
        <div className="mb-6 bg-gray-50 rounded-lg p-6 border-l-4 border-purple-600">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Crear Nueva Plantilla</h2>
          <TemplateForm
            key="create-template-form"
            onSubmit={handleCreate}
            loading={saving}
            onCancel={() => setIsCreating(false)}
          />
        </div>
      )}

      {/* Edit Form */}
      {editingId && editingTemplate && (
        <div className="mb-6 bg-gray-50 rounded-lg p-6 border-l-4 border-purple-600">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Editar Plantilla</h2>
          <TemplateForm
            key={`edit-template-form-${editingId}-${editingFields.length}`}
            template={editingTemplate}
            initialFields={editingFields}
            onSubmit={handleEdit}
            loading={saving}
            onCancel={() => {
              setEditingId(null);
              setEditingTemplate(null);
              setEditingFields([]);
            }}
          />
        </div>
      )}

      {/* Templates List */}
      {!isCreating && !editingId && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Plantillas Registradas</h2>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <p className="text-gray-500">Cargando plantillas...</p>
            </div>
          ) : templates.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <p className="text-2xl mb-2">📋</p>
              <p className="text-gray-600 font-medium">No hay plantillas registradas</p>
              <p className="text-gray-500 text-sm mt-2">Crea tu primera plantilla para comenzar</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template) => (
                <div
                  key={template._id}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* Preview */}
                  {template.backgroundUrl && (
                    <div className="relative w-full h-40 bg-gray-100 overflow-hidden">
                      <img
                        src={template.backgroundUrl}
                        alt={template.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {template.name}
                    </h3>
                    {template.description && (
                      <p className="text-gray-600 text-sm mb-3">
                        {template.description.substring(0, 100)}
                        {template.description.length > 100 ? '...' : ''}
                      </p>
                    )}

                    {/* Details */}
                    <div className="mb-4 flex flex-wrap gap-2">
                      <span className="inline-block bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1 rounded">
                        {template.width}x{template.height}px
                      </span>
                      <span
                        className={`inline-block text-xs font-semibold px-3 py-1 rounded uppercase tracking-wide ${
                          template.status === 'ACTIVE'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}
                      >
                        {template.status}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={async () => {
                          setEditingId(template._id);
                          setEditingTemplate(template);
                          try {
                            const fields = await templateFieldService.getByTemplate(template._id, template.width, template.height);
                            setEditingFields(fields);
                          } catch {
                            setEditingFields([]);
                          }
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-md hover:from-purple-700 hover:to-purple-800 transition-all font-semibold text-sm"
                      >
                        ✏️ Editar
                      </button>
                      <button
                        onClick={() => handleDelete(template._id)}
                        className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-all font-semibold text-sm"
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
