/*
 * NIVEAU « GEOIMAGE MANAGER ET LA CHAÎNE COMPLÈTE DE TÉLÉDÉTECTION » pour les quatre parcours.
 * ------------------------------------------------------------------
 * Ajoute n12 (ArcMap), p13 (ArcGIS Pro), q14 (QGIS) et t10 (Python) et leurs
 * traductions (en, ar, ber). Même modèle que extraction.js : texte commun,
 * seuls le tableau des outils et une remarque changent selon le logiciel.
 * GeoImage Manager V60 est un logiciel commercial sur licence, sans documentation
 * publique : ses modules sont décrits d'après la plaquette de l'éditeur et la
 * chaîne est refaite avec des outils gratuits et des données FICTIVES.
 * Fichiers : fichiers/TP_GeoImage.zip, fichiers/py_12_chaine_teledetection.py
 * À charger après extraction.js, avant app.js.
 */
(function () {
  var OUTILS = {
    arcmap: {
      decouper: ["Clip (Raster)", "ArcToolbox > Data Management Tools > Raster > Raster Processing"],
      projeter: ["Project Raster", "ArcToolbox > Data Management Tools > Projections and Transformations > Raster"],
      mosaique: ["Mosaic To New Raster", "ArcToolbox > Data Management Tools > Raster > Raster Dataset"],
      composite: ["Composite Bands", "ArcToolbox > Data Management Tools > Raster > Raster Processing"],
      calcul: ["Raster Calculator : Float(\"B8\" - \"B4\") / Float(\"B8\" + \"B4\")", "ArcToolbox > Spatial Analyst Tools > Map Algebra"],
      filtre: ["Speckle function (Lee)", "Windows > Image Analysis > Processing > Add Function"],
      db: ["Raster Calculator : 10 * Log10(\"VV\")", "ArcToolbox > Spatial Analyst Tools > Map Algebra"],
      seuil: ["Con / Reclassify", "ArcToolbox > Spatial Analyst Tools > Conditional / Reclass"],
      stat: ["Cell Statistics (MEAN, STD)", "ArcToolbox > Spatial Analyst Tools > Local"],
      tendance: ["Raster Calculator: (−3·b1 − 2·b2 − b3 + b5 + 2·b6 + 3·b7) / 28", "ArcToolbox > Spatial Analyst Tools > Map Algebra"],
      changement: ["Raster Calculator (2025 − 2019) + Reclassify", "ArcToolbox > Spatial Analyst Tools"],
      surface: ["Tabulate Area", "ArcToolbox > Spatial Analyst Tools > Zonal"],
      automatiser: ["ModelBuilder / ArcPy", "Geoprocessing > ModelBuilder ; Geoprocessing > Python"]
    },
    pro: {
      decouper: ["Clip Raster", "Analysis > Tools > Data Management > Raster > Raster Processing"],
      projeter: ["Project Raster", "Analysis > Tools > Data Management > Projections and Transformations"],
      mosaique: ["Mosaic To New Raster", "Analysis > Tools > Data Management > Raster > Raster Dataset"],
      composite: ["Composite Bands", "Analysis > Tools > Data Management > Raster > Raster Processing"],
      calcul: ["Raster Calculator / Band Arithmetic (NDVI, SAVI, EVI…)", "Imagery > Raster Functions > Math"],
      filtre: ["Speckle function / Despeckle", "Imagery > Raster Functions ; Image Analyst > Synthetic Aperture Radar"],
      db: ["Raster Calculator : 10 * Log10(\"VV\")", "Analysis > Tools > Spatial Analyst > Map Algebra"],
      seuil: ["Con / Reclassify", "Analysis > Tools > Spatial Analyst > Conditional / Reclass"],
      stat: ["Cell Statistics (MEAN, STD)", "Analysis > Tools > Spatial Analyst > Local"],
      tendance: ["Raster Calculator (slope) / Generate Trend Raster", "Image Analyst > Multidimensional Analysis"],
      changement: ["Compute Change Raster / Change Detection Wizard", "Image Analyst > Change Detection ; Imagery > Change Detection"],
      surface: ["Tabulate Area", "Analysis > Tools > Spatial Analyst > Zonal"],
      automatiser: ["ModelBuilder / Python Notebook", "Analysis > ModelBuilder ; Insert > New Notebook"]
    },
    qgis: {
      decouper: ["Clip raster by mask layer", "Raster > Extraction"],
      projeter: ["Warp (reproject)", "Raster > Projections"],
      mosaique: ["Merge", "Raster > Miscellaneous"],
      composite: ["Build Virtual Raster (Place each input file into a separate band)", "Raster > Miscellaneous"],
      calcul: ["Raster Calculator", "Raster > Raster Calculator"],
      filtre: ["Despeckle (Orfeo ToolBox) / ESA SNAP: Speckle Filter > Lee", "Processing Toolbox > OTB > Image Filtering"],
      db: ["Raster Calculator : 10 * log10(\"S1@1\")", "Raster > Raster Calculator"],
      seuil: ["Raster Calculator (\"VV_dB@1\" < -18) / Reclassify by table", "Processing Toolbox > Raster analysis"],
      stat: ["Cell statistics (Mean, Standard deviation)", "Processing Toolbox > Raster analysis"],
      tendance: ["Raster Calculator: (−3·b1 − 2·b2 − b3 + b5 + 2·b6 + 3·b7) / 28", "Raster > Raster Calculator"],
      changement: ["Raster Calculator (2025 − 2019) + Reclassify by table", "Processing Toolbox > Raster analysis"],
      surface: ["Raster layer unique values report", "Processing Toolbox > Raster analysis"],
      automatiser: ["Graphical Modeler / PyQGIS", "Processing > Graphical Modeler ; Plugins > Python Console"]
    },
    python: {
      decouper: ["rasterio.mask.mask", "rasterio.mask"],
      projeter: ["rasterio.warp.reproject", "rasterio.warp"],
      mosaique: ["rasterio.merge.merge", "rasterio.merge"],
      composite: ["numpy.stack", "numpy"],
      calcul: ["nd(a, b) (py_12)", "numpy"],
      filtre: ["lee() (py_12)", "scipy.ndimage.uniform_filter"],
      db: ["10 * np.log10(vv)", "numpy"],
      seuil: ["vv_db < -18", "numpy"],
      stat: ["serie.mean(0), serie.std(0)", "numpy"],
      tendance: ["np.tensordot (least squares slope)", "numpy"],
      changement: ["diff = serie[-1] - serie[0] ; diff < -0.15", "numpy"],
      surface: ["mask.sum() * 0.04 (ha)", "numpy"],
      automatiser: ["py_12 + CSV", "csv, matplotlib"]
    }
  };

  var LOG = {
    arcmap: { cours: "COURS", id: "n12", numero: 12 },
    pro: { cours: "COURS_PRO", id: "p13", numero: 13 },
    qgis: { cours: "COURS_QGIS", id: "q14", numero: 14 },
    python: { cours: "COURS_PYTHON", id: "t10", numero: 10 }
  };

  var CODE = '<pre><code># Extrait de py_12_chaine_teledetection.py (partie C) : tendance et anomalie\n# d\'une série de NDVI d\'été 2019-2025 (7 bandes), pixel par pixel.\nwith rasterio.open(os.path.join(GI, "Series", "NDVI_ete_2019-2025.tif")) as s:\n    serie = s.read().astype("float32")          # (7, lignes, colonnes)\nans = np.arange(2019, 2026)\nx = ans - ans.mean()                             # -3, -2, -1, 0, 1, 2, 3\npente = np.tensordot(x, serie - serie.mean(0), axes=1) / (x ** 2).sum()\nref = serie[:-1]                                 # années 2019 à 2024\nz = (serie[-1] - ref.mean(0)) / np.maximum(ref.std(0), 0.01)\ndiff = serie[-1] - serie[0]\nprint("gain (ha) :", (diff > 0.15).sum() * 0.04, " perte (ha) :", (diff < -0.15).sum() * 0.04)</code></pre>';

  var TXT = {};

  /* ================================================================ FRANÇAIS */
  TXT.fr = {
    th: ["Étape", "Outil", "Où le trouver"],
    etapes: { decouper: "Découper sur la zone d'étude", projeter: "Reprojeter en UTM 30N", mosaique: "Mosaïquer plusieurs scènes", composite: "Assembler les bandes", calcul: "Calculer un indice (algèbre raster)", filtre: "Filtrer le chatoiement (speckle)", db: "Passer en décibels", seuil: "Seuiller (eau / non-eau)", stat: "Moyenne et écart-type de la série", tendance: "Tendance (pente par an)", changement: "Différence avant / après et classes gain / perte", surface: "Surfaces en hectares", automatiser: "Automatiser la chaîne" },
    remarque: {
      arcmap: '<div class="astuce">Dans ArcMap, un raster multibande s\'ouvre bande par bande : dans <b>Add Data</b>, double-cliquez sur <code>NDVI_ete_2019-2025.tif</code> pour voir <code>Band_1</code> (2019) à <code>Band_7</code> (2025). Spatial Analyst doit être activé (Customize > Extensions). Le script <code>py_12_chaine_teledetection.py</code> est en Python 3 : lancez-le dans l\'environnement conda <b>eniv</b>, puis ouvrez ses GeoTIFF dans ArcMap.</div>',
      pro: '<div class="astuce">ArcGIS Pro sait lire <code>NDVI_ete_2019-2025.tif</code> comme raster multidimensionnel si vous le construisez avec <b>Build Multidimensional Info</b> ou <b>Create Multidimensional Raster Layer</b> : <b>Generate Trend Raster</b> calcule alors la pente directement. Les outils SAR (Despeckle, Convert SAR Units) et Compute Change Raster demandent l\'extension <b>Image Analyst</b> ; sans elle, la formule de la pente dans Raster Calculator donne le même résultat.</div>',
      qgis: '<div class="astuce">Dans QGIS, chaque bande s\'appelle <code>NDVI_ete_2019-2025@1</code> à <code>@7</code> dans la calculatrice raster. Pour le radar réel, installez <b>ESA SNAP</b> (gratuit, step.esa.int) : la chaîne de la leçon 4 s\'y fait avec le Graph Builder. L\'extension <b>Semi-Automatic Classification Plugin</b> (SCP) ajoute la recherche d\'images Landsat/Sentinel, les indices et la classification.</div>',
      python: '<div class="astuce">Lancez <code>python py_12_chaine_teledetection.py</code> dans l\'environnement <b>eniv</b> après avoir décompressé <code>TP_Teledetection.zip</code> et <code>TP_GeoImage.zip</code> dans <code>C:\\ENIV</code>. Le script écrit dans <code>TP\\Sorties\\GeoImage</code> : <code>indices_2024.tif</code> (11 bandes), <code>crue_2025-01-20.tif</code>, <code>tendance_anomalie_2019-2025.tif</code>, <code>rapport_chaine.csv</code> et une figure.</div>'
    },
    niveau: { titre: "GeoImage Manager et la chaîne complète de télédétection", resume: "Comprendre ce que fait une plateforme intégrée de télédétection comme GeoImage Manager V60 (recherche d'images, prétraitement, indices, radar Sentinel-1, séries temporelles, IA, automatisation), puis refaire toute la chaîne sur le bassin fictif de l'oued Tamda avec des outils gratuits et votre logiciel." },
    l1: { titre: "GeoImage Manager V60 : les modules d'une plateforme intégrée",
      objectifs: ["Connaître les modules d'une plateforme intégrée de télédétection", "Associer chaque module à un outil gratuit équivalent", "Savoir ce qu'il faut vérifier avant d'acheter une licence", "Préparer les données du niveau"],
      corps: `<p><b>GeoImage Manager V60</b> se présente comme une « plateforme professionnelle d'observation de la Terre et de géo-intelligence » : un seul logiciel pour <b>chercher et télécharger</b> les images satellites, les <b>traiter</b>, les <b>analyser</b> et produire des cartes. C'est un logiciel <b>commercial</b>, diffusé sur licence et sur demande à l'éditeur ; nous n'avons trouvé aucune documentation publique. Les fonctions ci-dessous sont donc celles annoncées sur sa plaquette, à vérifier lors d'une démonstration.</p>
<table class="tab"><tr><th>Module annoncé</th><th>Ce qu'il fait</th><th>Équivalent gratuit</th></tr>
<tr><td><b>Satellite Data Discovery</b></td><td>Recherche et téléchargement Sentinel-1/2/3, Landsat 7/8/9, MODIS ; zone d'étude en KML/KMZ ; filtres par date et nuages</td><td>Copernicus Browser, USGS EarthExplorer, NASA Earthdata Search (niveau précédent)</td></tr>
<tr><td><b>Advanced Image Processing</b></td><td>Découpage, reprojection, mosaïque, algèbre raster, préparation des données</td><td>Votre logiciel SIG, GDAL</td></tr>
<tr><td><b>Spectral Analysis</b></td><td>NDVI, NDWI, MNDWI, NDMI, NDBI, SAVI, EVI, BSI, NDSI, GNDVI, MSAVI…</td><td>Calculatrice raster, extension SCP de QGIS (leçon 3)</td></tr>
<tr><td><b>SAR Processing (Sentinel-1)</b></td><td>Radar VV/VH, filtrage, cartes d'inondation, suivi des changements radar</td><td>ESA SNAP (leçon 4)</td></tr>
<tr><td><b>Time Series & Change Detection</b></td><td>Évolution dans le temps, tendances, anomalies, avant/après, gains et pertes en surface</td><td>Algèbre raster, Python, Google Earth Engine (leçon 5)</td></tr>
<tr><td><b>AI & Machine Learning</b></td><td>Occupation du sol, apprentissage automatique et profond, détection d'objets</td><td>K-means et Random Forest (parcours Python), extension SCP, Orfeo ToolBox</td></tr>
<tr><td><b>Automation & Intelligence</b></td><td>Chaînes de traitement, copilote IA, fusion de sources, points chauds</td><td>ModelBuilder, Graphical Modeler, scripts Python, niveau « Connecter l'IA avec le logiciel »</td></tr>
<tr><td><b>Enterprise Capabilities</b></td><td>Gestion de projets, serveur et SIG web, calcul distribué</td><td>GeoServer, QGIS Server, PostGIS</td></tr></table>
<p>L'intérêt d'une telle plateforme est de <b>tout enchaîner au même endroit</b> ; le savoir-faire reste le même que dans ce site : choisir la bonne image, la corriger, calculer les bons indices, interpréter les résultats. C'est ce que vous allez refaire dans les leçons 2 à 5.</p>
<div class="astuce"><b>Avant d'acheter une licence</b>, demandez une démonstration sur <b>votre</b> zone (Tlemcen) et vérifiez : les sources d'images réellement accessibles et leur coût, la langue de l'interface, les formats d'export (GeoTIFF, shapefile), la possibilité de travailler hors connexion, le système de coordonnées UTM 30N, et ce qui reste utilisable à la fin de la licence.</div>
<h3>Les données du niveau</h3>
<p>Décompressez <code>TP_Teledetection.zip</code> (parcours Python) et <code>TP_GeoImage.zip</code> dans <code>C:\\ENIV</code>. Toutes les données sont <b>fictives</b>, sur la même grille de 20 m en UTM 30N (bassin de l'oued Tamda) :</p>
<ul><li><code>Teledetection\\S2_2024-06-15_Tamda.tif</code> : image de type Sentinel-2, 6 bandes (B2, B3, B4, B8, B11, B12), réflectance × 10 000 ;</li>
<li><code>GeoImage\\Radar\\S1_2025-01-08_sec.tif</code> et <code>S1_2025-01-20_crue.tif</code> : images de type Sentinel-1, bandes VV et VH en sigma0 linéaire, avant et après une crue fictive ;</li>
<li><code>GeoImage\\Series\\NDVI_ete_2019-2025.tif</code> : NDVI d'été, une bande par année de 2019 à 2025.</li></ul>`,
      exercice: `<ol><li>Pour chacun des 8 modules, notez l'outil gratuit que vous utiliseriez et le niveau de ce site qui l'enseigne.</li><li>Rédigez 5 questions à poser à l'éditeur lors d'une démonstration.</li><li>Ouvrez les trois fichiers du dossier GeoImage et notez pour chacun : nombre de bandes, taille de cellule, système de coordonnées.</li></ol>` },
    l2: { titre: "Découverte et prétraitement multi-capteurs : Sentinel, Landsat, MODIS",
      objectifs: ["Choisir le capteur adapté à la question posée", "Trouver des images Landsat 8/9 et MODIS gratuites", "Convertir les valeurs en réflectance selon le capteur", "Découper, reprojeter et mosaïquer"],
      corps: `<table class="tab"><tr><th>Capteur</th><th>Résolution / revisite</th><th>Où le chercher</th><th>Valeur → réflectance</th></tr>
<tr><td><b>Sentinel-2</b> L2A</td><td>10–20 m, 5 jours</td><td>Copernicus Browser</td><td>(valeur − 1000) / 10 000 depuis 2022</td></tr>
<tr><td><b>Landsat 8 / 9</b> Collection 2 niveau 2</td><td>30 m, 16 jours chacun (8 jours à deux)</td><td>USGS EarthExplorer (earthexplorer.usgs.gov)</td><td>valeur × 0,0000275 − 0,2</td></tr>
<tr><td><b>Landsat 7</b></td><td>30 m, archive depuis 1999</td><td>USGS EarthExplorer</td><td>idem ; bandes noires (panne SLC) après mai 2003</td></tr>
<tr><td><b>MODIS</b> MOD13Q1 (NDVI)</td><td>250 m, synthèse de 16 jours, depuis 2000</td><td>NASA Earthdata Search, AppEEARS</td><td>NDVI = valeur × 0,0001</td></tr>
<tr><td><b>Sentinel-3</b> OLCI</td><td>300 m, chaque jour</td><td>Copernicus Browser</td><td>grandes régions, mer</td></tr>
<tr><td><b>Sentinel-1</b> GRD</td><td>10 m, 6 à 12 jours, radar</td><td>Copernicus Browser</td><td>calibration en sigma0 (leçon 4)</td></tr></table>
<p><b>Quel capteur choisir ?</b> Une parcelle ou un quartier : Sentinel-2. Un suivi sur 30 ou 40 ans (déforestation, extension urbaine) : Landsat. Toute la wilaya chaque semaine pendant 20 ans (sécheresse) : MODIS. Une crue sous les nuages : Sentinel-1.</p>
<h3>Landsat 8/9 sur EarthExplorer</h3>
<ol><li>Créez un compte gratuit, puis dans <b>Search Criteria</b> chargez <code>zone_tlemcen.kml</code> (bouton <b>Use Map</b> ou <b>KML/Shapefile Upload</b>) et choisissez les dates.</li>
<li><b>Data Sets</b> : <i>Landsat > Landsat Collection 2 Level-2 > Landsat 8-9 OLI/TIRS C2 L2</i>. <b>Additional Criteria</b> : couverture nuageuse inférieure à 10 %.</li>
<li>Notez le <b>chemin</b> et la <b>rangée</b> (grille WRS-2) écrits dans le nom du produit, par exemple <code>LC09_L2SP_<i>CCCRRR</i>_AAAAMMJJ_…</code> : ils resteront les mêmes pour toute votre série. Téléchargez les bandes <code>SR_B2</code> à <code>SR_B7</code>. En Landsat 8/9, le rouge est <b>B4</b>, le proche infrarouge <b>B5</b>, les infrarouges moyens <b>B6</b> et <b>B7</b>.</li></ol>
<p>Les images Landsat sont livrées en UTM zone 30 Nord (EPSG:32630) pour Tlemcen ; les produits MODIS sont en projection sinusoïdale et doivent être reprojetés.</p>`,
      exercice: `<ol><li>Pour chaque question, choisissez le capteur et justifiez : (a) surface brûlée d'un incendie de 50 ha ; (b) évolution de la ville de Tlemcen depuis 1990 ; (c) sécheresse de 2000 à 2025 sur toute la wilaya.</li><li>Une valeur Landsat L2 vaut 12 000 dans la bande 5 : calculez la réflectance.</li><li>Découpez l'image fictive de 2024 sur la commune de votre choix et vérifiez qu'elle reste en UTM 30N.</li></ol>` },
    l3: { titre: "Analyse spectrale : onze indices au-delà du NDVI",
      objectifs: ["Connaître la formule et l'usage de 11 indices", "Adapter les numéros de bandes selon le capteur", "Calculer les indices sur l'image fictive", "Choisir l'indice adapté à chaque question"],
      corps: `<p>Un indice combine deux ou trois bandes pour faire ressortir un phénomène. Avec les bandes de l'image fictive (B2 bleu, B3 vert, B4 rouge, B8 proche infrarouge, B11 et B12 infrarouge moyen), en réflectance :</p>
<table class="tab"><tr><th>Indice</th><th>Formule (Sentinel-2)</th><th>Fait ressortir</th></tr>
<tr><td><b>NDVI</b></td><td>(B8 − B4) / (B8 + B4)</td><td>Végétation verte</td></tr>
<tr><td><b>GNDVI</b></td><td>(B8 − B3) / (B8 + B3)</td><td>Chlorophylle, cultures denses</td></tr>
<tr><td><b>SAVI</b></td><td>1,5 × (B8 − B4) / (B8 + B4 + 0,5)</td><td>Végétation clairsemée (steppe, parcours)</td></tr>
<tr><td><b>MSAVI</b></td><td>(2·B8 + 1 − √((2·B8 + 1)² − 8·(B8 − B4))) / 2</td><td>Idem sans choisir L</td></tr>
<tr><td><b>EVI</b></td><td>2,5 × (B8 − B4) / (B8 + 6·B4 − 7,5·B2 + 1)</td><td>Forêts denses (ne sature pas)</td></tr>
<tr><td><b>NDWI</b></td><td>(B3 − B8) / (B3 + B8)</td><td>Eau libre</td></tr>
<tr><td><b>MNDWI</b></td><td>(B3 − B11) / (B3 + B11)</td><td>Eau, en séparant mieux le bâti</td></tr>
<tr><td><b>NDSI</b></td><td>(B3 − B11) / (B3 + B11)</td><td>Neige (même formule que MNDWI ; > 0,4)</td></tr>
<tr><td><b>NDMI</b></td><td>(B8 − B11) / (B8 + B11)</td><td>Humidité de la végétation, stress hydrique</td></tr>
<tr><td><b>NDBI</b></td><td>(B11 − B8) / (B11 + B8)</td><td>Bâti et sols nus</td></tr>
<tr><td><b>BSI</b></td><td>((B11 + B4) − (B8 + B2)) / ((B11 + B4) + (B8 + B2))</td><td>Sols nus, érosion</td></tr>
<tr><td><b>NBR</b></td><td>(B8 − B12) / (B8 + B12)</td><td>Zones brûlées (dNBR = avant − après)</td></tr></table>
<p><b>Landsat 8/9</b> : remplacez B2, B3, B4, B8, B11, B12 par B2, B3, B4, <b>B5</b>, <b>B6</b>, <b>B7</b>. Les formules EVI, SAVI et MSAVI demandent la <b>réflectance</b> (0 à 1), pas les valeurs brutes : divisez d'abord par 10 000.</p>
<div class="astuce">Dans une calculatrice raster, convertissez en nombres décimaux avant de diviser, sinon la division de deux entiers peut donner 0 (ArcMap : <code>Float()</code>).</div>`,
      exercice: `<ol><li>Calculez NDVI, SAVI, MNDWI, NDBI et BSI sur <code>S2_2024-06-15_Tamda.tif</code> (divisez d'abord les bandes par 10 000).</li><li>Comparez NDVI et EVI sur la forêt du nord : lequel distingue le mieux les zones très denses ?</li><li>Comparez NDWI et MNDWI sur la retenue et sur la ville : lequel confond le moins l'eau et le bâti ?</li><li>Calculez le NBR en 2024 et en 2025 puis le dNBR de l'incendie fictif.</li></ol>` },
    l4: { titre: "Radar Sentinel-1 : cartographier une crue",
      objectifs: ["Comprendre ce que mesure le radar (VV, VH, sigma0)", "Connaître la chaîne de prétraitement de SNAP", "Filtrer le chatoiement et passer en décibels", "Seuiller l'eau et calculer la surface inondée"],
      corps: `<p>Le radar de Sentinel-1 envoie lui-même son signal : il voit <b>de jour comme de nuit et à travers les nuages</b>, ce qui est précieux pendant une crue. Il mesure la part du signal renvoyée vers le satellite, le <b>coefficient de rétrodiffusion sigma0</b>, en polarisation <b>VV</b> (émis et reçu vertical) et <b>VH</b> (émis vertical, reçu horizontal).</p>
<table class="tab"><tr><th>Surface</th><th>VV (dB)</th><th>Pourquoi</th></tr>
<tr><td>Eau calme</td><td>−20 à −25 (très sombre)</td><td>Réflexion comme dans un miroir, loin du satellite</td></tr>
<tr><td>Sol nu, cultures</td><td>−16 à −10</td><td>Rugosité moyenne</td></tr>
<tr><td>Forêt</td><td>−10 à −7</td><td>Diffusion dans le feuillage (VH élevé)</td></tr>
<tr><td>Ville</td><td>−6 à 0 (très clair)</td><td>Double rebond sol–mur</td></tr></table>
<h3>Chaîne de prétraitement dans ESA SNAP (gratuit)</h3>
<ol><li><b>Apply Orbit File</b> : orbites précises.</li>
<li><b>Thermal Noise Removal</b> : retire le bruit thermique.</li>
<li><b>Calibration</b> : valeurs brutes → <b>sigma0</b>.</li>
<li><b>Speckle Filter</b> (Lee ou Refined Lee) : réduit le chatoiement, ce « sel et poivre » propre au radar.</li>
<li><b>Range Doppler Terrain Correction</b> : corrige le relief avec un MNT et projette en <b>UTM 30N</b>.</li>
<li><b>Linear to/from dB</b> : dB = 10 × log10(sigma0).</li></ol>
<p>Les images fictives du TP sont déjà calibrées et projetées : il reste à filtrer, convertir en dB et seuiller.</p>`,
      apres: `<h3>Démarche</h3>
<ol><li>Filtrez la bande VV des deux dates (fenêtre de 5 × 5 ou 7 × 7), puis convertissez en dB.</li>
<li>Regardez l'histogramme de l'image de crue : l'eau forme un pic à gauche. Placez le seuil dans le creux, ici environ <b>−18 dB</b> (la méthode d'Otsu le trouve automatiquement).</li>
<li>Eau le 8 janvier = <b>eau permanente</b> (retenue). Eau le 20 janvier mais pas le 8 = <b>surface inondée</b>.</li>
<li>Calculez la surface : nombre de pixels × 0,04 ha (pixel de 20 m).</li></ol>
<div class="astuce"><b>Limites :</b> la ville inondée et la forêt inondée peuvent devenir plus <b>claires</b> (double rebond) au lieu de sombres ; les ombres radar des versants raides et les routes lisses peuvent passer pour de l'eau. Croisez toujours avec le MNT (zones basses près de l'oued) et l'image optique.</div>`,
      exercice: `<ol><li>Affichez VV en dB des deux dates côte à côte (même étirement de −25 à 0 dB).</li><li>Comparez une zone filtrée et non filtrée : que devient la ville ? et la retenue ?</li><li>Cartographiez la surface inondée du 20 janvier 2025 et donnez-la en hectares.</li><li>Recommencez avec VH et un seuil d'environ −25 dB : la surface change-t-elle ?</li></ol>` },
    l5: { titre: "Séries temporelles, changements, IA et automatisation",
      objectifs: ["Calculer la tendance d'une série de NDVI", "Repérer une anomalie (score z)", "Mesurer les gains et pertes de végétation avant/après", "Automatiser toute la chaîne dans un modèle ou un script"],
      corps: `<p>Une seule image montre un état ; une <b>série</b> d'images montre une <b>évolution</b>. Le fichier <code>NDVI_ete_2019-2025.tif</code> contient le NDVI d'été de 7 années. Il cache une zone reboisée, une zone surpâturée, la sécheresse de 2022, l'incendie de juillet 2025 et une extension urbaine : à vous de les retrouver.</p>
<h3>1. Tendance</h3>
<p>La pente de la droite des moindres carrés donne le gain ou la perte de NDVI par an. Avec les années centrées (x = −3, −2, −1, 0, 1, 2, 3, somme des x² = 28), elle se calcule dans n'importe quelle calculatrice raster :</p>
<p><code>pente = (−3·b1 − 2·b2 − b3 + b5 + 2·b6 + 3·b7) / 28</code> (b1 = 2019 … b7 = 2025)</p>
<p>Pente > +0,02 par an : végétation qui s'installe ; pente < −0,02 : dégradation.</p>
<h3>2. Anomalie</h3>
<p>Score z de 2025 = (NDVI 2025 − moyenne 2019-2024) / écart-type 2019-2024. Un score inférieur à −3 signale un événement brutal (incendie, défrichement), là où la tendance signale un changement lent.</p>
<h3>3. Avant / après</h3>
<p>Différence = NDVI 2025 − NDVI 2019, puis trois classes : <b>perte</b> (< −0,15), <b>stable</b>, <b>gain</b> (> +0,15). Les surfaces en hectares de chaque classe, croisées avec les communes, donnent le tableau de bord demandé par les gestionnaires.</p>
<h3>4. IA et automatisation</h3>
<p>Les classifications par apprentissage automatique (K-means, Random Forest) sont traitées dans le parcours Python ; l'aide d'un assistant IA dans le logiciel, dans le niveau « Connecter l'IA avec le logiciel ». Pour automatiser, enchaînez toutes les étapes de ce niveau dans un <b>modèle</b> ou un <b>script</b> : il produit les mêmes résultats sur une nouvelle zone ou une nouvelle année sans un seul clic.</p>`,
      script: `<p>Le script <code>py_12_chaine_teledetection.py</code> (téléchargeable plus bas, aussi dans <code>TP_GeoImage.zip</code>) enchaîne les onze indices, la carte de crue radar, la tendance, l'anomalie et le bilan gain/perte, puis écrit un rapport CSV. Voici la partie série temporelle :</p>`,
      exercice: `<ol><li>Calculez la pente 2019-2025 et localisez la zone reboisée et la zone surpâturée.</li><li>Calculez la moyenne de chaque bande : quelle année se distingue et pourquoi ?</li><li>Cartographiez l'anomalie 2025 (score z) : quels deux événements ressortent ?</li><li>Classez la différence 2025 − 2019 en perte / stable / gain et donnez les surfaces en hectares.</li><li>Construisez un modèle (ou lancez <code>py_12</code>) qui refait toute la chaîne et comparez les chiffres avec les vôtres.</li></ol>` },
    quiz: [
      { question: "Quel module d'une plateforme comme GeoImage Manager remplace ESA SNAP ?", choix: ["Spectral Analysis", "SAR Processing (Sentinel-1)", "Satellite Data Discovery", "Enterprise Capabilities"], explication: "SNAP est le logiciel gratuit de l'ESA pour le radar Sentinel-1 : calibration, filtrage, correction de terrain." },
      { question: "Pour suivre l'extension de Tlemcen depuis 1990, on choisit :", choix: ["Sentinel-2", "Landsat", "Sentinel-1", "SAS Planet"], explication: "L'archive Landsat remonte à 1972 (30 m depuis 1982) ; Sentinel-2 n'existe que depuis 2015." },
      { question: "Une valeur Landsat Collection 2 niveau 2 de 10 000 correspond à une réflectance de :", choix: ["0,075", "1,0", "0,1", "0,275"], explication: "10 000 × 0,0000275 − 0,2 = 0,075." },
      { question: "Quel indice sépare le mieux l'eau du bâti ?", choix: ["NDVI", "NDBI", "MNDWI", "SAVI"], explication: "Le MNDWI (vert et infrarouge moyen) donne des valeurs négatives au bâti, alors que le NDWI le confond parfois avec l'eau." },
      { question: "Sur une image radar VV, une eau calme apparaît :", choix: ["Très claire", "Très sombre", "Rouge", "Identique au sol nu"], explication: "L'eau calme réfléchit le signal loin du satellite : environ −20 à −25 dB." },
      { question: "Le filtre de Lee sert à :", choix: ["Corriger l'atmosphère", "Réduire le chatoiement (speckle)", "Passer en décibels", "Reprojeter l'image"], explication: "Le chatoiement donne un aspect « sel et poivre » au radar ; le filtre de Lee le lisse en gardant les contours." },
      { question: "Un pixel a une pente de NDVI de −0,03 par an et un score z de 2025 proche de 0. Il s'agit plutôt :", choix: ["D'un incendie en 2025", "D'une dégradation lente", "D'une zone reboisée", "D'une crue"], explication: "Pente négative régulière sans rupture en 2025 : dégradation progressive (surpâturage)." }
    ]
  };

  /* ================================================================ ENGLISH */
  TXT.en = {
    th: ["Step", "Tool", "Where to find it"],
    etapes: { decouper: "Clip to the study area", projeter: "Reproject to UTM 30N", mosaique: "Mosaic several scenes", composite: "Stack the bands", calcul: "Compute an index (raster algebra)", filtre: "Filter the speckle", db: "Convert to decibels", seuil: "Threshold (water / non-water)", stat: "Mean and standard deviation of the series", tendance: "Trend (slope per year)", changement: "Before / after difference and gain / loss classes", surface: "Areas in hectares", automatiser: "Automate the workflow" },
    remarque: {
      arcmap: '<div class="astuce">In ArcMap a multiband raster opens band by band: in <b>Add Data</b>, double-click <code>NDVI_ete_2019-2025.tif</code> to see <code>Band_1</code> (2019) to <code>Band_7</code> (2025). Spatial Analyst must be enabled (Customize > Extensions). The <code>py_12_chaine_teledetection.py</code> script is Python 3: run it in the <b>eniv</b> conda environment, then open its GeoTIFFs in ArcMap.</div>',
      pro: '<div class="astuce">ArcGIS Pro can read <code>NDVI_ete_2019-2025.tif</code> as a multidimensional raster if you build it with <b>Build Multidimensional Info</b> or <b>Create Multidimensional Raster Layer</b>: <b>Generate Trend Raster</b> then computes the slope directly. The SAR tools (Despeckle, Convert SAR Units) and Compute Change Raster require the <b>Image Analyst</b> extension; without it, the slope formula in Raster Calculator gives the same result.</div>',
      qgis: '<div class="astuce">In QGIS each band is called <code>NDVI_ete_2019-2025@1</code> to <code>@7</code> in the raster calculator. For real radar data, install <b>ESA SNAP</b> (free, step.esa.int): the lesson 4 workflow is done there with the Graph Builder. The <b>Semi-Automatic Classification Plugin</b> (SCP) adds Landsat/Sentinel image search, indices and classification.</div>',
      python: '<div class="astuce">Run <code>python py_12_chaine_teledetection.py</code> in the <b>eniv</b> environment after unzipping <code>TP_Teledetection.zip</code> and <code>TP_GeoImage.zip</code> into <code>C:\\ENIV</code>. The script writes to <code>TP\\Sorties\\GeoImage</code>: <code>indices_2024.tif</code> (11 bands), <code>crue_2025-01-20.tif</code>, <code>tendance_anomalie_2019-2025.tif</code>, <code>rapport_chaine.csv</code> and a figure.</div>'
    },
    niveau: { titre: "GeoImage Manager and the complete remote sensing workflow", resume: "Understand what an integrated remote sensing platform such as GeoImage Manager V60 does (image search, preprocessing, indices, Sentinel-1 radar, time series, AI, automation), then rebuild the whole workflow on the fictional Oued Tamda basin with free tools and your own software." },
    l1: { titre: "GeoImage Manager V60: the modules of an integrated platform",
      objectifs: ["Know the modules of an integrated remote sensing platform", "Match each module with an equivalent free tool", "Know what to check before buying a licence", "Prepare the data for this level"],
      corps: `<p><b>GeoImage Manager V60</b> presents itself as a "professional Earth observation and geointelligence platform": one piece of software to <b>search and download</b> satellite images, <b>process</b> them, <b>analyse</b> them and produce maps. It is <b>commercial</b> software, licensed on request from the publisher; we found no public documentation. The functions below are therefore those advertised on its brochure, to be checked during a demonstration.</p>
<table class="tab"><tr><th>Advertised module</th><th>What it does</th><th>Free equivalent</th></tr>
<tr><td><b>Satellite Data Discovery</b></td><td>Search and download Sentinel-1/2/3, Landsat 7/8/9, MODIS; study area as KML/KMZ; date and cloud filters</td><td>Copernicus Browser, USGS EarthExplorer, NASA Earthdata Search (previous level)</td></tr>
<tr><td><b>Advanced Image Processing</b></td><td>Clipping, reprojection, mosaicking, raster algebra, data preparation</td><td>Your GIS software, GDAL</td></tr>
<tr><td><b>Spectral Analysis</b></td><td>NDVI, NDWI, MNDWI, NDMI, NDBI, SAVI, EVI, BSI, NDSI, GNDVI, MSAVI…</td><td>Raster calculator, QGIS SCP plugin (lesson 3)</td></tr>
<tr><td><b>SAR Processing (Sentinel-1)</b></td><td>VV/VH radar, filtering, flood maps, radar change monitoring</td><td>ESA SNAP (lesson 4)</td></tr>
<tr><td><b>Time Series & Change Detection</b></td><td>Change over time, trends, anomalies, before/after, area gains and losses</td><td>Raster algebra, Python, Google Earth Engine (lesson 5)</td></tr>
<tr><td><b>AI & Machine Learning</b></td><td>Land cover, machine and deep learning, object detection</td><td>K-means and Random Forest (Python course), SCP plugin, Orfeo ToolBox</td></tr>
<tr><td><b>Automation & Intelligence</b></td><td>Processing chains, AI copilot, data fusion, hotspots</td><td>ModelBuilder, Graphical Modeler, Python scripts, level "Connect AI with the software"</td></tr>
<tr><td><b>Enterprise Capabilities</b></td><td>Project management, server and web GIS, distributed processing</td><td>GeoServer, QGIS Server, PostGIS</td></tr></table>
<p>The point of such a platform is to <b>chain everything in one place</b>; the know-how is the same as on this site: choose the right image, correct it, compute the right indices, interpret the results. That is what you will redo in lessons 2 to 5.</p>
<div class="astuce"><b>Before buying a licence</b>, ask for a demonstration on <b>your</b> area (Tlemcen) and check: which image sources are really available and at what cost, the interface language, export formats (GeoTIFF, shapefile), offline use, the UTM 30N coordinate system, and what remains usable when the licence ends.</div>
<h3>Data for this level</h3>
<p>Unzip <code>TP_Teledetection.zip</code> (Python course) and <code>TP_GeoImage.zip</code> into <code>C:\\ENIV</code>. All data are <b>fictional</b>, on the same 20 m grid in UTM 30N (Oued Tamda basin):</p>
<ul><li><code>Teledetection\\S2_2024-06-15_Tamda.tif</code>: Sentinel-2-like image, 6 bands (B2, B3, B4, B8, B11, B12), reflectance × 10,000;</li>
<li><code>GeoImage\\Radar\\S1_2025-01-08_sec.tif</code> and <code>S1_2025-01-20_crue.tif</code>: Sentinel-1-like images, VV and VH bands in linear sigma0, before and after a fictional flood;</li>
<li><code>GeoImage\\Series\\NDVI_ete_2019-2025.tif</code>: summer NDVI, one band per year from 2019 to 2025.</li></ul>`,
      exercice: `<ol><li>For each of the 8 modules, write down the free tool you would use and the level of this site that teaches it.</li><li>Write 5 questions to ask the publisher during a demonstration.</li><li>Open the three files in the GeoImage folder and note for each: number of bands, cell size, coordinate system.</li></ol>` },
    l2: { titre: "Multi-sensor discovery and preprocessing: Sentinel, Landsat, MODIS",
      objectifs: ["Choose the sensor suited to the question", "Find free Landsat 8/9 and MODIS images", "Convert values to reflectance for each sensor", "Clip, reproject and mosaic"],
      corps: `<table class="tab"><tr><th>Sensor</th><th>Resolution / revisit</th><th>Where to search</th><th>Value → reflectance</th></tr>
<tr><td><b>Sentinel-2</b> L2A</td><td>10–20 m, 5 days</td><td>Copernicus Browser</td><td>(value − 1000) / 10,000 since 2022</td></tr>
<tr><td><b>Landsat 8 / 9</b> Collection 2 Level 2</td><td>30 m, 16 days each (8 days together)</td><td>USGS EarthExplorer (earthexplorer.usgs.gov)</td><td>value × 0.0000275 − 0.2</td></tr>
<tr><td><b>Landsat 7</b></td><td>30 m, archive since 1999</td><td>USGS EarthExplorer</td><td>same; black stripes (SLC failure) after May 2003</td></tr>
<tr><td><b>MODIS</b> MOD13Q1 (NDVI)</td><td>250 m, 16-day composite, since 2000</td><td>NASA Earthdata Search, AppEEARS</td><td>NDVI = value × 0.0001</td></tr>
<tr><td><b>Sentinel-3</b> OLCI</td><td>300 m, daily</td><td>Copernicus Browser</td><td>large regions, sea</td></tr>
<tr><td><b>Sentinel-1</b> GRD</td><td>10 m, 6 to 12 days, radar</td><td>Copernicus Browser</td><td>calibration to sigma0 (lesson 4)</td></tr></table>
<p><b>Which sensor?</b> A plot or a neighbourhood: Sentinel-2. Monitoring over 30 or 40 years (deforestation, urban growth): Landsat. The whole wilaya every week for 20 years (drought): MODIS. A flood under clouds: Sentinel-1.</p>
<h3>Landsat 8/9 on EarthExplorer</h3>
<ol><li>Create a free account, then in <b>Search Criteria</b> load <code>zone_tlemcen.kml</code> (<b>Use Map</b> or <b>KML/Shapefile Upload</b>) and choose the dates.</li>
<li><b>Data Sets</b>: <i>Landsat > Landsat Collection 2 Level-2 > Landsat 8-9 OLI/TIRS C2 L2</i>. <b>Additional Criteria</b>: cloud cover below 10%.</li>
<li>Note the <b>path</b> and <b>row</b> (WRS-2 grid) written in the product name, for example <code>LC09_L2SP_<i>PPPRRR</i>_YYYYMMDD_…</code>: they stay the same for your whole series. Download bands <code>SR_B2</code> to <code>SR_B7</code>. In Landsat 8/9, red is <b>B4</b>, near infrared <b>B5</b>, shortwave infrared <b>B6</b> and <b>B7</b>.</li></ol>
<p>Landsat images of Tlemcen are delivered in UTM zone 30 North (EPSG:32630); MODIS products are in sinusoidal projection and must be reprojected.</p>`,
      exercice: `<ol><li>For each question, choose the sensor and justify: (a) burnt area of a 50 ha fire; (b) growth of the city of Tlemcen since 1990; (c) drought from 2000 to 2025 over the whole wilaya.</li><li>A Landsat L2 value is 12,000 in band 5: compute the reflectance.</li><li>Clip the fictional 2024 image to a municipality of your choice and check that it stays in UTM 30N.</li></ol>` },
    l3: { titre: "Spectral analysis: eleven indices beyond NDVI",
      objectifs: ["Know the formula and use of 11 indices", "Adapt band numbers to the sensor", "Compute the indices on the fictional image", "Choose the right index for each question"],
      corps: `<p>An index combines two or three bands to highlight a phenomenon. With the bands of the fictional image (B2 blue, B3 green, B4 red, B8 near infrared, B11 and B12 shortwave infrared), in reflectance:</p>
<table class="tab"><tr><th>Index</th><th>Formula (Sentinel-2)</th><th>Highlights</th></tr>
<tr><td><b>NDVI</b></td><td>(B8 − B4) / (B8 + B4)</td><td>Green vegetation</td></tr>
<tr><td><b>GNDVI</b></td><td>(B8 − B3) / (B8 + B3)</td><td>Chlorophyll, dense crops</td></tr>
<tr><td><b>SAVI</b></td><td>1.5 × (B8 − B4) / (B8 + B4 + 0.5)</td><td>Sparse vegetation (steppe, rangeland)</td></tr>
<tr><td><b>MSAVI</b></td><td>(2·B8 + 1 − √((2·B8 + 1)² − 8·(B8 − B4))) / 2</td><td>Same without choosing L</td></tr>
<tr><td><b>EVI</b></td><td>2.5 × (B8 − B4) / (B8 + 6·B4 − 7.5·B2 + 1)</td><td>Dense forests (does not saturate)</td></tr>
<tr><td><b>NDWI</b></td><td>(B3 − B8) / (B3 + B8)</td><td>Open water</td></tr>
<tr><td><b>MNDWI</b></td><td>(B3 − B11) / (B3 + B11)</td><td>Water, better separated from built-up areas</td></tr>
<tr><td><b>NDSI</b></td><td>(B3 − B11) / (B3 + B11)</td><td>Snow (same formula as MNDWI; > 0.4)</td></tr>
<tr><td><b>NDMI</b></td><td>(B8 − B11) / (B8 + B11)</td><td>Vegetation moisture, water stress</td></tr>
<tr><td><b>NDBI</b></td><td>(B11 − B8) / (B11 + B8)</td><td>Built-up areas and bare soil</td></tr>
<tr><td><b>BSI</b></td><td>((B11 + B4) − (B8 + B2)) / ((B11 + B4) + (B8 + B2))</td><td>Bare soil, erosion</td></tr>
<tr><td><b>NBR</b></td><td>(B8 − B12) / (B8 + B12)</td><td>Burnt areas (dNBR = before − after)</td></tr></table>
<p><b>Landsat 8/9</b>: replace B2, B3, B4, B8, B11, B12 with B2, B3, B4, <b>B5</b>, <b>B6</b>, <b>B7</b>. EVI, SAVI and MSAVI need <b>reflectance</b> (0 to 1), not raw values: divide by 10,000 first.</p>
<div class="astuce">In a raster calculator, convert to decimal numbers before dividing, otherwise dividing two integers may give 0 (ArcMap: <code>Float()</code>).</div>`,
      exercice: `<ol><li>Compute NDVI, SAVI, MNDWI, NDBI and BSI on <code>S2_2024-06-15_Tamda.tif</code> (divide the bands by 10,000 first).</li><li>Compare NDVI and EVI over the northern forest: which one best separates very dense areas?</li><li>Compare NDWI and MNDWI over the reservoir and the town: which one confuses water and buildings least?</li><li>Compute NBR in 2024 and 2025, then the dNBR of the fictional fire.</li></ol>` },
    l4: { titre: "Sentinel-1 radar: mapping a flood",
      objectifs: ["Understand what radar measures (VV, VH, sigma0)", "Know the SNAP preprocessing chain", "Filter speckle and convert to decibels", "Threshold water and compute the flooded area"],
      corps: `<p>The Sentinel-1 radar sends its own signal: it sees <b>by day and by night and through clouds</b>, which is precious during a flood. It measures the share of the signal sent back to the satellite, the <b>backscatter coefficient sigma0</b>, in <b>VV</b> (vertical sent and received) and <b>VH</b> (vertical sent, horizontal received) polarisation.</p>
<table class="tab"><tr><th>Surface</th><th>VV (dB)</th><th>Why</th></tr>
<tr><td>Calm water</td><td>−20 to −25 (very dark)</td><td>Mirror-like reflection, away from the satellite</td></tr>
<tr><td>Bare soil, crops</td><td>−16 to −10</td><td>Medium roughness</td></tr>
<tr><td>Forest</td><td>−10 to −7</td><td>Scattering in the foliage (high VH)</td></tr>
<tr><td>Town</td><td>−6 to 0 (very bright)</td><td>Ground–wall double bounce</td></tr></table>
<h3>Preprocessing chain in ESA SNAP (free)</h3>
<ol><li><b>Apply Orbit File</b>: precise orbits.</li>
<li><b>Thermal Noise Removal</b>: removes thermal noise.</li>
<li><b>Calibration</b>: raw values → <b>sigma0</b>.</li>
<li><b>Speckle Filter</b> (Lee or Refined Lee): reduces speckle, the "salt and pepper" typical of radar.</li>
<li><b>Range Doppler Terrain Correction</b>: corrects relief with a DEM and projects to <b>UTM 30N</b>.</li>
<li><b>Linear to/from dB</b>: dB = 10 × log10(sigma0).</li></ol>
<p>The fictional TP images are already calibrated and projected: you only need to filter, convert to dB and threshold.</p>`,
      apres: `<h3>Procedure</h3>
<ol><li>Filter the VV band of both dates (5 × 5 or 7 × 7 window), then convert to dB.</li>
<li>Look at the histogram of the flood image: water forms a peak on the left. Put the threshold in the trough, here about <b>−18 dB</b> (Otsu's method finds it automatically).</li>
<li>Water on 8 January = <b>permanent water</b> (reservoir). Water on 20 January but not on the 8th = <b>flooded area</b>.</li>
<li>Compute the area: number of pixels × 0.04 ha (20 m pixel).</li></ol>
<div class="astuce"><b>Limits:</b> flooded towns and flooded forests can become <b>brighter</b> (double bounce) instead of darker; radar shadows on steep slopes and smooth roads can look like water. Always cross-check with the DEM (low areas near the oued) and the optical image.</div>`,
      exercice: `<ol><li>Display VV in dB for both dates side by side (same stretch from −25 to 0 dB).</li><li>Compare a filtered and an unfiltered area: what happens to the town? and the reservoir?</li><li>Map the flooded area of 20 January 2025 and give it in hectares.</li><li>Repeat with VH and a threshold of about −25 dB: does the area change?</li></ol>` },
    l5: { titre: "Time series, change detection, AI and automation",
      objectifs: ["Compute the trend of an NDVI series", "Spot an anomaly (z-score)", "Measure before/after vegetation gains and losses", "Automate the whole workflow in a model or a script"],
      corps: `<p>A single image shows a state; a <b>series</b> of images shows a <b>change</b>. The file <code>NDVI_ete_2019-2025.tif</code> holds the summer NDVI of 7 years. It hides a reforested area, an overgrazed area, the 2022 drought, the July 2025 fire and an urban extension: find them.</p>
<h3>1. Trend</h3>
<p>The slope of the least-squares line gives the NDVI gain or loss per year. With centred years (x = −3, −2, −1, 0, 1, 2, 3, sum of x² = 28), it can be computed in any raster calculator:</p>
<p><code>slope = (−3·b1 − 2·b2 − b3 + b5 + 2·b6 + 3·b7) / 28</code> (b1 = 2019 … b7 = 2025)</p>
<p>Slope > +0.02 per year: vegetation establishing; slope < −0.02: degradation.</p>
<h3>2. Anomaly</h3>
<p>2025 z-score = (NDVI 2025 − mean 2019-2024) / standard deviation 2019-2024. A score below −3 flags a sudden event (fire, clearing), whereas the trend flags a slow change.</p>
<h3>3. Before / after</h3>
<p>Difference = NDVI 2025 − NDVI 2019, then three classes: <b>loss</b> (< −0.15), <b>stable</b>, <b>gain</b> (> +0.15). The areas in hectares of each class, crossed with the municipalities, give the dashboard that managers ask for.</p>
<h3>4. AI and automation</h3>
<p>Machine learning classifications (K-means, Random Forest) are covered in the Python course; help from an AI assistant inside the software in the level "Connect AI with the software". To automate, chain all the steps of this level in a <b>model</b> or a <b>script</b>: it produces the same results on a new area or a new year without a single click.</p>`,
      script: `<p>The <code>py_12_chaine_teledetection.py</code> script (download below, also in <code>TP_GeoImage.zip</code>) chains the eleven indices, the radar flood map, the trend, the anomaly and the gain/loss balance, then writes a CSV report. Here is the time-series part:</p>`,
      exercice: `<ol><li>Compute the 2019-2025 slope and locate the reforested and the overgrazed areas.</li><li>Compute the mean of each band: which year stands out and why?</li><li>Map the 2025 anomaly (z-score): which two events stand out?</li><li>Classify the 2025 − 2019 difference into loss / stable / gain and give the areas in hectares.</li><li>Build a model (or run <code>py_12</code>) that redoes the whole workflow and compare its figures with yours.</li></ol>` },
    quiz: [
      { question: "Which module of a platform like GeoImage Manager does ESA SNAP replace?", choix: ["Spectral Analysis", "SAR Processing (Sentinel-1)", "Satellite Data Discovery", "Enterprise Capabilities"], explication: "SNAP is ESA's free software for Sentinel-1 radar: calibration, filtering, terrain correction." },
      { question: "To monitor the growth of Tlemcen since 1990, you choose:", choix: ["Sentinel-2", "Landsat", "Sentinel-1", "SAS Planet"], explication: "The Landsat archive goes back to 1972 (30 m since 1982); Sentinel-2 only exists since 2015." },
      { question: "A Landsat Collection 2 Level 2 value of 10,000 corresponds to a reflectance of:", choix: ["0.075", "1.0", "0.1", "0.275"], explication: "10,000 × 0.0000275 − 0.2 = 0.075." },
      { question: "Which index best separates water from buildings?", choix: ["NDVI", "NDBI", "MNDWI", "SAVI"], explication: "MNDWI (green and shortwave infrared) gives negative values to buildings, while NDWI sometimes confuses them with water." },
      { question: "On a VV radar image, calm water appears:", choix: ["Very bright", "Very dark", "Red", "Identical to bare soil"], explication: "Calm water reflects the signal away from the satellite: about −20 to −25 dB." },
      { question: "The Lee filter is used to:", choix: ["Correct the atmosphere", "Reduce speckle", "Convert to decibels", "Reproject the image"], explication: "Speckle gives radar a 'salt and pepper' look; the Lee filter smooths it while keeping edges." },
      { question: "A pixel has an NDVI slope of −0.03 per year and a 2025 z-score close to 0. It is most likely:", choix: ["A fire in 2025", "Slow degradation", "A reforested area", "A flood"], explication: "A steady negative slope without a break in 2025: gradual degradation (overgrazing)." }
    ]
  };

  /* ================================================================ العربية */
  TXT.ar = {
    th: ["المرحلة", "الأداة", "مكانها"],
    etapes: { decouper: "القص على منطقة الدراسة", projeter: "إعادة الإسقاط إلى UTM 30N", mosaique: "دمج عدة مشاهد (فسيفساء)", composite: "تجميع النطاقات", calcul: "حساب مؤشر (جبر المصفوفات)", filtre: "ترشيح الضجيج المرقّط (speckle)", db: "التحويل إلى الديسيبل", seuil: "العتبة (ماء / غير ماء)", stat: "متوسط السلسلة وانحرافها المعياري", tendance: "الاتجاه (الميل في السنة)", changement: "الفرق قبل / بعد وفئات الربح / الخسارة", surface: "المساحات بالهكتار", automatiser: "أتمتة السلسلة" },
    remarque: {
      arcmap: '<div class="astuce">في ArcMap تُفتح الصورة متعددة النطاقات نطاقًا نطاقًا: في <b>Add Data</b> انقر مرتين على <code>NDVI_ete_2019-2025.tif</code> لترى <code>Band_1</code> (2019) إلى <code>Band_7</code> (2025). يجب تفعيل Spatial Analyst (Customize > Extensions). السكربت <code>py_12_chaine_teledetection.py</code> مكتوب بـ Python 3: شغّله في بيئة conda <b>eniv</b> ثم افتح ملفات GeoTIFF الناتجة في ArcMap.</div>',
      pro: '<div class="astuce">يستطيع ArcGIS Pro قراءة <code>NDVI_ete_2019-2025.tif</code> كمصفوفة متعددة الأبعاد إذا أنشأتها بـ <b>Build Multidimensional Info</b> أو <b>Create Multidimensional Raster Layer</b>، فيحسب <b>Generate Trend Raster</b> الميل مباشرة. أدوات الرادار (Despeckle وConvert SAR Units) وأداة Compute Change Raster تتطلب امتداد <b>Image Analyst</b>؛ وبدونه تعطي معادلة الميل في Raster Calculator النتيجة نفسها.</div>',
      qgis: '<div class="astuce">في QGIS يُسمّى كل نطاق <code>NDVI_ete_2019-2025@1</code> إلى <code>@7</code> في حاسبة المصفوفات. لبيانات رادار حقيقية ثبّت <b>ESA SNAP</b> (مجاني، step.esa.int): تُنجز سلسلة الدرس 4 فيه بأداة Graph Builder. يضيف ملحق <b>Semi-Automatic Classification Plugin</b> (SCP) البحث عن صور Landsat/Sentinel والمؤشرات والتصنيف.</div>',
      python: '<div class="astuce">شغّل <code>python py_12_chaine_teledetection.py</code> في بيئة <b>eniv</b> بعد فك ضغط <code>TP_Teledetection.zip</code> و<code>TP_GeoImage.zip</code> في <code>C:\\ENIV</code>. يكتب السكربت في <code>TP\\Sorties\\GeoImage</code>: <code>indices_2024.tif</code> (11 نطاقًا) و<code>crue_2025-01-20.tif</code> و<code>tendance_anomalie_2019-2025.tif</code> و<code>rapport_chaine.csv</code> وشكلًا بيانيًا.</div>'
    },
    niveau: { titre: "GeoImage Manager وسلسلة الاستشعار عن بعد الكاملة", resume: "فهم ما تقوم به منصة متكاملة للاستشعار عن بعد مثل GeoImage Manager V60 (البحث عن الصور، المعالجة المسبقة، المؤشرات، رادار Sentinel-1، السلاسل الزمنية، الذكاء الاصطناعي، الأتمتة)، ثم إعادة السلسلة كلها على حوض وادي تامدة الافتراضي بأدوات مجانية وبرنامجك." },
    l1: { titre: "GeoImage Manager V60: وحدات منصة متكاملة",
      objectifs: ["معرفة وحدات منصة متكاملة للاستشعار عن بعد", "ربط كل وحدة بأداة مجانية مكافئة", "معرفة ما يجب التحقق منه قبل شراء ترخيص", "تحضير بيانات هذا المستوى"],
      corps: `<p>يقدّم <b>GeoImage Manager V60</b> نفسه كـ«منصة احترافية لرصد الأرض والذكاء الجيومكاني»: برنامج واحد <b>للبحث عن صور الأقمار الصناعية وتحميلها</b> و<b>معالجتها</b> و<b>تحليلها</b> وإنتاج الخرائط. وهو برنامج <b>تجاري</b> يُوزَّع بترخيص وبطلب من الناشر؛ ولم نجد له أي وثائق عامة. لذلك فالوظائف أدناه هي المعلنة في مطويته، ويجب التحقق منها أثناء عرض توضيحي.</p>
<table class="tab"><tr><th>الوحدة المعلنة</th><th>ما تقوم به</th><th>المكافئ المجاني</th></tr>
<tr><td><b>Satellite Data Discovery</b></td><td>البحث عن Sentinel-1/2/3 وLandsat 7/8/9 وMODIS وتحميلها؛ منطقة الدراسة بصيغة KML/KMZ؛ تصفية حسب التاريخ والسحب</td><td>Copernicus Browser وUSGS EarthExplorer وNASA Earthdata Search (المستوى السابق)</td></tr>
<tr><td><b>Advanced Image Processing</b></td><td>القص وإعادة الإسقاط والفسيفساء وجبر المصفوفات وتحضير البيانات</td><td>برنامجك للمعلومات الجغرافية، GDAL</td></tr>
<tr><td><b>Spectral Analysis</b></td><td>NDVI وNDWI وMNDWI وNDMI وNDBI وSAVI وEVI وBSI وNDSI وGNDVI وMSAVI…</td><td>حاسبة المصفوفات، ملحق SCP في QGIS (الدرس 3)</td></tr>
<tr><td><b>SAR Processing (Sentinel-1)</b></td><td>رادار VV/VH، الترشيح، خرائط الفيضانات، رصد التغيرات الرادارية</td><td>ESA SNAP (الدرس 4)</td></tr>
<tr><td><b>Time Series & Change Detection</b></td><td>التطور الزمني، الاتجاهات، الشذوذ، قبل/بعد، الربح والخسارة في المساحة</td><td>جبر المصفوفات، Python، Google Earth Engine (الدرس 5)</td></tr>
<tr><td><b>AI & Machine Learning</b></td><td>الغطاء الأرضي، التعلم الآلي والعميق، كشف الأجسام</td><td>K-means وRandom Forest (مسار Python)، ملحق SCP، Orfeo ToolBox</td></tr>
<tr><td><b>Automation & Intelligence</b></td><td>سلاسل المعالجة، مساعد ذكاء اصطناعي، دمج المصادر، البؤر الساخنة</td><td>ModelBuilder وGraphical Modeler وسكربتات Python، مستوى «ربط الذكاء الاصطناعي بالبرنامج»</td></tr>
<tr><td><b>Enterprise Capabilities</b></td><td>إدارة المشاريع، الخادم ونظم المعلومات الجغرافية على الويب، المعالجة الموزعة</td><td>GeoServer وQGIS Server وPostGIS</td></tr></table>
<p>فائدة هذه المنصة أنها <b>تربط كل المراحل في مكان واحد</b>؛ أما المهارة فهي نفسها التي يعلّمها هذا الموقع: اختيار الصورة المناسبة وتصحيحها وحساب المؤشرات الصحيحة وتفسير النتائج. وهذا ما ستعيده في الدروس 2 إلى 5.</p>
<div class="astuce"><b>قبل شراء ترخيص</b> اطلب عرضًا توضيحيًا على منطقتك (تلمسان) وتحقق من: مصادر الصور المتاحة فعلًا وكلفتها، لغة الواجهة، صيغ التصدير (GeoTIFF، shapefile)، إمكانية العمل دون اتصال، نظام الإحداثيات UTM 30N، وما يبقى قابلًا للاستعمال بعد انتهاء الترخيص.</div>
<h3>بيانات هذا المستوى</h3>
<p>فك ضغط <code>TP_Teledetection.zip</code> (مسار Python) و<code>TP_GeoImage.zip</code> في <code>C:\\ENIV</code>. كل البيانات <b>افتراضية</b> وعلى الشبكة نفسها بدقة 20 م في UTM 30N (حوض وادي تامدة):</p>
<ul><li><code>Teledetection\\S2_2024-06-15_Tamda.tif</code>: صورة من نوع Sentinel-2 بستة نطاقات (B2 وB3 وB4 وB8 وB11 وB12)، الانعكاسية × 10000؛</li>
<li><code>GeoImage\\Radar\\S1_2025-01-08_sec.tif</code> و<code>S1_2025-01-20_crue.tif</code>: صورتان من نوع Sentinel-1، نطاقا VV وVH بقيمة sigma0 خطية، قبل فيضان افتراضي وبعده؛</li>
<li><code>GeoImage\\Series\\NDVI_ete_2019-2025.tif</code>: مؤشر NDVI الصيفي، نطاق لكل سنة من 2019 إلى 2025.</li></ul>`,
      exercice: `<ol><li>لكل وحدة من الوحدات الثماني، اكتب الأداة المجانية التي ستستعملها ومستوى هذا الموقع الذي يعلّمها.</li><li>حرّر 5 أسئلة تطرحها على الناشر أثناء العرض التوضيحي.</li><li>افتح الملفات الثلاثة في مجلد GeoImage وسجّل لكل منها: عدد النطاقات، حجم الخلية، نظام الإحداثيات.</li></ol>` },
    l2: { titre: "البحث والمعالجة المسبقة متعددة المستشعرات: Sentinel وLandsat وMODIS",
      objectifs: ["اختيار المستشعر المناسب للسؤال المطروح", "إيجاد صور Landsat 8/9 وMODIS مجانية", "تحويل القيم إلى انعكاسية حسب المستشعر", "القص وإعادة الإسقاط والفسيفساء"],
      corps: `<table class="tab"><tr><th>المستشعر</th><th>الدقة / إعادة الزيارة</th><th>أين نبحث</th><th>القيمة ← الانعكاسية</th></tr>
<tr><td><b>Sentinel-2</b> L2A</td><td>10–20 م، كل 5 أيام</td><td>Copernicus Browser</td><td>(القيمة − 1000) / 10000 منذ 2022</td></tr>
<tr><td><b>Landsat 8 / 9</b> المجموعة 2 المستوى 2</td><td>30 م، 16 يومًا لكل قمر (8 أيام معًا)</td><td>USGS EarthExplorer (earthexplorer.usgs.gov)</td><td>القيمة × 0.0000275 − 0.2</td></tr>
<tr><td><b>Landsat 7</b></td><td>30 م، أرشيف منذ 1999</td><td>USGS EarthExplorer</td><td>نفسها؛ أشرطة سوداء (عطل SLC) بعد ماي 2003</td></tr>
<tr><td><b>MODIS</b> MOD13Q1 (NDVI)</td><td>250 م، تركيب كل 16 يومًا، منذ 2000</td><td>NASA Earthdata Search وAppEEARS</td><td>NDVI = القيمة × 0.0001</td></tr>
<tr><td><b>Sentinel-3</b> OLCI</td><td>300 م، يوميًا</td><td>Copernicus Browser</td><td>مناطق واسعة، البحر</td></tr>
<tr><td><b>Sentinel-1</b> GRD</td><td>10 م، 6 إلى 12 يومًا، رادار</td><td>Copernicus Browser</td><td>معايرة إلى sigma0 (الدرس 4)</td></tr></table>
<p><b>أي مستشعر نختار؟</b> قطعة أرض أو حي: Sentinel-2. متابعة على 30 أو 40 سنة (إزالة الغابات، التوسع العمراني): Landsat. الولاية كلها كل أسبوع لمدة 20 سنة (الجفاف): MODIS. فيضان تحت السحب: Sentinel-1.</p>
<h3>Landsat 8/9 على EarthExplorer</h3>
<ol><li>أنشئ حسابًا مجانيًا، ثم في <b>Search Criteria</b> حمّل <code>zone_tlemcen.kml</code> (<b>Use Map</b> أو <b>KML/Shapefile Upload</b>) واختر التواريخ.</li>
<li><b>Data Sets</b>: <i>Landsat > Landsat Collection 2 Level-2 > Landsat 8-9 OLI/TIRS C2 L2</i>. <b>Additional Criteria</b>: غطاء سحابي أقل من 10%.</li>
<li>سجّل <b>المسار</b> و<b>الصف</b> (شبكة WRS-2) المكتوبين في اسم المنتج، مثلًا <code>LC09_L2SP_<i>PPPRRR</i>_YYYYMMDD_…</code>: يبقيان نفسيهما لكل سلسلتك. حمّل النطاقات من <code>SR_B2</code> إلى <code>SR_B7</code>. في Landsat 8/9 الأحمر هو <b>B4</b> والأشعة تحت الحمراء القريبة <b>B5</b> وتحت الحمراء المتوسطة <b>B6</b> و<b>B7</b>.</li></ol>
<p>تصل صور Landsat الخاصة بتلمسان في UTM المنطقة 30 شمالًا (EPSG:32630)؛ أما منتجات MODIS فهي بالإسقاط الجيبي (sinusoïdale) ويجب إعادة إسقاطها.</p>`,
      exercice: `<ol><li>لكل سؤال اختر المستشعر وعلّل: (أ) المساحة المحروقة في حريق بـ 50 هكتارًا؛ (ب) توسع مدينة تلمسان منذ 1990؛ (ج) الجفاف من 2000 إلى 2025 على الولاية كلها.</li><li>قيمة Landsat L2 تساوي 12000 في النطاق 5: احسب الانعكاسية.</li><li>قص الصورة الافتراضية لسنة 2024 على بلدية من اختيارك وتحقق من بقائها في UTM 30N.</li></ol>` },
    l3: { titre: "التحليل الطيفي: أحد عشر مؤشرًا بعد NDVI",
      objectifs: ["معرفة معادلة 11 مؤشرًا واستعمالاتها", "تكييف أرقام النطاقات حسب المستشعر", "حساب المؤشرات على الصورة الافتراضية", "اختيار المؤشر المناسب لكل سؤال"],
      corps: `<p>يجمع المؤشر نطاقين أو ثلاثة لإبراز ظاهرة ما. بنطاقات الصورة الافتراضية (B2 أزرق، B3 أخضر، B4 أحمر، B8 تحت الأحمر القريب، B11 وB12 تحت الأحمر المتوسط) وبالانعكاسية:</p>
<table class="tab"><tr><th>المؤشر</th><th>المعادلة (Sentinel-2)</th><th>يُبرز</th></tr>
<tr><td><b>NDVI</b></td><td>(B8 − B4) / (B8 + B4)</td><td>الغطاء النباتي الأخضر</td></tr>
<tr><td><b>GNDVI</b></td><td>(B8 − B3) / (B8 + B3)</td><td>الكلوروفيل، المزروعات الكثيفة</td></tr>
<tr><td><b>SAVI</b></td><td>1.5 × (B8 − B4) / (B8 + B4 + 0.5)</td><td>الغطاء النباتي المتناثر (السهوب، المراعي)</td></tr>
<tr><td><b>MSAVI</b></td><td>(2·B8 + 1 − √((2·B8 + 1)² − 8·(B8 − B4))) / 2</td><td>نفسه دون اختيار L</td></tr>
<tr><td><b>EVI</b></td><td>2.5 × (B8 − B4) / (B8 + 6·B4 − 7.5·B2 + 1)</td><td>الغابات الكثيفة (لا يتشبع)</td></tr>
<tr><td><b>NDWI</b></td><td>(B3 − B8) / (B3 + B8)</td><td>المياه المكشوفة</td></tr>
<tr><td><b>MNDWI</b></td><td>(B3 − B11) / (B3 + B11)</td><td>المياه مع فصل أفضل عن المباني</td></tr>
<tr><td><b>NDSI</b></td><td>(B3 − B11) / (B3 + B11)</td><td>الثلوج (نفس معادلة MNDWI؛ أكبر من 0.4)</td></tr>
<tr><td><b>NDMI</b></td><td>(B8 − B11) / (B8 + B11)</td><td>رطوبة النبات، الإجهاد المائي</td></tr>
<tr><td><b>NDBI</b></td><td>(B11 − B8) / (B11 + B8)</td><td>المباني والتربة العارية</td></tr>
<tr><td><b>BSI</b></td><td>((B11 + B4) − (B8 + B2)) / ((B11 + B4) + (B8 + B2))</td><td>التربة العارية، الانجراف</td></tr>
<tr><td><b>NBR</b></td><td>(B8 − B12) / (B8 + B12)</td><td>المناطق المحروقة (dNBR = قبل − بعد)</td></tr></table>
<p><b>Landsat 8/9</b>: عوّض B2 وB3 وB4 وB8 وB11 وB12 بـ B2 وB3 وB4 و<b>B5</b> و<b>B6</b> و<b>B7</b>. معادلات EVI وSAVI وMSAVI تحتاج إلى <b>الانعكاسية</b> (من 0 إلى 1) لا القيم الخام: اقسم أولًا على 10000.</p>
<div class="astuce">في حاسبة المصفوفات حوّل القيم إلى أعداد عشرية قبل القسمة، وإلا فقد تعطي قسمة عددين صحيحين 0 (في ArcMap: <code>Float()</code>).</div>`,
      exercice: `<ol><li>احسب NDVI وSAVI وMNDWI وNDBI وBSI على <code>S2_2024-06-15_Tamda.tif</code> (اقسم النطاقات أولًا على 10000).</li><li>قارن NDVI وEVI على الغابة الشمالية: أيهما يميّز المناطق الكثيفة جدًا أفضل؟</li><li>قارن NDWI وMNDWI على السد وعلى المدينة: أيهما يخلط أقل بين الماء والمباني؟</li><li>احسب NBR في 2024 و2025 ثم dNBR للحريق الافتراضي.</li></ol>` },
    l4: { titre: "رادار Sentinel-1: رسم خريطة فيضان",
      objectifs: ["فهم ما يقيسه الرادار (VV وVH وsigma0)", "معرفة سلسلة المعالجة المسبقة في SNAP", "ترشيح الضجيج المرقّط والتحويل إلى الديسيبل", "تحديد عتبة الماء وحساب المساحة المغمورة"],
      corps: `<p>يرسل رادار Sentinel-1 إشارته بنفسه: فهو يرى <b>ليلًا ونهارًا ومن خلال السحب</b>، وهذا ثمين أثناء الفيضان. يقيس الجزء من الإشارة المرتدّ نحو القمر، أي <b>معامل الارتداد الخلفي sigma0</b>، في الاستقطاب <b>VV</b> (إرسال واستقبال عمودي) و<b>VH</b> (إرسال عمودي واستقبال أفقي).</p>
<table class="tab"><tr><th>السطح</th><th>VV (dB)</th><th>السبب</th></tr>
<tr><td>ماء هادئ</td><td>−20 إلى −25 (داكن جدًا)</td><td>انعكاس كالمرآة بعيدًا عن القمر</td></tr>
<tr><td>تربة عارية، مزروعات</td><td>−16 إلى −10</td><td>خشونة متوسطة</td></tr>
<tr><td>غابة</td><td>−10 إلى −7</td><td>تشتت داخل الأوراق (VH مرتفع)</td></tr>
<tr><td>مدينة</td><td>−6 إلى 0 (فاتح جدًا)</td><td>ارتداد مزدوج أرض–جدار</td></tr></table>
<h3>سلسلة المعالجة المسبقة في ESA SNAP (مجاني)</h3>
<ol><li><b>Apply Orbit File</b>: المدارات الدقيقة.</li>
<li><b>Thermal Noise Removal</b>: إزالة الضجيج الحراري.</li>
<li><b>Calibration</b>: القيم الخام ← <b>sigma0</b>.</li>
<li><b>Speckle Filter</b> (Lee أو Refined Lee): يخفف الضجيج المرقّط، أي مظهر «الملح والفلفل» الخاص بالرادار.</li>
<li><b>Range Doppler Terrain Correction</b>: يصحح التضاريس بنموذج ارتفاع رقمي ويُسقط إلى <b>UTM 30N</b>.</li>
<li><b>Linear to/from dB</b>: dB = 10 × log10(sigma0).</li></ol>
<p>صور التطبيق الافتراضية معايرة ومُسقطة مسبقًا: يبقى الترشيح والتحويل إلى dB وتحديد العتبة.</p>`,
      apres: `<h3>الخطوات</h3>
<ol><li>رشّح نطاق VV للتاريخين (نافذة 5 × 5 أو 7 × 7) ثم حوّله إلى dB.</li>
<li>انظر إلى المدرج التكراري لصورة الفيضان: يشكّل الماء قمة على اليسار. ضع العتبة في المنخفض، هنا نحو <b>−18 dB</b> (طريقة Otsu تجدها آليًا).</li>
<li>الماء في 8 جانفي = <b>ماء دائم</b> (السد). الماء في 20 جانفي وليس في 8 = <b>مساحة مغمورة</b>.</li>
<li>احسب المساحة: عدد البكسلات × 0.04 هكتار (بكسل بـ 20 م).</li></ol>
<div class="astuce"><b>حدود الطريقة:</b> قد تصبح المدينة المغمورة والغابة المغمورة <b>أفتح</b> (ارتداد مزدوج) بدل أن تكون داكنة؛ وقد تبدو ظلال الرادار على المنحدرات الشديدة والطرق الملساء كأنها ماء. قارن دائمًا مع نموذج الارتفاع الرقمي (المناطق المنخفضة قرب الوادي) ومع الصورة البصرية.</div>`,
      exercice: `<ol><li>اعرض VV بالديسيبل للتاريخين جنبًا إلى جنب (نفس التمديد من −25 إلى 0 dB).</li><li>قارن منطقة مرشّحة وأخرى غير مرشّحة: ماذا يحدث للمدينة؟ وللسد؟</li><li>ارسم المساحة المغمورة يوم 20 جانفي 2025 وأعطها بالهكتار.</li><li>أعد العمل بـ VH وعتبة نحو −25 dB: هل تتغير المساحة؟</li></ol>` },
    l5: { titre: "السلاسل الزمنية، كشف التغيرات، الذكاء الاصطناعي والأتمتة",
      objectifs: ["حساب اتجاه سلسلة NDVI", "رصد شذوذ (الدرجة المعيارية z)", "قياس الربح والخسارة في الغطاء النباتي قبل/بعد", "أتمتة السلسلة كلها في نموذج أو سكربت"],
      corps: `<p>الصورة الواحدة تُظهر حالة؛ و<b>سلسلة</b> الصور تُظهر <b>تطورًا</b>. يحتوي الملف <code>NDVI_ete_2019-2025.tif</code> على NDVI الصيفي لسبع سنوات، ويخفي منطقة مُشجَّرة ومنطقة رعي جائر وجفاف 2022 وحريق جويلية 2025 وتوسعًا عمرانيًا: ابحث عنها.</p>
<h3>1. الاتجاه</h3>
<p>ميل خط المربعات الصغرى يعطي ربح أو خسارة NDVI في السنة. بسنوات مُمركزة (x = −3، −2، −1، 0، 1، 2، 3، ومجموع x² = 28) يُحسب في أي حاسبة مصفوفات:</p>
<p><code>الميل = (−3·b1 − 2·b2 − b3 + b5 + 2·b6 + 3·b7) / 28</code> (b1 = 2019 … b7 = 2025)</p>
<p>ميل أكبر من +0.02 في السنة: غطاء نباتي يتوطن؛ أقل من −0.02: تدهور.</p>
<h3>2. الشذوذ</h3>
<p>الدرجة z لسنة 2025 = (NDVI 2025 − متوسط 2019-2024) / الانحراف المعياري 2019-2024. الدرجة الأقل من −3 تدل على حدث مفاجئ (حريق، اجتثاث)، أما الاتجاه فيدل على تغير بطيء.</p>
<h3>3. قبل / بعد</h3>
<p>الفرق = NDVI 2025 − NDVI 2019، ثم ثلاث فئات: <b>خسارة</b> (أقل من −0.15)، <b>مستقر</b>، <b>ربح</b> (أكبر من +0.15). مساحات كل فئة بالهكتار، مقاطعةً مع البلديات، تعطي لوحة القيادة التي يطلبها المسيّرون.</p>
<h3>4. الذكاء الاصطناعي والأتمتة</h3>
<p>التصنيفات بالتعلم الآلي (K-means وRandom Forest) مشروحة في مسار Python؛ ومساعدة مساعد ذكاء اصطناعي داخل البرنامج في مستوى «ربط الذكاء الاصطناعي بالبرنامج». للأتمتة، اربط كل مراحل هذا المستوى في <b>نموذج</b> أو <b>سكربت</b>: يعطي النتائج نفسها على منطقة جديدة أو سنة جديدة دون أي نقرة.</p>`,
      script: `<p>السكربت <code>py_12_chaine_teledetection.py</code> (للتحميل أدناه، وموجود أيضًا في <code>TP_GeoImage.zip</code>) يربط المؤشرات الأحد عشر وخريطة الفيضان الرادارية والاتجاه والشذوذ وحصيلة الربح/الخسارة، ثم يكتب تقريرًا بصيغة CSV. هذا جزء السلسلة الزمنية:</p>`,
      exercice: `<ol><li>احسب ميل 2019-2025 وحدد المنطقة المُشجَّرة ومنطقة الرعي الجائر.</li><li>احسب متوسط كل نطاق: أي سنة تتميز ولماذا؟</li><li>ارسم خريطة شذوذ 2025 (الدرجة z): ما الحدثان البارزان؟</li><li>صنّف الفرق 2025 − 2019 إلى خسارة / مستقر / ربح وأعط المساحات بالهكتار.</li><li>ابنِ نموذجًا (أو شغّل <code>py_12</code>) يعيد السلسلة كلها وقارن أرقامه بأرقامك.</li></ol>` },
    quiz: [
      { question: "أي وحدة من منصة مثل GeoImage Manager يعوّضها ESA SNAP؟", choix: ["Spectral Analysis", "SAR Processing (Sentinel-1)", "Satellite Data Discovery", "Enterprise Capabilities"], explication: "SNAP هو برنامج وكالة الفضاء الأوروبية المجاني لرادار Sentinel-1: المعايرة والترشيح وتصحيح التضاريس." },
      { question: "لمتابعة توسع تلمسان منذ 1990 نختار:", choix: ["Sentinel-2", "Landsat", "Sentinel-1", "SAS Planet"], explication: "يعود أرشيف Landsat إلى 1972 (30 م منذ 1982)؛ أما Sentinel-2 فلم يوجد إلا منذ 2015." },
      { question: "قيمة Landsat من المجموعة 2 المستوى 2 تساوي 10000 تقابل انعكاسية:", choix: ["0.075", "1.0", "0.1", "0.275"], explication: "10000 × 0.0000275 − 0.2 = 0.075." },
      { question: "أي مؤشر يفصل الماء عن المباني بشكل أفضل؟", choix: ["NDVI", "NDBI", "MNDWI", "SAVI"], explication: "يعطي MNDWI (الأخضر وتحت الأحمر المتوسط) قيمًا سالبة للمباني، بينما يخلطها NDWI أحيانًا مع الماء." },
      { question: "على صورة رادار VV يظهر الماء الهادئ:", choix: ["فاتحًا جدًا", "داكنًا جدًا", "أحمر", "مثل التربة العارية"], explication: "يعكس الماء الهادئ الإشارة بعيدًا عن القمر: نحو −20 إلى −25 dB." },
      { question: "يُستعمل مرشّح Lee لـ:", choix: ["تصحيح الغلاف الجوي", "تخفيف الضجيج المرقّط (speckle)", "التحويل إلى الديسيبل", "إعادة إسقاط الصورة"], explication: "يعطي الضجيج المرقّط مظهر «ملح وفلفل» للرادار؛ ومرشّح Lee ينعّمه مع الحفاظ على الحواف." },
      { question: "بكسل ميل NDVI فيه −0.03 في السنة ودرجته z لسنة 2025 قريبة من 0. الأرجح أنه:", choix: ["حريق في 2025", "تدهور بطيء", "منطقة مُشجَّرة", "فيضان"], explication: "ميل سالب منتظم دون انقطاع في 2025: تدهور تدريجي (رعي جائر)." }
    ]
  };

  /* ================================================================ TAMAZIƔT */
  TXT.ber = {
    th: ["Amecwaṛ", "Afecku", "Anda ara t-taf"],
    etapes: { decouper: "Gzem ɣef temnaḍt n leqraya", projeter: "Ales asenfaṛ ɣer UTM 30N", mosaique: "Sdukkel aṭas n tugniwin (mosaïque)", composite: "Sdukkel tisura", calcul: "Ḥseb amatar (tasnalɣemt n raster)", filtre: "Sizdeg ajeǧǧiḍ (speckle)", db: "Bddel ɣer decibel", seuil: "Tilist (aman / mačči aman)", stat: "Talemmast d umseḍreb n tseddast", tendance: "Anamek n ubeddel (asezɣer s useggas)", changement: "Amgired uqbel / deffir d taggayin n urbaḥ / uḍegger", surface: "Tiɣwalin s hectare", automatiser: "Ssiwel tazrirt s yiman-is" },
    remarque: {
      arcmap: '<div class="astuce">Deg ArcMap, raster s waṭas n tisura yettwaldi tasura s tasura: deg <b>Add Data</b>, sit snat n tikkal ɣef <code>NDVI_ete_2019-2025.tif</code> i wakken ad twaliḍ <code>Band_1</code> (2019) ar <code>Band_7</code> (2025). Ilaq ad yettwarmed Spatial Analyst (Customize > Extensions). Askript <code>py_12_chaine_teledetection.py</code> yura s Python 3: sekker-it deg twennaḍt conda <b>eniv</b>, syen ldi GeoTIFF-ines deg ArcMap.</div>',
      pro: '<div class="astuce">ArcGIS Pro yezmer ad yeɣr <code>NDVI_ete_2019-2025.tif</code> am raster s waṭas n tisekta ma tesbeddeḍ-t s <b>Build Multidimensional Info</b> neɣ <b>Create Multidimensional Raster Layer</b>: <b>Generate Trend Raster</b> ad yeḥseb asezɣer srid. Ifecka n radar (Despeckle, Convert SAR Units) d Compute Change Raster sran asiɣzef <b>Image Analyst</b>; war-s, tasemselt n usezɣer deg Raster Calculator tettak yiwen ugmuḍ.</div>',
      qgis: '<div class="astuce">Deg QGIS, yal tasura qqaren-as <code>NDVI_ete_2019-2025@1</code> ar <code>@7</code> deg tmaskant n raster. I yisefka n radar n tidet, sebded <b>ESA SNAP</b> (baṭel, step.esa.int): tazrirt n tmezgunt 4 tettwaxdem dinna s Graph Builder. Asiɣzef <b>Semi-Automatic Classification Plugin</b> (SCP) yettarnu anadi n tugniwin Landsat/Sentinel, imataren d usmizzwer.</div>',
      python: '<div class="astuce">Sekker <code>python py_12_chaine_teledetection.py</code> deg twennaḍt <b>eniv</b> deffir tukksa n ukussem i <code>TP_Teledetection.zip</code> d <code>TP_GeoImage.zip</code> deg <code>C:\\ENIV</code>. Askript yettaru deg <code>TP\\Sorties\\GeoImage</code>: <code>indices_2024.tif</code> (11 n tisura), <code>crue_2025-01-20.tif</code>, <code>tendance_anomalie_2019-2025.tif</code>, <code>rapport_chaine.csv</code> d tugna n uskan.</div>'
    },
    niveau: { titre: "GeoImage Manager d tazrirt tummidt n tussna s ubeɛɛid", resume: "Fhem ayen txeddem tɣerɣert yeddukklen n tussna s ubeɛɛid am GeoImage Manager V60 (anadi n tugniwin, aheyyi, imataren, radar Sentinel-1, tiseddasin n wakud, IA, asiwel s yiman-is), syen ales tazrirt meṛṛa ɣef usaru asugan n wasif Tamda s yifecka baṭel d ulɣu-ik." },
    l1: { titre: "GeoImage Manager V60: imukan n tɣerɣert yeddukklen",
      objectifs: ["Issin imukan n tɣerɣert yeddukklen n tussna s ubeɛɛid", "Qqen yal amuk ɣer ufecku baṭel i s-yemṣaban", "Issin ayen ilaqen ad tesneqdeḍ uqbel ad taɣeḍ turagt", "Heyyi isefka n uswir-a"],
      corps: `<p><b>GeoImage Manager V60</b> yettbeggin-d iman-is am « tɣerɣert tusnant n uɛessi n tmurt d tmusni tajugrafit »: yiwen n ulɣu i <b>unadi d usider</b> n tugniwin n yisatiliten, i <b>usesfer</b>-nsent, i <b>tesleḍt</b>-nsent d usnulfu n tkarḍiwin. D aseɣẓan n <b>tnezzut</b> yettwabḍan s turagt, s usuter ɣer umeẓrag; ur nufi ara aɣmis azayez fell-as. Tiwuriwin ddaw-a d tid i d-yettwabedren deg tewriqt-is, ilaq ad ttwasneqdent mi ara d-yesken amezruy.</p>
<table class="tab"><tr><th>Amuk i d-yettwabedren</th><th>Ayen yexeddem</th><th>Ayen i s-yemṣaban baṭel</th></tr>
<tr><td><b>Satellite Data Discovery</b></td><td>Anadi d usider n Sentinel-1/2/3, Landsat 7/8/9, MODIS; tamnaḍt n leqraya s KML/KMZ; asizdeg s uzemz d usigna</td><td>Copernicus Browser, USGS EarthExplorer, NASA Earthdata Search (aswir yezrin)</td></tr>
<tr><td><b>Advanced Image Processing</b></td><td>Agzam, asenfaṛ, mosaïque, tasnalɣemt n raster, aheyyi n yisefka</td><td>Aseɣẓan-ik n SIG, GDAL</td></tr>
<tr><td><b>Spectral Analysis</b></td><td>NDVI, NDWI, MNDWI, NDMI, NDBI, SAVI, EVI, BSI, NDSI, GNDVI, MSAVI…</td><td>Tamaskant n raster, asiɣzef SCP n QGIS (tamezgunt 3)</td></tr>
<tr><td><b>SAR Processing (Sentinel-1)</b></td><td>Radar VV/VH, asizdeg, tikarḍiwin n tḥemlin, aḍfar n yimbeddlen s radar</td><td>ESA SNAP (tamezgunt 4)</td></tr>
<tr><td><b>Time Series & Change Detection</b></td><td>Abeddel deg wakud, inamiken, tiseɣẓal, uqbel/deffir, arbaḥ d uḍegger n tiɣwalin</td><td>Tasnalɣemt n raster, Python, Google Earth Engine (tamezgunt 5)</td></tr>
<tr><td><b>AI & Machine Learning</b></td><td>Taɣect n wakal, almad awurman d umeqqran, tifin n yiɣawalen</td><td>K-means d Random Forest (abrid Python), asiɣzef SCP, Orfeo ToolBox</td></tr>
<tr><td><b>Automation & Intelligence</b></td><td>Tizririn n usesfer, amɛiwen IA, asdukkel n yiɣbula, ideggen yeḥman</td><td>ModelBuilder, Graphical Modeler, iskripten Python, aswir « Qqen IA ɣer ulɣu »</td></tr>
<tr><td><b>Enterprise Capabilities</b></td><td>Asefrek n yisenfaren, aqeddac d SIG web, asesfer yebḍan</td><td>GeoServer, QGIS Server, PostGIS</td></tr></table>
<p>Lfayda n tɣerɣert am tagi d akken <b>ad tezdi akk imecwaṛen deg yiwen n wadeg</b>; tamusni d yiwet akked tin n usmel-a: afran n tugna iwatan, aseɣti-ines, asiḍen n yimataren iṣeḥḥan, tagnit n yigmaḍ. D ayagi ara talseḍ deg tmezgunin 2 ar 5.</p>
<div class="astuce"><b>Uqbel ad taɣeḍ turagt</b>, suter amezruy ɣef <b>temnaḍt-ik</b> (Tlemsan) syen senqed: iɣbula n tugniwin i yellan s tidet d ssuma-nsen, tutlayt n wegrudem, imasalen n usifeḍ (GeoTIFF, shapefile), amahil war tuqqna, anagraw UTM 30N, d wayen ara yeqqimen yettwaseqdac deffir taggara n turagt.</div>
<h3>Isefka n uswir-a</h3>
<p>Kkes askussem i <code>TP_Teledetection.zip</code> (abrid Python) d <code>TP_GeoImage.zip</code> deg <code>C:\\ENIV</code>. Akk isefka d <b>isuganen</b>, ɣef yiwet n tferkit n 20 m s UTM 30N (asaru n wasif Tamda):</p>
<ul><li><code>Teledetection\\S2_2024-06-15_Tamda.tif</code>: tugna am Sentinel-2, 6 n tisura (B2, B3, B4, B8, B11, B12), tuɣalin × 10 000;</li>
<li><code>GeoImage\\Radar\\S1_2025-01-08_sec.tif</code> d <code>S1_2025-01-20_crue.tif</code>: tugniwin am Sentinel-1, tisura VV d VH s sigma0 izirig, uqbel d deffir tḥemlet tasugant;</li>
<li><code>GeoImage\\Series\\NDVI_ete_2019-2025.tif</code>: NDVI n unebdu, yiwet n tsura i yal aseggas seg 2019 ar 2025.</li></ul>`,
      exercice: `<ol><li>I yal amuk seg 8 n yimukan, aru afecku baṭel ara tesqedceḍ d uswir n usmel-a i t-yesselmaden.</li><li>Aru 5 n yisteqsiyen ara tesqsiḍ ameẓrag mi ara d-yesken amezruy.</li><li>Ldi 3 n yifuyla n ukaram GeoImage syen aru i yal yiwen: amḍan n tisura, tiddi n texxamt, anagraw n tikoordunin.</li></ol>` },
    l2: { titre: "Anadi d uheyyi s waṭas n yimeḥsasen: Sentinel, Landsat, MODIS",
      objectifs: ["Fren ameḥsas yemṣaban d usteqsi", "Af-d tugniwin Landsat 8/9 d MODIS baṭel", "Bddel azalen ɣer tuɣalin akken yella umeḥsas", "Gzem, ales asenfaṛ, sdukkel"],
      corps: `<table class="tab"><tr><th>Ameḥsas</th><th>Tafrit / tuɣalin</th><th>Anda ara t-nadiḍ</th><th>Azal → tuɣalin</th></tr>
<tr><td><b>Sentinel-2</b> L2A</td><td>10–20 m, 5 n wussan</td><td>Copernicus Browser</td><td>(azal − 1000) / 10 000 seg 2022</td></tr>
<tr><td><b>Landsat 8 / 9</b> Collection 2 aswir 2</td><td>30 m, 16 n wussan i yal yiwen (8 n wussan s sin)</td><td>USGS EarthExplorer (earthexplorer.usgs.gov)</td><td>azal × 0,0000275 − 0,2</td></tr>
<tr><td><b>Landsat 7</b></td><td>30 m, aɣbalu seg 1999</td><td>USGS EarthExplorer</td><td>akken; izirigen iberkanen (aɣelluy SLC) deffir mayyu 2003</td></tr>
<tr><td><b>MODIS</b> MOD13Q1 (NDVI)</td><td>250 m, asdukkel n 16 n wussan, seg 2000</td><td>NASA Earthdata Search, AppEEARS</td><td>NDVI = azal × 0,0001</td></tr>
<tr><td><b>Sentinel-3</b> OLCI</td><td>300 m, yal ass</td><td>Copernicus Browser</td><td>timnaḍin timeqqranin, illel</td></tr>
<tr><td><b>Sentinel-1</b> GRD</td><td>10 m, 6 ar 12 n wussan, radar</td><td>Copernicus Browser</td><td>asettef ɣer sigma0 (tamezgunt 4)</td></tr></table>
<p><b>Anwa ameḥsas ara nefren?</b> Iferdisen n wakal neɣ taɣiwant: Sentinel-2. Aḍfar ɣef 30 neɣ 40 n yiseggasen (tukksa n tezgwa, timdinin): Landsat. Awilaya meṛṛa yal ddurt ɣef 20 n yiseggasen (laẓ n waman): MODIS. Taḥemlet ddaw usigna: Sentinel-1.</p>
<h3>Landsat 8/9 deg EarthExplorer</h3>
<ol><li>Snulfu-d amiḍan baṭel, syen deg <b>Search Criteria</b> sali-d <code>zone_tlemcen.kml</code> (<b>Use Map</b> neɣ <b>KML/Shapefile Upload</b>) syen fren izemzen.</li>
<li><b>Data Sets</b>: <i>Landsat > Landsat Collection 2 Level-2 > Landsat 8-9 OLI/TIRS C2 L2</i>. <b>Additional Criteria</b>: asigna ddaw 10 %.</li>
<li>Aru <b>abrid</b> d <b>udur</b> (tafferkit WRS-2) yuran deg yisem n ufaris, amedya <code>LC09_L2SP_<i>PPPRRR</i>_YYYYMMDD_…</code>: ad qqimen d yiwen i tseddast-ik meṛṛa. Sider tisura <code>SR_B2</code> ar <code>SR_B7</code>. Deg Landsat 8/9, azeggaɣ d <b>B4</b>, ddaw-azeggaɣ uqrib d <b>B5</b>, ddaw-azeggaɣ alemmas d <b>B6</b> d <b>B7</b>.</li></ol>
<p>Tugniwin Landsat n Tlemsan ttawḍent-d s UTM tamnaḍt 30 Agafa (EPSG:32630); ifarisen MODIS llan s usenfaṛ sinusoïdal, ilaq ad yettwales usenfaṛ-nsen.</p>`,
      exercice: `<ol><li>I yal asteqsi, fren ameḥsas syen sefhem: (a) tiɣwalt yeɣlin n tmes n 50 ha; (b) timɣuri n temdint n Tlemsan seg 1990; (c) laẓ n waman seg 2000 ar 2025 ɣef wawilaya meṛṛa.</li><li>Azal n Landsat L2 d 12 000 deg tsura 5: ḥseb tuɣalin.</li><li>Gzem tugna tasugant n 2024 ɣef tɣiwant i tebɣiḍ syen senqed ma teqqim s UTM 30N.</li></ol>` },
    l3: { titre: "Tasleḍt tasbektrit: 11 n yimataren nnig NDVI",
      objectifs: ["Issin tasemselt d useqdec n 11 n yimataren", "Ssemṣebb uṭṭunen n tisura akken yella umeḥsas", "Ḥseb imataren ɣef tugna tasugant", "Fren amatar iwatan i yal asteqsi"],
      corps: `<p>Amatar yesdukkul snat neɣ tlata n tisura i wakken ad d-yesbeggen kra n tedyant. S tisura n tugna tasugant (B2 azegzaw, B3 adal, B4 azeggaɣ, B8 ddaw-azeggaɣ uqrib, B11 d B12 ddaw-azeggaɣ alemmas), s tuɣalin:</p>
<table class="tab"><tr><th>Amatar</th><th>Tasemselt (Sentinel-2)</th><th>Yesbeggen-d</th></tr>
<tr><td><b>NDVI</b></td><td>(B8 − B4) / (B8 + B4)</td><td>Imɣi adal</td></tr>
<tr><td><b>GNDVI</b></td><td>(B8 − B3) / (B8 + B3)</td><td>Chlorophylle, tibḥirin ižuren</td></tr>
<tr><td><b>SAVI</b></td><td>1,5 × (B8 − B4) / (B8 + B4 + 0,5)</td><td>Imɣi ifesren (asammar, tiɣezfin n tuksa)</td></tr>
<tr><td><b>MSAVI</b></td><td>(2·B8 + 1 − √((2·B8 + 1)² − 8·(B8 − B4))) / 2</td><td>Akken war afran n L</td></tr>
<tr><td><b>EVI</b></td><td>2,5 × (B8 − B4) / (B8 + 6·B4 − 7,5·B2 + 1)</td><td>Tizgwa ižuren (ur yeččur ara)</td></tr>
<tr><td><b>NDWI</b></td><td>(B3 − B8) / (B3 + B8)</td><td>Aman ibanen</td></tr>
<tr><td><b>MNDWI</b></td><td>(B3 − B11) / (B3 + B11)</td><td>Aman, ttwafrazen xir seg yebnan</td></tr>
<tr><td><b>NDSI</b></td><td>(B3 − B11) / (B3 + B11)</td><td>Adfel (yiwet n tsemselt akked MNDWI; > 0,4)</td></tr>
<tr><td><b>NDMI</b></td><td>(B8 − B11) / (B8 + B11)</td><td>Taɣeẓẓfit n yimɣi, aḥeṣṣer n waman</td></tr>
<tr><td><b>NDBI</b></td><td>(B11 − B8) / (B11 + B8)</td><td>Yebnan d wakal aḥercaw</td></tr>
<tr><td><b>BSI</b></td><td>((B11 + B4) − (B8 + B2)) / ((B11 + B4) + (B8 + B2))</td><td>Akal aḥercaw, tukksa n wakal</td></tr>
<tr><td><b>NBR</b></td><td>(B8 − B12) / (B8 + B12)</td><td>Timnaḍin yeɣlin s tmes (dNBR = uqbel − deffir)</td></tr></table>
<p><b>Landsat 8/9</b>: beddel B2, B3, B4, B8, B11, B12 s B2, B3, B4, <b>B5</b>, <b>B6</b>, <b>B7</b>. Tisemselin EVI, SAVI d MSAVI sran <b>tuɣalin</b> (seg 0 ar 1), mačči azalen iɣelfanen: bḍu qbel s 10 000.</p>
<div class="astuce">Deg tmaskant n raster, bddel ɣer yimḍanen imrazen uqbel ad tebḍuḍ, neɣ ma ulac tabḍit n sin n yimḍanen imeddayen tezmer ad tefk 0 (ArcMap: <code>Float()</code>).</div>`,
      exercice: `<ol><li>Ḥseb NDVI, SAVI, MNDWI, NDBI d BSI ɣef <code>S2_2024-06-15_Tamda.tif</code> (bḍu qbel tisura s 10 000).</li><li>Serwes NDVI d EVI ɣef tezgi n ugafa: anwa i yefrazen xir timnaḍin ižuren aṭas?</li><li>Serwes NDWI d MNDWI ɣef tlemmast n waman d temdint: anwa i yesxelḍen drus aman d yebnan?</li><li>Ḥseb NBR deg 2024 d 2025 syen dNBR n tmes tasugant.</li></ol>` },
    l4: { titre: "Radar Sentinel-1: takarḍa n tḥemlet",
      objectifs: ["Fhem ayen yettakti radar (VV, VH, sigma0)", "Issin tazrirt n uheyyi deg SNAP", "Sizdeg ajeǧǧiḍ syen bddel ɣer decibel", "Sers tilist n waman syen ḥseb tiɣwalt yeččuren d aman"],
      corps: `<p>Radar n Sentinel-1 yettazen tazamult-is s yiman-is: yettwali <b>deg wass d yiḍ d seg usigna</b>, d ayen ilaqen aṭas di tḥemlet. Yettakti amur n tzamult i d-yuɣalen ɣer usatilit, <b>amsakal n tuɣalin sigma0</b>, s <b>VV</b> (tuzna d tuṭṭfa s ubeddu) d <b>VH</b> (tuzna s ubeddu, tuṭṭfa s uknan).</p>
<table class="tab"><tr><th>Udem</th><th>VV (dB)</th><th>Acimi</th></tr>
<tr><td>Aman yersen</td><td>−20 ar −25 (iberkanen aṭas)</td><td>Tuɣalin am lemri, ibeɛden ɣef usatilit</td></tr>
<tr><td>Akal aḥercaw, tibḥirin</td><td>−16 ar −10</td><td>Tixeccunt talemmast</td></tr>
<tr><td>Tazgi</td><td>−10 ar −7</td><td>Abray deg yifer (VH yuli)</td></tr>
<tr><td>Tamdint</td><td>−6 ar 0 (tafat aṭas)</td><td>Tuɣalin tasnat akal–aɣrab</td></tr></table>
<h3>Tazrirt n uheyyi deg ESA SNAP (baṭel)</h3>
<ol><li><b>Apply Orbit File</b>: iberdan n uzzay s telqayt.</li>
<li><b>Thermal Noise Removal</b>: yekkes ahewwal aḥmawan.</li>
<li><b>Calibration</b>: azalen iɣelfanen → <b>sigma0</b>.</li>
<li><b>Speckle Filter</b> (Lee neɣ Refined Lee): yesnaqas ajeǧǧiḍ, udem n « lemleḥ d yifelfel » n radar.</li>
<li><b>Range Doppler Terrain Correction</b>: yesseɣti udem n wakal s MNT syen yesenfaṛ ɣer <b>UTM 30N</b>.</li>
<li><b>Linear to/from dB</b>: dB = 10 × log10(sigma0).</li></ol>
<p>Tugniwin tisuganin n TP ttwasettfent yakan, yerna ttwasenfaṛent: yeqqim-d usizdeg, abeddel ɣer dB d tilist.</p>`,
      apres: `<h3>Abrid</h3>
<ol><li>Sizdeg tasura VV n sin n yizemzen (asfaylu n 5 × 5 neɣ 7 × 7), syen bddel-itt ɣer dB.</li>
<li>Muqel amezruy n tugna n tḥemlet: aman d tiqit ɣer zelmeḍ. Sers tilist deg yiɣzer, da qrib <b>−18 dB</b> (tarrayt n Otsu tettaf-itt s yiman-is).</li>
<li>Aman n 8 yennayer = <b>aman imezgiyen</b> (tlemmast n waman). Aman n 20 yennayer maca mačči n 8 = <b>tiɣwalt yeččuren d aman</b>.</li>
<li>Ḥseb tiɣwalt: amḍan n yipiksilen × 0,04 ha (apiksil n 20 m).</li></ol>
<div class="astuce"><b>Tilisa:</b> tamdint d tezgi yeččuren d aman zemrent ad uɣalent d <b>tifawin</b> (tuɣalin tasnat) deg umḍiq ad ttwaberkent; tili n radar ɣef yisawen iqeffaḥen d yiberdan yelmasen zemren ad banen am waman. Serwes yal tikkelt d MNT (timnaḍin n wadda tama n wasif) d tugna tamuɣlant.</div>`,
      exercice: `<ol><li>Sken VV s dB n sin n yizemzen yiwen ɣer tama n wayeḍ (yiwen n usiɣzef seg −25 ar 0 dB).</li><li>Serwes tamnaḍt yettwasizedgen d tin ur nettwasizdeg ara: d acu i d-yeḍran i temdint? i tlemmast n waman?</li><li>Aru takarḍa n tiɣwalt yeččuren d aman n 20 yennayer 2025 syen efk-itt s hectare.</li><li>Ales s VH d tilist n qrib −25 dB: tiɣwalt tbeddel?</li></ol>` },
    l5: { titre: "Tiseddasin n wakud, imbeddlen, IA d usiwel s yiman-is",
      objectifs: ["Ḥseb anamek n tseddast n NDVI", "Af-d taseɣẓalt (score z)", "Ktal arbaḥ d uḍegger n yimɣi uqbel/deffir", "Ssiwel tazrirt meṛṛa s yiman-is deg umudil neɣ deg uskript"],
      corps: `<p>Yiwet n tugna tesskan-d addad; <b>taseddast</b> n tugniwin tesskan-d <b>abeddel</b>. Afaylu <code>NDVI_ete_2019-2025.tif</code> yegber NDVI n unebdu n 7 n yiseggasen. Yeffer-d tamnaḍt yettwaɣersen, tamnaḍt n tuksa tameqqrant, laẓ n waman n 2022, tames n yulyu 2025 d timɣuri n temdint: af-itent-id.</p>
<h3>1. Anamek</h3>
<p>Asezɣer n yizirig n yimkuẓen imecṭaḥ yettak-d arbaḥ neɣ aḍegger n NDVI s useggas. S yiseggasen yettwammasen (x = −3, −2, −1, 0, 1, 2, 3, timernit n x² = 28), yettwaḥsab deg yal tamaskant n raster:</p>
<p><code>asezɣer = (−3·b1 − 2·b2 − b3 + b5 + 2·b6 + 3·b7) / 28</code> (b1 = 2019 … b7 = 2025)</p>
<p>Asezɣer > +0,02 s useggas: imɣi i d-yettimɣuran; asezɣer < −0,02: aḍegger.</p>
<h3>2. Taseɣẓalt</h3>
<p>Score z n 2025 = (NDVI 2025 − talemmast 2019-2024) / amseḍreb 2019-2024. Score ddaw −3 yemmal-d tadyant n tɣawla (tames, tukksa n tezgi), ma d anamek yemmal-d abeddel aẓayan.</p>
<h3>3. Uqbel / deffir</h3>
<p>Amgired = NDVI 2025 − NDVI 2019, syen 3 n taggayin: <b>aḍegger</b> (< −0,15), <b>yerked</b>, <b>arbaḥ</b> (> +0,15). Tiɣwalin s hectare n yal taggayt, s tɣiwanin, ttaken-d tafelwit n usefrek i d-suturen yimsefraken.</p>
<h3>4. IA d usiwel s yiman-is</h3>
<p>Asmizzwer s ulmad awurman (K-means, Random Forest) yella deg ubrid Python; tallalt n umɛiwen IA deg ulɣu tella deg uswir « Qqen IA ɣer ulɣu ». I usiwel s yiman-is, qqen akk imecwaṛen n uswir-a deg <b>umudil</b> neɣ deg <b>uskript</b>: ad d-yefk yiwen n yigmaḍ ɣef temnaḍt tamaynut neɣ aseggas amaynut war yiwen n usiti.</p>`,
      script: `<p>Askript <code>py_12_chaine_teledetection.py</code> (ad t-tessidreḍ ddaw, yella daɣen deg <code>TP_GeoImage.zip</code>) yeqqen 11 n yimataren, takarḍa n tḥemlet s radar, anamek, taseɣẓalt d umḍan n urbaḥ/uḍegger, syen yettaru aneqqis CSV. Ha-t-a uḥric n tseddast n wakud:</p>`,
      exercice: `<ol><li>Ḥseb asezɣer 2019-2025 syen af-d tamnaḍt yettwaɣersen d tin n tuksa tameqqrant.</li><li>Ḥseb talemmast n yal tasura: anwa aseggas i yemgaraden, acimi?</li><li>Aru takarḍa n tseɣẓalt n 2025 (score z): anwat snat n tedyanin i d-yettbanen?</li><li>Bḍu amgired 2025 − 2019 ɣef aḍegger / yerked / arbaḥ syen efk tiɣwalin s hectare.</li><li>Bnu amudil (neɣ sekker <code>py_12</code>) i yettalsen tazrirt meṛṛa syen serwes imḍanen-is d wid-ik.</li></ol>` },
    quiz: [
      { question: "Anwa amuk n tɣerɣert am GeoImage Manager i yettbeddil ESA SNAP?", choix: ["Spectral Analysis", "SAR Processing (Sentinel-1)", "Satellite Data Discovery", "Enterprise Capabilities"], explication: "SNAP d aseɣẓan baṭel n ESA i radar Sentinel-1: asettef, asizdeg, aseɣti n udem n wakal." },
      { question: "I uḍfar n timɣuri n Tlemsan seg 1990, nfernen:", choix: ["Sentinel-2", "Landsat", "Sentinel-1", "SAS Planet"], explication: "Aɣbalu n Landsat yuɣal ɣer 1972 (30 m seg 1982); Sentinel-2 yella kan seg 2015." },
      { question: "Azal n Landsat Collection 2 aswir 2 n 10 000 yemṣaba d tuɣalin n:", choix: ["0,075", "1,0", "0,1", "0,275"], explication: "10 000 × 0,0000275 − 0,2 = 0,075." },
      { question: "Anwa amatar i yefrazen xir aman d yebnan?", choix: ["NDVI", "NDBI", "MNDWI", "SAVI"], explication: "MNDWI (adal d ddaw-azeggaɣ alemmas) yettak azalen ddaw 0 i yebnan, ma d NDWI tikwal yesxelliḍ-iten d waman." },
      { question: "Deg tugna n radar VV, aman yersen ttbanen-d:", choix: ["D tifawin aṭas", "D iberkanen aṭas", "D izeggaɣen", "Am wakal aḥercaw"], explication: "Aman yersen ttuɣalen tazamult ibeɛden ɣef usatilit: qrib −20 ar −25 dB." },
      { question: "Imsizdeg n Lee yettwaseqdac i:", choix: ["Aseɣti n tegnawt", "Asenqes n ujeǧǧiḍ (speckle)", "Abeddel ɣer decibel", "Asenfaṛ n tugna"], explication: "Ajeǧǧiḍ yettak udem n « lemleḥ d yifelfel » i radar; imsizdeg n Lee yessefsay-it u yeḥrez tilisa." },
      { question: "Apiksil yesɛa asezɣer n NDVI n −0,03 s useggas d score z n 2025 qrib 0. Yezmer ad yili:", choix: ["Tames deg 2025", "Aḍegger aẓayan", "Tamnaḍt yettwaɣersen", "Taḥemlet"], explication: "Asezɣer ddaw 0 yerked war aneggez deg 2025: aḍegger s ttawil (tuksa tameqqrant)." }
    ]
  };

  var LECONS = [
    { cle: "l1", duree: "30 min", outils: [] },
    { cle: "l2", duree: "45 min", outils: ["decouper", "projeter", "mosaique"] },
    { cle: "l3", duree: "45 min", outils: ["composite", "calcul"] },
    { cle: "l4", duree: "60 min", outils: ["filtre", "db", "seuil", "surface"] },
    { cle: "l5", duree: "60 min", outils: ["stat", "tendance", "changement", "surface", "automatiser"] }
  ];

  function tableau(t, outils, cles) {
    if (!cles.length) return "";
    var h = '<table class="tab"><tr><th>' + t.th[0] + '</th><th>' + t.th[1] + '</th><th>' + t.th[2] + '</th></tr>';
    cles.forEach(function (k) { h += '<tr><td>' + t.etapes[k] + '</td><td><b>' + outils[k][0].replace(/</g, "&lt;") + '</b></td><td><i>' + outils[k][1].replace(/>/g, "&gt;") + '</i></td></tr>'; });
    return h + '</table>';
  }

  function contenu(lang, logCle, L) {
    var t = TXT[lang], x = t[L.cle];
    var h = x.corps + tableau(t, OUTILS[logCle], L.outils) + (x.apres || "");
    if (L.cle === "l5") h += t.remarque[logCle] + x.script + CODE;
    return h;
  }

  Object.keys(LOG).forEach(function (logCle) {
    var log = LOG[logCle], c = window[log.cours];
    if (!c || !c.niveaux) return;
    var fr = TXT.fr;
    if (!c.niveaux.some(function (n) { return n.id === log.id; })) {
      c.niveaux.push({
        id: log.id, numero: log.numero, titre: fr.niveau.titre, echelle: "1:50 000", resume: fr.niveau.resume,
        lecons: LECONS.map(function (L, i) {
          return { id: log.id + "-l" + (i + 1), titre: fr[L.cle].titre, duree: L.duree, objectifs: fr[L.cle].objectifs,
                   contenu: contenu("fr", logCle, L), exercice: fr[L.cle].exercice };
        }),
        quiz: fr.quiz
      });
    }
    ["en", "ar", "ber"].forEach(function (lang) {
      if (!TXT[lang]) return;
      window.TRAD = window.TRAD || {};
      var D = window.TRAD[lang] = window.TRAD[lang] || {}, t = TXT[lang];
      D[log.id] = { titre: t.niveau.titre, resume: t.niveau.resume, quiz: t.quiz };
      LECONS.forEach(function (L, i) {
        D[log.id + "-l" + (i + 1)] = { titre: t[L.cle].titre, objectifs: t[L.cle].objectifs, contenu: contenu(lang, logCle, L), exercice: t[L.cle].exercice };
      });
    });
  });
})();
