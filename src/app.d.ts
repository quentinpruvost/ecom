// src/app.d.ts
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			// On met à jour le type de l'utilisateur dans `locals`
			user: import('$lib/stores/auth').User | null;
		}
		// interface PageData {}
		// interface Platform {}
	}
}
export {};