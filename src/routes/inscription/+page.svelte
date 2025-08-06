<script lang="ts">
    import { authStore, type User } from '$lib/stores/auth';
    import { goto } from '$app/navigation';
    import { fly } from 'svelte/transition';
    import { User as UserIcon, Mail, Lock } from 'lucide-svelte';
  
    let name = '';
    let email = '';
    let password = '';
    let errorMessage = '';
  
    // Redirige si l'utilisateur est déjà connecté
    $: if ($authStore && $authStore.email) {
      goto('/compte', { replaceState: true });
    }

    async function handleRegister() {
        errorMessage = '';
        if (password.length < 6) {
            errorMessage = 'Le mot de passe doit contenir au moins 6 caractères.';
            return;
        }
        
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        const result = await response.json();

        if (result.success) {
            authStore.set(result.user);
            // La redirection se fera via la variable réactive
        } else {
            errorMessage = result.message;
        }
    }
</script>
  
<svelte:head>
    <title>Inscription - TRENDY.</title>
</svelte:head>

<div class="min-h-screen bg-white grid grid-cols-1 md:grid-cols-2">

    <div 
        class="hidden md:block bg-cover bg-center"
        style="background-image: url(https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)"
    >
        <div class="bg-black/30 w-full h-full"></div>
    </div>

    <div class="bg-gray-50 flex flex-col items-center justify-center p-8">
        <div class="w-full max-w-md">
            
            <div class="bg-white p-8 sm:p-12 rounded-2xl shadow-xl" transition:fly={{ y: 20, duration: 500 }}>
                
                <div class="text-center mb-10" in:fly={{ y: -10, duration: 400, delay: 200 }}>
                    <a href="/" class="text-4xl font-extrabold tracking-tighter text-gray-800">TRENDY.</a>
                    <h1 class="text-2xl font-bold text-gray-900 mt-6">Créez votre compte</h1>
                    <p class="text-gray-500 mt-2">Rejoignez-nous et découvrez les dernières tendances.</p>
                </div>
                
                <form on:submit|preventDefault={handleRegister}>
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
                            <UserIcon class="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" size={20} />
                            <input 
                                bind:value={name} 
                                type="text" 
                                id="name" 
                                name="name" 
                                required 
                                placeholder="Votre nom complet"
                                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 transition-all"
                            >
                        </div>
                        <div class="relative" in:fly={{ y: -10, duration: 400, delay: 400 }}>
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
                        <div class="relative" in:fly={{ y: -10, duration: 400, delay: 500 }}>
                            <Lock class="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" size={20} />
                            <input 
                                bind:value={password} 
                                type="password" 
                                id="password" 
                                name="password" 
                                required 
                                placeholder="Mot de passe (6+ caractères)"
                                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 transition-all"
                            >
                        </div>
                    </div>
                    
                    <button type="submit" class="mt-8 w-full bg-gray-900 text-white py-3 rounded-lg font-semibold text-lg hover:bg-gray-700 transition-transform transform hover:scale-105 flex items-center justify-center" in:fly={{ y: -10, duration: 400, delay: 600 }}>
                        Créer mon compte
                    </button>
                </form>

                <p class="text-center text-sm text-gray-500 mt-10" in:fly={{ y: -10, duration: 400, delay: 700 }}>
                    Déjà un compte ? 
                    <a href="/connexion" class="font-semibold text-gray-800 hover:underline">Connectez-vous</a>
                </p>
            </div>
        </div>
    </div>
</div>