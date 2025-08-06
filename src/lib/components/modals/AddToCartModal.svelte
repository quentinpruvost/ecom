<script lang="ts">
  import { addedToCartModal } from '$lib/stores/modal';
  // On importe le store du panier principal
  import { cart, type CartItem, updateQuantity } from '$lib/stores/cart';
  import { goto } from '$app/navigation';
  import { fly, fade } from 'svelte/transition';
  import { CheckCircle, ShoppingCart, ArrowRight } from 'lucide-svelte';

  // "item" est l'information initiale que la modale reçoit.
  export let item: CartItem;

  // --- LA CORRECTION CLÉ ---
  // On crée une variable réactive `currentItemInCart`.
  // Le `$` devant `cart` signifie que cette ligne se ré-exécutera
  // à chaque fois que le panier principal change.
  // Elle trouvera toujours la version la plus à jour de notre article.
  $: currentItemInCart = $cart.find(cartItem => cartItem.id === item.id);

  function closeModal() {
    addedToCartModal.set(null);
  }

  function goToCart() {
    closeModal();
    goto('/panier');
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      closeModal();
    }
  }
</script>

<svelte:window on:keydown={handleKeydown} />

<button
  on:click={closeModal}
  aria-label="Fermer la modale"
  class="fixed inset-0 bg-black/60 z-[99] flex items-center justify-center w-full"
  transition:fade={{ duration: 200 }}
>
  <!-- svelte-ignore a11y-click-events-have-key-events -->
  <!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
  <div
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
    on:click|stopPropagation
    class="bg-white rounded-lg shadow-2xl w-full max-w-lg z-[100] m-4 text-left"
    transition:fly={{ y: -20, duration: 300 }}
  >
    <div class="p-6 border-b border-gray-200">
      <h2 id="modal-title" class="text-lg font-semibold flex items-center text-green-600">
        <CheckCircle class="mr-2" />
        Ajouté au panier avec succès !
      </h2>
    </div>

    {#if currentItemInCart}
      <div class="p-6">
        <div class="flex">
          <img src={currentItemInCart.imageUrl} alt={currentItemInCart.name} class="w-24 h-24 object-cover rounded-md mr-6" />
          <div class="flex-grow space-y-2">
            <h3 class="font-bold">{currentItemInCart.name}</h3>
            <p class="text-gray-600 text-lg">{currentItemInCart.price.toFixed(2).replace('.',',')} €</p>
            
            <div class="flex items-center space-x-2">
              <span class="text-sm font-semibold">Quantité :</span>
              <div class="flex items-center border rounded">
                <button 
                  on:click={() => updateQuantity(currentItemInCart.id, currentItemInCart.quantity - 1)}
                  class="px-3 py-1 text-gray-600 hover:bg-gray-100"
                  aria-label="Réduire la quantité"
                >-</button>
                <span class="px-3 py-1 font-bold">{currentItemInCart.quantity}</span>
                <button 
                  on:click={() => updateQuantity(currentItemInCart.id, currentItemInCart.quantity + 1)}
                  class="px-3 py-1 text-gray-600 hover:bg-gray-100"
                  aria-label="Augmenter la quantité"
                >+</button>
              </div>
            </div>

          </div>
        </div>
      </div>
    {/if}

    <div class="p-6 bg-gray-50 rounded-b-lg flex flex-col sm:flex-row gap-4">
      <button 
        on:click={closeModal}
        class="w-full bg-white border border-gray-300 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center">
        <ArrowRight class="mr-2 -scale-x-100" />
        Continuer mes achats
      </button>
      <button 
        on:click={goToCart}
        class="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center">
        <ShoppingCart class="mr-2" />
        Voir mon panier
      </button>
    </div>
  </div>
</button>