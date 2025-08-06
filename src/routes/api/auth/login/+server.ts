// src/routes/api/auth/login/+server.ts
import { json } from '@sveltejs/kit';
import { readFileSync } from 'fs';
import bcrypt from 'bcrypt';
import type { RequestHandler } from './$types';

const dbPath = 'src/lib/server/db.json';

export const POST: RequestHandler = async ({ request, cookies }) => {
    const { email, password } = await request.json();

    if (!email || !password) {
        return json({ success: false, message: 'Email et mot de passe requis.' }, { status: 400 });
    }

    // Lire la base de données
    const db = JSON.parse(readFileSync(dbPath, 'utf-8'));
    
    // Trouver l'utilisateur
    const user = db.users.find((u: any) => u.email === email);
    if (!user) {
        return json({ success: false, message: 'Identifiants invalides.' }, { status: 401 });
    }

    // Vérifier le mot de passe
    const passwordIsValid = await bcrypt.compare(password, user.passwordHash);
    if (!passwordIsValid) {
        return json({ success: false, message: 'Identifiants invalides.' }, { status: 401 });
    }

    const userForSession = { id: user.id, name: user.name, email: user.email, role: user.role || 'customer' };
    // Créer la session
    cookies.set('session', JSON.stringify(userForSession), {
        path: '/',
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7
    });

    return json({ success: true, user: userForSession });
};