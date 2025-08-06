// src/lib/server/products.ts
import type { Product } from "$lib/stores/cart";

// Notre "base de données" de produits, maintenant beaucoup plus complète.
export const products: Product[] = [
    // --- ROBES ---
    { id: 1, name: 'ASOS ARCHIVE - Robe longue satinée', price: 79.99, imageUrl: 'https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Robes' },
    { id: 2, name: 'Robe oversize mollet en tulle texturé', price: 239.00, imageUrl: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Robes' },
    { id: 3, name: 'ASOS - Robe courte à sequins', price: 149.00, imageUrl: 'https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Robes' },
    { id: 6, name: 'ASOS DESIGN - Robe mi-longue en broderie', price: 149.00, imageUrl: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Robes' },
    { id: 12, name: 'Robe chemise ceinturée en popeline', price: 54.99, imageUrl: 'https://images.pexels.com/photos/1852382/pexels-photo-1852382.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Robes' },
    { id: 18, name: 'Robe portefeuille à fleurs', price: 64.99, imageUrl: 'https://images.pexels.com/photos/1899189/pexels-photo-1899189.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Robes'},
    { id: 19, name: 'Robe pull en maille côtelée', price: 49.99, imageUrl: 'https://images.pexels.com/photos/3772510/pexels-photo-3772510.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Robes'},

    // --- TOPS ---
    { id: 7, name: 'ASOS DESIGN - T-shirt oversize', price: 29.99, imageUrl: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Tops' },
    { id: 8, name: 'ASOS DESIGN - Gilet de costume', price: 37.99, imageUrl: 'https://images.pexels.com/photos/1261422/pexels-photo-1261422.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Tops' },
    { id: 10, name: 'Top col montant d\'ensemble', price: 34.99, imageUrl: 'https://images.pexels.com/photos/2010877/pexels-photo-2010877.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Tops' },
    { id: 13, name: 'Caraco satiné à col bénitier', price: 22.50, imageUrl: 'https://images.pexels.com/photos/982585/pexels-photo-982585.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Tops' },
    { id: 20, name: 'Chemise en jean délavé', price: 45.00, imageUrl: 'https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Tops'},
    { id: 21, name: 'Sweat à capuche confort', price: 39.99, imageUrl: 'https://images.pexels.com/photos/4066290/pexels-photo-4066290.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Tops'},

    // --- PANTALONS ET JUPES ---
    { id: 9, name: 'ASOS DESIGN - Jupe longue', price: 34.99, imageUrl: 'https://images.pexels.com/photos/1630344/pexels-photo-1630344.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Jupes' },
    { id: 14, name: 'Jean large style années 90', price: 49.99, imageUrl: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Pantalons' },
    { id: 15, name: 'Pantalon de tailleur cigarette', price: 42.00, imageUrl: 'https://images.pexels.com/photos/1154861/pexels-photo-1154861.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Pantalons' },
    { id: 22, name: 'Mini-jupe en similicuir', price: 32.00, imageUrl: 'https://images.pexels.com/photos/3310694/pexels-photo-3310694.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Jupes'},
    { id: 23, name: 'Jogging cargo décontracté', price: 48.50, imageUrl: 'https://images.pexels.com/photos/6764729/pexels-photo-6764729.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Pantalons'},

    // --- CHAUSSURES ---
    { id: 4, name: 'ASOS DESIGN - Sandales à talon', price: 44.99, imageUrl: 'https://images.pexels.com/photos/2739322/pexels-photo-2739322.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Chaussures' },
    { id: 16, name: 'Baskets rétro en cuir', price: 95.00, imageUrl: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Chaussures' },
    { id: 24, name: 'Bottes chelsea à semelle épaisse', price: 69.99, imageUrl: 'https://images.pexels.com/photos/134062/pexels-photo-134062.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Chaussures'},
    { id: 25, name: 'Mocassins en cuir avec mors', price: 59.99, imageUrl: 'https://images.pexels.com/photos/267202/pexels-photo-267202.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Chaussures'},

    // --- ACCESSOIRES ---
    { id: 5, name: 'ASOS DESIGN - Bague tendance', price: 9.99, imageUrl: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Accessoires' },
    { id: 11, name: 'ASOS DESIGN - Superposition cape', price: 39.99, imageUrl: 'https://images.pexels.com/photos/1375736/pexels-photo-1375736.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Accessoires' },
    { id: 17, name: 'Sac bandoulière matelassé', price: 35.99, imageUrl: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Accessoires' },
    { id: 26, name: 'Lunettes de soleil œil de chat', price: 18.00, imageUrl: 'https://images.pexels.com/photos/707837/pexels-photo-707837.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Accessoires'},
    { id: 27, name: 'Ceinture large en cuir', price: 25.99, imageUrl: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Accessoires'},

    // --- SPORT ---
    { id: 28, name: 'Legging de training sans coutures', price: 45.00, imageUrl: 'https://images.pexels.com/photos/4046587/pexels-photo-4046587.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Sport'},
    { id: 29, name: 'Brassière de sport maintien moyen', price: 32.50, imageUrl: 'https://images.pexels.com/photos/4662341/pexels-photo-4662341.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Sport'},
    { id: 30, name: 'Short de running 2-en-1', price: 29.99, imageUrl: 'https://images.pexels.com/photos/1139487/pexels-photo-1139487.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Sport'},
    { id: 31, name: 'Veste de sport coupe-vent', price: 55.00, imageUrl: 'https://images.pexels.com/photos/4166922/pexels-photo-4166922.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Sport'},
    { id: 32, name: 'Débardeur de yoga fluide', price: 24.99, imageUrl: 'https://images.pexels.com/photos/4056535/pexels-photo-4056535.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Sport'}
];