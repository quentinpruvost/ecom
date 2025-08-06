<script lang="ts">
  import { addToCart, type Product } from '$lib/stores/cart';
  import { ShoppingCart } from 'lucide-svelte';
  export let product: Product;
</script>

<div class="group h-full text-left">
    <div class="relative overflow-hidden h-0 rounded-lg" style="padding-top: 100%;">
        
        <a href="/product/{product.id}" class="absolute inset-0">
            <img 
                src={product.imageUrl} 
                alt={product.name} 
                class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
            />
        </a>

        <button 
            on:click={() => addToCart(product)}
            class="absolute top-3 right-3 bg-white/80 p-2 rounded-full text-gray-800
                opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-100 scale-90 backdrop-blur-sm z-20"
            aria-label="Ajouter au panier">
            <ShoppingCart size={20}/>
        </button>
    </div>

    <div class="pt-4">
        <a href="/product/{product.id}" class="block">
            <p class="text-sm font-semibold text-gray-800 truncate group-hover:underline">{product.name}</p>
        </a>
        <p class="text-sm text-gray-600 mt-1">{product.price.toFixed(2).replace('.', ',')} €</p>
    </div>
</div>