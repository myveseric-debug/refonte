import instance from './axios';

export const gouvernanceService = {
    getAll: async () => {
        const response = await instance.get('/gouvernances');
        return response.data;
    },

    getOne: async (id: number) => {
        const response = await instance.get(`/gouvernances/${id}`);
        return response.data.gouvernance;
    },

    create: async (formData: FormData) => {
        const response = await instance.post('/gouvernances', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    update: async (id: number, formData: FormData) => {
        formData.append('_method', 'PUT');
        const response = await instance.post(`/gouvernances/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    delete: async (id: number) => {
        return await instance.delete(`/gouvernances/${id}`);
    }
};