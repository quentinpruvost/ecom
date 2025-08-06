<script lang="ts">
    import { fly, fade } from 'svelte/transition';
    import { X } from 'lucide-svelte';

    // Cette fonction sera passée depuis le parent pour fermer le panneau
    export let close: () => void;
</script>

<!-- 
    CORRECTION : On utilise un <button> pour le fond semi-transparent.
    C'est un élément interactif natif, ce qui résout les problèmes d'accessibilité.
-->
<button
    on:click={close}
    aria-label="Fermer le panneau de filtres"
    class="fixed inset-0 bg-black/50 z-40 lg:hidden" 
    transition:fade={{ duration: 200 }}
></button>

<!-- Panneau de filtres qui glisse depuis la gauche -->
<aside 
    class="fixed inset-y-0 left-0 w-80 max-w-[calc(100%-4rem)] bg-white z-50 p-6 overflow-y-auto"
    transition:fly={{ x: '-100%', duration: 300 }}
>
    <div class="flex justify-between items-center mb-6">
        <h2 class="text-lg font-semibold">Filtres</h2>
        <button on:click={close} class="p-1" aria-label="Fermer le panneau de filtres">
            <X size={24} />
        </button>
    </div>

    <!-- Le contenu des filtres -->
    <div class="space-y-6">
        <div>
            <h3 class="font-semibold mb-2">Catégorie</h3>
            <ul class="space-y-1 text-sm text-gray-600">
                <!-- CORRECTION : href plus valides -->
                <li><a href="/nouveautes?categorie=robes" class="hover:underline">Robes</a></li>
                <li><a href="/nouveautes?categorie=tops" class="hover:underline">Tops</a></li>
                <li><a href="/nouveautes?categorie=pantalons" class="hover:underline">Pantalons</a></li>
            </ul>
        </div>
        <div>
            <h3 class="font-semibold mb-2">Taille</h3>
            <div class="flex flex-wrap gap-2">
                {#each ['XS', 'S', 'M', 'L', 'XL'] as size}
                    <button class="w-10 h-10 border rounded text-sm hover:bg-gray-100">{size}</button>
                {/each}
            </div>
        </div>
        <div>
            <h3 class="font-semibold mb-2">Couleur</h3>
            <div class="flex flex-wrap gap-2">
                <button class="w-8 h-8 rounded-full bg-black border" aria-label="Noir"></button>
                <button class="w-8 h-8 rounded-full bg-white border" aria-label="Blanc"></button>
                <button class="w-8 h-8 rounded-full bg-blue-500 border" aria-label="Bleu"></button>
            </div>
        </div>
    </div>
</aside>