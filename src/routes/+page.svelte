<script lang="ts">
    import Hero from '$lib/components/accueil/Hero.svelte';
    import FeaturedProducts from '$lib/components/accueil/FeaturedProducts.svelte';
    import CategoryGrid from '$lib/components/accueil/CategoryGrid.svelte';
    import BrandsBanner from '$lib/components/accueil/BrandsBanner.svelte';

    // Données pour le premier carrousel de produits
    const iconicProducts = [
        { id: 1, name: 'ASOS ARCHIVE - Robe longue satinée', price: 79.99, imageUrl: 'https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg?auto=compress&cs=tinysrgb&w=600' },
        { id: 2, name: 'Robe oversize mollet en tulle texturé', price: 239.00, imageUrl: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=600' },
        { id: 3, name: 'ASOS - Robe courte à sequins', price: 149.00, imageUrl: 'https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=600' },
        { id: 4, name: 'ASOS DESIGN - Sandales à talon', price: 44.99, imageUrl: 'https://images.pexels.com/photos/2739322/pexels-photo-2739322.jpeg?auto=compress&cs=tinysrgb&w=600' },
        { id: 5, name: 'ASOS DESIGN - Bague tendance', price: 9.99, imageUrl: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=600' },
        { id: 6, name: 'ASOS DESIGN - Robe mi-longue en broderie', price: 149.00, imageUrl: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=600' },
    ];
    
    // Données pour la grille de catégories
    const mainCategories = [
        { name: 'Ensembles', imageUrl: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=600', href: '/ensembles' },
        { name: 'La boutique vacances', imageUrl: 'https://images.pexels.com/photos/1557843/pexels-photo-1557843.jpeg?auto=compress&cs=tinysrgb&w=600', href: '/vacances' },
        { name: 'Vestes légères', imageUrl: 'https://images.pexels.com/photos/1154861/pexels-photo-1154861.jpeg?auto=compress&cs=tinysrgb&w=600', href: '/vestes' },
        { name: 'K-beauty', imageUrl: 'https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=600', href: '/k-beauty' },
    ];

    // Données pour le deuxième carrousel de produits
    const flexProducts = [
        { id: 7, name: 'ASOS DESIGN - T-shirt oversize', price: 29.99, imageUrl: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=600' },
        { id: 8, name: 'ASOS DESIGN - Gilet de costume', price: 37.99, imageUrl: 'https://images.pexels.com/photos/1261422/pexels-photo-1261422.jpeg?auto=compress&cs=tinysrgb&w=600' },
        { id: 9, name: 'ASOS DESIGN - Jupe longue', price: 34.99, imageUrl: 'https://images.pexels.com/photos/1630344/pexels-photo-1630344.jpeg?auto=compress&cs=tinysrgb&w=600' },
        { id: 10, name: 'Top col montant d\'ensemble', price: 34.99, imageUrl: 'https://images.pexels.com/photos/2010877/pexels-photo-2010877.jpeg?auto=compress&cs=tinysrgb&w=600' },
        { id: 11, name: 'ASOS DESIGN - Superposition cape', price: 39.99, imageUrl: 'https://images.pexels.com/photos/1375736/pexels-photo-1375736.jpeg?auto=compress&cs=tinysrgb&w=600' },
    ];

</script>

<svelte:head>
  <title>TRENDY. - Mode et Tendances pour Femme</title>
  <meta name="description" content="Découvrez les dernières tendances de la mode sur TRENDY. Vêtements, chaussures et accessoires pour un style unique." />
</svelte:head>

<main>
    <Hero />

    <FeaturedProducts title="Réédition de certaines pièces iconiques" products={iconicProducts} />

    <CategoryGrid title="Nouveautés" categories={mainCategories} />

    <FeaturedProducts title="Tout pour flex" products={flexProducts} />

    <BrandsBanner />
</main>