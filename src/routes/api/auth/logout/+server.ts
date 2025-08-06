// src/routes/api/auth/logout/+server.ts
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ cookies }) => {
    // On supprime le cookie de session
    cookies.delete('session', { path: '/' });
    return json({ success: true });
};