// src/routes/admin/+layout.server.ts
import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
    // On vérifie si l'utilisateur est connecté
    if (!locals.user) {
        throw redirect(303, '/connexion');
    }

    // On vérifie si l'utilisateur a le rôle 'admin'
    if (locals.user.role !== 'admin') {
        // Si non, on le redirige vers la page d'accueil avec une interdiction
        throw redirect(303, '/');
    }

    // Si tout est bon, on peut passer les informations de l'admin au layout
    return {
        user: locals.user
    };
};