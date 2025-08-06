<script lang="ts">
  import { goto, invalidateAll } from '$app/navigation';
  import { authStore } from '$lib/stores/auth';
  import { fly, fade } from 'svelte/transition';
  // On importe l'icône pour le lien admin
  import { User, ShoppingBag, MapPin, Settings, LogOut, ShieldCheck } from 'lucide-svelte';
  
  export let data;
  let activeSection = 'info';

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    authStore.set(null);
    await invalidateAll();
    await goto('/connexion');
  }
</script>

<svelte:head>
    <title>Mon Compte - TRENDY.</title>
</svelte:head>

<div class="bg-gray-50 min-h-screen">
  <div class="container mx-auto px-4 py-12">
    
    <div class="mb-12" in:fly={{ y: -20, duration: 400 }}>
      <h1 class="text-4xl font-extrabold tracking-tight text-gray-900">Mon Compte</h1>
      <p class="mt-2 text-lg text-gray-600">Gérez vos informations, commandes et préférences.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
      
      <aside class="lg:col-span-1" in:fly={{ x: -20, duration: 400, delay: 100 }}>
        <div class="bg-white p-4 rounded-xl shadow-md space-y-1">
          <button 
            on:click={() => activeSection = 'info'}
            class="w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors"
            class:bg-gray-100={activeSection === 'info'}
            class:text-gray-900={activeSection === 'info'}
            class:text-gray-600={activeSection !== 'info'}
            class:hover:bg-gray-50={activeSection !== 'info'}
          >
            <User class="mr-3" size={20} />
            <span class="font-semibold">Mes informations</span>
          </button>
          <button 
            on:click={() => activeSection = 'commandes'}
            class="w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors"
            class:bg-gray-100={activeSection === 'commandes'}
            class:text-gray-900={activeSection === 'commandes'}
            class:text-gray-600={activeSection !== 'commandes'}
            class:hover:bg-gray-50={activeSection !== 'commandes'}
          >
            <ShoppingBag class="mr-3" size={20} />
            <span class="font-semibold">Mes commandes</span>
          </button>
          <button 
            on:click={() => activeSection = 'adresses'}
            class="w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors"
            class:bg-gray-100={activeSection === 'adresses'}
            class:text-gray-900={activeSection === 'adresses'}
            class:text-gray-600={activeSection !== 'adresses'}
            class:hover:bg-gray-50={activeSection !== 'adresses'}
          >
            <MapPin class="mr-3" size={20} />
            <span class="font-semibold">Mes adresses</span>
          </button>
          
          {#if data.user.role === 'admin'}
            <div class="!my-2 border-t border-gray-200"></div>
            <a href="/admin/dashboard" class="w-full flex items-center px-4 py-3 text-left rounded-lg text-blue-600 hover:bg-blue-50 font-semibold transition-colors">
              <ShieldCheck class="mr-3" size={20} />
              <span>Tableau de bord Admin</span>
            </a>
          {/if}

          <div class="!my-2 border-t border-gray-200"></div>
          <form on:submit|preventDefault={handleLogout}>
            <button type="submit" class="w-full flex items-center px-4 py-3 text-left text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              <LogOut class="mr-3" size={20} />
              <span class="font-semibold">Se Déconnecter</span>
            </button>
          </form>
        </div>
      </aside>

      <main class="lg:col-span-3">
        {#if data.user}
          {#if activeSection === 'info'}
            <div 
              in:fly={{ y: 20, duration: 400, delay: 150 }} out:fade={{ duration: 150 }}
              class="bg-white p-8 rounded-xl shadow-md"
            >
              <h2 class="text-2xl font-bold mb-6">Informations personnelles</h2>
              <div class="space-y-4 text-gray-800">
                <div class="flex flex-col">
                  <span class="text-sm font-medium text-gray-500">Nom complet</span>
                  <span class="text-lg">{data.user.name}</span>
                </div>
                <div class="flex flex-col">
                  <span class="text-sm font-medium text-gray-500">Adresse e-mail</span>
                  <span class="text-lg">{data.user.email}</span>
                </div>
              </div>
              <button class="mt-8 bg-gray-200 text-gray-800 font-bold py-2 px-5 rounded-lg hover:bg-gray-300 transition-colors">
                Modifier les informations
              </button>
            </div>
          {:else if activeSection === 'commandes'}
            <div 
              in:fly={{ y: 20, duration: 400, delay: 150 }} out:fade={{ duration: 150 }}
              class="bg-white p-8 rounded-xl shadow-md"
            >
              <h2 class="text-2xl font-bold mb-6">Historique des commandes</h2>
              <p class="text-center text-gray-500 py-12">Vous n'avez pas encore passé de commande.</p>
            </div>
          {:else if activeSection === 'adresses'}
            <div 
              in:fly={{ y: 20, duration: 400, delay: 150 }} out:fade={{ duration: 150 }}
              class="bg-white p-8 rounded-xl shadow-md"
            >
              <h2 class="text-2xl font-bold mb-6">Carnet d'adresses</h2>
              <p class="text-center text-gray-500 py-12">Aucune adresse enregistrée.</p>
            </div>
          {/if}
        {/if}
      </main>

    </div>
  </div>
</div>