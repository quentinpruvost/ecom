// src/routes/api/auth/register/+server.ts
import { json } from '@sveltejs/kit';
import { readFileSync, writeFileSync } from 'fs';
import bcrypt from 'bcrypt';
import type { RequestHandler } from './$types';

const dbPath = 'src/lib/server/db.json';

export const POST: RequestHandler = async ({ request, cookies }) => {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
        return json({ success: false, message: 'Tous les champs sont requis.' }, { status: 400 });
    }

    // Lire la base de données
    const db = JSON.parse(readFileSync(dbPath, 'utf-8'));
    
    // Vérifier si l'utilisateur existe déjà
    const userExists = db.users.find((user: any) => user.email === email);
    if (userExists) {
        return json({ success: false, message: 'Cet email est déjà utilisé.' }, { status: 409 });
    }

    // Hacher le mot de passe
    const passwordHash = await bcrypt.hash(password, 10);

    // Créer le nouvel utilisateur
    const newUser = {
        id: crypto.randomUUID(), // Génère un ID unique
        name,
        email,
        passwordHash // On stocke le hash, jamais le mot de passe en clair
    };

    db.users.push(newUser);

    // Sauvegarder dans le fichier JSON
    writeFileSync(dbPath, JSON.stringify(db, null, 2));

    // On retire le hash du mot de passe avant de créer la session
    const userForSession = { id: newUser.id, name: newUser.name, email: newUser.email };

    // Créer la session (connexion automatique après inscription)
    cookies.set('session', JSON.stringify(userForSession), {
        path: '/',
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7 // 1 semaine
    });

    return json({ success: true, user: userForSession });
};