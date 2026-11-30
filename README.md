# Rosace CSV

Un générateur hors ligne pour les associations et les équipes qui souhaitent visualiser un profil de compétences. Importez les scores de votre propre grille, consultez les valeurs dans le tableau et exportez la rosace en PNG de 1000 × 1000 pixels.

## Essayer

1. Depuis GitHub, cliquez sur **Code → Download ZIP** et décompressez le dossier.
2. Ouvrez `index.html`. Un exemple fictif de six compétences apparaît immédiatement.
3. Importez un fichier ou modifiez le texte puis cliquez sur **Tracer la rosace**. Cliquez sur **Exporter en PNG** pour enregistrer l’image.

Le navigateur traite le CSV localement. Le site fonctionne sans compte, serveur, installation ou connexion Internet. Recharger la page restaure l’exemple.

## Préparer les données

Utilisez un fichier UTF-8 avec les colonnes `competence` et `score`, une compétence par ligne, et entre 3 et 24 libellés distincts. L’ordre des lignes détermine l’ordre des axes, en commençant en haut et en tournant dans le sens horaire. Les cinq anneaux correspondent aux scores 1 à 5. Zéro place le point au centre. Un score vide demande une correction.

```csv
competence;score
Animation;4
Organisation;3,5
Communication;5
```

La virgule et le point-virgule sont acceptés comme séparateurs. Entourez de guillemets doubles un champ contenant le séparateur. Le fichier [example.csv](example.csv) permet de tester l’import.

## Licence

[MIT](LICENSE).
