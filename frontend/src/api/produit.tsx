import instance from './axios';

export const produitService = {
    getAll: async () => {
        const response = await instance.get('/produits');
        return response.data.produits; 
    },

    getOne: async (id: number) => {
        const response = await instance.get(`/produits/${id}`);
        return response.data;
    },

    create: async (formData: FormData) => {
        const response = await instance.post('/produits', formData);
        return response.data;
    },

    update: async (id: number, formData: FormData) => {
        formData.append('_method', 'PUT');
        const response = await instance.post(`/produits/${id}`, formData);
        return response.data;
    },

    delete: async (id: number) => {
        return await instance.delete(`/produits/${id}`);
    }
};