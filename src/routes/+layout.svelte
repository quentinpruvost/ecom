<script>
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import '../app.css';
  import { authStore } from '$lib/stores/auth'; // Import du store

  import { addedToCartModal } from '$lib/stores/modal';
  import AddToCartModal from '$lib/components/modals/AddToCartModal.svelte';

  // --- CORRECTION ICI ---
  // On déclare la prop "data" pour recevoir les données du fichier +layout.server.ts
  export let data;

  // On synchronise le store avec les données reçues du serveur.
  // Cette ligne fonctionnera maintenant car "data" existe.
  $: authStore.set(data.user);
</script>

<Header />

<main>
  <slot />
</main>

<Footer />

{#if $addedToCartModal}
  <AddToCartModal item={$addedToCartModal} />
{/if}