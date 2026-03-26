import instance from './axios';

export const newsletterService = {
    getAll: async () => {
        const response = await instance.get('/newsletters');
        return response.data.subscribers;
    },
    delete: async (id: number) => {
        return await instance.delete(`/newsletters/${id}`);
    },
    subscribe: async (email: string) => {
        return await instance.post('/newsletters', { email });
    }
};