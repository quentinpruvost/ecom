// src/routes/admin/dashboard/+page.server.ts
import { products } from '$lib/server/products';
import { readFileSync } from 'fs';
import type { PageServerLoad } from './$types';

// Le chemin vers votre fichier d'utilisateurs
const dbPath = 'src/lib/server/db.json';

export const load: PageServerLoad = async () => {
    
    // 1. Compter le nombre total de produits
    const totalProducts = products.length;

    // 2. Lire le fichier db.json et compter les utilisateurs
    let totalUsers = 0;
    try {
        const dbRaw = readFileSync(dbPath, 'utf-8');
        const db = JSON.parse(dbRaw);
        totalUsers = db.users.length;
    } catch (error) {
        console.error("Erreur lors de la lecture du fichier db.json:", error);
        // En cas d'erreur, on garde le total à 0
    }
    
    // On retourne les données calculées à la page Svelte
    return {
        stats: {
            totalProducts,
            totalUsers
        }
    };
};