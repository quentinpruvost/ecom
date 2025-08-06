<script lang="ts">
  import { fly } from 'svelte/transition';

  // Le composant reçoit les données du menu à afficher
  export let menuData: any;
</script>

<div
  transition:fly={{ y: -10, duration: 300 }}
  class="absolute top-full left-0 w-full bg-white text-gray-800 shadow-lg border-t border-gray-200"
>
  <div class="container mx-auto px-8 py-6">
    <div class="grid grid-cols-5 gap-8">
      {#each menuData.columns as column}
        <div class="space-y-4">
          <h3 class="font-bold text-sm uppercase tracking-wider border-b border-gray-200 pb-2 mb-3">
            {column.title}
          </h3>
          <ul class="space-y-2">
            {#each column.links as link}
              <li>
                <a href={link.href} class="flex items-center text-sm text-gray-600 hover:text-red-600 group">
                  {#if link.img}
                    <img src={link.img} alt={link.text} class="w-8 h-8 rounded-full mr-3 object-cover" />
                  {/if}
                  <span class="group-hover:underline">{link.text}</span>
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/each}

      {#if menuData.promo}
        <div class="col-span-1">
          <a href={menuData.promo.href} class="block group">
            <div class="bg-gray-100 h-full flex flex-col items-center justify-center p-4 text-center">
                <img src={menuData.promo.img} alt={menuData.promo.alt} class="w-full object-cover mb-4"/>
                <h4 class="font-bold text-lg">{menuData.promo.title}</h4>
                <p class="text-sm text-gray-600">{menuData.promo.subtitle}</p>
                <span class="mt-2 text-sm font-bold uppercase group-hover:underline">Découvrir</span>
            </div>
          </a>
        </div>
      {/if}
    </div>
  </div>
</div>