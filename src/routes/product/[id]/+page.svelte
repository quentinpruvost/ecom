<script lang="ts">
  import { addToCart } from '$lib/stores/cart';
  import { fly } from 'svelte/transition';
  import { ShoppingCart } from 'lucide-svelte';

  // `data` est la prop spéciale qui contient le retour de notre fonction `load`
  export let data;
  
  // Pour un accès plus simple
  $: product = data.product;

  let quantity = 1;

  function handleAddToCart() {
    addToCart(product, quantity);
  }
</script>

<svelte:head>
  <title>{product.name} - TRENDY.</title>
</svelte:head>

<div class="container mx-auto px-4 py-12">
  <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
    
    <div class="sticky top-28" transition:fly={{ x: -30, duration: 500 }}>
      <img src={product.imageUrl} alt={product.name} class="w-full h-auto object-cover rounded-xl shadow-lg"/>
    </div>

    <div transition:fly={{ x: 30, duration: 500, delay: 100 }}>
      <h1 class="text-4xl font-extrabold tracking-tight text-gray-900 mb-4">{product.name}</h1>
      <p class="text-3xl font-semibold text-gray-800 mb-6">{product.price.toFixed(2).replace('.',',')} €</p>
      
      <p class="text-gray-600 leading-relaxed mb-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>

      <div class="mb-8">
        <label for="quantity" class="block text-sm font-medium text-gray-700 mb-2">Quantité</label>
        <div class="flex items-center border rounded-lg w-fit">
          <button 
            on:click={() => quantity = Math.max(1, quantity - 1)}
            class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-l-lg"
            aria-label="Réduire la quantité"
          >-</button>
          <span class="px-6 py-2 font-bold">{quantity}</span>
          <button 
            on:click={() => quantity++}
            class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-r-lg"
            aria-label="Augmenter la quantité"
          >+</button>
        </div>
      </div>
      
      <button 
        on:click={handleAddToCart}
        class="w-full bg-gray-900 text-white py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-transform transform hover:scale-105 flex items-center justify-center">
        <ShoppingCart class="mr-3" />
        Ajouter au panier
      </button>
    </div>
  </div>
</div>