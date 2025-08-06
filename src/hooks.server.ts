// src/hooks.server.ts
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
    const sessionCookie = event.cookies.get('session');

    if (sessionCookie) {
        try {
            // On "valide" la session en parsant le cookie
            const user = JSON.parse(sessionCookie);
            // On attache l'utilisateur à l'objet `event.locals`
            // `locals` est un espace sécurisé pour passer des données
            // du hook vers les `load` functions et les endpoints.
            event.locals.user = user;
        } catch (error) {
            // Cookie invalide, on le traite comme non connecté
            event.locals.user = null;
        }
    } else {
        event.locals.user = null;
    }

    return resolve(event);
};