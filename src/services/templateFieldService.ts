import apiClient from './api';
import type { TemplateField } from '../types';

interface TemplateFieldApi {
  _id: string;
  templateId: string;
  name: string;
  label: string;
  type: 'TEXT' | 'EMAIL' | 'DATE' | 'NUMBER';
  required: boolean;
  defaultValue?: string | null;
  posX: number;
  posY: number;
  width: number;
  height: number;
  fontSize: number;
  fontColor: string;
  createdAt?: string;
  updatedAt?: string;
}

const toApiType = (type: TemplateField['type']): TemplateFieldApi['type'] => {
  switch (type) {
    case 'email':
      return 'EMAIL';
    case 'date':
      return 'DATE';
    case 'number':
      return 'NUMBER';
    default:
      return 'TEXT';
  }
};

const fromApiType = (type: TemplateFieldApi['type']): TemplateField['type'] => {
  switch (type) {
    case 'EMAIL':
      return 'email';
    case 'DATE':
      return 'date';
    case 'NUMBER':
      return 'number';
    default:
      return 'text';
  }
};

const estimateWidth = (field: TemplateField): number => {
  const labelLen = (field.label || field.name || 'Campo').length;
  return Math.max(80, Math.round(field.fontSize * 0.62 * labelLen + 24));
};

export const templateFieldService = {
  async getByTemplate(
    templateId: string,
    templateWidth: number,
    templateHeight: number,
  ): Promise<TemplateField[]> {
    const response = await apiClient.get<TemplateFieldApi[]>(`/internal/template-fields/template/${templateId}`);
    return response.data.map((f) => ({
      _id: f._id,
      name: f.name,
      label: f.label,
      type: fromApiType(f.type),
      placeholder: f.defaultValue || '',
      required: !!f.required,
      // Backend almacena píxeles; convertimos a porcentaje (0-100) para el editor canvas
      xPosition: templateWidth > 0 ? (f.posX / templateWidth) * 100 : f.posX,
      yPosition: templateHeight > 0 ? (f.posY / templateHeight) * 100 : f.posY,
      fontSize: f.fontSize,
      color: f.fontColor || '#000000',
    }));
  },

  async replaceForTemplate(
    templateId: string,
    fields: TemplateField[],
    templateWidth: number,
    templateHeight: number,
  ): Promise<void> {
    const cleaned = fields.map((field) => ({
      name: field.name.trim(),
      label: field.label.trim(),
      type: toApiType(field.type),
      required: !!field.required,
      defaultValue: field.placeholder || undefined,
      // Convertimos de porcentaje (0-100) a píxeles absolutos que espera el backend
      posX: Math.round((field.xPosition / 100) * templateWidth),
      posY: Math.round((field.yPosition / 100) * templateHeight),
      width: estimateWidth(field),
      height: Math.max(24, Math.round(field.fontSize * 1.8)),
      fontSize: field.fontSize,
      fontColor: field.color,
      order: 0,
    }));

    await apiClient.put(`/internal/template-fields/template/${templateId}`, {
      fields: cleaned.map((field, index) => ({ ...field, order: index })),
    });
  },
};
