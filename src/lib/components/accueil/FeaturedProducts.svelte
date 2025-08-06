<script lang="ts">
  import { onMount } from 'svelte';
  import Swiper from 'swiper';
  import { Navigation, Pagination } from 'swiper/modules';
  import type { Product } from '$lib/stores/cart';
  import ProductCard from './ProductCard.svelte';

  // Import des styles Swiper
  import 'swiper/css';
  import 'swiper/css/navigation';
  import 'swiper/css/pagination';

  // Props pour rendre le composant réutilisable
  export let title: string;
  export let products: Product[];

  // Variables pour lier nos éléments HTML
  let swiperContainer: HTMLElement;
  let nextButton: HTMLElement;
  let prevButton: HTMLElement;

  onMount(() => {
    // On vérifie que les éléments existent avant d'initialiser Swiper
    if (swiperContainer && nextButton && prevButton) {
      new Swiper(swiperContainer, {
        modules: [Navigation, Pagination],
        spaceBetween: 20,
        slidesPerView: 2,
        
        // --- CORRECTION ICI ---
        loop: true, // On ajoute l'option pour la boucle infinie
        
        navigation: {
          nextEl: nextButton,
          prevEl: prevButton,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        breakpoints: {
          640: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 5,
          },
        },
      });
    }
  });
</script>

<section class="py-12 md:py-16">
  <div class="container mx-auto px-4">
    <h2 class="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">{title}</h2>

    <div class="relative group">
      <div class="swiper overflow-hidden" bind:this={swiperContainer}>
        <div class="swiper-wrapper">
          {#each products as product}
            <div class="swiper-slide h-auto pb-10">
              <ProductCard {product} />
            </div>
          {/each}
        </div>
      </div>
      
      <div 
        class="swiper-button-prev !-left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        bind:this={prevButton}
      ></div>
      <div 
        class="swiper-button-next !-right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        bind:this={nextButton}
      ></div>

      <div class="swiper-pagination !absolute !bottom-0"></div>
    </div>
    
    <div class="mt-12 text-center">
        <a href="/collections" class="inline-block bg-gray-900 text-white font-bold tracking-widest py-3 px-16 hover:bg-gray-700 transition-colors">
            SHOPPER
        </a>
    </div>
  </div>
</section>

<style>
  .swiper-slide {
    height: auto;
    display: flex;
    flex-direction: column;
  }
  
  :global(.swiper-button-next),
  :global(.swiper-button-prev) {
    color: #1f2937;
    background-color: white;
    border-radius: 9999px;
    width: 44px;
    height: 44px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    transition: background-color 0.3s, opacity 0.3s;
  }
  :global(.swiper-button-next:hover),
  :global(.swiper-button-prev:hover) {
    background-color: #f3f4f6;
  }
  :global(.swiper-button-next::after),
  :global(.swiper-button-prev::after) {
    font-size: 1.25rem;
  }
  :global(.swiper-pagination-bullet-active) {
    background: #1f2937;
  }
</style>