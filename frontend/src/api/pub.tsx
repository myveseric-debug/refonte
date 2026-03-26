import instance from '../api/axios';

export const pubService = {
    getAll: async () => {
        const response = await instance.get('/pubs');
        return response.data.pubs;
    },

    getOne: async (id: number) => {
        const response = await instance.get(`/pubs/${id}`);
        return response.data.pub;
    },

    create: async (formData: FormData) => {
        const response = await instance.post('/pubs', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

       update: async (id: number, formData: FormData) => {
        // Laravel PUT workaround pour FormData
        formData.append('_method', 'PUT');
        const response = await instance.post(`/pubs/${id}`, formData);
        return response.data;
    },

    delete: async (id: number) => {
        return await instance.delete(`/pubs/${id}`);
    }

    
};


