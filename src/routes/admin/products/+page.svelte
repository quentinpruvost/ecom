<script lang="ts">
    import { PlusCircle, Edit, Trash2 } from 'lucide-svelte';
    import { fly } from 'svelte/transition';
    import { enhance } from '$app/forms';

    // On récupère les produits chargés par le serveur
    export let data;
    // `form` contient le résultat de la soumission de l'action (par exemple, un message de succès)
    export let form;
</script>

<svelte:head>
    <title>Gérer les Produits - Admin</title>
</svelte:head>

<div class="container mx-auto">
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold text-gray-800">Gérer les Produits</h1>
        <a href="/admin/products/new" class="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
            <PlusCircle class="mr-2" size={20} />
            Ajouter un produit
        </a>
    </div>

    {#if form?.success}
        <div class="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-lg mb-6" role="alert" transition:fly={{ y: -10 }}>
            <p class="font-bold">Succès</p>
            <p>Le produit a été supprimé avec succès.</p>
        </div>
    {/if}

    <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <table class="w-full text-left">
            <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                    <th class="p-4 font-semibold">Image</th>
                    <th class="p-4 font-semibold">Nom du produit</th>
                    <th class="p-4 font-semibold">Catégorie</th>
                    <th class="p-4 font-semibold">Prix</th>
                    <th class="p-4 font-semibold">Actions</th>
                </tr>
            </thead>
            <tbody>
                {#each data.products as product (product.id)}
                    <tr class="border-b border-gray-200 hover:bg-gray-50">
                        <td class="p-4">
                            <img src={product.imageUrl} alt={product.name} class="w-16 h-16 object-cover rounded-md">
                        </td>
                        <td class="p-4 font-medium text-gray-800">{product.name}</td>
                        <td class="p-4 text-gray-600">{product.category}</td>
                        <td class="p-4 text-gray-600">{product.price.toFixed(2)} €</td>
                        <td class="p-4">
                            <div class="flex items-center space-x-2">
                                <a href="/admin/products/{product.id}/edit" class="text-blue-600 hover:text-blue-800 p-2 rounded-full hover:bg-blue-100 transition-colors" aria-label="Modifier">
                                    <Edit size={18} />
                                </a>
                                
<form 
    method="POST" 
    action="?/delete"
    use:enhance
>
    <input type="hidden" name="id" value={product.id} />
    <button 
        type="submit" 
        class="text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-100 transition-colors" 
        aria-label="Supprimer"
        on:click={(event) => {
            if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
                event.preventDefault(); // On annule la soumission du formulaire
            }
        }}
    >
        <Trash2 size={18} />
    </button>
</form>
                            </div>
                        </td>
                    </tr>
                {:else}
                    <tr>
                        <td colspan="5" class="text-center p-8 text-gray-500">
                            Aucun produit trouvé.
                        </td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>
</div>