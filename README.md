# La table de la famille - PWA

## Publication sur GitHub Pages
1. Dans votre dépôt GitHub, choisissez **Add file > Upload files**.
2. Déposez les fichiers `index.html`, `style.css`, `recipes.js`, `app.js`, `manifest.json`, `sw.js` ainsi que le dossier `icons` et son contenu à la racine du dépôt.
3. Cliquez **Commit changes**.
4. Allez dans **Settings > Pages** et choisissez **Deploy from a branch**, branche **main**, dossier **/(root)**, puis **Save**.
5. Attendez la publication, puis ouvrez l'adresse indiquée par GitHub Pages.
6. Sur Android : Chrome > menu > Installer l'application. Sur iPhone : Safari > Partager > Sur l'écran d'accueil.

## Données personnelles
La version publiée contient un état initial vide. Elle ne contient **pas** les prénoms, goûts ou menus sauvegardés dans le fichier source. Chaque appareil conserve ses modifications dans son propre navigateur. Aucune synchronisation entre appareils n'est prévue dans cette version.
Pour récupérer les préférences et menus de l'ancienne version : ouvrez l'ancien HTML, cliquez **Enregistrer > Exporter les préférences (.json)**, puis dans la nouvelle application **Enregistrer > Importer des préférences**. Répétez l'import sur chaque appareil si nécessaire.

## Icônes
Trois variantes sont fournies dans `icons/proposition-1.png`, `proposition-2.png` et `proposition-3.png`. La proposition 1 est active. Pour en choisir une autre, remplacez les fichiers `icon-180.png`, `icon-192.png`, `icon-512.png` par des versions redimensionnées de la proposition retenue.

## Mise à jour
Le service worker met en cache les fichiers pour le mode hors ligne. Lors d'une nouvelle publication, changez la version `table-famille-pwa-v1` dans `sw.js` (v2, v3...) pour renouveler le cache. Le stockage local peut être effacé par le navigateur : faites régulièrement un export JSON de sauvegarde.

## Confidentialité
Le code publié sur GitHub Pages est public. Les données familiales saisies après installation restent sur l'appareil, pas dans GitHub. Ne publiez pas de sauvegardes JSON contenant des données personnelles dans le dépôt.
