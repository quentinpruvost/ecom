<script>
    import { Truck, Box, ShieldCheck } from 'lucide-svelte';
    import { inview } from '$lib/actions/inview.js'; // <-- On importe NOTRE action
</script>

<div use:inview class="fade-in-on-scroll bg-gray-50">
    <div class="container mx-auto px-4 py-12">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div class="flex flex-col items-center">
                <Truck size={40} class="mb-4 text-gray-700"/>
                <h3 class="font-semibold text-lg mb-2">Livraison Offerte</h3>
                <p class="text-sm text-gray-600">Pour toute commande supérieure à 75€.</p>
            </div>
            <div class="flex flex-col items-center">
                <Box size={40} class="mb-4 text-gray-700"/>
                <h3 class="font-semibold text-lg mb-2">Retours Faciles</h3>
                <p class="text-sm text-gray-600">30 jours pour changer d'avis, sans tracas.</p>
            </div>
            <div class="flex flex-col items-center">
                <ShieldCheck size={40} class="mb-4 text-gray-700"/>
                <h3 class="font-semibold text-lg mb-2">Paiement Sécurisé</h3>
                <p class="text-sm text-gray-600">Vos informations sont protégées.</p>
            </div>
        </div>
    </div>
</div>