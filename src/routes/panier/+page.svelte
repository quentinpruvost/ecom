<script lang="ts">
  import { cart } from '$lib/stores/cart';
  import CartItem from '$lib/components/CartItem.svelte';
  import { CreditCard } from 'lucide-svelte';

  let shippingCost = 5.99; // Coût de livraison fixe

  // Déclarations réactives qui se recalculent automatiquement
  $: subtotal = $cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  $: total = subtotal + shippingCost;
</script>

<svelte:head>
  <title>Votre Panier - TRENDY.</title>
</svelte:head>

<div class="container mx-auto px-4 py-12">
  <h1 class="text-3xl font-bold mb-8">Votre Panier</h1>

  {#if $cart.length > 0}
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <div class="lg:col-span-2">
        <div class="space-y-4">
          {#each $cart as item (item.id)}
            <CartItem {item} />
          {/each}
        </div>
      </div>

      <div class="lg:col-span-1">
        <div class="bg-gray-50 p-6 rounded-lg sticky top-32">
          <h2 class="text-xl font-semibold mb-6">Résumé de la commande</h2>
          
          <div class="space-y-4 text-gray-700">
            <div class="flex justify-between">
              <span>Sous-total</span>
              <span>{subtotal.toFixed(2).replace('.',',')} €</span>
            </div>
            <div class="flex justify-between">
              <span>Livraison</span>
              <span>{shippingCost.toFixed(2).replace('.',',')} €</span>
            </div>
            <div class="border-t border-gray-200 my-4"></div>
            <div class="flex justify-between font-bold text-lg text-gray-900">
              <span>Total</span>
              <span>{total.toFixed(2).replace('.',',')} €</span>
            </div>
          </div>

          <a href="/checkout" class="mt-8 w-full bg-gray-900 text-white py-3 rounded-lg flex items-center justify-center font-semibold hover:bg-gray-800 transition-colors">
            <CreditCard class="mr-2" size={20}/>
            Procéder au paiement
          </a>
        </div>
      </div>
    </div>
  {:else}
    <div class="text-center py-20 border border-dashed rounded-lg">
      <h2 class="text-xl font-semibold text-gray-700">Votre panier est vide.</h2>
      <p class="text-gray-500 mt-2">Explorez nos collections pour trouver votre bonheur !</p>
      <a href="/collections" class="mt-6 inline-block bg-gray-800 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-700">
        Découvrir nos produits
      </a>
    </div>
  {/if}
</div>