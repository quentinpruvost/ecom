// src/routes/compte/+page.server.ts
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
    // On lit `locals.user` qui a été défini par notre hook
    if (!locals.user) {
        // Si pas d'utilisateur, on redirige vers la page de connexion
        throw redirect(303, '/connexion');
    }

    // Si l'utilisateur est connecté, on peut lui passer ses infos
    return {
        user: locals.user
    };
};