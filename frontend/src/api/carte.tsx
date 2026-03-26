import instance from '../api/axios';

export const carteService = {

    getAll: async () => {
        const response = await instance.get('/cartes');
        console.log("Réponse API cartes:", response.data.cartes);
        return response.data.cartes;
    },

    // Récupérer une seule carte par son ID
    getOne: async (id: number) => {
        const response = await instance.get(`/cartes/${id}`);
        return response.data.carte;
    },

    // Créer une nouvelle carte
    create: async (formData: FormData) => {
        const response = await instance.post('/cartes', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // Mettre à jour une carte existante
    update: async (id: number, formData: FormData) => {
    
        if (!formData.has('_method')) {
            formData.append('_method', 'PUT');
        }

        const response = await instance.post(`/cartes/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // Supprimer une carte
    delete: async (id: number) => {
        return await instance.delete(`/cartes/${id}`);
    }
};