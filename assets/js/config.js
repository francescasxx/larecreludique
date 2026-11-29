/* ==========================================================================
   La Récré Ludique — configuration du site
   ========================================================================== */
window.RL_CONFIG = {
  /*
   * Adresse de réception du formulaire de réservation.
   * Tant que ce champ est vide, le formulaire N'ENVOIE RIEN et l'affiche clairement.
   *
   * Option recommandée (sans serveur) : Formspree
   *   1. Créer un compte sur https://formspree.io avec l'adresse courriel professionnelle.
   *   2. Créer un formulaire et copier son adresse, ex. "https://formspree.io/f/abcdwxyz".
   *   3. La coller ci-dessous, entre les guillemets.
   * Le champ antispam caché s'appelle « _gotcha » (reconnu par Formspree).
   */
  formEndpoint: "https://formspree.io/f/xjywddrp",

  // Délai minimal (en secondes) avant qu'un envoi soit accepté — bloque les robots trop rapides.
  minFillSeconds: 3
};
