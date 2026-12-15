# Ma cuisine

Une appli de recettes et de liste de courses qui fonctionne sans Claude, sans compte et hors ligne, avec un assistant IA intégré : « Chef ».

## Mettre en ligne avec GitHub Pages

1. Crée un dépôt public sur GitHub, par exemple `ma-cuisine`.
2. Mets tous les fichiers de ce dossier à la racine du dépôt (Add file → Upload files).
3. Va dans Settings → Pages. Choisis « Deploy from a branch », la branche `main` et le dossier `/ (root)`, puis Save.
4. Une à deux minutes plus tard, l'appli est en ligne à l'adresse `https://<ton-pseudo>.github.io/ma-cuisine/`.

## L'installer sur ton téléphone

- **iPhone (Safari)** : ouvre l'adresse, touche Partager, puis « Sur l'écran d'accueil ».
- **Android (Chrome)** : ouvre l'adresse, touche le menu ⋮, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».

Une fois que tu l'as ouverte une première fois, l'appli marche même sans réseau.

## L'assistant Chef (onglet Chef)

Chef discute avec toi et agit dans l'appli : il propose des recettes avec ton frigo, prépare un menu, ajoute ou retire des recettes et des articles de ta liste de courses, met à jour ton frigo et peut créer de nouvelles recettes (elles vont dans « Mes recettes »). Il ne touche à ta liste ou à ton frigo que si tu le lui demandes.

Deux moteurs au choix (boutons au-dessus de la zone de message) :

- **Téléphone** : l'IA tourne dans ton téléphone. Gratuite, sans aucune limite, marche hors ligne. Dans Réglages de l'IA, choisis le modèle puis « Télécharger et activer » (environ 1,6 Go ou 2,5 Go, une seule fois, de préférence en Wi-Fi). Il faut un iPhone sous iOS 26 ou plus, ou un Android récent avec Chrome à jour. Au premier message de chaque session, le démarrage prend quelques secondes.
- **Gemini** : l'IA de Google, en ligne. Plus intelligente et rapide, gratuite avec une limite par jour. Crée une clé sur https://aistudio.google.com/apikey et colle-la dans Réglages de l'IA. La clé reste dans ton téléphone et n'est jamais dans le dépôt GitHub.

Si la limite Gemini du jour est atteinte et que l'IA du téléphone est déjà téléchargée, Chef passe tout seul sur l'IA du téléphone.

Le moteur du téléphone utilise la bibliothèque WebLLM, chargée depuis esm.run (jsDelivr) au premier usage, puis gardée en cache.

## Tes données

- Ton frigo, ta liste de courses, tes recettes et la conversation avec Chef restent dans le téléphone (stockage du navigateur). Avec le moteur Gemini, ta demande et l'état de ton frigo, de ta liste et de tes recettes sont envoyés à Google pour obtenir la réponse. Avec le moteur Téléphone, rien ne sort de ton téléphone.
- Pour les garder ou les passer sur un autre appareil : onglet Recettes → Sauvegarde → « Exporter mes données », puis « Importer » sur l'autre appareil.
- Si tu supprimes l'appli de l'écran d'accueil ou les données de Safari ou Chrome, la liste est effacée. Exporte-la avant.

## Modifier l'appli

- Les recettes intégrées sont dans `index.html`, dans le tableau `RAW`. Une recette s'écrit ainsi : `[nom, catégorie, minutes, personnes, 'ingrédients séparés par ;', [étapes]]`.
- Après une modification, change le nom du cache dans `sw.js` (`ma-cuisine-v2` → `ma-cuisine-v3`) pour que les téléphones récupèrent la nouvelle version.

- La consigne de Chef (son caractère et ses règles) est dans `index.html`, dans la constante `SYS`. Ses outils sont dans l'objet `TOOLS`.
