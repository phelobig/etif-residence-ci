# ETIF Résidence CI — Site web & vidéo mise à jour

## Contenu livré
- `index.html` — site vitrine responsive en français, structuré sur le modèle HomeVista : hero avec moteur de recherche (Réserver / Louer / Long séjour / Court séjour), Hébergements, À propos en 3 cartes, Services, Témoignages, Journal, CTA, Galerie, Localisation, Vidéo et Contact.
- `assets/css/style.css` — direction artistique haut de gamme (bleu nuit, or champagne, typographies Constantia / Manrope embarquée).
- Section **Localisation** avec carte Google Maps intégrée aux coordonnées 5.39271354675293, -3.968291759490967.
- `assets/js/script.js` — menu mobile, galerie avec lightbox, copie du numéro.
- `assets/logo.png` et `assets/logo-light.png` — logo fourni par le client, version claire pour les fonds sombres.
- `assets/img/` — photos fournies et images extraites des vidéos, dont `couple-cles.jpg` (couple souriant avec la clé de la résidence) utilisé dans le hero et la galerie.\n- Site en ligne : https://phelobig.github.io/etif-residence-ci/ (GitHub Pages, repo phelobig/etif-residence-ci).
- `assets/video/etif-residence-ci.mp4` — vidéo de présentation **avec le nouveau numéro**.
- `video-Modifiee-nouveau-contact.mp4` — copie de la vidéo corrigée, à la racine pour un accès rapide.

## Nouveau contact
**+225 07 02 27 66 74** (appels & WhatsApp)

- Lien WhatsApp utilisé : `https://wa.me/2250702276674`
- Lien téléphone : `tel:+2250702276674`

## Vidéo
L'ancien numéro `+225 0152620699` qui apparaissait en bas de chaque image a été retiré puis remplacé par le nouveau. La voix off ne mentionnait aucun numéro : aucun ré-enregistrement audio n'était nécessaire.

Les autres vidéos transmises ne contenaient pas de numéro affiché ; elles n'ont donc pas été modifiées.

## Pour modifier le numéro plus tard
Remplacer les occurrences de `0702276674` dans `index.html` et `contact.txt` utilisé lors du rendu de la vidéo.

## Ouverture
Ouvrir `index.html` dans un navigateur, ou servir le dossier avec un serveur statique :
```powershell
python -m http.server 8000
```
 puis `http://localhost:8000`.
