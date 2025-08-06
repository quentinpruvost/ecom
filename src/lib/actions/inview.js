// src/lib/actions/inview.js

/**
 * Cette action déclenche une classe 'in-view' sur l'élément
 * quand il entre dans la zone visible de l'écran.
 * @param {HTMLElement} node L'élément sur lequel l'action est appliquée.
 */
export function inview(node) {
  const observer = new IntersectionObserver(
    (entries) => {
      // La fonction est appelée quand la visibilité de l'élément change
      const entry = entries[0];
      if (entry.isIntersecting) {
        // L'élément est visible, on ajoute la classe
        node.classList.add('in-view');
        // Optionnel : on arrête d'observer une fois que c'est visible
        observer.unobserve(node);
      }
    },
    {
      threshold: 0.2 // Se déclenche quand 20% de l'élément est visible
    }
  );

  // On commence à observer l'élément
  observer.observe(node);

  return {
    destroy() {
      // Nettoyage quand le composant est détruit
      observer.unobserve(node);
    }
  };
}