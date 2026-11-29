# La Récré Ludique — site Web

Site statique (HTML, CSS, JavaScript), sans base de données ni CMS. Il se publie tel quel chez n'importe quel hébergeur : Netlify, Cloudflare Pages, GitHub Pages, ou un hébergement Web classique.

## Structure

```
index.html            Accueil
ateliers.html         Nos ateliers (déroulement, niveaux, tarifs, FAQ)
bienfaits.html        Les bienfaits du jeu
a-propos.html         À propos (avec un espace réservé pour la fondatrice)
reserver.html         Formulaire de réservation + territoires desservis
confidentialite.html  Politique de confidentialité (ébauche Loi 25, à valider)
assets/css/styles.css Couleurs, polices et mise en page (variables en haut du fichier)
assets/js/config.js   ⚙️ Adresse de réception du formulaire
assets/js/main.js     Menu mobile, animations, validation du formulaire
assets/img/           Logo, favicon et photos
robots.txt, sitemap.xml
```

Les textes se modifient directement dans les fichiers .html. L'en-tête et le pied de page sont répétés dans chaque page : une modification au menu doit donc être reproduite dans les 6 fichiers.

## Éléments à fournir avant la mise en ligne

| # | Élément | Où l'intégrer |
|---|---|---|
| 1 | **Logo** | Fait : `logo-header.png` (en-tête, sans slogan), `logo.png` (pied de page, complet), favicon et icône iPhone tirés du dé corail. Pour un rendu parfaitement net, demander le fichier vectoriel (SVG ou AI) au graphiste et remplacer les PNG. |
| 2 | **Coordonnées** | Fait : info@larecreludique.com est dans le pied de page et la politique. Ajouter un téléphone au même endroit si souhaité. |
| 3 | **Nom de domaine** | Fait : `https://www.larecreludique.com` est inscrit dans les 6 pages, `robots.txt` et `sitemap.xml`. |
| 4 | **Destination du formulaire** | Fait : relié à Formspree (`https://formspree.io/f/xjywddrp`), réception à info@larecreludique.com. Vérifier dans Formspree que l.adresse de réception est confirmée. |
| 5 | **Photographies** (5) : héros d'accueil, petits groupes, animation, table de jeux, fondatrice | Format WebP d'environ 1600 px de large, 200 à 300 Ko chacune. Chaque emplacement porte un commentaire `PHOTO` avec la balise `<img>` à décommenter. L'étiquette « Photo à venir » disparaît d'elle-même. |
| 6 | **Photo de la fondatrice** | Le texte est en place sur `a-propos.html` (à faire valider par Francesca). Il reste la photo : commentaire `PHOTO` dans le bloc `FONDATRICE`. |
| 7 | **Modalités de déplacement** | À préciser au besoin sur `ateliers.html` (section Tarification). Le texte actuel indique qu'elles sont confirmées au moment de la réservation. |
| 8 | **Renseignements juridiques** | `confidentialite.html` : nom et titre du responsable de la protection des renseignements personnels, son courriel, la durée de conservation et le fournisseur du formulaire. Faire valider le texte. Ajouter le NEQ dans le pied de page si on le souhaite. |

## Antispam

- Champ piège invisible `_gotcha` (reconnu par Formspree).
- Envoi refusé s'il survient moins de 3 secondes après l'ouverture de la page.
- Le filtre antispam de Formspree s'ajoute à ces protections. On peut activer reCAPTCHA dans Formspree si des pourriels passent quand même.

## Référencement

- Titre et description propres à chaque page, en français canadien.
- Données structurées : Organization (zones desservies), Service avec tarif horaire, et FAQPage.
- `sitemap.xml` à soumettre dans Google Search Console une fois le domaine actif.
- Recommandé après le lancement : créer une fiche Google Business Profile en mode « zone desservie » (Laval, Rive-Nord, Laurentides).

## Couleurs

La palette du site reprend celle du logo : charbon `#2F3433`, vert-bleu `#508383`, corail `#EB7C5C`, jaune `#FABF3B` (petites touches), ivoire `#F6F4EC`. Tout se change dans les variables en haut de `assets/css/styles.css`.

## Accessibilité

Contrastes AA (le vert-bleu foncé `#3C6B6B` sert au texte, celui du logo reste décoratif), navigation au clavier, lien d'évitement vers le contenu, étiquettes de formulaire, messages d'erreur annoncés aux lecteurs d'écran, respect du réglage « réduire les animations ».
