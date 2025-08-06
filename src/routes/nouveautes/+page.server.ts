// src/routes/nouveautes/+page.server.ts
import { readFileSync } from 'fs';
import type { Product } from '$lib/stores/cart';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
    
    const allNewProducts: Product[] = JSON.parse(readFileSync('src/lib/server/products.json', 'utf-8'));

    const activeCategory = url.searchParams.get('categorie');

    let filteredProducts = allNewProducts;

    if (activeCategory) {
        filteredProducts = allNewProducts.filter(
            p => p.category.toLowerCase() === activeCategory.toLowerCase()
        );
    }

    const availableCategories = [...new Set(allNewProducts.map(p => p.category))];

    return {
        products: filteredProducts,
        categories: availableCategories,
        activeCategory: activeCategory
    };
};