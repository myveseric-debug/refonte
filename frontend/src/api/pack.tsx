import instance from './axios';

export const packService = {
    // Récupère tous les packs 
    getAll: async () => {
        const response = await instance.get('/packs');
        return response.data.packs; 
    },

    getOne: async (id: number) => {
        const response = await instance.get(`/packs/${id}`);
        return response.data.pack;
    },

    create: async (formData: FormData) => {
        const response = await instance.post('/packs', formData);
        return response.data;
    },

    update: async (id: number, formData: FormData) => {
        formData.append('_method', 'PUT');
        const response = await instance.post(`/packs/${id}`, formData);
        return response.data;
    },

    delete: async (id: number) => {
        return await instance.delete(`/packs/${id}`);
    }
};