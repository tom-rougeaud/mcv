/* Notice d’installation (PDF A4) — appli et manuel « Maths et MCV · 1re ».
   Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). Usage : node notice/make-notice.js puis python3 notice/make-notice.py */
'use strict';
const fs = require('fs'), path = require('path');
const HERE = path.join(__dirname, '..');
const FONTS = fs.readFileSync(path.join(HERE, 'style', 'fonts.css'), 'utf8');
const QR = JSON.parse(fs.readFileSync(path.join(HERE, 'lib', 'qr.json'), 'utf8'));
const LVL = '#1F7A3A', TINT = '#E1F5E6', ACC = '#58C76D'; /* couleur unique du niveau : famille 609BBD, sans dégradé */
const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Notice d’installation · Maths et MCV · 1re</title><style>${FONTS}
@page{size:A4;margin:13mm 14mm 14mm}
*{box-sizing:border-box}
body{font-family:'Nunito Sans','Noto Color Emoji','DejaVu Sans',sans-serif;font-size:9.7pt;line-height:1.33;color:#1D2240;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,.k,.tag,th{font-family:'Outfit','Nunito Sans','Noto Color Emoji','DejaVu Sans',sans-serif}
.hd{display:grid;grid-template-columns:auto 1fr 34mm;gap:5mm;align-items:center;background:${LVL};color:#fff;border-radius:5mm;padding:5mm 6mm}
.sig{display:grid;place-items:center;width:17mm;height:17mm;border-radius:4.5mm;background:#fff;color:${LVL};font:800 28pt 'Outfit'}
.k{font-weight:800;font-size:8.6pt;letter-spacing:.08em;text-transform:uppercase;color:#FFE08A;margin:0}
h1{margin:.5mm 0 1mm;font-size:21pt;line-height:1.05;font-style:italic}
.hd p{margin:0}
.qr{background:#fff;border-radius:3mm;padding:1.6mm;text-align:center;color:${LVL};font:800 7pt 'Outfit'}.qr svg{width:100%;display:block}
h2{font-size:12pt;color:${LVL};margin:3.6mm 0 1.4mm;break-after:avoid;display:flex;align-items:center;gap:2mm}
h2 b{display:inline-grid;place-items:center;width:7mm;height:7mm;border-radius:50%;background:${LVL};color:#fff;font-size:10pt}
.box{border:1.6px solid #CBD9E4;border-radius:4mm;padding:2.2mm 3.6mm;background:#fff;break-inside:avoid}
.box.y{background:${TINT};border-color:${ACC}}.box.g{background:#EEF6F0;border-color:#BBD8C3}.box.r{background:#FBEFEE;border-color:#E3B8B3}
p{margin:1mm 0}ul{margin:1mm 0;padding-left:5mm}li{margin:.6mm 0}
code{font-family:'DejaVu Sans Mono',monospace;font-size:8.8pt;background:#EEF3F8;border-radius:1mm;padding:0 1mm}
.two{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
table{width:100%;border-collapse:collapse;font-size:9.4pt}th,td{border:1px solid #CBD9E4;padding:.9mm 2mm;text-align:left;vertical-align:top}th{background:${TINT};font-size:8.8pt}
.tag{display:inline-block;font-weight:800;font-size:8pt;border-radius:99px;padding:.2mm 2.4mm;color:#fff;background:#1E7F45}.tag.no{background:#C2332A}.tag.mid{background:#B05200}
.small{font-size:8.8pt;color:#545B7A}
.pb{break-before:page}
</style></head><body>
<div class="hd"><span class="sig">Σ</span><div><p class="k">Notice d’installation · novembre 2026</p><h1>Maths et MCV · 1re</h1><p>L’appli en ligne et le manuel PDF de mathématiques pour la 1re Bac Pro, métiers de la relation client (commerce, vente, accueil).</p></div><div class="qr">${QR.home.svg}Ouvrir l’appli</div></div>

<h2><b>1</b>Ce qui est en ligne</h2>
<div class="box"><table><tr><th style="width:30%">Élément</th><th>Adresse</th></tr>
<tr><td>📱 L’appli (8 chapitres)</td><td><code>https://tom-rougeaud.github.io/mcv/1ere/</code></td></tr>
<tr><td>📘 Le manuel élève (PDF, 128 pages)</td><td><code>…/mcv/1ere/pdf/maths-et-mcv-1re.pdf</code><br><span class="small">Le bouton « Le manuel PDF » de l’appli y renvoie.</span></td></tr>
<tr><td>📄 Un chapitre en PDF</td><td><code>…/2de/pdf/chapitres/maths-et-mcv-1re-chapitre-1.pdf</code> à <code>-8.pdf</code></td></tr>
<tr><td>🎓 Les trois devoirs bilan (PDF)</td><td><code>…/2de/pdf/chapitres/maths-et-mcv-1re-devoirs-bilan.pdf</code> (sujets élèves, sans corrigé)</td></tr>
<tr><td>🧭 Un chapitre de l’appli</td><td><code>…/mcv/1ere/#/c1</code> à <code>#/c8</code> : adresses des QR codes imprimés dans le manuel.</td></tr></table></div>

<h2><b>2</b>Les fichiers déposés sur GitHub</h2>
<div class="box"><p>Dépôt <code>tom-rougeaud/mcv</code>, branche <code>main</code>, dossier <code>2de/</code> (remplace l’ancienne version) :</p>
<ul><li><code>2de/index.html</code> : l’appli complète, en un seul fichier (environ 1,6 Mo). Polices, formules, styles, contenus et scripts sont embarqués : ni CDN, ni police Google, ni traceur.</li>
<li><code>2de/manifest.webmanifest</code>, <code>2de/sw.js</code>, <code>2de/icon-*.png</code>, <code>2de/apple-touch-icon.png</code> : installation sur l’écran d’accueil.</li>
<li><code>2de/pdf/maths-et-mcv-1re.pdf</code> et <code>2de/pdf/chapitres/</code> : le manuel élève, entier puis par chapitre, et les devoirs bilan.</li>
<li><code>2de/sources/</code> : les sources de fabrication (manuel et appli). <b>La version professeur n’est pas publiée</b> : elle vous est remise à part.</li></ul>
<p><b>GitHub Pages est déjà actif sur ce dépôt</b> : rien à régler. Une mise à jour apparaît en ligne une à deux minutes après l’envoi.</p>
<p><b>Supabase : rien à changer.</b> L’appli n’utilise aucune base de données en ligne.</p></div>

<h2><b>3</b>Pour vos élèves</h2>
<div class="two"><div class="box y"><p><b>Ouvrir l’appli</b></p><ul><li>Scanner le QR code (en haut, page 2 du manuel ou en tête de chapitre), ou taper l’adresse.</li><li>Pas de compte, pas de mot de passe, pas de publicité.</li></ul>
<p><b>La mettre sur l’écran d’accueil</b></p><ul><li><b>iPhone</b> (Safari) : bouton Partager, puis « Sur l’écran d’accueil ».</li><li><b>Android</b> (Chrome) : bandeau « Installer l’appli », ou menu ⋮ puis « Ajouter à l’écran d’accueil ».</li><li><b>Ordinateur</b> (Chrome, Edge) : icône d’installation dans la barre d’adresse.</li></ul></div>
<div class="box y"><p><b>Sans connexion</b></p><ul><li>Une fois ouverte, l’appli fonctionne même si le réseau coupe.</li></ul>
<p><b>Mode professeur(e)</b></p><ul><li>Le bouton 👩‍🏫 de l’appli affiche les corrigés et l’annexe du manuel professeur.</li></ul>
<p><b>Les chiffres changent</b></p><ul><li>Dans l’appli, chaque essai tire de nouveaux nombres ; la rubrique « Données du manuel » redonne ceux du manuel imprimé, pour comparer avec les corrigés.</li></ul></div></div>

<h2><b>4</b>Ce que contient chaque chapitre (4 onglets)</h2>
<div class="box"><p>🚀 <b>Départ</b> : la situation de commerce, de vente ou d’accueil, puis dix automatismes sans calculatrice. 📘 <b>Notions</b> : chaque notion se découvre temps par temps, puis quatre petits calculs « Je m’entraîne » et des exercices contextualisés qui changent à chaque essai. 🧭 <b>Méthodes</b> : un exercice résolu pas à pas, puis le même à compléter. 🧩 <b>Problèmes</b> : du petit problème au problème de synthèse, avec la méthode d’un métier. En plus : <b>trois devoirs bilan sur 20 points</b> (1 heure), le glossaire visuel et « Ce que tu sais déjà » (le lien avec le collège).</p></div>

<h2><b>5</b>Données et confidentialité (RGPD)</h2>
<div class="box g"><ul><li>Aucune donnée personnelle n’est collectée : pas de compte, pas de cookie, pas de traceur, rien n’est chargé depuis un autre site.</li>
<li>La progression reste dans le navigateur de l’élève (stockage local), sous des clés commençant par <code>mcv1re.v1.</code>. Les boutons « Exporter », « Importer » et « Effacer » de la page « Mes données » la gèrent.</li>
<li>Les fichiers publiés ne contiennent que votre nom et prénom (pied de page et « À propos ») : ni adresse électronique, ni téléphone, ni établissement, ni clé ou identifiant d’un service.</li></ul></div>

<h2><b>6</b>Ce qui a été vérifié, ce qui ne l’a pas été</h2>
<div class="box"><table><tr><th>Contrôle</th><th style="width:18%">État</th></tr>
<tr><td>Réponses calculées par le code, jamais écrites à la main : environ 1,76 million d’exercices tirés au hasard (visuels, mécaniques, automatismes) contrôlés, entrées équivalentes comprises ; aucune anomalie</td><td><span class="tag">OK</span></td></tr>
<tr><td>Relecture indépendante : les 54 gabarits de calcul mécanique des chapitres 5 à 8 (108 000 exercices) recalculés à part, à partir de l’énoncé affiché ; 0 écart</td><td><span class="tag">OK</span></td></tr>
<tr><td>Test automatique de l’appli : 8 chapitres × 4 onglets, largeur ordinateur (1 280 px) et téléphone (375 px) ; bonnes réponses acceptées, 3 devoirs bilan notés 20 / 20 ; aucune erreur, aucun défilement horizontal</td><td><span class="tag">OK</span></td></tr>
<tr><td>Mise en page du PDF : aucun débordement ni renvoi manquant ; version professeur : mêmes pages que l’élève (143 blocs et 47 blocs « Pour garder la forme » comparés)</td><td><span class="tag">OK</span></td></tr>
<tr><td>Faits actuels : taux de TVA (20 %, 10 %, 5,5 %) et programme (BOEN spécial n° 5 du 11 avril 2019), vérifiés sur sources officielles en novembre 2026</td><td><span class="tag">OK</span></td></tr>
<tr><td>Safari (iPhone, iPad), Firefox, vrais téléphones Android</td><td><span class="tag mid">non testé</span></td></tr>
<tr><td>Voix de lecture à voix haute selon les appareils</td><td><span class="tag mid">non testé</span></td></tr>
<tr><td>Impression sur une vraie imprimante (marges, couleurs)</td><td><span class="tag mid">non testé</span></td></tr>
<tr><td>Usage réel par des élèves (clarté des consignes, durée des devoirs bilan)</td><td><span class="tag mid">non testé</span></td></tr>
<tr><td>Longueur : 128 pages, au lieu des 170 environ annoncées au départ (les exercices complémentaires sont seulement dans l’appli)</td><td><span class="tag no">écart</span></td></tr>
<tr><td>Quelques pages se terminent par un bas de page blanc (d’un quart à un tiers de page, par exemple pages 37 et 43) quand l’exercice suivant ne tient pas</td><td><span class="tag mid">à juger</span></td></tr></table>
<p class="small">À faire de votre côté : ouvrir l’appli sur un iPhone et un téléphone Android, et imprimer quelques pages du manuel.</p></div>

<h2><b>7</b>Sources et licence</h2>
<div class="box"><p>Programme de mathématiques de la classe de seconde professionnelle (BOEN spécial n° 5 du 11 avril 2019). Taux de TVA : economie.gouv.fr, « Tout savoir sur la TVA », consulté en novembre 2026. Les enseignes, boutiques, prix, clients, enquêtes et tirages des exercices sont inventés, et signalés comme tels dans le manuel.</p>
<p>Tom Rougeaud · licence <b>CC BY-NC 4.0</b> · code écrit avec Claude (Anthropic).</p></div>
</body></html>`;
fs.writeFileSync(path.join(__dirname, 'notice.html'), html);
