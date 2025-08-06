<script lang="ts">
  import type { CartItem } from '$lib/stores/cart';
  import { removeFromCart, updateQuantity } from '$lib/stores/cart';
  import { X } from 'lucide-svelte';

  export let item: CartItem;
</script>

<div class="flex items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200">
  <img src={item.imageUrl} alt={item.name} class="w-24 h-24 object-cover rounded-md mr-6" />

  <div class="flex-grow">
    <h3 class="font-semibold">{item.name}</h3>
    <p class="text-gray-600">{item.price.toFixed(2).replace('.',',')} €</p>
  </div>

  <div class="flex items-center space-x-4">
    <div class="flex items-center border rounded">
      <button 
        on:click={() => updateQuantity(item.id, item.quantity - 1)}
        class="px-3 py-1 text-gray-600 hover:bg-gray-100"
        aria-label="Réduire la quantité"
      >-</button>
      <span class="px-4 py-1">{item.quantity}</span>
      <button 
        on:click={() => updateQuantity(item.id, item.quantity + 1)}
        class="px-3 py-1 text-gray-600 hover:bg-gray-100"
        aria-label="Augmenter la quantité"
      >+</button>
    </div>
    
    <p class="w-24 text-right font-semibold">{(item.price * item.quantity).toFixed(2).replace('.',',')} €</p>
  </div>

  <button 
    on:click={() => removeFromCart(item.id)}
    class="ml-6 text-gray-400 hover:text-red-500 transition-colors"
    aria-label="Supprimer l'article"
  >
    <X />
  </button>
</div>