import instance from '../api/axios';

export const actualiteService = {
    getAll: async () => {
        const response = await instance.get('/actualites');
        return response.data.actualites;
    },

    getOne: async (id: number) => {
        const response = await instance.get(`/actualites/${id}`);
        return response.data.actualite;
    },

    create: async (formData: FormData) => {
        const response = await instance.post('/actualites', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    update: async (id: number, formData: FormData) => {
        formData.append('_method', 'PUT');
        const response = await instance.post(`/actualites/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    delete: async (id: number) => {
        return await instance.delete(`/actualites/${id}`);
    }
};