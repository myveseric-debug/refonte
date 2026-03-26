import instance from './axios';

export const faqService = {
    // Récupérer toutes les FAQ
    getAll: async () => {
        const response = await instance.get('/faqs');
        return response.data.faqs;
    },

    // Récupérer une seule FAQ
    getOne: async (id: number) => {
        const response = await instance.get(`/faqs/${id}`);
        return response.data.faq;
    },

    // Créer une FAQ avec FormData
    create: async (formData: FormData) => {
        const response = await instance.post('/faqs', formData,);
        return response.data;
    },

    update: async (id: number, formData: FormData) => {
        if (!formData.has('_method')) {
            formData.append('_method', 'PUT');
        }
        const response = await instance.post(`/faqs/${id}`, formData, );
        return response.data;
    },

    // Supprimer une FAQ
    delete: async (id: number) => {
        return await instance.delete(`/faqs/${id}`);
    }
};