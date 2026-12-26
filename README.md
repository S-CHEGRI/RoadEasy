# RoadEasy — Site de location de voitures (Sujet 7)

Projet de groupe réalisé dans le cadre du module **Développement Web (1A LIA — Semestre 1, 2026/2027)**.

## Membres du groupe
- Membre 1 : [Salah eddine Chegri]
- Membre 2 : [Yasser Asal]
- Membre 3 : [Marwa Bendahou]
- Membre 4 : [Reda Ghitou]

## Sujet choisi
**Sujet 7 : Site de location de voitures — RoadEasy**  
Slogan : *« Louez la voiture parfaite pour vos trajets. »*

## Organisation des fichiers
```text
RoadEasy/
├── index.html
├── pages/
│   ├── voitures.html
│   ├── voiture.html
│   ├── reservation.html
│   ├── apropos.html
│   └── contact.html
├── css/
│   └── style.css
├── js/
│   └── js.js
├── images/
└── README.md
```

## Fonctionnalités réalisées
- **HTML5 / CSS3** : 6 pages sémantiques, feuille de style externe commune (Flexbox, CSS Grid, cartes de même hauteur, filtre par catégorie en CSS pur, FAQ `<details>`/`<summary>`, design responsive tablette & téléphone).
- **JavaScript (`js/js.js`)** :
  - **C1** : Menu de navigation responsive (« burger »).
  - **C2** : Validation en temps réel des formulaires de réservation (date de fin > début, âge >= 21 ans, téléphone valide) et de contact.
  - **Comparateur** : Sélection de 2 voitures sur `voitures.html` pour afficher leurs caractéristiques côte à côte dans le tableau comparatif.
  - **C10** : Calcul en direct du prix de location (nombre de jours via `Date` × tarif/jour + options GPS / siège bébé / assurance, réduction automatique de 10 % dès 7 jours).


