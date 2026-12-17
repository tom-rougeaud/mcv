# Sources de « Maths et MCV · 1re » (manuel PDF + appli)

Ces fichiers fabriquent le manuel de mathématiques de première professionnelle (métiers de la relation client : commerce, vente, accueil), en version élève et version professeur, les PDF par chapitre, les fiches de révision, les trois devoirs bilan et l’appli publiée dans le dépôt.
Programme : mathématiques de la classe de première professionnelle (BO spécial n° 1 du 6 février 2020). Évaluation : trois devoirs bilan sur 20 (1 heure : 6 points d’automatismes sans calculatrice, 12 points de situations professionnelles avec calculatrice, 2 points de rédaction) ; pas d’évaluation par chapitre.
Tous les résultats sont calculés et contrôlés par programme (`chk`) : une erreur de calcul arrête la construction.
Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic) · licence CC BY-NC 4.0.

## Organisation
- `content/` : les 8 chapitres (`c1.js` … `c8.js`), le glossaire visuel (`gl_c1.js` …), les sujets type CCF par chapitre (`evals3.js`), les liens avec la seconde (`pont3.js`), les métiers (`metiers3.js`).
- `shared/` : `train.js` (moteur des exercices), `t1.js` … `t8.js` (exercices contextualisés communs au manuel et à l’appli), `mech.js` + `mechdefs.js` (petits calculs « Je m’entraîne »), `auto3.js` (automatismes et « Pour garder la forme »), `g1.js`, `pie.js`.
- `lib/` : scènes au trait, pagination A4 (`paginate.js`), `svgfit.js`, `stat2.js` (figures statistiques), couverture, QR codes (`qr.json`).
- `app/` : l’appli (`app3.js`, `app3.css`, `widgets.js`). `pwa/` : installation sur l’écran d’accueil. `style/` : charte et polices embarquées. `notice/` : la notice d’installation.
- `tools/` : `verif2de.js` (contrôle par tirages au hasard), `oracle2de.js` (recalcul indépendant des calculs mécaniques des chapitres 5 à 8, à partir de l’énoncé affiché).

## Construire
Prérequis : Node.js 18 ou plus, Python 3 avec `playwright` et `pypdf`, un Chromium (`export CHROME_BIN=…`) ; `npm install` (KaTeX).

```
node tools/verif2de.js 3000            # exercices visuels, mécaniques et automatismes : tirages au hasard, 0 anomalie attendue
node tools/oracle2de.js                # recalcul indépendant des réponses mécaniques
python3 make3.py --eleve               # manuel élève + PDF par chapitre + devoirs bilan + glossaire → build/
python3 ref-extract.py && python3 make3.py --calque && python3 cmp-calque.py   # manuel professeur calqué sur les pages de l’élève
node build-app3.js ../index.html       # l’appli en un seul fichier (les PDF doivent déjà être dans ../pdf)
python3 pwa/make-pwa.py .. "Maths et MCV · 1re" "Maths MCV 1re" "#609BBD" "#1D2240" "#609BBD"   # manifeste, service worker, icônes
python3 test-app3.py "$PWD/../index.html"   # test de bout en bout (ordinateur et téléphone)
node notice/make-notice.js && python3 notice/make-notice.py   # notice d’installation
```

La version professeur n’est pas publiée.

## Déroulé identique au manuel (décembre 2026)
- `python3 make3.py --eleve` écrit aussi `content/pages3.json` : pour chaque chapitre, la liste ordonnée des éléments de chaque page du manuel (ouverture, automatismes, notion, exercice n° X, exercice résolu, problème, métier, « Je fais le point »). `build-app3.js` l’embarque ; l’appli ne contient donc **aucun numéro écrit à la main**.
- Dans l’appli : `#/cX` = sommaire des pages du chapitre ; `#/cX/pNN` = un écran par page du manuel, avec bandeau fixe « Page NN du manuel » ; `#/cX/bonus` = ce qui n’est pas dans le manuel (exercice résolu à compléter, simulateur, mots à connaître, rappels du collège). Les anciens liens (`/depart`, `/notions`, `/methodes`, `/problemes`) redirigent vers la bonne page.
- Chaque élément porte un encart « type de contenu » (ouverture, automatismes, leçon, calculs, exercice n° X, problème, méthode, métier, bilan, devoir bilan).
- Nombres : ceux du manuel par défaut (même graine FNV que `seedOf` de `gen3.js`) ; boutons « Ceux du manuel / Aléatoires » en haut de page (mode projection) et par exercice.
- Contrôles : `python3 test-app3.py "$PWD/../index.html"` (page par page) et `python3 test-manuel.py "$PWD/../index.html" ../pdf/maths-et-mcv-1re.pdf` (les nombres affichés se retrouvent dans le PDF, page par page ; 2 écarts connus = exposants lus « 122 » et « 92 » par pdftotext).

## Règle d’exactitude des réponses
Une valeur exacte n’est acceptée qu’exacte ; une valeur arrondie n’existe que si l’énoncé annonce l’arrondi, et n’est acceptée qu’à la demi-unité du rang demandé. Les réponses sont toujours calculées par le code, jamais écrites à la main.

Données réelles : taux de TVA (economie.gouv.fr, consulté en novembre 2026), sourcés dans le manuel. Les enseignes, boutiques, prix, clients et enquêtes des exercices sont inventés.
