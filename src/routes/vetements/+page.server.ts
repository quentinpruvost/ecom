// src/routes/vetements/+page.server.ts
import { readFileSync } from 'fs';
import type { Product } from '$lib/stores/cart';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
    
    const allProducts: Product[] = JSON.parse(readFileSync('src/lib/server/products.json', 'utf-8'));
    
    const clothingCategories = ['Robes', 'Tops', 'Pantalons', 'Jupes'];
    const allClothingProducts = allProducts.filter(p => clothingCategories.includes(p.category));

    const activeCategory = url.searchParams.get('categorie');

    let filteredProducts = allClothingProducts;

    if (activeCategory) {
        filteredProducts = allClothingProducts.filter(
            p => p.category.toLowerCase() === activeCategory.toLowerCase()
        );
    }

    const availableCategories = [...new Set(allClothingProducts.map(p => p.category))];

    return {
        products: filteredProducts,
        categories: availableCategories,
        activeCategory: activeCategory
    };
};