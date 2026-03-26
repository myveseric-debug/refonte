import instance from '../api/axios';

export const partenairesService = {
    // Récupérer tous les partenaires
    getAll: async () => {
        const response = await instance.get('/partenaires');
        return response.data.partenaires;
    },

    // Récupérer un seul partenaire
    getOne: async (id: number) => {
        const response = await instance.get(`/partenaires/${id}`);
        return response.data.partenaire;
    },

    // Création d'un partenaire
    create: async (formData: FormData) => {
        const response = await instance.post('/partenaires', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // Mise à jour d'un partenaire (Astuce _method PUT pour FormData)
    update: async (id: number, formData: FormData) => {
        if (!formData.has('_method')) {
            formData.append('_method', 'PUT');
        }
        const response = await instance.post(`/partenaires/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // Récupérer les partenaires d'une catégorie spécifique
    getByCategorie: async (categorieId: number) => {
        const response = await instance.get(`/partenaires/categorie/${categorieId}`);
        return response.data.partenaires;
    },

    // Supprimer un partenaire
    delete: async (id: number) => {
        return await instance.delete(`/partenaires/${id}`);
    }
};