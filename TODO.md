# Éléments à fournir avant la mise en ligne

- [ ] **Accord du client Le Temps d'un Jeu** pour publier l'étude de cas, le nom et le lien
      (voir `src/content/projects.ts`). Sans accord : retirer le projet de `PROJECTS`.
- [x] **Photo** pour la page À propos : `public/images/arthur-douillard.webp` (800 × 1000).
- [x] **Captures d'écran Le Temps d'un Jeu** : `public/images/projects/ltdj-*.webp` (1200 × 900).
      À retirer si le client refuse la publication.
- [ ] **Captures d'écran Spinach** (webp, 1200 × 900 px, 4:3) : 2 à placer dans
      `public/images/projects/`, puis ajouter `src` aux entrées `screenshots` de Spinach dans
      `src/content/projects.ts`.
- [ ] **Image Open Graph** définitive (1200 × 630 px, PNG ou JPG) dans `public/og-image.png`.
      L'actuelle est un placeholder géométrique généré par `scripts/generate-images.mjs`.
- [ ] **Variables Umami** à définir dans Vercel : `VITE_UMAMI_URL` (URL complète du script,
      par exemple `https://stats.example.com/script.js`) et `VITE_UMAMI_WEBSITE_ID`. Sans elles,
      aucun script de statistiques n'est chargé.
- [ ] **Adresse de l'hébergeur** : vérifier sur <https://vercel.com/legal/privacy-policy> que
      l'adresse de Vercel Inc. (`src/config.ts`, `LEGAL.host`) est toujours
      « 440 N Barranca Avenue #4133, Covina, CA 91723, United States ».
