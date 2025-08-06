<script lang="ts">
  import { cart, removeFromCart } from '$lib/stores/cart';
  import { fly } from 'svelte/transition';
  import { X, ShoppingCart } from 'lucide-svelte';

  // Déclaration réactive pour le sous-total
  $: subtotal = $cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
</script>

<div
  transition:fly={{ y: 10, duration: 200 }}
  class="absolute top-full right-0 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 text-gray-800"
>
  <div class="p-4">
    <h3 class="font-bold mb-4">Mon Panier</h3>

    {#if $cart.length > 0}
      <div class="space-y-4 max-h-64 overflow-y-auto pr-2">
        {#each $cart as item (item.id)}
          <div class="flex items-start">
            <img src={item.imageUrl} alt={item.name} class="w-16 h-16 object-cover rounded-md mr-4" />
            <div class="flex-grow text-sm">
              <p class="font-semibold">{item.name}</p>
              <p class="text-gray-600">Qté : {item.quantity}</p>
              <p class="font-bold">{(item.price * item.quantity).toFixed(2).replace('.',',')} €</p>
            </div>
            <button 
              on:click={() => removeFromCart(item.id)}
              class="text-gray-400 hover:text-red-500"
              aria-label="Supprimer {item.name}"
            >
              <X size={16} />
            </button>
          </div>
        {/each}
      </div>

      <div class="mt-6 pt-4 border-t border-gray-200">
        <div class="flex justify-between font-bold mb-4">
          <span>Sous-total</span>
          <span>{subtotal.toFixed(2).replace('.',',')} €</span>
        </div>
        <a href="/panier" class="w-full bg-gray-900 text-white py-2.5 rounded-lg flex items-center justify-center font-semibold hover:bg-gray-800 transition-colors">
          <ShoppingCart class="mr-2" size={18} />
          Voir mon panier
        </a>
      </div>

    {:else}
      <p class="text-center text-gray-500 py-8">Votre panier est vide.</p>
    {/if}
  </div>
</div>