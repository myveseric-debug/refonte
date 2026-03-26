import instance from './axios';

export const categoriePartenaireService = {
    // Récupérer toutes les catégories
    getAll: async () => {
        const response = await instance.get('/categorie-partenaires');
        return response.data.categories; 
    },

    // Récupérer une seule catégorie
    getOne: async (id: number) => {
        const response = await instance.get(`/categorie-partenaires/${id}`);
        return response.data.categorie;
    },

    // Créer une catégorie
    create: async (formData: FormData) => {
        const response = await instance.post('/categorie-partenaires', formData);
        return response.data;
    },

    // Mettre à jour une catégorie
    update: async (id: number, formData: FormData) => {
        if (!formData.has('_method')) {
            formData.append('_method', 'PUT');
        }
        const response = await instance.post(`/categorie-partenaires/${id}`, formData);
        return response.data;
    },

    // Supprimer une catégorie
    delete: async (id: number) => {
        return await instance.delete(`/categorie-partenaires/${id}`);
    }
};