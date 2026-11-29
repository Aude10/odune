# Site ODUNE — mode d'emploi

Site statique (HTML/CSS/JS, aucun abonnement), hébergé gratuitement sur GitHub Pages.
Polices : Cormorant Garamond + Inter. Couleurs : sable, lin, terracotta, encre, indigo (celles des visuels Instagram).

## 1. Mettre le site en ligne (gratuit, 2 minutes)
1. Sur GitHub, dépôt `odune-visuels` → **Settings** → **Pages**.
2. *Source* : **Deploy from a branch** → branche **main**, dossier **/docs** → **Save**.
3. Après 1 à 2 minutes, le site est en ligne sur `https://aude10.github.io/odune-visuels/`.
4. (Optionnel, ~40 à 60 AED/an) Acheter un domaine, par ex. `odune.me`, puis l'indiquer dans *Settings → Pages → Custom domain*.

## 2. Modifier les produits
Tout se trouve dans **`docs/assets/js/products.js`** (modifiable directement sur github.com avec le crayon ✏️) :
- `name`, `price` (en AED), `sizes`, `colors`, `description`, `material`…
- `status` : `"preorder"` (précommande), `"available"` (en stock) ou `"soldout"` (épuisé)
- `shipDate` : date d'expédition annoncée pour les précommandes
- `edition` / `remaining` : taille de l'édition et pièces restantes (à mettre à jour à la main)
- `images` : noms des photos placées dans `docs/assets/img/` (format portrait 4:5 idéal)
- `paymentLink` : le lien Stripe de la pièce (voir ci-dessous)

Les textes marqués en jaune sur la page *Shipping & FAQ* sont à compléter (délais, prix de livraison, retours, infos légales).

## 3. Encaisser les paiements avec Stripe (aucun frais fixe, ~2,9 % + 1 AED par vente)
1. Créer un compte sur stripe.com (pays : Émirats arabes unis — il faut une licence commerciale et un compte bancaire pro aux EAU).
2. **Product catalog** → créer chaque pièce avec son prix en AED.
3. **Payment Links** → créer un lien par pièce. Cocher :
   - *Collect customers' addresses* → adresse de livraison, pays : EAU, Arabie saoudite, Qatar, Koweït, Bahreïn, Oman
   - *Collect phone number*
   - *Limit the number of payments* → la taille de l'édition (le lien se ferme tout seul quand c'est épuisé)
   - *Add custom field* → liste déroulante « Size » (sécurité en plus de la taille transmise par le site)
4. Copier le lien `https://buy.stripe.com/...` dans `paymentLink` de la pièce.

Tant que `paymentLink` est vide, le bouton devient **« Reserve my piece »** : le client vous écrit sur WhatsApp (si `whatsapp` est rempli), par e-mail (si `email` est rempli), sinon en message privé Instagram @odune_me avec la pièce et la taille déjà rédigées.
