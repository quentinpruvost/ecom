// src/routes/admin/users/+page.server.ts
import { readFileSync, writeFileSync } from 'fs';
import type { Actions, PageServerLoad } from './$types';
import { fail } from '@sveltejs/kit';

const DB_PATH = 'src/lib/server/db.json';

type StoredUser = {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
    role: 'admin' | 'customer';
};

// Fonction pour lire la base de données
function getDb(): { users: StoredUser[] } {
    const dbBuffer = readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(dbBuffer);
}

// Fonction LOAD (inchangée, mais importante)
export const load: PageServerLoad = async () => {
    const db = getDb();
    const usersForClient = db.users.map(user => {
        const { passwordHash, ...rest } = user;
        return rest;
    });
    return {
        users: usersForClient
    };
};

// Actions pour gérer les formulaires de la page
export const actions: Actions = {
    // Action pour changer le rôle d'un utilisateur
    toggleRole: async ({ request, locals }) => {
        const formData = await request.formData();
        const userIdToToggle = formData.get('id') as string;

        // Sécurité : un admin ne peut pas changer son propre rôle
        if (locals.user?.id === userIdToToggle) {
            return fail(403, { message: "Vous не pouvez pas changer votre propre rôle." });
        }

        const db = getDb();
        const userIndex = db.users.findIndex(u => u.id === userIdToToggle);

        if (userIndex === -1) {
            return fail(404, { message: "Utilisateur non trouvé." });
        }

        // On inverse le rôle
        const currentRole = db.users[userIndex].role;
        db.users[userIndex].role = currentRole === 'admin' ? 'customer' : 'admin';

        writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
        
        return { success: true, message: "Rôle mis à jour avec succès." };
    },

    // Action pour supprimer un utilisateur
    delete: async ({ request, locals }) => {
        const formData = await request.formData();
        const userIdToDelete = formData.get('id') as string;

        // Sécurité : un admin не peut pas se supprimer lui-même
        if (locals.user?.id === userIdToDelete) {
            return fail(403, { message: "Vous ne pouvez pas supprimer votre propre compte." });
        }

        const db = getDb();
        const updatedUsers = db.users.filter(u => u.id !== userIdToDelete);

        if (db.users.length === updatedUsers.length) {
            return fail(404, { message: "Utilisateur non trouvé." });
        }

        db.users = updatedUsers;
        writeFileSync(DB_PATH, JSON.stringify(db, null, 2));

        return { success: true, message: "Utilisateur supprimé avec succès." };
    }
};