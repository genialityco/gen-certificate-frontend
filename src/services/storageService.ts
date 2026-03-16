import apiClient from './api';

interface UploadImageResponse {
  url: string;
  path: string;
  contentType: string;
  size: number;
}

export const storageService = {
  // Upload real a backend, que persiste en Firebase Storage
  async uploadImage(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post<UploadImageResponse>(
      '/internal/storage/upload-image',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );

    return response.data.url;
  },

  // Alias para compatibilidad
  async uploadImageToServer(file: File): Promise<string> {
    return this.uploadImage(file);
  },
};
