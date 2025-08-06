import { error } from '@sveltejs/kit';
import { products } from '$lib/server/products';
// CORRECTION : On importe PageServerLoad
import type { PageServerLoad } from './$types';

// CORRECTION : On utilise le type PageServerLoad
export const load: PageServerLoad = ({ params }) => {
    const productId = parseInt(params.id);
    
    const product = products.find(p => p.id === productId);

    if (!product) {
        throw error(404, {
            message: 'Produit non trouvé'
        });
    }

    return {
        product
    };
};