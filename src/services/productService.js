import api from './api';

export const productService = {
  getProducts: async () => {
    const response = await api.post('/products');
    return response.data;
  },

  getProductById: async (carid) => {
    const response = await api.post(`/products/${carid}`);
    return response.data;
  }
};