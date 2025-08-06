// src/routes/sport/+page.server.ts
import { readFileSync } from 'fs';
import type { Product } from '$lib/stores/cart';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
    
    const allProducts: Product[] = JSON.parse(readFileSync('src/lib/server/products.json', 'utf-8'));
    const sportProducts = allProducts.filter(p => p.category === 'Sport');

    const activeFilter = url.searchParams.get('type');

    let filteredProducts = sportProducts;

    if (activeFilter) {
        // La logique est prête si vous ajoutez des sous-types
    }

    const availableFilters = ['Running', 'Training & Salle', 'Yoga & Pilates'];

    return {
        products: filteredProducts,
        filters: availableFilters,
        activeFilter: activeFilter
    };
};