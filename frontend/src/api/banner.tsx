import instance from './axios';

export const bannerService = {
    getAll: async () => {
        const response = await instance.get('/banners');
        return response.data.banners;
    },

    getOne: async (id: number | string) => {
        const response = await instance.get(`/banners/${id}`);
        return response.data.banner;
    },

    create: async (formData: FormData) => {
        const response = await instance.post('/banners', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    update: async (id: number | string, formData: FormData) => {
        formData.append('_method', 'PUT');
        const response = await instance.post(`/banners/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    delete: async (id: number | string) => {
        return await instance.delete(`/banners/${id}`);
    }
};