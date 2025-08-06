<script lang="ts">
  import type { Product } from '$lib/stores/cart';
  import { Heart } from 'lucide-svelte';

  export let product: Product;
</script>

<div class="group h-full text-left">
    <!-- 
      --- CORRECTION DU STYLE ICI ---
      On ajoute `rounded-lg` au conteneur de l'image.
      Grâce à `overflow-hidden`, l'image à l'intérieur sera parfaitement rognée
      pour correspondre aux coins arrondis.
    -->
    <div class="relative overflow-hidden h-0 rounded-lg" style="padding-top: 100%;">
        
        <a href="/product/{product.id}" class="absolute inset-0">
            <img 
                src={product.imageUrl} 
                alt={product.name} 
                class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
            />
        </a>

        <button 
            class="absolute top-3 right-3 bg-white/90 p-2 rounded-full text-gray-700
                   transition-all duration-300 transform hover:scale-110 z-10 shadow-sm opacity-0 group-hover:opacity-100"
            aria-label="Sauvegarder pour plus tard">
            <Heart size={18}/>
        </button>
    </div>

    <!-- Informations sous l'image -->
    <div class="pt-4">
        <a href="/product/{product.id}" class="block">
            <p class="text-sm text-gray-700 leading-snug group-hover:text-gray-900 transition-colors">{product.name}</p>
        </a>
        <p class="text-sm font-semibold text-gray-900 mt-1">{product.price.toFixed(2).replace('.', ',')} €</p>
    </div>
</div>
