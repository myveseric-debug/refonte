import instance from './axios';

export const packProduitService = {
    // Récupère les liaisons entre packs et produits
    getAll: async () => {
        const response = await instance.get('/pack-produit');
        return response.data.packProduits; 
    },

    // Crée une liaison (ajoute un produit dans un pack)
    create: async (formData: FormData) => {
        const response = await instance.post('/pack-produit', formData);
        return response.data;
    },

    // Supprime une liaison (retire un produit d'un pack)
    delete: async (id: number) => {
        return await instance.delete(`/pack-produit/${id}`);
    }
};