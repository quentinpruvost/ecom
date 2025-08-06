<script lang="ts">
    import { ArrowLeft } from 'lucide-svelte';
    import { enhance } from '$app/forms';
    import type { ActionData } from './$types';

    // `form` contiendra les erreurs éventuelles de soumission
    export let form: ActionData;
</script>

<svelte:head>
    <title>Ajouter un nouveau produit</title>
</svelte:head>

<div class="container mx-auto">
    <div class="mb-6">
        <a href="/admin/products" class="text-blue-600 hover:underline flex items-center">
            <ArrowLeft size={18} class="mr-2" />
            Retour à la liste des produits
        </a>
    </div>

    <h1 class="text-3xl font-bold text-gray-800 mb-6">
        Ajouter un nouveau produit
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
                    placeholder="Ex: Robe d'été à fleurs"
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
                    <option value="" disabled selected>Choisir une catégorie</option>
                    <option value="Robes">Robes</option>
                    <option value="Tops">Tops</option>
                    <option value="Jupes">Jupes</option>
                    <option value="Pantalons">Pantalons</option>
                    <option value="Chaussures">Chaussures</option>
                    <option value="Accessoires">Accessoires</option>
                    <option value="Sport">Sport</option>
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
                    placeholder="Ex: 59.99"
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
                    placeholder="https://images.pexels.com/..."
                    class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
            </div>

            {#if form?.message}
                <p class="text-red-600 bg-red-100 p-3 rounded-md">{form.message}</p>
            {/if}
            
            <div>
                <button type="submit" class="w-full bg-blue-600 text-white font-semibold px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Créer le produit
                </button>
            </div>
        </form>
    </div>
</div>