// src/lib/stores/cart.ts
import { writable, get } from 'svelte/store';
import { browser } from '$app/environment';
import { addedToCartModal } from './modal';

// Type pour un article DANS le panier
export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

// Type pour un objet produit venant de votre site
export interface Product {
    id: number;
    name: string;
    price: number;
    imageUrl: string;
    // --- AJOUTEZ CETTE LIGNE ---
    category: string; 
}

// ... le reste du fichier reste inchangé ...

const initialValue: CartItem[] = browser ? JSON.parse(window.localStorage.getItem('cart') || '[]') : [];
const cartStore = writable<CartItem[]>(initialValue);

cartStore.subscribe((value) => {
  if (browser) {
    window.localStorage.setItem('cart', JSON.stringify(value));
  }
});


// MISE À JOUR : La fonction accepte maintenant une quantité optionnelle
export function addToCart(product: Product, quantityToAdd: number = 1) {
  const items = get(cartStore);
  const itemIndex = items.findIndex((item) => item.id === product.id);
  
  let updatedItem: CartItem;

  if (itemIndex !== -1) {
    // Le produit existe, on incrémente la quantité
    items[itemIndex].quantity += quantityToAdd;
    updatedItem = items[itemIndex];
  } else {
    // Le produit n'existe pas, on l'ajoute avec la quantité spécifiée
    const newItem: CartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity: quantityToAdd,
    };
    items.push(newItem);
    updatedItem = newItem;
  }

  cartStore.set(items);
  addedToCartModal.set(updatedItem);
}

export function removeFromCart(productId: number) {
  const items = get(cartStore);
  const updatedItems = items.filter((item) => item.id !== productId);
  cartStore.set(updatedItems);
}

export function updateQuantity(productId: number, newQuantity: number) {
    const items = get(cartStore);
    const itemIndex = items.findIndex((item) => item.id === productId);

    if(itemIndex !== -1) {
        if (newQuantity > 0) {
            items[itemIndex].quantity = newQuantity;
        } else {
            // Si la quantité tombe à 0, on supprime l'article
            items.splice(itemIndex, 1);
        }
    }
    
    cartStore.set(items);
}

export const cart = cartStore;