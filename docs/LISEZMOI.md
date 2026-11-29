# Site ODUNE — mode d'emploi

Site statique (HTML/CSS/JS, aucun abonnement), hébergé gratuitement sur GitHub Pages.
Polices : EB Garamond (ODUNE, titres), Noto Kufi Arabic (أودون, arabe), Helvetica (slogan), Inter (textes). Couleurs : sable, lin, terracotta, encre, indigo (celles des visuels Instagram). Langues : anglais, français, arabe.

## 1. Mettre le site en ligne (gratuit, 2 minutes)
1. Renommer le dépôt pour avoir l'adresse `aude10.github.io/odune` : dépôt `odune-visuels` → **Settings** → **General** → *Repository name* : `odune` → **Rename**.
   Puis **Settings** → **Pages**.
2. *Source* : **Deploy from a branch** → branche **main**, dossier **/docs** → **Save**.
3. Après 1 à 2 minutes, le site est en ligne sur `https://aude10.github.io/odune/`.
4. (Optionnel, ~40 à 60 AED/an) Acheter un domaine, par ex. `odune.me`, puis l'indiquer dans *Settings → Pages → Custom domain*.

## 2. Modifier les produits
Tout se trouve dans **`docs/assets/js/products.js`** (modifiable directement sur github.com avec le crayon ✏️) :
- `price` : prix en AED, ou `null` tant qu'il n'est pas fixé (le site affiche « Prix bientôt disponible »)
- `status` : `"available"` (en stock), `"preorder"` (précommande) ou `"soldout"` (épuisé)
- `sizes` : chaque taille a son stock (`stock: 12`). Mettez `0` quand une taille est épuisée : elle est barrée automatiquement.
- `delivery`, `description` : textes en anglais (`en`), français (`fr`) et arabe (`ar`)
- `images` : noms des photos placées dans `docs/assets/img/` (format portrait 4:5). Tant que la liste est vide `[]`, le site affiche une carte couleur avec le logo.
- `whatsapp` (en haut du fichier) : numéro utilisé par le bouton « Commander sur WhatsApp » (actuellement +971 52 219 2859). Laissez `""` pour masquer le bouton.

Les textes des pages sont en anglais dans les fichiers `.html` ; le français et l'arabe sont dans `docs/assets/js/i18n.js`.

## 3. Comment les clients commandent (sans Stripe pour l'instant)
Sur la fiche produit, le client choisit sa taille puis :
- **Commander par e-mail** : un e-mail pré-rempli (pièce, taille, prix, nom, téléphone, adresse) s'ouvre vers odune.contact@gmail.com
- **Commander sur WhatsApp** : WhatsApp s'ouvre vers +971 52 219 2859 avec le message pré-rempli
- **Commander sur Instagram** : le message est copié et la messagerie @odune_me s'ouvre

Vous répondez avec les informations de paiement et la date de livraison, puis mettez à jour le stock dans `products.js`.

## 4. Plus tard : paiement en ligne avec Stripe
Quand le compte bancaire professionnel est ouvert : créer un compte Stripe (EAU), un *Payment Link* par pièce, et me demander de brancher les liens sur les boutons.
