// src/lib/stores/modal.ts
import { writable } from 'svelte/store';
import type { CartItem } from './cart'; // On importe le type CartItem

// Le store contiendra un CartItem complet ou null
export const addedToCartModal = writable<CartItem | null>(null);