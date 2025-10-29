// src/services/photoService.js
import { api } from './api.js';

export const photoService = {
  // Subir foto
  async uploadPhoto(formData) {
    try {
      const response = await api.post('/photos/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Obtener historial de fotos
  async getPhotoHistory() {
    try {
      const response = await api.get('/photos/history');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Procesar foto con IA (para implementar después)
  async processWithAI(photoId, clothingItem) {
    try {
      const response = await api.post('/photos/process', {
        photoId,
        clothingItem
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};