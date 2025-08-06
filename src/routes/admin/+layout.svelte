<script>
    import { LogOut, LayoutDashboard, ShoppingCart, Users } from 'lucide-svelte';
</script>

<div class="flex min-h-screen bg-gray-100">
    <aside class="w-64 bg-gray-800 text-white flex flex-col">
        <div class="h-16 flex items-center justify-center text-2xl font-bold border-b border-gray-700">
            <a href="/admin/dashboard">ADMIN</a>
        </div>
        <nav class="flex-grow p-4 space-y-2">
            <a href="/admin/dashboard" class="flex items-center px-4 py-2 rounded-md hover:bg-gray-700">
                <LayoutDashboard class="mr-3" size={20} />
                Tableau de bord
            </a>
            <a href="/admin/products" class="flex items-center px-4 py-2 rounded-md hover:bg-gray-700">
                <ShoppingCart class="mr-3" size={20} />
                Produits
            </a>
            <a href="/admin/users" class="flex items-center px-4 py-2 rounded-md hover:bg-gray-700">
                <Users class="mr-3" size={20} />
                Utilisateurs
            </a>
        </nav>
        <div class="p-4 border-t border-gray-700">
             <a href="/" class="flex items-center px-4 py-2 rounded-md text-sm hover:bg-gray-700">
                Retour au site
            </a>
        </div>
    </aside>

    <main class="flex-1 p-8">
        <slot />
    </main>
</div>