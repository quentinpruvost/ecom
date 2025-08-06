<script lang="ts">
    export let title: string;
    export let categories: { name: string; imageUrl: string; href: string }[];
</script>

<section class="py-12 md:py-16">
    <div class="container mx-auto px-4">
        <h2 class="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">{title}</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {#each categories as category}
                <a href={category.href} class="group block relative aspect-[3/4] overflow-hidden rounded-lg">
                    <img src={category.imageUrl} alt={category.name} class="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"/>
                    <div class="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                    <div class="absolute bottom-6 left-1/2 -translate-x-1/2 w-max max-w-[90%]">
                        <span class="bg-white text-gray-900 font-bold text-sm md:text-base px-6 py-2">{category.name}</span>
                    </div>
                </a>
            {/each}
        </div>
    </div>
</section>