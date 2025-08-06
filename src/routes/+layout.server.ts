// src/routes/+layout.server.ts
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
    // On passe l'utilisateur (ou null) à toutes les pages
    return {
        user: locals.user
    };
};