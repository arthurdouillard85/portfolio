# Éléments à fournir avant la mise en ligne

- [ ] **Accord du client Le Temps d'un Jeu** pour publier l'étude de cas, le nom et le lien
      (voir `src/content/projects.ts`). Sans accord : retirer le projet de `PROJECTS`.
- [ ] **Photo** pour la page À propos : fichier webp (environ 600 × 750 px) dans
      `public/images/`, puis passer `src` et `alt` au `ImagePlaceholder` de
      `src/pages/AboutPage.vue`.
- [ ] **Captures d'écran** des projets (webp, environ 1200 × 750 px) : 3 pour Le Temps d'un Jeu,
      2 pour Spinach. Légendes dans `src/content/projects.ts` (`screenshots`) ; remplacer les
      placeholders dans `src/pages/CaseStudyPage.vue` en passant `src` et `alt`.
- [ ] **Image Open Graph** définitive (1200 × 630 px, PNG ou JPG) dans `public/og-image.png`.
      L'actuelle est un placeholder géométrique généré par `scripts/generate-images.mjs`.
- [ ] **Variables Umami** à définir dans Vercel : `VITE_UMAMI_URL` (URL complète du script,
      par exemple `https://stats.example.com/script.js`) et `VITE_UMAMI_WEBSITE_ID`. Sans elles,
      aucun script de statistiques n'est chargé.
- [ ] **Adresse de l'hébergeur** : vérifier sur <https://vercel.com/legal/privacy-policy> que
      l'adresse de Vercel Inc. (`src/config.ts`, `LEGAL.host`) est toujours
      « 440 N Barranca Avenue #4133, Covina, CA 91723, United States ».
