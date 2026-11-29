# arthurdouillard.eu

Portfolio freelance d'Arthur Douillard, développeur Java / Spring Boot & Vue.

Vue 3, Vite, TypeScript strict, Vue Router, vue-i18n (FR par défaut, EN), Tailwind CSS v4,
pré-rendu statique avec vite-ssg. Pas de backend.

## Démarrer

Prérequis : Node.js 20.19 ou plus récent.

```bash
npm install
npm run dev          # serveur de développement
npm run build        # pré-rendu statique dans dist/ (+ sitemap.xml)
npm run serve        # sert dist/ comme Vercel (cleanUrls, / -> /fr, 404)
npm run test:routes  # vérifie les 16 pages FR/EN générées (balises SEO, liens internes)
npm run lint         # ESLint
npm run type-check   # vue-tsc
npm run format       # Prettier
```

## Organisation

```
src/
  config.ts            CONTACT_EMAIL, SHOW_RATE, tarif, liens, mentions légales
  styles/main.css      tokens du design system Portfolio traduits en @theme Tailwind
  i18n/                textes d'interface FR et EN (en.ts est typé sur fr.ts)
  content/             contenu structuré : études de cas, services, à propos
  router/pages.ts      slugs FR/EN de chaque page (routes, sélecteur de langue, sitemap)
  components/ui/       BaseButton, ArrowLink, BaseBadge, InfoPanel, ImagePlaceholder…
  pages/               une vue par page
  seo/                 JSON-LD (Person + ProfessionalService) et sitemap
scripts/               génération des images placeholder, serveur local, test des routes
```

- **Tarif** : `SHOW_RATE` dans `src/config.ts`. `true` affiche « TJM : 250 € », `false`
  affiche « Sur devis ».
- **E-mail** : une seule constante, `CONTACT_EMAIL`.
- **Design system** : « Portfolio » (Claude Design). Seuls ses neutres, son accent bleu et ses couleurs d'état existent dans Tailwind (la palette
  par défaut est retirée). Le design system ne prévoit que le mode clair.

## Statistiques (Umami)

Le script Umami n'est ajouté au HTML que si les deux variables sont définies au moment du
build (voir `.env.example`) :

- `VITE_UMAMI_URL` : URL complète du script, par exemple `https://stats.example.com/script.js`
- `VITE_UMAMI_WEBSITE_ID` : identifiant du site dans Umami

## Déploiement sur Vercel

1. Pousser le dépôt sur GitHub ou GitLab.
2. Sur <https://vercel.com/new>, importer le dépôt. Vercel lit `vercel.json` : commande
   `npm run build`, dossier `dist`, `cleanUrls`, redirection de `/` vers `/fr`, en-têtes de
   cache et de sécurité. `404.html` sert de page d'erreur.
3. Dans **Settings → Environment Variables**, ajouter `VITE_UMAMI_URL` et
   `VITE_UMAMI_WEBSITE_ID` (environnement Production), puis redéployer.
4. Chaque push sur la branche principale déclenche un déploiement de production ; les autres
   branches ont une URL de prévisualisation.

## Domaine arthurdouillard.eu

1. Dans Vercel, **Settings → Domains**, ajouter `arthurdouillard.eu` puis
   `www.arthurdouillard.eu`, et choisir de rediriger `www` vers le domaine nu.
2. Chez le registrar du domaine, créer les enregistrements DNS indiqués par Vercel. En
   général :
   - `A` pour `@` vers l'adresse IP affichée par Vercel (`76.76.21.21` au moment de l'écriture) ;
   - `CNAME` pour `www` vers la cible affichée par Vercel (par exemple `cname.vercel-dns.com`).

   Les valeurs exactes sont celles de l'écran **Domains** : elles priment sur cet exemple.
   Autre option : déléguer le domaine aux serveurs DNS de Vercel (`ns1.vercel-dns.com`,
   `ns2.vercel-dns.com`).

3. Attendre la propagation DNS (de quelques minutes à 48 h). Vercel émet ensuite
   automatiquement le certificat HTTPS (Let's Encrypt) et le renouvelle seul. HTTP est
   redirigé vers HTTPS.
4. Vérifier `https://arthurdouillard.eu/fr`, `https://arthurdouillard.eu/sitemap.xml`, puis
   déclarer le sitemap dans Google Search Console.

## Avant la mise en ligne

Voir [TODO.md](TODO.md) : photo, captures, accord client, image Open Graph, variables Umami,
vérification de l'adresse de l'hébergeur.
