<script>
    import { Facebook, Instagram, Twitter } from 'lucide-svelte';
</script>

<footer class="bg-gray-100 text-gray-700 pt-16 pb-8">
    <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
                <h3 class="text-2xl font-bold text-gray-800 mb-4">TRENDY.</h3>
                <p class="text-sm">Les dernières tendances, livrées chez vous.</p>
                <div class="flex space-x-4 mt-4">
                    <a href="   " class="hover:text-gray-900"><Facebook /></a>
                    <a href="   " class="hover:text-gray-900"><Instagram /></a>
                    <a href="   " class="hover:text-gray-900"><Twitter /></a>
                </div>
            </div>

            <div>
                <h4 class="font-semibold mb-4">Shop</h4>
                <ul class="space-y-2 text-sm">
                    <li><a href="   " class="hover:underline">Nouveautés</a></li>
                    <li><a href="   " class="hover:underline">Vêtements</a></li>
                    <li><a href="   " class="hover:underline">Accessoires</a></li>
                    <li><a href="   " class="hover:underline">Promotions</a></li>
                </ul>
            </div>

            <div>
                <h4 class="font-semibold mb-4">Aide & Information</h4>
                <ul class="space-y-2 text-sm">
                    <li><a href="   " class="hover:underline">Contactez-nous</a></li>
                    <li><a href="   " class="hover:underline">FAQ</a></li>
                    <li><a href="   " class="hover:underline">Suivi de commande</a></li>
                    <li><a href="   " class="hover:underline">Livraison & Retours</a></li>
                </ul>
            </div>
            
            <div>
                <h4 class="font-semibold mb-4">Rejoignez notre newsletter</h4>
                <p class="text-sm mb-3">Recevez nos offres exclusives et les dernières tendances directement dans votre boîte mail.</p>
                <form class="flex">
                    <input type="email" placeholder="votre.email@example.com" class="w-full px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-gray-800">
                    <button class="bg-gray-800 text-white px-4 py-2 rounded-r-md hover:bg-gray-700 transition-colors">S'inscrire</button>
                </form>
            </div>
        </div>
        <div class="border-t border-gray-300 pt-6 mt-8 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} TRENDY. Tous droits réservés.</p>
            <p class="mt-1">
                <a href="   " class="hover:underline">Politique de confidentialité</a> | <a href="   " class="hover:underline">Termes & Conditions</a>
            </p>
        </div>
    </div>
</footer>