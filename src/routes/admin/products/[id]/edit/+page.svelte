<script lang="ts">
    import { ArrowLeft } from 'lucide-svelte';
    import { enhance } from '$app/forms';
    // On importe les types générés pour cette page
    import type { PageData, ActionData } from './$types';

    // En utilisant `PageData`, TypeScript comprend que `data` contient `product` et `user`.
    export let data: PageData;

    // `ActionData` est le type pour les retours de formulaire.
    export let form: ActionData;
</script>

<svelte:head>
    <title>Modifier : {data.product.name}</title>
</svelte:head>

<div class="container mx-auto">
    <div class="mb-6">
        <a href="/admin/products" class="text-blue-600 hover:underline flex items-center">
            <ArrowLeft size={18} class="mr-2" />
            Retour à la liste des produits
        </a>
    </div>

    <h1 class="text-3xl font-bold text-gray-800 mb-6">
        Modifier le produit : <span class="font-normal">{data.product.name}</span>
    </h1>

    <div class="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
        <form method="POST" use:enhance class="space-y-6">
            <div>
                <label for="name" class="block text-sm font-medium text-gray-700">Nom du produit</label>
                <input 
                    type="text" 
                    id="name" 
                    name="name"
                    required
                    value={data.product.name}
                    class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
            </div>

            <div>
                <label for="category" class="block text-sm font-medium text-gray-700">Catégorie</label>
                <select 
                    id="category" 
                    name="category"
                    required
                    class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                    <option selected={data.product.category === 'Robes'}>Robes</option>
                    <option selected={data.product.category === 'Tops'}>Tops</option>
                    <option selected={data.product.category === 'Jupes'}>Jupes</option>
                    <option selected={data.product.category === 'Pantalons'}>Pantalons</option>
                    <option selected={data.product.category === 'Chaussures'}>Chaussures</option>
                    <option selected={data.product.category === 'Accessoires'}>Accessoires</option>
                    <option selected={data.product.category === 'Sport'}>Sport</option>
                </select>
            </div>

            <div>
                <label for="price" class="block text-sm font-medium text-gray-700">Prix</label>
                <input 
                    type="number" 
                    id="price" 
                    name="price"
                    required
                    step="0.01"
                    value={data.product.price}
                    class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
            </div>

            <div>
                <label for="imageUrl" class="block text-sm font-medium text-gray-700">URL de l'image</label>
                <input 
                    type="url" 
                    id="imageUrl" 
                    name="imageUrl"
                    required
                    value={data.product.imageUrl}
                    class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
                 {#if data.product.imageUrl}
                    <img src={data.product.imageUrl} alt="Aperçu" class="mt-4 h-32 w-32 object-cover rounded-md border">
                 {/if}
            </div>

            {#if form?.message}
                <p class="text-red-600 bg-red-100 p-3 rounded-md">{form.message}</p>
            {/if}
            
            <div>
                <button type="submit" class="w-full bg-blue-600 text-white font-semibold px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Enregistrer les modifications
                </button>
            </div>
        </form>
    </div>
</div>