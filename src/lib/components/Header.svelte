<script lang="ts">
  // Imports des composants et des icônes
  import { User, Heart, ShoppingBag, Search } from 'lucide-svelte';
  import MegaMenu from './MegaMenu.svelte';
  import CartPreview from './CartPreview.svelte';
  import { authStore } from '$lib/stores/auth';
  
  // Import du store pour le panier
  import { cart } from '$lib/stores/cart';

  // --- Données pour les méga menus (mises à jour avec les bons liens) ---
  const navigationData = {
    nouveautes: {
      columns: [
        { title: 'Nouveaux articles', links: [ 
            { text: 'Toute la collection', href: '/nouveautes' }, 
            { text: 'Robes', href: '/nouveautes?categorie=robes' }, 
            { text: 'Tops', href: '/nouveautes?categorie=tops' }, 
            { text: 'Chaussures', href: '/nouveautes?categorie=chaussures' }, 
            { text: 'Accessoires', href: '/nouveautes?categorie=accessoires' } 
          ] 
        },
        { title: 'Articles en lin', links: [ 
            { text: 'Tout voir', href: '/nouveautes', img: 'https://images.asos-media.com/navigation/ww_gbl_newin_alllinen_1650x1884_270324?&$n_240w$' }, 
            { text: 'Robes en lin', href: '/nouveautes?categorie=robes', img: 'https://images.asos-media.com/navigation/ww_gbl_newin_linendresses_1650x1884_270324?&$n_240w$' }, 
            { text: 'Pantalons en lin', href: '/nouveautes?categorie=pantalons', img: 'https://images.asos-media.com/navigation/ww_gbl_newin_linentrousers_1650x1884_270324?&$n_240w$' }
          ] 
        },
        { title: 'Pièces les plus tendance', links: [ 
            { text: 'Tout voir', href: '/nouveautes', img: 'https://images.asos-media.com/navigation/ww_global_asos_luxe_1650x1884?&$n_240w$' }, 
            { text: 'Tops tendance', href: '/nouveautes?categorie=tops', img: 'https://images.asos-media.com/navigation/ww_gbl_newin_top_trending_tops_1650x1884_010424?&$n_240w$' }, 
            { text: 'Robes tendance', href: '/nouveautes?categorie=robes', img: 'https://images.asos-media.com/navigation/ww_gbl_newin_top_trending_dresses_1650x1884_010424?&$n_240w$' }
          ] 
        },
      ],
      promo: { img: 'https://content.asos-media.com/-/media/images/articles/women/2024/04/15-mon/prime/ww_global_asos_archive_1280x1024.jpg', alt: 'ASOS Archive', title: 'NOUVELLE SÉLECTION', subtitle: 'ASOS ARCHIVE', href: '/nouveautes' }
    },
    vetements: {
      columns: [ 
        { title: 'Par catégorie', links: [
            { text: 'Toutes les Robes', href: '/vetements?categorie=robes' },
            { text: 'Tous les Tops', href: '/vetements?categorie=tops' },
            { text: 'Toutes les Jupes', href: '/vetements?categorie=jupes' },
            { text: 'Tous les Pantalons', href: '/vetements?categorie=pantalons' }
          ]
        },
        { title: 'Robes', links: [
            { text: 'Robes de soirée', href: '/vetements?categorie=robes' }, 
            { text: 'Robes d\'été', href: '/vetements?categorie=robes' }
          ]
        },
        { title: 'Pantalons et shorts', links: [
            { text: 'Jeans', href: '/vetements?categorie=pantalons' }, 
            { text: 'Shorts', href: '/vetements?categorie=jupes' }
          ] 
        } 
      ],
      promo: { img: 'https://images.pexels.com/photos/1036627/pexels-photo-1036627.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Promo Vêtements', title: 'SUPER PROMO', subtitle: '-30% sur tout', href:'/promos' }
    },
    chaussures: {
      columns: [
        { title: 'Par style', links: [
            { text: 'Toutes les chaussures', href: '/chaussures' },
            { text: 'Baskets', href: '/chaussures?type=baskets' }, 
            { text: 'Talons', href: '/chaussures?type=talons' }, 
            { text: 'Sandales', href: '/chaussures?type=sandales' }
          ] 
        },
        { title: 'Par marque (exemple)', links: [
            { text: 'Nike', href: '/chaussures' }, 
            { text: 'adidas', href: '/chaussures' }
          ] 
        },
      ],
      promo: { img: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Baskets', title: 'SNEAKERS ADDICT', subtitle: 'Les dernières sorties', href:'/chaussures?type=baskets' }
    },
    accessoires: {
      columns: [
        { title: 'Par catégorie', links: [
            { text: 'Tous les accessoires', href: '/accessoires' },
            { text: 'Sacs', href: '/accessoires?type=sacs' }, 
            { text: 'Bijoux', href: '/accessoires?type=bijoux' }, 
            { text: 'Ceintures', href: '/accessoires?type=ceintures' }
          ] 
        },
        { title: 'Bijoux', links: [
            { text: 'Colliers', href: '/accessoires?type=bijoux' }, 
            { text: 'Bracelets', href: '/accessoires?type=bijoux' }, 
            { text: 'Bagues', href: '/accessoires?type=bijoux' }
          ] 
        },
      ],
      promo: { img: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Accessoires', title: 'LA TOUCHE FINALE', subtitle: 'Nos accessoires phares', href: '/accessoires' }
    },
    sport: {
      columns: [
        { title: 'Par sport', links: [
            { text: 'Tout voir', href: '/sport' },
            { text: 'Running', href: '/sport?type=running' }, 
            { text: 'Training & Salle', href: '/sport?type=training-salle' }, 
            { text: 'Yoga & Pilates', href: '/sport?type=yoga-pilates' }
          ] 
        },
        { title: 'Collections (exemple)', links: [ 
            { text: 'Nike Training', href: '/sport', img: 'https://images.pexels.com/photos/3289711/pexels-photo-3289711.jpeg?auto=compress&cs=tinysrgb&w=100' }, 
            { text: 'adidas Originals', href: '/sport', img: 'https://images.pexels.com/photos/12628400/pexels-photo-12628400.jpeg?auto=compress&cs=tinysrgb&w=100' } 
          ]
        },
      ],
      promo: { img: 'https://images.pexels.com/photos/4046587/pexels-photo-4046587.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Sport', title: 'MOVE YOUR BODY', subtitle: 'La sélection sport', href: '/sport' }
    }
  };

  // --- Logique du Header ---
  let activeMenu: keyof typeof navigationData | null = null;
  let isCartPreviewVisible = false;

  function setMenuActive(key: string) {
    activeMenu = key as keyof typeof navigationData;
  }

  $: itemCount = $cart.reduce((sum, item) => sum + item.quantity, 0);
</script>

<header
  role="navigation"
  class="relative z-50"
  on:mouseleave={() => {
    activeMenu = null;
    isCartPreviewVisible = false;
  }}
  on:focusout={() => {
    activeMenu = null;
  }}
>
  <div class="bg-[#2d2d2d] text-white">
    <div class="container mx-auto px-4 flex items-center h-16">
      <a href="/" class="text-3xl font-bold tracking-tighter w-48">TRENDY.</a>

      <div class="flex-grow flex items-center justify-between">
        <div class="relative w-full max-w-lg">
          <input type="text" placeholder="Rechercher des articles et des marques" class="w-full h-10 px-4 rounded-full text-gray-800 focus:outline-none" />
          <button class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
            <Search size={20} />
          </button>
        </div>

        <div class="flex items-center space-x-6">
          <a href={$authStore ? '/compte' : '/connexion'} aria-label="Mon compte">
            <User size={24} />
          </a>
          <a href="/favoris" aria-label="Articles sauvegardés"><Heart size={24} /></a>
          
          <div 
            role="group"
            class="relative" 
            on:mouseenter={() => (isCartPreviewVisible = true)}
          >
            <a href="/panier" aria-label="Panier" class="relative block">
              <ShoppingBag size={24}/>
              {#if itemCount > 0}
                <span class="absolute -top-2 -right-2 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                  {itemCount}
                </span>
              {/if}
            </a>

            {#if isCartPreviewVisible}
              <CartPreview />
            {/if}
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="bg-gray-700 text-gray-200">
    <div class="container mx-auto px-4 flex justify-between items-center h-12">
      <nav class="flex h-full">
        {#each Object.keys(navigationData) as key (key)}
          <a
            href="/{key}"
            class="h-full flex items-center px-4 text-sm font-bold hover:bg-gray-600 transition-colors"
            on:mouseenter={() => setMenuActive(key)}
            on:focusin={() => setMenuActive(key)}
            class:bg-white={activeMenu === key}
            class:text-gray-800={activeMenu === key}
          >
            {key.toUpperCase()}
          </a>
        {/each}
      </nav>
      <a href="/promos" class="h-full flex items-center px-5 bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition-colors">
        PROMOS
      </a>
    </div>
  </div>

  {#if activeMenu && navigationData[activeMenu]}
    <MegaMenu menuData={navigationData[activeMenu]} />
  {/if}
</header>

<style>
  :global(body) {
    padding-top: 0;
  }
</style>