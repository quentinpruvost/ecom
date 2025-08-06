// src/routes/admin/products/new/+page.server.ts
import { readFileSync, writeFileSync } from 'fs';
import type { Product } from '$lib/stores/cart';
import type { Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';

const DB_PATH = 'src/lib/server/products.json';

function getProducts(): Product[] {
    return JSON.parse(readFileSync(DB_PATH, 'utf-8'));
}

export const actions: Actions = {
    default: async ({ request }) => {
        const formData = await request.formData();

        const name = formData.get('name') as string;
        const category = formData.get('category') as string;
        const price = Number(formData.get('price'));
        const imageUrl = formData.get('imageUrl') as string;

        if (!name || !category || !price || !imageUrl) {
            return fail(400, { message: 'Tous les champs sont requis.' });
        }

        const products = getProducts();

        // Créer un nouvel ID unique (simple version : prendre le plus grand ID et ajouter 1)
        const newId = Math.max(...products.map(p => p.id), 0) + 1;

        const newProduct: Product = {
            id: newId,
            name,
            category,
            price,
            imageUrl
        };

        // Ajouter le nouveau produit à la liste
        products.push(newProduct);

        // Réécrire le fichier JSON
        try {
            writeFileSync(DB_PATH, JSON.stringify(products, null, 2));
        } catch (err) {
            return fail(500, { message: 'Erreur lors de la création du produit.' });
        }

        // Rediriger vers la liste des produits après succès
        throw redirect(303, '/admin/products');
    }
};