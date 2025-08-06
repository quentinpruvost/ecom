// src/lib/stores/auth.ts
import { writable } from 'svelte/store';

// Type pour notre objet utilisateur
export interface User {
  id: string; // <-- AJOUTEZ CETTE LIGNE
  name: string;
  email: string;
  role?: 'admin' | 'customer';
}

// Le store contiendra un objet User ou null
export const authStore = writable<User | null>(null);