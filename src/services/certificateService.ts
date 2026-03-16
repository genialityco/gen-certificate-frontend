import apiClient from './api';
import type { Certificate, CreateCertificatePayload } from '../types';

export const certificateService = {
  // Obtener todos los certificados
  async getAll(): Promise<Certificate[]> {
    try {
      const response = await apiClient.get('/api/v1/certificates');
      return response.data;
    } catch {
      // Si el endpoint no existe, retornar array vacío
      return [];
    }
  },

  // Generar un nuevo certificado
  async generate(payload: CreateCertificatePayload): Promise<Certificate> {
    const response = await apiClient.post('/api/v1/certificates/generate', payload);
    return response.data;
  },

  // Obtener detalles de un certificado
  async getById(id: string): Promise<Certificate> {
    const response = await apiClient.get(`/api/v1/certificates/${id}`);
    return response.data;
  },

  // Monitorear estado del certificado
  async checkStatus(id: string): Promise<Certificate> {
    return this.getById(id);
  },
};
