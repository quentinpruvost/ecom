<script lang="ts">
    import type { PageData, ActionData } from './$types';
    import { Edit, Trash2, ShieldCheck, User } from 'lucide-svelte';
    import { enhance } from '$app/forms';
    import { fly } from 'svelte/transition';

    export let data: PageData;
    // `form` contient les retours de nos actions (messages de succès ou d'erreur)
    export let form: ActionData;

    // L'utilisateur admin actuellement connecté (vient du layout)
    const currentUser = data.user;
</script>

<svelte:head>
    <title>Gérer les Utilisateurs - Admin</title>
</svelte:head>

<div class="container mx-auto">
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold text-gray-800">Gérer les Utilisateurs</h1>
    </div>

    {#if form}
        <div 
            class="p-4 rounded-lg mb-6 border-l-4"
            class:bg-green-100={form.success}
            class:border-green-500={form.success}
            class:text-green-700={form.success}
            class:bg-red-100={!form.success}
            class:border-red-500={!form.success}
            class:text-red-700={!form.success}
            role="alert" 
            transition:fly={{ y: -10 }}
        >
            <p class="font-bold">{form.success ? 'Succès' : 'Erreur'}</p>
            <p>{form.message}</p>
        </div>
    {/if}

    <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <table class="w-full text-left">
            <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                    <th class="p-4 font-semibold">Nom</th>
                    <th class="p-4 font-semibold">Email</th>
                    <th class="p-4 font-semibold">Rôle</th>
                    <th class="p-4 font-semibold">Actions</th>
                </tr>
            </thead>
            <tbody>
                {#each data.users as user (user.id)}
                    <tr class="border-b border-gray-200 hover:bg-gray-50">
                        <td class="p-4 font-medium text-gray-800">{user.name}</td>
                        <td class="p-4 text-gray-600">{user.email}</td>
                        <td class="p-4">
                            {#if user.role === 'admin'}
                                <span class="px-2 py-1 inline-flex items-center font-semibold leading-tight text-blue-700 bg-blue-100 rounded-full">
                                    <ShieldCheck size={14} class="mr-1"/>
                                    Admin
                                </span>
                            {:else}
                                <span class="px-2 py-1 inline-flex items-center font-semibold leading-tight text-gray-700 bg-gray-100 rounded-full">
                                    <User size={14} class="mr-1"/>
                                    Customer
                                </span>
                            {/if}
                        </td>
                        <td class="p-4">
                            <div class="flex items-center space-x-2">
                                <form method="POST" action="?/toggleRole" use:enhance>
                                    <input type="hidden" name="id" value={user.id} />
                                    <button 
                                        type="submit"
                                        class="text-blue-600 hover:text-blue-800 p-2 rounded-full hover:bg-blue-100 transition-colors disabled:opacity-50" 
                                        aria-label="Modifier le rôle"
                                        disabled={user.id === currentUser?.id}
                                        title={user.id === currentUser?.id ? 'Action non autorisée sur soi-même' : 'Changer le rôle'}
                                    >
                                        <Edit size={18} />
                                    </button>
                                </form>
                                <form method="POST" action="?/delete" use:enhance>
                                    <input type="hidden" name="id" value={user.id} />
                                    <button 
                                        type="submit"
                                        class="text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-100 transition-colors disabled:opacity-50" 
                                        aria-label="Supprimer"
                                        disabled={user.id === currentUser?.id}
                                        title={user.id === currentUser?.id ? 'Action non autorisée sur soi-même' : 'Supprimer l\'utilisateur'}
                                        on:click={(e) => {
                                            if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
                                                e.preventDefault();
                                            }
                                        }}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </form>
                            </div>
                        </td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>
</div>