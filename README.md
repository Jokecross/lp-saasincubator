# Page de vente — SaaS Incubator (Thomas)

La première version faite par le client (https://apercu-saas-a358d6a0.brestho.workers.dev,
copiée le 26/12/2026), gardée telle quelle pour le design et les textes, et branchée sur
notre système : le formulaire dépose un lead dans la base du CRM, un sales rappelle dans les
10 minutes, puis ouvre l'espace membre. Formation gratuite, outil IA (50 €) à la charge de l'élève.

```
index.html         la page du client (sortie Astro, une ligne) + nos ajouts au formulaire
merci.html         confirmation : « Garde ton téléphone à la main », appel dans les 10 minutes
avertissement.html avertissement sur les résultats (du client, inchangé)
reglages.js        tout ce qui reste à brancher (Supabase, pixel, WhatsApp)
page.js            suivi des sources, formulaire, envoi du lead
merci.js           pixel et lien WhatsApp de la page merci
page.css           styles de notre formulaire
_astro/ media/ logos/   styles, polices, images et vidéos du client (95 Mo)
```

Ce qui a changé par rapport à l'original (gardé dans `../sources-brutes/`) :
- le formulaire d'origine (7 étapes, simple aperçu, au milieu de la page) est remplacé par notre
  formulaire habituel, EN FENÊTRE : tous les boutons l'ouvrent par-dessus la page (croix, clic à côté
  ou Échap pour fermer). Un seul écran : prénom, nom, téléphone (indicatif + numéro, envoyé au format international), e-mail,
  « As-tu déjà 50 € pour le logiciel IA ? », case d'accord d'appel, champ leurre contre les robots ;
- bandeau « 5 places uniquement » + compte à rebours remplacé par « La formation ne restera pas offerte éternellement » ;
- boutons « Accéder dès maintenant » ; titre de la section « Accède à la formation gratuitement. » ;
- suivi `?ref=`, `?src=`, lien court `/nom` (Vercel) et UTM, gardés 30 jours ; `?test=1` marque le lead « test » ;
- VSL : la version finale reçue le 28/12 (`media/vsl-finale-01.mp4`), l'ancienne est dans `../sources-brutes/` ;
- page merci : « Merci beaucoup », appel dans les 10 minutes ; mentions légales : « demande d'accès » au lieu de « candidature ».
La version à 7 étapes est gardée dans `../sources-brutes/index-formulaire-7-etapes.html` (+ son page.js).

Le lead part avec `source = 'saas-incubator'`, `budget`, `pays` (déduit de l'indicatif), `consent_appel`.
Base : `../CRM/supabase/INSTALLATION.sql` (section O).

En local : `python3 -m http.server 8294 --bind 127.0.0.1`, puis http://127.0.0.1:8294
(les liens `/merci` et `/avertissement` sans `.html` ne marchent que sur Vercel).
