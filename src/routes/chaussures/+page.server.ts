// src/routes/chaussures/+page.server.ts
import { readFileSync } from 'fs';
import type { Product } from '$lib/stores/cart';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
    
    const allProducts: Product[] = JSON.parse(readFileSync('src/lib/server/products.json', 'utf-8'));
    const shoeProducts = allProducts.filter(p => p.category === 'Chaussures');

    const activeFilter = url.searchParams.get('type');

    let filteredProducts = shoeProducts;

    if (activeFilter) {
        // La logique est prête si vous ajoutez des sous-types
    }

    const availableFilters = ['Baskets', 'Talons', 'Sandales'];

    return {
        products: filteredProducts,
        filters: availableFilters,
        activeFilter: activeFilter
    };
};