<script lang="ts">
    import { authStore, type User } from '$lib/stores/auth';
    import { goto } from '$app/navigation';
    import { fly } from 'svelte/transition';
    import { Mail, Lock, LogIn } from 'lucide-svelte';
  
    let email = '';
    let password = '';
    let errorMessage = '';

    // Redirige si l'utilisateur est déjà connecté
    $: if ($authStore && $authStore.email) {
      goto('/compte', { replaceState: true });
    }

    async function handleLogin() {
        errorMessage = '';
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const result = await response.json();

        if (result.success) {
            authStore.set(result.user);
        } else {
            errorMessage = result.message;
        }
    }
</script>
  
<svelte:head>
    <title>Connexion - TRENDY.</title>
</svelte:head>

<div class="min-h-screen bg-white grid grid-cols-1 md:grid-cols-2">

    <div 
        class="hidden md:block bg-cover bg-center"
        style="background-image: url(https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)"
    >
        <div class="bg-black/30 w-full h-full"></div>
    </div>

    <div class="bg-gray-50 flex flex-col items-center justify-center p-8">
        <div class="w-full max-w-md">
            
            <div class="bg-white p-8 sm:p-12 rounded-2xl shadow-xl" transition:fly={{ y: 20, duration: 500 }}>
                
                <div class="text-center mb-10" in:fly={{ y: -10, duration: 400, delay: 200 }}>
                    <a href="/" class="text-4xl font-extrabold tracking-tighter text-gray-800">TRENDY.</a>
                    <h1 class="text-2xl font-bold text-gray-900 mt-6">Bon retour parmi nous</h1>
                    <p class="text-gray-500 mt-2">Connectez-vous pour accéder à votre univers.</p>
                </div>
                
                <form on:submit|preventDefault={handleLogin}>
                    {#if errorMessage}
                        <div 
                            in:fly={{ y: -10, duration: 300 }}
                            class="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-6" 
                            role="alert"
                        >
                            <p class="font-bold">Erreur</p>
                            <p>{errorMessage}</p>
                        </div>
                    {/if}

                    <div class="space-y-5">
                        <div class="relative" in:fly={{ y: -10, duration: 400, delay: 300 }}>
                            <Mail class="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" size={20} />
                            <input 
                                bind:value={email} 
                                type="email" 
                                id="email" 
                                name="email" 
                                required 
                                placeholder="votre.email@example.com"
                                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 transition-all"
                            >
                        </div>
                        <div class="relative" in:fly={{ y: -10, duration: 400, delay: 400 }}>
                            <Lock class="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" size={20} />
                            <input 
                                bind:value={password} 
                                type="password" 
                                id="password" 
                                name="password" 
                                required 
                                placeholder="Mot de passe"
                                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 transition-all"
                            >
                        </div>
                    </div>
                    
                    <div class="text-right my-6" in:fly={{ y: -10, duration: 400, delay: 500 }}>
                        <a href="/mot-de-passe-oublie" class="text-sm text-gray-600 hover:text-gray-900 hover:underline">Mot de passe oublié ?</a>
                    </div>
                    
                    <button type="submit" class="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold text-lg hover:bg-gray-700 transition-transform transform hover:scale-105 flex items-center justify-center" in:fly={{ y: -10, duration: 400, delay: 600 }}>
                        <LogIn class="mr-2" size={20}/>
                        Se connecter
                    </button>
                </form>

                <p class="text-center text-sm text-gray-500 mt-10" in:fly={{ y: -10, duration: 400, delay: 700 }}>
                    Pas encore de compte ? 
                    <a href="/inscription" class="font-semibold text-gray-800 hover:underline">Inscrivez-vous</a>
                </p>
            </div>
        </div>
    </div>
</div>