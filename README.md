# GMS Automobiles — Version 4

Site vitrine statique responsive. Pages : accueil, catalogue, fiche véhicule, reprise, contact, mentions légales et politique de confidentialité.

## Prévisualiser sur Mac
Depuis le dossier décompressé, ouvrez Terminal et exécutez :

```bash
cd ~/Downloads/GMS-Automobiles-v4
python3 -m http.server 8000
```

Puis ouvrez http://localhost:8000. Arrêt : Ctrl+C.

## Modifier le catalogue
Modifiez `data/vehicules.json`. Chaque annonce comporte notamment `id`, `marque`, `modele`, `annee`, `kilometrage`, `motorisation`, `carburant`, `boite`, `prix`, `couleur`, `statut`, `image` et `description`. Ajoutez les photos dans `assets/vehicules/` et adaptez les chemins `image` / `images`.

## À vérifier avant publication
- Les annonces et caractéristiques de démonstration sont fictives, sauf les éléments Opel Mokka communiqués (2013, 68 000 km, 1.7 CDTI diesel, 8 000 €).
- Les visuels sont illustratifs et ne représentent pas nécessairement les voitures réelles. Le visuel Peugeot 208 est une image générée ; les autres sont des illustrations vectorielles de remplacement.
- Remplacer le logo typographique provisoire par le fichier du logo officiel validé.
- Compléter les mentions légales : raison sociale, forme juridique, SIREN/SIRET, directeur de publication et hébergeur.
- Les formulaires utilisent `mailto:` : ils ouvrent l'application de messagerie du visiteur et ne transmettent pas les données directement depuis le site.
- Vérifier les informations, prix, disponibilités, garanties, mentions commerciales et conformité RGPD avant publication.
