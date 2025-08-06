// src/routes/admin/products/[id]/edit/+page.server.ts
import { readFileSync, writeFileSync } from 'fs';
import type { Product } from '$lib/stores/cart';
import type { PageServerLoad, Actions } from './$types';
import { error, fail, redirect } from '@sveltejs/kit';

const DB_PATH = 'src/lib/server/products.json';

function getProducts(): Product[] {
    return JSON.parse(readFileSync(DB_PATH, 'utf-8'));
}

// 1. Fonction LOAD : pour charger les données du produit dans le formulaire
export const load: PageServerLoad = async ({ params }) => {
    const productId = Number(params.id);
    const products = getProducts();
    const product = products.find(p => p.id === productId);

    if (!product) {
        throw error(404, 'Produit non trouvé');
    }

    return {
        product
    };
};

// 2. Fonction ACTIONS : pour traiter la soumission du formulaire de modification
export const actions: Actions = {
    default: async ({ request, params }) => {
        const productId = Number(params.id);
        const formData = await request.formData();

        const name = formData.get('name') as string;
        const category = formData.get('category') as string;
        const price = Number(formData.get('price'));
        const imageUrl = formData.get('imageUrl') as string;

        if (!name || !category || !price || !imageUrl) {
            return fail(400, { message: 'Tous les champs sont requis.' });
        }

        const products = getProducts();
        const productIndex = products.findIndex(p => p.id === productId);

        if (productIndex === -1) {
            throw error(404, 'Produit non trouvé');
        }

        // Mettre à jour les informations du produit
        products[productIndex] = { id: productId, name, category, price, imageUrl };

        // Réécrire le fichier JSON
        try {
            writeFileSync(DB_PATH, JSON.stringify(products, null, 2));
        } catch (err) {
            return fail(500, { message: 'Erreur lors de la mise à jour du produit.' });
        }

        // Rediriger vers la liste des produits après succès
        throw redirect(303, '/admin/products');
    }
};