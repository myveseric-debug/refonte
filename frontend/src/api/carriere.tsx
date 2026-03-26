import instance from './axios';

export const carriereService = {
    // Récupérer toutes les offres
    getAll: async () => {
        const response = await instance.get('/carrieres');
        return response.data.carrieres;
    },

    // Récupérer une offre par son ID
    getOne: async (id: number) => {
        const response = await instance.get(`/carrieres/${id}`);
        return response.data.carriere;
    },

    // Créer une nouvelle offre
    create: async (formData: FormData) => {
        const response = await instance.post('/carrieres', formData);
        return response.data;
    },

    // Mettre à jour une offre existante
    update: async (id: number, formData: FormData) => {
        if (!formData.has('_method')) {
            formData.append('_method', 'PUT');
        }
        const response = await instance.post(`/carrieres/${id}`, formData);
        return response.data;
    },

    // Supprimer une offre
    delete: async (id: number) => {
        return await instance.delete(`/carrieres/${id}`);
    }
};