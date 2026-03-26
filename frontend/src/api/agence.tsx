import instance from './axios';

export const agenceService = {
   
    getAll: async () => {
        const response = await instance.get('/agences');
        return response.data.agences;
    },

    
    getOne: async (id: number) => {
        const response = await instance.get(`/agences/${id}`);
        return response.data.agence;
    },

    
    create: async (formData: FormData) => {
        const response = await instance.post('/agences', formData);
        return response.data;
    },

   
    update: async (id: number, formData: FormData) => {
        if (!formData.has('_method')) {
            formData.append('_method', 'PUT');
        }
        const response = await instance.post(`/agences/${id}`, formData);
        return response.data;
    },

   
    delete: async (id: number) => {
        return await instance.delete(`/agences/${id}`);
    }
};