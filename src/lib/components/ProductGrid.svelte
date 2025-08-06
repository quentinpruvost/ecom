<script lang="ts">
    import type { Product } from '$lib/stores/cart';
    import ListingProductCard from '$lib/components/ListingProductCard.svelte';
    import { fly } from 'svelte/transition';

    export let products: Product[];
</script>

<!-- Les espacements (gap) sont ajustés pour un look aéré et professionnel -->
<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
    {#each products as product, i (product.id)}
        <!-- 
          `key` est crucial pour que Svelte anime correctement les éléments
          lorsque la liste est triée ou paginée.
        -->
        {#key product.id}
            <div in:fly={{ y: 20, duration: 400, delay: i * 40 }}>
                <ListingProductCard {product} />
            </div>
        {/key}
    {/each}
</div>
