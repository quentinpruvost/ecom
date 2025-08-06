import { readFileSync, writeFileSync } from 'fs';
import type { Product } from '$lib/stores/cart';
import type { Actions, PageServerLoad } from './$types';
import { fail } from '@sveltejs/kit';

// Chemin vers notre nouvelle base de données de produits au format JSON
const DB_PATH = 'src/lib/server/products.json';

/**
 * Une fonction d'aide pour lire et parser les produits depuis le fichier JSON.
 * @returns {Product[]} La liste des produits.
 */
function getProducts(): Product[] {
    try {
        const fileContent = readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(fileContent);
    } catch (error) {
        console.error("Erreur lors de la lecture du fichier products.json:", error);
        return []; // Retourne un tableau vide en cas d'erreur
    }
}

/**
 * La fonction `load` qui s'exécute côté serveur pour charger les données
 * nécessaires à l'affichage de la page.
 */
export const load: PageServerLoad = async () => {
    // On charge les produits et on les passe à la page Svelte
    return {
        products: getProducts()
    };
};

/**
 * L'objet `actions` gère les soumissions de formulaires de cette page,
 * comme la suppression ou la modification de produits.
 */
export const actions: Actions = {
    /**
     * Action pour supprimer un produit.
     * Elle est déclenchée par un formulaire utilisant la méthode POST et l'action `?/delete`.
     */
    delete: async ({ request }) => {
        const formData = await request.formData();
        const idToDelete = Number(formData.get('id'));

        // Validation de base
        if (!idToDelete) {
            return fail(400, { message: 'ID du produit manquant. La suppression a échoué.' });
        }

        const currentProducts = getProducts();
        
        // On vérifie si le produit existe avant de tenter de le supprimer
        const productExists = currentProducts.some(p => p.id === idToDelete);
        if (!productExists) {
             return fail(404, { message: 'Produit non trouvé. La suppression a échoué.' });
        }

        // On filtre le tableau pour exclure le produit à supprimer
        const updatedProducts = currentProducts.filter(p => p.id !== idToDelete);

        // On réécrit le fichier JSON avec la liste des produits mise à jour
        try {
            writeFileSync(DB_PATH, JSON.stringify(updatedProducts, null, 2));
        } catch (error) {
            console.error("Erreur lors de l'écriture dans products.json:", error);
            return fail(500, { message: 'Erreur serveur lors de la suppression du produit.' });
        }
        
        // On retourne un message de succès
        return { success: true, message: 'Le produit a été supprimé avec succès.' };
    }
};