<script lang="ts">
    // La prop `data` reçoit les données de notre `+page.server.ts`
    export let data;
</script>

<svelte:head>
    <title>Tableau de bord - Admin</title>
</svelte:head>

<div class="container mx-auto">
    <h1 class="text-3xl font-bold text-gray-800 mb-6">Tableau de bord</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div class="bg-white p-6 rounded-lg shadow-md">
            <h2 class="text-xl font-semibold text-gray-700">Produits</h2>
            <p class="text-4xl font-bold mt-2">{data.stats.totalProducts}</p>
            <p class="text-sm text-gray-500 mt-1">Produits actifs dans la boutique</p>
        </div>
        
        <div class="bg-white p-6 rounded-lg shadow-md">
            <h2 class="text-xl font-semibold text-gray-700">Utilisateurs</h2>
            <p class="text-4xl font-bold mt-2">{data.stats.totalUsers}</p>
            <p class="text-sm text-gray-500 mt-1">Utilisateurs inscrits</p>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-md flex flex-col items-center justify-center border-2 border-dashed">
             <p class="text-gray-400">Futures statistiques</p>
        </div>
        
    </div>
</div>