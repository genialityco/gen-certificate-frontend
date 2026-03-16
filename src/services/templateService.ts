import apiClient from './api';
import type { Template } from '../types';

export interface CreateTemplatePayload {
  name: string;
  description?: string;
  backgroundUrl: string;
  width: number;
  height: number;
  status?: 'ACTIVE' | 'INACTIVE';
}

export interface UpdateTemplatePayload {
  name?: string;
  description?: string;
  backgroundUrl?: string;
  width?: number;
  height?: number;
  status?: 'ACTIVE' | 'INACTIVE';
}

export const templateService = {
  // Obtener todas las plantillas
  async getAll(): Promise<Template[]> {
    const response = await apiClient.get('/internal/templates');
    return response.data;
  },

  // Obtener una plantilla por ID
  async getById(id: string): Promise<Template> {
    const response = await apiClient.get(`/internal/templates/${id}`);
    return response.data;
  },

  // Crear una nueva plantilla
  async create(payload: CreateTemplatePayload): Promise<Template> {
    const response = await apiClient.post('/internal/templates', payload);
    return response.data;
  },

  // Actualizar una plantilla
  async update(id: string, payload: UpdateTemplatePayload): Promise<Template> {
    const response = await apiClient.patch(`/internal/templates/${id}`, payload);
    return response.data;
  },

  // Eliminar una plantilla
  async delete(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete(`/internal/templates/${id}`);
    return response.data;
  },

  // Obtener plantillas activas
  async getActive(): Promise<Template[]> {
    const templates = await this.getAll();
    return templates.filter((template) => template.status === 'ACTIVE');
  },
};
