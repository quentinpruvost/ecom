<script lang="ts">
    import { fly } from 'svelte/transition';
    import { ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-svelte';
    
    import ProductGrid from '$lib/components/ProductGrid.svelte';
    import FilterPanel from '$lib/components/FilterPanel.svelte';

    export let data;

    // --- Logique de tri et pagination ---
    let sortOrder = 'new';
    let currentPage = 1;
    let itemsPerPage = 16;

    $: sortedProducts = [...data.products].sort((a, b) => {
        if (sortOrder === 'price-asc') return a.price - b.price;
        if (sortOrder === 'price-desc') return b.price - a.price;
        if (sortOrder === 'new') return b.id - a.id;
        return 0; 
    });
    $: totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
    $: paginatedProducts = sortedProducts.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
    $: if (currentPage > totalPages && totalPages > 0) {
        currentPage = totalPages;
    }

    let showFilterPanel = false;
</script>

<svelte:head>
    <title>Vêtements de Sport Femme - TRENDY.</title>
</svelte:head>

<div class="bg-white">
    <main class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div class="border-b border-gray-200 pt-16 pb-10" in:fly={{ y: -20, duration: 400 }}>
            <h1 class="text-4xl font-extrabold tracking-tight text-gray-900">Sport</h1>
            <p class="mt-4 text-base text-gray-500">
                Performance et style. Découvrez notre sélection de tenues de sport conçues pour vous accompagner dans toutes vos activités.
            </p>
        </div>

        <div class="pt-12 pb-24 lg:grid lg:grid-cols-4 lg:gap-x-8">

            <aside class="hidden lg:block">
                <h2 class="sr-only">Filtres</h2>
                <div class="space-y-10 divide-y divide-gray-200">
                    <div>
                        <h3 class="text-sm font-medium text-gray-900">Activités</h3>
                        <ul class="mt-4 space-y-2 text-sm">
                            <li>
                                <a href="/sport" 
                                   class="text-gray-600 hover:text-gray-900 transition-colors"
                                   class:font-bold={!data.activeFilter}>
                                   Tout voir
                                </a>
                            </li>
                            {#each data.filters as filter}
                                <li>
                                    <a href="/sport?type={filter.toLowerCase().replace(' & ', '-')}" 
                                       class="text-gray-600 hover:text-gray-900 transition-colors"
                                       class:font-bold={data.activeFilter === filter.toLowerCase().replace(' & ', '-')}>
                                       {filter}
                                    </a>
                                </li>
                            {/each}
                        </ul>
                    </div>
                </div>
            </aside>

            <div class="mt-6 lg:col-span-3 lg:mt-0">
                <div class="flex items-center justify-between border-b border-gray-200 pb-4">
                    <p class="text-sm text-gray-700">{data.products.length} styles trouvés</p>
                    
                    <div class="flex items-center">
                        <select 
                            bind:value={sortOrder} 
                            class="w-auto pl-3 pr-8 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:border-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-800 transition-colors appearance-none bg-no-repeat"
                            style="background-image: url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 20 20%27%3e%3cpath stroke=%27%236b7280%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%271.5%27 d=%27m6 8 4 4 4-4%27/%3e%3c/svg%3e'); background-position: right 0.5rem center; background-size: 1.5em 1.5em;"
                        >
                            <option value="new">Trier : Nouveautés</option>
                            <option value="price-asc">Trier : Prix croissant</option>
                            <option value="price-desc">Trier : Prix décroissant</option>
                        </select>
                        <button 
                            on:click={() => showFilterPanel = true}
                            type="button" 
                            class="p-2 ml-4 text-gray-400 hover:text-gray-500 sm:ml-6 lg:hidden"
                        >
                            <span class="sr-only">Filtres</span>
                            <SlidersHorizontal class="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div class="pt-10">
                    <ProductGrid products={paginatedProducts} />
                </div>

                <div class="mt-16 flex justify-center items-center space-x-4">
                    <button 
                        on:click={() => currentPage--} 
                        disabled={currentPage === 1}
                        class="p-2 border rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Page précédente"
                    >
                        <ChevronLeft />
                    </button>
                    
                    <span class="font-semibold text-sm text-gray-700">
                        Page {currentPage} sur {totalPages}
                    </span>

                    <button 
                        on:click={() => currentPage++} 
                        disabled={currentPage === totalPages}
                        class="p-2 border rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Page suivante"
                    >
                        <ChevronRight />
                    </button>
                </div>
            </div>
        </div>
    </main>
</div>

{#if showFilterPanel}
    <FilterPanel close={() => showFilterPanel = false} />
{/if}