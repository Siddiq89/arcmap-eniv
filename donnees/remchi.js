/*
 * NIVEAU « ÉTUDE HYDROLOGIQUE DU BASSIN VERSANT DE REMCHI (TP) » pour les quatre parcours.
 * ------------------------------------------------------------------
 * Ajoute n13 (ArcMap), p14 (ArcGIS Pro), q15 (QGIS) et t11 (Python) et leurs
 * traductions (en, ar, ber). Même modèle que geoimage.js : texte commun,
 * seuls le tableau des outils et une remarque changent selon le logiciel.
 * MNT RÉEL Copernicus GLO-30 (UTM 30N, 30 m) ; série de pluies FICTIVE.
 * Fichiers : fichiers/TP_Remchi.zip, fichiers/py_13_bassin_remchi.py
 * À charger après geoimage.js, avant app.js.
 */
(function () {
  var OUTILS = {
    arcmap: {
      env: ["Environments : Extent = MNT_Remchi_30m, Cell Size = 30, Snap Raster = MNT_Remchi_30m", "Geoprocessing > Environments > Processing Extent / Raster Analysis"],
      remplir: ["Fill", "ArcToolbox > Spatial Analyst Tools > Hydrology"],
      direction: ["Flow Direction", "ArcToolbox > Spatial Analyst Tools > Hydrology"],
      accumulation: ["Flow Accumulation", "ArcToolbox > Spatial Analyst Tools > Hydrology"],
      reseau: ["Con : Value >= 1111 → 1", "ArcToolbox > Spatial Analyst Tools > Conditional"],
      strahler: ["Stream Order (STRAHLER)", "ArcToolbox > Spatial Analyst Tools > Hydrology"],
      vectoriser: ["Stream to Feature", "ArcToolbox > Spatial Analyst Tools > Hydrology"],
      exutoire: ["Snap Pour Point (Snap distance = 90)", "ArcToolbox > Spatial Analyst Tools > Hydrology"],
      bassin: ["Watershed", "ArcToolbox > Spatial Analyst Tools > Hydrology"],
      polygone: ["Raster to Polygon (Simplify polygons coché)", "ArcToolbox > Conversion Tools > From Raster"],
      geometrie: ["Calculate Geometry (Area km², Perimeter km)", "Table attributaire > clic droit sur un champ"],
      decouper: ["Extract by Mask", "ArcToolbox > Spatial Analyst Tools > Extraction"],
      reclass: ["Reclassify (classes de 50 m)", "ArcToolbox > Spatial Analyst Tools > Reclass"],
      tabuler: ["Zonal Statistics as Table / Tabulate Area", "ArcToolbox > Spatial Analyst Tools > Zonal"],
      pente: ["Slope (DEGREE)", "ArcToolbox > Spatial Analyst Tools > Surface"],
      longueur: ["Flow Length (UPSTREAM)", "ArcToolbox > Spatial Analyst Tools > Hydrology"],
      profil: ["Interpolate Line + Profile Graph", "Customize > Toolbars > 3D Analyst"],
      tableur: ["calcul_hydrologique_remchi.xlsx", "Microsoft Excel / LibreOffice Calc"],
      carte: ["Layout View : Legend, North Arrow, Scale Bar", "View > Layout View ; Insert"]
    },
    pro: {
      env: ["Environments : Extent, Cell Size = 30, Snap Raster = MNT_Remchi_30m", "Analysis > Environments"],
      remplir: ["Fill", "Analysis > Tools > Spatial Analyst > Hydrology"],
      direction: ["Flow Direction (D8)", "Analysis > Tools > Spatial Analyst > Hydrology"],
      accumulation: ["Flow Accumulation", "Analysis > Tools > Spatial Analyst > Hydrology"],
      reseau: ["Con : Value >= 1111 → 1", "Analysis > Tools > Spatial Analyst > Conditional"],
      strahler: ["Stream Order (Strahler)", "Analysis > Tools > Spatial Analyst > Hydrology"],
      vectoriser: ["Stream to Feature", "Analysis > Tools > Spatial Analyst > Hydrology"],
      exutoire: ["Snap Pour Point (Snap distance = 90)", "Analysis > Tools > Spatial Analyst > Hydrology"],
      bassin: ["Watershed", "Analysis > Tools > Spatial Analyst > Hydrology"],
      polygone: ["Raster to Polygon (Simplify polygons)", "Analysis > Tools > Conversion > From Raster"],
      geometrie: ["Calculate Geometry Attributes (km², km)", "Analysis > Tools > Data Management > Features"],
      decouper: ["Extract by Mask", "Analysis > Tools > Spatial Analyst > Extraction"],
      reclass: ["Reclassify (classes de 50 m)", "Analysis > Tools > Spatial Analyst > Reclass"],
      tabuler: ["Zonal Statistics as Table / Tabulate Area", "Analysis > Tools > Spatial Analyst > Zonal"],
      pente: ["Slope (Degree)", "Analysis > Tools > Spatial Analyst > Surface"],
      longueur: ["Flow Length (Upstream)", "Analysis > Tools > Spatial Analyst > Hydrology"],
      profil: ["Stack Profile + Line Chart", "Analysis > Tools > 3D Analyst > Features"],
      tableur: ["calcul_hydrologique_remchi.xlsx", "Microsoft Excel / LibreOffice Calc"],
      carte: ["New Layout : Legend, North Arrow, Scale Bar", "Insert > New Layout"]
    },
    qgis: {
      env: ["SCR du projet = EPSG:32630", "Project > Properties > CRS"],
      remplir: ["r.fill.dir / Fill sinks (Wang & Liu)", "Processing Toolbox > GRASS > Raster / SAGA"],
      direction: ["r.watershed (sortie Drainage direction)", "Processing Toolbox > GRASS > Raster"],
      accumulation: ["r.watershed (sortie Number of cells that drain through each cell)", "Processing Toolbox > GRASS > Raster"],
      reseau: ["r.stream.extract (threshold = 1111)", "Processing Toolbox > GRASS > Raster"],
      strahler: ["Strahler order (SAGA) / r.stream.order", "Processing Toolbox > SAGA > Terrain Analysis - Channels"],
      vectoriser: ["r.stream.extract (sortie vecteur) / r.to.vect", "Processing Toolbox > GRASS > Raster"],
      exutoire: ["Identify Features sur le réseau (lire X, Y de la cellule la plus proche)", "View > Identify Features"],
      bassin: ["r.water.outlet (coordonnées de l'exutoire)", "Processing Toolbox > GRASS > Raster"],
      polygone: ["Polygonize (Raster to Vector)", "Raster > Conversion"],
      geometrie: ["Field Calculator : $area / 1e6 ; $perimeter / 1000", "Attribute Table > Open Field Calculator"],
      decouper: ["Clip raster by mask layer", "Raster > Extraction"],
      reclass: ["Reclassify by table (classes de 50 m)", "Processing Toolbox > Raster analysis"],
      tabuler: ["Zonal statistics / Raster layer unique values report", "Processing Toolbox > Raster analysis"],
      pente: ["Slope", "Raster > Analysis"],
      longueur: ["Flow path length (SAGA) / $length du thalweg", "Processing Toolbox > SAGA > Terrain Analysis - Hydrology"],
      profil: ["Elevation Profile (QGIS 3.26 et plus)", "View > Elevation Profile"],
      tableur: ["calcul_hydrologique_remchi.xlsx", "LibreOffice Calc / Microsoft Excel"],
      carte: ["New Print Layout : légende, flèche du nord, échelle", "Project > New Print Layout"]
    },
    python: {
      env: ["rasterio.open(...).profile", "rasterio"],
      remplir: ["priority-flood (heapq)", "py_13, étape 1.1"],
      direction: ["pentes.argmax(0) → codes 1…128", "py_13, étape 1.2 (numpy)"],
      accumulation: ["boucle de l'amont vers l'aval (np.argsort)", "py_13, étape 1.3"],
      reseau: ["acc >= SEUIL_KM2 * 1e6 / 900", "numpy"],
      strahler: ["boucle Strahler (mx, nb)", "py_13, étape 5"],
      vectoriser: ["rasterio.features.shapes", "rasterio.features"],
      exutoire: ["argmax de l'accumulation dans une fenêtre 7 × 7", "py_13, étape 2"],
      bassin: ["parcours de l'aval vers l'amont", "py_13, étape 2"],
      polygone: ["features.shapes + shapely simplify(15)", "rasterio, shapely, geopandas"],
      geometrie: ["polygone.length, bv.sum() * 900", "shapely, numpy"],
      decouper: ["mnt[bv2]", "numpy"],
      reclass: ["np.arange(..., 50)", "numpy"],
      tabuler: ["np.percentile(z, [95, 50, 5])", "numpy"],
      pente: ["np.gradient + arctan", "numpy"],
      longueur: ["dist[i] = dist[aval[i]] + pas[i]", "py_13, étape 5"],
      profil: ["plt.plot(distance, altitude)", "matplotlib"],
      tableur: ["Gumbel, Body, rationnelle, Mallet-Gauthier", "py_13, étape 6"],
      carte: ["plt.imshow + rapport CSV", "matplotlib, csv"]
    }
  };

  var LOG = {
    arcmap: { cours: "COURS", id: "n13", numero: 13 },
    pro: { cours: "COURS_PRO", id: "p14", numero: 14 },
    qgis: { cours: "COURS_QGIS", id: "q15", numero: 15 },
    python: { cours: "COURS_PYTHON", id: "t11", numero: 11 }
  };

  var CODE = '<pre><code># Extrait de py_13_bassin_remchi.py (étapes 3 et 5) : géométrie et temps de concentration\n' +
    'A = bv.sum() * cell * cell / 1e6                      # km²\n' +
    'P = lisse.length / 1000                               # km\n' +
    'Kc = 0.28 * P / math.sqrt(A)                          # Gravelius\n' +
    'L = Kc * math.sqrt(A) / 1.12 * (1 + math.sqrt(max(0, 1 - (1.12 / Kc) ** 2)))\n' +
    'H5, H50, H95 = np.percentile(z, [95, 50, 5])\n' +
    'Ig = (H5 - H95) / L                                   # m/km\n' +
    'tc_g = (4 * math.sqrt(A) + 1.5 * Lp) / (0.8 * math.sqrt(Hmoy - Hmin))   # Giandotti (h)\n' +
    'Ptc = Pj * (tc / 24) ** B_CLIM                        # Body\n' +
    'Qrat = C_RUISS * (Ptc / tc) * A / 3.6                 # méthode rationnelle (m³/s)</code></pre>';

  var LECONS = [
    { cle: "l1", duree: "30 min", outils: ["env"] },
    { cle: "l2", duree: "45 min", outils: ["remplir", "direction", "accumulation", "reseau", "strahler", "vectoriser"] },
    { cle: "l3", duree: "45 min", outils: ["exutoire", "bassin", "polygone", "geometrie"] },
    { cle: "l4", duree: "45 min", outils: ["decouper", "reclass", "tabuler", "pente"] },
    { cle: "l5", duree: "60 min", outils: ["longueur", "profil", "tableur"] },
    { cle: "l6", duree: "60 min", outils: ["tableur", "carte"] }
  ];

  var TXT = {};

  /* ================================================================ FRANÇAIS */
  TXT.fr = {
    th: ["Étape", "Outil", "Où le trouver"],
    attendu: "Résultats attendus (à ± 5 % près selon vos réglages)",
    etapes: { env: "Régler l'environnement de travail", remplir: "Combler les cuvettes", direction: "Directions d'écoulement D8", accumulation: "Accumulation des flux", reseau: "Extraire le réseau (seuil 1 km²)", strahler: "Ordonner le réseau (Strahler)", vectoriser: "Convertir le réseau en lignes", exutoire: "Recaler l'exutoire sur le réseau", bassin: "Délimiter le bassin versant", polygone: "Convertir le bassin en polygone", geometrie: "Calculer surface et périmètre", decouper: "Découper le MNT sur le bassin", reclass: "Classer les altitudes", tabuler: "Surfaces par classe d'altitude", pente: "Carte des pentes", longueur: "Longueur du plus long chemin", profil: "Profil en long du thalweg", tableur: "Calculs dans le classeur", carte: "Mettre en page la carte finale" },
    remarque: {
      arcmap: '<div class="astuce">ArcMap 10.8 : activez <b>Spatial Analyst</b> et <b>3D Analyst</b> (Customize > Extensions). Travaillez dans une géodatabase fichier <code>C:\\ENIV\\TP\\Remchi\\Remchi.gdb</code> et gardez des noms courts sans espace ni accent (<code>fill</code>, <code>fdir</code>, <code>facc</code>…). Le script <code>py_13_bassin_remchi.py</code> est en Python 3 : lancez-le dans l\'environnement conda <b>eniv</b> pour obtenir le corrigé, puis comparez avec vos résultats.</div>',
      pro: '<div class="astuce">ArcGIS Pro : l\'extension <b>Spatial Analyst</b> est obligatoire, <b>3D Analyst</b> pour Stack Profile. Les outils <b>Fill</b>, <b>Flow Direction</b>, etc. existent aussi en <b>Raster Functions</b> (Imagery > Raster Functions > Hydrology) pour un aperçu immédiat sans écrire de fichier. Le script <code>py_13_bassin_remchi.py</code> tourne dans l\'environnement conda <b>eniv</b> (ou dans un Notebook de Pro après installation de geopandas).</div>',
      qgis: '<div class="astuce">QGIS : utilisez une version avec <b>GRASS</b> (sous Windows, « QGIS Standalone » ou OSGeo4W) et <b>SAGA</b> (extension « Processing Saga NextGen Provider »). Dans <b>r.watershed</b>, laissez « Minimum size of exterior watershed basin » à 1111 cellules pour obtenir aussi les sous-bassins. <b>r.water.outlet</b> demande les coordonnées exactes d\'une cellule du réseau : lisez-les avec l\'outil Identifier. Le script <code>py_13_bassin_remchi.py</code> donne le corrigé.</div>',
      python: '<div class="astuce">Décompressez <code>TP_Remchi.zip</code> dans <code>C:\\ENIV</code>, puis lancez <code>python py_13_bassin_remchi.py</code> dans l\'environnement <b>eniv</b> (moins de 30 s). Le script écrit dans <code>TP\\Sorties\\Remchi</code> : les rasters <code>01_mnt_rempli.tif</code> à <code>05_strahler.tif</code>, <code>bv_remchi.shp</code>, <code>hypsometrie.csv</code>, <code>debits_de_crue.csv</code>, <code>rapport_bassin_remchi.csv</code> et cinq figures (carte, courbe hypsométrique, profil en long, Gumbel, hydrogramme). Modifiez <code>SEUIL_KM2</code>, <code>C_RUISS</code> ou <code>B_CLIM</code> en tête de script pour tester leur effet.</div>'
    },
    niveau: { titre: "TP : étude hydrologique du bassin versant de Remchi", resume: "Un travail pratique complet, du MNT au débit de crue : délimiter le bassin versant de l'oued qui longe Remchi (wilaya de Tlemcen) sur un MNT réel Copernicus de 30 m, calculer ses paramètres géométriques, de relief et de réseau, son temps de concentration, puis estimer les débits de crue de 10 à 100 ans et rédiger la fiche de synthèse." },
    l1: { titre: "Étape 1 : présentation du bassin et préparation des données",
      objectifs: ["Situer Remchi et le bassin étudié", "Connaître les données du TP et leur origine", "Préparer un espace de travail propre en UTM 30N", "Comprendre la démarche complète de l'étude"],
      corps: `<p><b>Remchi</b> est une ville de la wilaya de Tlemcen, à environ 25 km au nord du chef-lieu, bâtie sur un plateau entre 180 et 230 m d'altitude. Un oued descend du sud (les reliefs à plus de 700 m), longe la ville par l'<b>ouest</b> dans une vallée encaissée, puis rejoint la grande vallée au nord-ouest. Lors des orages d'automne, ce type de petit bassin réagit en quelques heures : c'est lui que nous allons étudier. <i>Le nom local de l'oued est à vérifier sur la carte topographique INCT au 1:50 000.</i></p>
<p><b>Démarche de l'étude</b> (une étape = une leçon) :</p>
<ol><li>Préparer les données.</li><li>Prétraiter le MNT : cuvettes, directions, accumulation, réseau.</li><li>Délimiter le bassin et calculer sa forme.</li><li>Étudier le relief (courbe hypsométrique, indices de pente).</li><li>Étudier le réseau et le temps de concentration.</li><li>Estimer les pluies et les débits de crue, puis conclure pour Remchi.</li></ol>
<p><b>Données</b> (<code>TP_Remchi.zip</code>, à décompresser dans <code>C:\\ENIV</code>) :</p>
<table class="tab"><tr><th>Fichier</th><th>Contenu</th></tr>
<tr><td><code>MNT\\MNT_Remchi_30m.tif</code></td><td>MNT <b>réel</b> Copernicus DEM GLO-30, reprojeté en WGS 84 / UTM 30N (EPSG:32630), cellules de 30 m, 18 × 24 km</td></tr>
<tr><td><code>Vecteurs\\exutoire_remchi.shp</code></td><td>Exutoire du bassin (X 641 145, Y 3 881 655), à l'ouest de la ville</td></tr>
<tr><td><code>Vecteurs\\centre_remchi.shp</code></td><td>Centre-ville (repère)</td></tr>
<tr><td><code>Tables\\pluies_max_journalieres_remchi.csv</code></td><td>Pluies maximales journalières 1981-2024 (série <b>fictive</b> pour l'exercice)</td></tr>
<tr><td><code>Tables\\occupation_sol_coefficients.csv</code></td><td>Coefficients de ruissellement par type d'occupation du sol</td></tr>
<tr><td><code>Tables\\calcul_hydrologique_remchi.xlsx</code></td><td>Classeur : vous saisissez vos mesures SIG (cases jaunes), les formules calculent le reste</td></tr></table>
<p><b>Préparation pas à pas :</b></p>
<ol><li>Décompressez le fichier ; vérifiez que vous avez <code>C:\\ENIV\\TP\\Remchi</code>.</li><li>Créez un nouveau document (projet) et ajoutez <code>MNT_Remchi_30m.tif</code> puis les deux couches de points.</li><li>Vérifiez le système de coordonnées : <b>WGS 1984 UTM Zone 30N</b>, unités en mètres, taille de cellule 30 m.</li><li>Lisez les altitudes minimale et maximale du MNT dans les propriétés (environ 70 et 854 m).</li><li>Créez un dossier ou une géodatabase de résultats et réglez l'environnement de géotraitement (tableau ci-dessous).</li></ol>`,
      apres: `<div class="astuce"><b>Pour votre propre étude</b> : le même MNT se télécharge gratuitement sur le Copernicus Browser ou sur OpenTopography (Copernicus GLO-30), voir le niveau « Acquisition de données ». Pensez toujours à le reprojeter en UTM 30N avant tout calcul de surface ou de pente.</div>`,
      exercice: `<ol><li>Mesurez la distance entre l'exutoire et le centre de Remchi.</li><li>Affichez le MNT avec un ombrage (Hillshade) et décrivez le relief : où sont le plateau de Remchi, la vallée de l'oued, les reliefs du sud ?</li><li>Notez dans votre compte rendu la source exacte du MNT et sa résolution.</li></ol>` },
    l2: { titre: "Étape 2 : prétraitement hydrologique du MNT",
      objectifs: ["Combler les cuvettes du MNT", "Calculer les directions d'écoulement D8", "Calculer l'accumulation des flux", "Extraire et ordonner le réseau hydrographique"],
      corps: `<p>Un MNT brut contient des <b>cuvettes</b> (cellules plus basses que toutes leurs voisines) où l'eau se bloquerait. On les comble, puis chaque cellule reçoit une <b>direction</b> vers la voisine de plus forte pente (méthode <b>D8</b> : 1 = est, 2 = sud-est, 4 = sud, 8 = sud-ouest, 16 = ouest, 32 = nord-ouest, 64 = nord, 128 = nord-est). L'<b>accumulation</b> compte, pour chaque cellule, le nombre de cellules qui s'y écoulent : les fortes valeurs dessinent les cours d'eau.</p>
<ol><li><b>Fill</b> sur <code>MNT_Remchi_30m</code> → <code>fill</code>. Contrôle : <code>fill − MNT</code> doit être ≥ 0 partout.</li><li><b>Flow Direction</b> sur <code>fill</code> → <code>fdir</code> (8 valeurs seulement).</li><li><b>Flow Accumulation</b> sur <code>fdir</code> → <code>facc</code>. Affichez-le en classes géométriques ou en étirement logarithmique.</li><li><b>Seuil du réseau</b> : 1 km² = 1 000 000 / (30 × 30) ≈ <b>1111 cellules</b>. <code>Con(facc >= 1111, 1)</code> → <code>reseau</code>.</li><li><b>Stream Order</b> (Strahler) sur <code>reseau</code> et <code>fdir</code> → <code>strahler</code>.</li><li><b>Stream to Feature</b> → <code>reseau_lignes</code> (lignes avec le champ d'ordre).</li></ol>`,
      apres: `<div class="astuce"><b>Le seuil change tout</b> : avec 0,5 km² le réseau est plus dense, avec 2 km² il ne garde que les grands talwegs. 1 km² est un bon compromis pour un MNT de 30 m dans une région semi-aride ; justifiez votre choix en le comparant à la carte topographique.</div>`,
      exercice: `<ol><li>Quelle est la valeur maximale de <code>facc</code> ? Convertissez-la en km².</li><li>Comparez le réseau obtenu avec un seuil de 500, 1111 et 2222 cellules.</li><li>Superposez le réseau sur une image satellite (fond de carte ou SAS Planet) : les talwegs tombent-ils sur les vrais oueds ?</li></ol>` },
    l3: { titre: "Étape 3 : délimitation du bassin et paramètres géométriques",
      objectifs: ["Recaler l'exutoire sur le réseau", "Délimiter le bassin versant de Remchi", "Calculer surface, périmètre et indice de Gravelius", "Calculer le rectangle équivalent"],
      corps: `<p>Le bassin versant est l'ensemble des cellules dont l'eau passe par l'<b>exutoire</b>. Le point fourni doit d'abord être posé exactement sur la cellule de plus forte accumulation voisine, sinon on obtient un bassin minuscule.</p>
<ol><li><b>Snap Pour Point</b> : <code>exutoire_remchi</code>, raster <code>facc</code>, distance 90 m → <code>exu_recale</code>.</li><li><b>Watershed</b> : <code>fdir</code> + <code>exu_recale</code> → <code>bv</code> (raster d'une seule valeur).</li><li><b>Raster to Polygon</b> (simplification cochée) → <code>bv_remchi</code>.</li><li>Ajoutez les champs <code>A_KM2</code> et <code>P_KM</code> et calculez la surface (km²) et le périmètre (km).</li><li>Calculez dans le classeur l'<b>indice de compacité de Gravelius</b> <code>Kc = 0,28 P / √A</code> (1 = cercle ; plus il est grand, plus le bassin est allongé).</li><li>Calculez le <b>rectangle équivalent</b> : <code>L = Kc √A / 1,12 × [1 + √(1 − (1,12 / Kc)²)]</code> et <code>l = P / 2 − L</code>.</li></ol>`,
      apres: `<div class="astuce"><b>Résultats attendus</b> : A ≈ <b>77 km²</b>, P ≈ 60 à 64 km (le périmètre dépend de la simplification du polygone), Kc ≈ <b>2,0</b> (bassin très allongé), L ≈ 28 à 29 km, l ≈ 2,6 à 2,8 km. Un bassin allongé concentre ses eaux plus lentement qu'un bassin ramassé de même surface.</div>`,
      exercice: `<ol><li>Que se passe-t-il si vous lancez Watershed avec le point non recalé ?</li><li>Calculez P avec et sans simplification du polygone : de combien Kc change-t-il ?</li><li>Dessinez le rectangle équivalent à l'échelle et comparez-le à la forme réelle du bassin.</li></ol>` },
    l4: { titre: "Étape 4 : relief et courbe hypsométrique",
      objectifs: ["Calculer les altitudes caractéristiques", "Tracer la courbe hypsométrique", "Calculer l'indice de pente global et la dénivelée spécifique", "Classer le relief selon l'ORSTOM"],
      corps: `<p>La <b>courbe hypsométrique</b> donne, pour chaque altitude, le pourcentage de la surface du bassin situé au-dessus. On en tire <b>H5</b> et <b>H95</b> (altitudes dépassées par 5 % et 95 % de la surface) et <b>H50</b> (altitude médiane).</p>
<ol><li><b>Extract by Mask</b> : MNT découpé par <code>bv</code> → <code>mnt_bv</code>. Lisez Hmin, Hmax et Hmoy dans ses statistiques.</li><li><b>Reclassify</b> en classes de 50 m (100-150, 150-200… 700-750) → <code>classes_alt</code>.</li><li><b>Zonal Statistics as Table</b> (ou Tabulate Area) : surface de chaque classe ; exportez la table vers le classeur.</li><li>Dans le tableur : surface cumulée depuis le haut (%) puis graphique altitude / % de surface = courbe hypsométrique. Lisez H5, H50, H95.</li><li>Indice de pente global <code>Ig = (H5 − H95) / L</code> (m/km) et dénivelée spécifique <code>Ds = Ig √A</code> (m).</li><li><b>Slope</b> sur <code>mnt_bv</code> pour la pente moyenne en degrés.</li></ol>
<table class="tab"><tr><th>Classe ORSTOM</th><th>Ig (m/km)</th><th>Ds (m)</th></tr><tr><td>R1 / D1 très faible</td><td>&lt; 2</td><td>&lt; 10</td></tr><tr><td>R2 / D2 faible</td><td>2 – 5</td><td>10 – 25</td></tr><tr><td>R3 / D3 assez faible</td><td>5 – 10</td><td>25 – 50</td></tr><tr><td>R4 / D4 modéré</td><td>10 – 20</td><td>50 – 100</td></tr><tr><td>R5 / D5 assez fort</td><td>20 – 50</td><td>100 – 250</td></tr><tr><td>R6 / D6 fort</td><td>50 – 100</td><td>250 – 500</td></tr><tr><td>R7 / D7 très fort</td><td>&gt; 100</td><td>&gt; 500</td></tr></table>`,
      apres: `<div class="astuce"><b>Résultats attendus</b> : Hmin ≈ 98 m, Hmax ≈ 704 m, Hmoy ≈ 308 m, H5 ≈ 475 m, H50 ≈ 289 m, H95 ≈ 194 m, Ig ≈ <b>9,6 m/km</b> (R3, relief assez faible, à la limite de R4), Ds ≈ <b>85 m</b> (D4, relief modéré), pente moyenne ≈ 4°. La courbe concave en haut montre un bassin surtout formé de plateaux, avec une petite tête montagneuse au sud.</div>`,
      exercice: `<ol><li>Tracez la courbe hypsométrique et marquez H5, H50, H95.</li><li>Pourquoi utilise-t-on H5 et H95 plutôt que Hmax et Hmin pour Ig ?</li><li>Classez le relief avec Ig puis avec Ds : les deux classements sont-ils d'accord ? Lequel est le plus fiable pour comparer des bassins de tailles différentes ?</li></ol>` },
    l5: { titre: "Étape 5 : réseau hydrographique et temps de concentration",
      objectifs: ["Caractériser le réseau (Strahler, Dd, Rc)", "Mesurer le thalweg principal et tracer son profil en long", "Calculer le temps de concentration par trois formules", "Choisir et justifier une valeur de tc"],
      corps: `<ol><li><b>Ordres de Strahler</b> : comptez le nombre de tronçons de chaque ordre dans <code>reseau_lignes</code> (Summary Statistics ou sélection par attribut). Rapport de confluence <code>Rc = Nn / Nn+1</code>.</li><li><b>Longueur totale du réseau</b> Lt (somme des longueurs des lignes dans le bassin) et <b>densité de drainage</b> <code>Dd = Lt / A</code> (km/km²).</li><li><b>Flow Length</b> (UPSTREAM) limité au bassin : sa valeur maximale = longueur du <b>thalweg principal</b> Lp. Repérez la cellule source et suivez le thalweg jusqu'à l'exutoire.</li><li><b>Profil en long</b> du thalweg : dénivelée et pente moyenne <code>Ip = ΔH / Lp</code>.</li><li><b>Temps de concentration</b> (temps mis par l'eau tombée au point le plus éloigné pour atteindre l'exutoire), dans le classeur :
<ul><li>Giandotti : <code>tc = (4 √A + 1,5 Lp) / (0,8 √(Hmoy − Hmin))</code> (h ; A en km², Lp en km)</li><li>Kirpich : <code>tc = 0,01947 Lp<sup>0,77</sup> Ip<sup>−0,385</sup></code> (min ; Lp en m, Ip en m/m)</li><li>Passini : <code>tc = 0,108 (A Lp)<sup>1/3</sup> / √Ip</code> (h)</li></ul></li></ol>`,
      apres: `<div class="astuce"><b>Résultats attendus</b> : 21 tronçons d'ordre 1, 5 d'ordre 2, 2 d'ordre 3, 1 d'ordre 4 (Strahler 4), Rc ≈ 2,9, Lt ≈ 69 km, Dd ≈ <b>0,89 km/km²</b> (drainage faible, sols perméables et plateaux), Lp ≈ <b>25 km</b>, ΔH ≈ 600 m, Ip ≈ 2,4 %. tc : Giandotti ≈ <b>6,3 h</b>, Kirpich ≈ 3,4 h, Passini ≈ 8,8 h. On retient en général <b>Giandotti</b>, formule la plus utilisée en Algérie et proche de la moyenne des trois ; la vitesse correspondante (Lp / tc ≈ 4 km/h) est réaliste.</div>`,
      exercice: `<ol><li>Tracez le profil en long : où la pente est-elle la plus forte ? Pourquoi ?</li><li>Calculez la moyenne des trois tc et comparez-la à Giandotti.</li><li>Refaites Dd avec un seuil de 0,5 km² : que concluez-vous sur la sensibilité de cet indice ?</li></ol>` },
    l6: { titre: "Étape 6 : pluies, débits de crue et synthèse pour Remchi",
      objectifs: ["Ajuster une loi de Gumbel aux pluies maximales journalières", "Passer à la pluie de durée tc (formule de Body)", "Estimer les débits de pointe de 10 à 100 ans", "Tracer l'hydrogramme de crue et rédiger la synthèse"],
      corps: `<ol><li><b>Statistiques</b> de <code>PJMAX_MM</code> (feuille « Pluies ») : moyenne, écart-type s, coefficient de variation Cv.</li><li><b>Loi de Gumbel</b> (méthode des moments) : <code>α = 0,78 s</code>, <code>x0 = moyenne − 0,577 α</code>, puis <code>Pj,T = x0 + α u</code> avec <code>u = −ln(−ln(1 − 1/T))</code>. Vérifiez l'ajustement sur un graphique (fréquence de Hazen <code>F = (i − 0,5) / n</code>).</li><li><b>Pluie de courte durée</b> (formule de Body, ANRH) : <code>Ptc = Pj,T (tc / 24)<sup>b</sup></code> avec l'exposant climatique b ≈ 0,37 pour la région de Tlemcen ; intensité <code>i = Ptc / tc</code> (mm/h).</li><li><b>Coefficient de ruissellement</b> pondéré par l'occupation du sol (<code>occupation_sol_coefficients.csv</code>, à vérifier sur image) : <code>C = Σ Ci Si / A ≈ 0,34</code>.</li><li><b>Débits de pointe</b> pour T = 10, 20, 50, 100 ans :<ul><li>méthode rationnelle <code>Q = C i A / 3,6</code> (m³/s ; i en mm/h, A en km²)</li><li>Mallet-Gauthier <code>Q = 2K log(1 + 20 Pa) × A / √Lp × √(1 + 4 log T − log A)</code> (Pa en m, K = 2)</li></ul></li><li><b>Hydrogramme de Sokolovsky</b> : montée <code>Q = Qmax (t / tm)²</code>, décrue <code>Q = Qmax ((tm + td − t) / td)³</code> avec tm = tc et td = 2,5 tm.</li><li><b>Carte finale</b> : bassin, réseau par ordre de Strahler, exutoire, Remchi, légende, échelle, nord, source du MNT, auteur.</li></ol>`,
      apres: `<div class="astuce"><b>Résultats attendus</b> (série fictive) : moyenne ≈ 41,4 mm, s ≈ 16,1 mm, Cv ≈ 0,39, α ≈ 12,6 mm, x0 ≈ 34,2 mm.<table class="tab"><tr><th>T (ans)</th><th>Pj,T (mm)</th><th>Ptc (mm)</th><th>i (mm/h)</th><th>Q rationnelle (m³/s)</th><th>Q Mallet-Gauthier (m³/s)</th></tr><tr><td>10</td><td>62,4</td><td>38,1</td><td>6,0</td><td>44</td><td>101</td></tr><tr><td>20</td><td>71,5</td><td>43,6</td><td>6,9</td><td>50</td><td>119</td></tr><tr><td>50</td><td>83,2</td><td>50,8</td><td>8,0</td><td>59</td><td>140</td></tr><tr><td>100</td><td>92,0</td><td>56,1</td><td>8,9</td><td>65</td><td>153</td></tr></table>Les deux méthodes donnent un rapport de 1 à 2,4 : c'est normal, et c'est pourquoi on retient une <b>fourchette</b> et, pour dimensionner un ouvrage qui protège la ville, la valeur la plus prudente. Crue centennale : volume ≈ 1,4 hm³ (hydrogramme rationnel), base ≈ 22 h.</div>
<p><b>Synthèse à rédiger</b> (1 page) : fiche d'identité du bassin (tableau de tous les paramètres), interprétation (bassin allongé, relief modéré, drainage faible donc crues lentes à monter mais volumineuses), débits retenus, et <b>conséquences pour Remchi</b> : quartiers ouest proches du lit, ponts et dalots de la route à vérifier pour Q100, zones à ne pas urbaniser (voir le niveau « MNT, hydrologie et inondations » pour la carte des zones inondables).</p>`,
      script: `<p>Le script <code>py_13_bassin_remchi.py</code> (à télécharger ci-dessous, aussi dans <code>TP_Remchi.zip</code>) refait toute l'étude et sert de <b>corrigé</b>. Voici les formules clés :</p>`,
      exercice: `<ol><li>Remplissez le classeur avec <b>vos</b> mesures et comparez vos débits au tableau ci-dessus.</li><li>Refaites le calcul avec C = 0,45 (urbanisation future) : de combien augmente Q100 ?</li><li>Tracez l'hydrogramme de la crue centennale et calculez son volume.</li><li>Rédigez la synthèse et produisez la carte finale au format A4.</li></ol>` },
    quiz: [
      { question: "Combien de cellules de 30 m faut-il pour drainer 1 km² ?", choix: ["30", "333", "1111", "10 000"], explication: "1 000 000 m² / 900 m² ≈ 1111 cellules." },
      { question: "Pourquoi recaler l'exutoire avec Snap Pour Point ?", choix: ["Pour changer de projection", "Pour le placer sur la cellule de plus forte accumulation voisine", "Pour lisser le MNT", "Pour calculer la pente"], explication: "Un point posé à côté du thalweg donne un bassin de quelques cellules seulement." },
      { question: "Un indice de Gravelius Kc ≈ 2 signifie que le bassin est :", choix: ["Presque circulaire", "Très allongé", "Très pentu", "Très urbanisé"], explication: "Kc = 1 pour un cercle ; plus il augmente, plus le bassin est allongé." },
      { question: "H5 est l'altitude :", choix: ["Dépassée par 5 % de la surface du bassin", "Du point situé à 5 km de l'exutoire", "Minimale plus 5 m", "Moyenne des 5 points les plus hauts"], explication: "On lit H5 et H95 sur la courbe hypsométrique." },
      { question: "La formule de Giandotti donne :", choix: ["Le débit de pointe", "Le temps de concentration", "La pluie décennale", "La densité de drainage"], explication: "tc = (4√A + 1,5 L) / (0,8 √(Hmoy − Hmin)), en heures." },
      { question: "Dans la loi de Gumbel, la pluie de période de retour T vaut :", choix: ["moyenne × T", "x0 + α × (−ln(−ln(1 − 1/T)))", "α / T", "x0 − α × T"], explication: "u = −ln(−ln(1 − 1/T)) est la variable réduite de Gumbel." },
      { question: "Méthode rationnelle : C = 0,34, i = 8,9 mm/h, A = 77 km². Q vaut environ :", choix: ["6,5 m³/s", "65 m³/s", "650 m³/s", "233 m³/s"], explication: "Q = 0,34 × 8,9 × 77 / 3,6 ≈ 65 m³/s." }
    ]
  };

  /* ================================================================ ENGLISH */
  TXT.en = {
    th: ["Step", "Tool", "Where to find it"],
    etapes: { env: "Set the working environment", remplir: "Fill the sinks", direction: "D8 flow directions", accumulation: "Flow accumulation", reseau: "Extract the network (1 km² threshold)", strahler: "Order the network (Strahler)", vectoriser: "Convert the network to lines", exutoire: "Snap the outlet onto the network", bassin: "Delineate the watershed", polygone: "Convert the watershed to a polygon", geometrie: "Compute area and perimeter", decouper: "Clip the DEM to the watershed", reclass: "Classify the elevations", tabuler: "Area per elevation class", pente: "Slope map", longueur: "Length of the longest flow path", profil: "Longitudinal profile of the main channel", tableur: "Calculations in the workbook", carte: "Lay out the final map" },
    remarque: {
      arcmap: '<div class="astuce">ArcMap 10.8: enable <b>Spatial Analyst</b> and <b>3D Analyst</b> (Customize > Extensions). Work in a file geodatabase <code>C:\\ENIV\\TP\\Remchi\\Remchi.gdb</code> and keep short names without spaces or accents (<code>fill</code>, <code>fdir</code>, <code>facc</code>…). The script <code>py_13_bassin_remchi.py</code> is Python 3: run it in the <b>eniv</b> conda environment to get the answer key, then compare with your results.</div>',
      pro: '<div class="astuce">ArcGIS Pro: the <b>Spatial Analyst</b> extension is required, <b>3D Analyst</b> for Stack Profile. <b>Fill</b>, <b>Flow Direction</b> etc. also exist as <b>Raster Functions</b> (Imagery > Raster Functions > Hydrology) for an instant preview without writing files. The script <code>py_13_bassin_remchi.py</code> runs in the <b>eniv</b> conda environment (or in a Pro Notebook once geopandas is installed).</div>',
      qgis: '<div class="astuce">QGIS: use a build with <b>GRASS</b> (on Windows, "QGIS Standalone" or OSGeo4W) and <b>SAGA</b> (plugin "Processing Saga NextGen Provider"). In <b>r.watershed</b>, set "Minimum size of exterior watershed basin" to 1111 cells to also get the sub-basins. <b>r.water.outlet</b> needs the exact coordinates of a network cell: read them with the Identify tool. The script <code>py_13_bassin_remchi.py</code> gives the answer key.</div>',
      python: '<div class="astuce">Unzip <code>TP_Remchi.zip</code> into <code>C:\\ENIV</code>, then run <code>python py_13_bassin_remchi.py</code> in the <b>eniv</b> environment (under 30 s). The script writes to <code>TP\\Sorties\\Remchi</code>: rasters <code>01_mnt_rempli.tif</code> to <code>05_strahler.tif</code>, <code>bv_remchi.shp</code>, <code>hypsometrie.csv</code>, <code>debits_de_crue.csv</code>, <code>rapport_bassin_remchi.csv</code> and five figures (map, hypsometric curve, longitudinal profile, Gumbel, hydrograph). Change <code>SEUIL_KM2</code>, <code>C_RUISS</code> or <code>B_CLIM</code> at the top of the script to test their effect.</div>'
    },
    niveau: { titre: "Practical: hydrological study of the Remchi watershed", resume: "A complete practical, from DEM to flood discharge: delineate the watershed of the wadi that runs past Remchi (Tlemcen province) on a real 30 m Copernicus DEM, compute its geometric, relief and network parameters and its time of concentration, then estimate the 10- to 100-year flood discharges and write the summary sheet." },
    l1: { titre: "Step 1: the watershed and data preparation",
      objectifs: ["Locate Remchi and the studied watershed", "Know the practical's data and where they come from", "Prepare a clean workspace in UTM 30N", "Understand the whole study workflow"],
      corps: `<p><b>Remchi</b> is a town in Tlemcen province, about 25 km north of the provincial capital, built on a plateau between 180 and 230 m. A wadi flows down from the south (relief above 700 m), runs along the <b>west</b> side of the town in an incised valley, then joins the main valley to the north-west. During autumn storms this kind of small watershed responds within hours: this is the one we study. <i>Check the local name of the wadi on the INCT 1:50,000 topographic map.</i></p>
<p><b>Study workflow</b> (one step = one lesson):</p>
<ol><li>Prepare the data.</li><li>Preprocess the DEM: sinks, directions, accumulation, network.</li><li>Delineate the watershed and compute its shape.</li><li>Study the relief (hypsometric curve, slope indices).</li><li>Study the network and the time of concentration.</li><li>Estimate rainfall and flood discharges, then conclude for Remchi.</li></ol>
<p><b>Data</b> (<code>TP_Remchi.zip</code>, unzip into <code>C:\\ENIV</code>):</p>
<table class="tab"><tr><th>File</th><th>Content</th></tr>
<tr><td><code>MNT\\MNT_Remchi_30m.tif</code></td><td><b>Real</b> Copernicus DEM GLO-30, reprojected to WGS 84 / UTM 30N (EPSG:32630), 30 m cells, 18 × 24 km</td></tr>
<tr><td><code>Vecteurs\\exutoire_remchi.shp</code></td><td>Watershed outlet (X 641,145, Y 3,881,655), west of the town</td></tr>
<tr><td><code>Vecteurs\\centre_remchi.shp</code></td><td>Town centre (landmark)</td></tr>
<tr><td><code>Tables\\pluies_max_journalieres_remchi.csv</code></td><td>Annual maximum daily rainfall 1981-2024 (<b>fictional</b> series for the exercise)</td></tr>
<tr><td><code>Tables\\occupation_sol_coefficients.csv</code></td><td>Runoff coefficients by land-cover type</td></tr>
<tr><td><code>Tables\\calcul_hydrologique_remchi.xlsx</code></td><td>Workbook: you type your GIS measurements (yellow cells), the formulas compute the rest</td></tr></table>
<p><b>Step-by-step preparation:</b></p>
<ol><li>Unzip the file; check that you have <code>C:\\ENIV\\TP\\Remchi</code>.</li><li>Create a new map document (project) and add <code>MNT_Remchi_30m.tif</code> and both point layers.</li><li>Check the coordinate system: <b>WGS 1984 UTM Zone 30N</b>, metres, 30 m cell size.</li><li>Read the DEM minimum and maximum elevations in its properties (about 70 and 854 m).</li><li>Create an output folder or geodatabase and set the geoprocessing environment (table below).</li></ol>`,
      apres: `<div class="astuce"><b>For your own study</b>: the same DEM can be downloaded free from the Copernicus Browser or OpenTopography (Copernicus GLO-30), see the "Data acquisition" level. Always reproject it to UTM 30N before computing areas or slopes.</div>`,
      exercice: `<ol><li>Measure the distance between the outlet and the centre of Remchi.</li><li>Display the DEM with a hillshade and describe the relief: where are the Remchi plateau, the wadi valley, the southern relief?</li><li>Write down the exact DEM source and resolution in your report.</li></ol>` },
    l2: { titre: "Step 2: hydrological preprocessing of the DEM",
      objectifs: ["Fill the DEM sinks", "Compute D8 flow directions", "Compute flow accumulation", "Extract and order the stream network"],
      corps: `<p>A raw DEM contains <b>sinks</b> (cells lower than all their neighbours) where water would get stuck. We fill them, then each cell gets a <b>direction</b> towards its steepest neighbour (<b>D8</b> method: 1 = east, 2 = south-east, 4 = south, 8 = south-west, 16 = west, 32 = north-west, 64 = north, 128 = north-east). <b>Accumulation</b> counts, for each cell, the number of cells draining into it: high values draw the streams.</p>
<ol><li><b>Fill</b> on <code>MNT_Remchi_30m</code> → <code>fill</code>. Check: <code>fill − DEM</code> must be ≥ 0 everywhere.</li><li><b>Flow Direction</b> on <code>fill</code> → <code>fdir</code> (only 8 values).</li><li><b>Flow Accumulation</b> on <code>fdir</code> → <code>facc</code>. Display it with geometric classes or a logarithmic stretch.</li><li><b>Network threshold</b>: 1 km² = 1,000,000 / (30 × 30) ≈ <b>1111 cells</b>. <code>Con(facc >= 1111, 1)</code> → <code>reseau</code>.</li><li><b>Stream Order</b> (Strahler) on <code>reseau</code> and <code>fdir</code> → <code>strahler</code>.</li><li><b>Stream to Feature</b> → <code>reseau_lignes</code> (lines with the order field).</li></ol>`,
      apres: `<div class="astuce"><b>The threshold changes everything</b>: with 0.5 km² the network is denser, with 2 km² only the main valleys remain. 1 km² is a good compromise for a 30 m DEM in a semi-arid region; justify your choice by comparing with the topographic map.</div>`,
      exercice: `<ol><li>What is the maximum value of <code>facc</code>? Convert it to km².</li><li>Compare the network obtained with thresholds of 500, 1111 and 2222 cells.</li><li>Overlay the network on a satellite image (basemap or SAS Planet): do the channels fall on the real wadis?</li></ol>` },
    l3: { titre: "Step 3: watershed delineation and geometric parameters",
      objectifs: ["Snap the outlet onto the network", "Delineate the Remchi watershed", "Compute area, perimeter and Gravelius index", "Compute the equivalent rectangle"],
      corps: `<p>The watershed is the set of cells whose water passes through the <b>outlet</b>. The given point must first be placed exactly on the neighbouring cell with the highest accumulation, otherwise you get a tiny watershed.</p>
<ol><li><b>Snap Pour Point</b>: <code>exutoire_remchi</code>, raster <code>facc</code>, distance 90 m → <code>exu_recale</code>.</li><li><b>Watershed</b>: <code>fdir</code> + <code>exu_recale</code> → <code>bv</code> (single-value raster).</li><li><b>Raster to Polygon</b> (simplify checked) → <code>bv_remchi</code>.</li><li>Add the fields <code>A_KM2</code> and <code>P_KM</code> and compute area (km²) and perimeter (km).</li><li>In the workbook, compute the <b>Gravelius compactness index</b> <code>Kc = 0.28 P / √A</code> (1 = circle; the larger it is, the more elongated the watershed).</li><li>Compute the <b>equivalent rectangle</b>: <code>L = Kc √A / 1.12 × [1 + √(1 − (1.12 / Kc)²)]</code> and <code>l = P / 2 − L</code>.</li></ol>`,
      apres: `<div class="astuce"><b>Expected results</b>: A ≈ <b>77 km²</b>, P ≈ 60 to 64 km (the perimeter depends on polygon simplification), Kc ≈ <b>2.0</b> (very elongated), L ≈ 28 to 29 km, l ≈ 2.6 to 2.8 km. An elongated watershed concentrates its water more slowly than a compact one of the same area.</div>`,
      exercice: `<ol><li>What happens if you run Watershed with the unsnapped point?</li><li>Compute P with and without polygon simplification: how much does Kc change?</li><li>Draw the equivalent rectangle to scale and compare it with the real shape.</li></ol>` },
    l4: { titre: "Step 4: relief and hypsometric curve",
      objectifs: ["Compute the characteristic elevations", "Draw the hypsometric curve", "Compute the global slope index and the specific height difference", "Classify the relief with the ORSTOM scheme"],
      corps: `<p>The <b>hypsometric curve</b> gives, for each elevation, the percentage of the watershed area above it. From it we read <b>H5</b> and <b>H95</b> (elevations exceeded by 5% and 95% of the area) and <b>H50</b> (median elevation).</p>
<ol><li><b>Extract by Mask</b>: DEM clipped by <code>bv</code> → <code>mnt_bv</code>. Read Hmin, Hmax and Hmean in its statistics.</li><li><b>Reclassify</b> into 50 m classes (100-150, 150-200… 700-750) → <code>classes_alt</code>.</li><li><b>Zonal Statistics as Table</b> (or Tabulate Area): area of each class; export the table to the workbook.</li><li>In the spreadsheet: cumulative area from the top (%) then a chart of elevation vs % of area = hypsometric curve. Read H5, H50, H95.</li><li>Global slope index <code>Ig = (H5 − H95) / L</code> (m/km) and specific height difference <code>Ds = Ig √A</code> (m).</li><li><b>Slope</b> on <code>mnt_bv</code> for the mean slope in degrees.</li></ol>
<table class="tab"><tr><th>ORSTOM class</th><th>Ig (m/km)</th><th>Ds (m)</th></tr><tr><td>R1 / D1 very low</td><td>&lt; 2</td><td>&lt; 10</td></tr><tr><td>R2 / D2 low</td><td>2 – 5</td><td>10 – 25</td></tr><tr><td>R3 / D3 rather low</td><td>5 – 10</td><td>25 – 50</td></tr><tr><td>R4 / D4 moderate</td><td>10 – 20</td><td>50 – 100</td></tr><tr><td>R5 / D5 rather strong</td><td>20 – 50</td><td>100 – 250</td></tr><tr><td>R6 / D6 strong</td><td>50 – 100</td><td>250 – 500</td></tr><tr><td>R7 / D7 very strong</td><td>&gt; 100</td><td>&gt; 500</td></tr></table>`,
      apres: `<div class="astuce"><b>Expected results</b>: Hmin ≈ 98 m, Hmax ≈ 704 m, Hmean ≈ 308 m, H5 ≈ 475 m, H50 ≈ 289 m, H95 ≈ 194 m, Ig ≈ <b>9.6 m/km</b> (R3, rather low relief, at the R4 limit), Ds ≈ <b>85 m</b> (D4, moderate relief), mean slope ≈ 4°. The curve, concave at the top, shows a watershed made mostly of plateaus with a small mountainous head to the south.</div>`,
      exercice: `<ol><li>Draw the hypsometric curve and mark H5, H50, H95.</li><li>Why use H5 and H95 rather than Hmax and Hmin for Ig?</li><li>Classify the relief with Ig then with Ds: do they agree? Which is more reliable for comparing watersheds of different sizes?</li></ol>` },
    l5: { titre: "Step 5: stream network and time of concentration",
      objectifs: ["Characterise the network (Strahler, Dd, Rc)", "Measure the main channel and draw its longitudinal profile", "Compute the time of concentration with three formulas", "Choose and justify a tc value"],
      corps: `<ol><li><b>Strahler orders</b>: count the segments of each order in <code>reseau_lignes</code> (Summary Statistics or select by attribute). Bifurcation ratio <code>Rc = Nn / Nn+1</code>.</li><li><b>Total network length</b> Lt (sum of line lengths inside the watershed) and <b>drainage density</b> <code>Dd = Lt / A</code> (km/km²).</li><li><b>Flow Length</b> (UPSTREAM) restricted to the watershed: its maximum = length of the <b>main channel</b> Lp. Find the source cell and follow the channel to the outlet.</li><li><b>Longitudinal profile</b> of the channel: height difference and mean slope <code>Ip = ΔH / Lp</code>.</li><li><b>Time of concentration</b> (time for water falling at the most remote point to reach the outlet), in the workbook:
<ul><li>Giandotti: <code>tc = (4 √A + 1.5 Lp) / (0.8 √(Hmean − Hmin))</code> (h; A in km², Lp in km)</li><li>Kirpich: <code>tc = 0.01947 Lp<sup>0.77</sup> Ip<sup>−0.385</sup></code> (min; Lp in m, Ip in m/m)</li><li>Passini: <code>tc = 0.108 (A Lp)<sup>1/3</sup> / √Ip</code> (h)</li></ul></li></ol>`,
      apres: `<div class="astuce"><b>Expected results</b>: 21 first-order segments, 5 second-order, 2 third-order, 1 fourth-order (Strahler 4), Rc ≈ 2.9, Lt ≈ 69 km, Dd ≈ <b>0.89 km/km²</b> (low drainage, permeable soils and plateaus), Lp ≈ <b>25 km</b>, ΔH ≈ 600 m, Ip ≈ 2.4%. tc: Giandotti ≈ <b>6.3 h</b>, Kirpich ≈ 3.4 h, Passini ≈ 8.8 h. <b>Giandotti</b> is usually retained, the most widely used formula in Algeria and close to the mean of the three; the matching velocity (Lp / tc ≈ 4 km/h) is realistic.</div>`,
      exercice: `<ol><li>Draw the longitudinal profile: where is the slope steepest? Why?</li><li>Compute the mean of the three tc values and compare it with Giandotti.</li><li>Recompute Dd with a 0.5 km² threshold: what do you conclude about the sensitivity of this index?</li></ol>` },
    l6: { titre: "Step 6: rainfall, flood discharges and summary for Remchi",
      objectifs: ["Fit a Gumbel distribution to annual maximum daily rainfall", "Derive rainfall of duration tc (Body formula)", "Estimate 10- to 100-year peak discharges", "Draw the flood hydrograph and write the summary"],
      corps: `<ol><li><b>Statistics</b> of <code>PJMAX_MM</code> ("Pluies" sheet): mean, standard deviation s, coefficient of variation Cv.</li><li><b>Gumbel distribution</b> (method of moments): <code>α = 0.78 s</code>, <code>x0 = mean − 0.577 α</code>, then <code>Pj,T = x0 + α u</code> with <code>u = −ln(−ln(1 − 1/T))</code>. Check the fit on a chart (Hazen plotting position <code>F = (i − 0.5) / n</code>).</li><li><b>Short-duration rainfall</b> (Body formula, ANRH): <code>Ptc = Pj,T (tc / 24)<sup>b</sup></code> with climatic exponent b ≈ 0.37 for the Tlemcen region; intensity <code>i = Ptc / tc</code> (mm/h).</li><li><b>Runoff coefficient</b> weighted by land cover (<code>occupation_sol_coefficients.csv</code>, to be checked on imagery): <code>C = Σ Ci Si / A ≈ 0.34</code>.</li><li><b>Peak discharges</b> for T = 10, 20, 50, 100 years:<ul><li>rational method <code>Q = C i A / 3.6</code> (m³/s; i in mm/h, A in km²)</li><li>Mallet-Gauthier <code>Q = 2K log(1 + 20 Pa) × A / √Lp × √(1 + 4 log T − log A)</code> (Pa in m, K = 2)</li></ul></li><li><b>Sokolovsky hydrograph</b>: rising limb <code>Q = Qmax (t / tm)²</code>, falling limb <code>Q = Qmax ((tm + td − t) / td)³</code> with tm = tc and td = 2.5 tm.</li><li><b>Final map</b>: watershed, network by Strahler order, outlet, Remchi, legend, scale, north arrow, DEM source, author.</li></ol>`,
      apres: `<div class="astuce"><b>Expected results</b> (fictional series): mean ≈ 41.4 mm, s ≈ 16.1 mm, Cv ≈ 0.39, α ≈ 12.6 mm, x0 ≈ 34.2 mm.<table class="tab"><tr><th>T (years)</th><th>Pj,T (mm)</th><th>Ptc (mm)</th><th>i (mm/h)</th><th>Rational Q (m³/s)</th><th>Mallet-Gauthier Q (m³/s)</th></tr><tr><td>10</td><td>62.4</td><td>38.1</td><td>6.0</td><td>44</td><td>101</td></tr><tr><td>20</td><td>71.5</td><td>43.6</td><td>6.9</td><td>50</td><td>119</td></tr><tr><td>50</td><td>83.2</td><td>50.8</td><td>8.0</td><td>59</td><td>140</td></tr><tr><td>100</td><td>92.0</td><td>56.1</td><td>8.9</td><td>65</td><td>153</td></tr></table>The two methods differ by a factor of 2.4: this is normal, which is why a <b>range</b> is kept and, to design a structure protecting the town, the most cautious value. 100-year flood: volume ≈ 1.4 hm³ (rational hydrograph), base ≈ 22 h.</div>
<p><b>Summary to write</b> (1 page): watershed identity card (table of all parameters), interpretation (elongated watershed, moderate relief, low drainage, so floods slow to rise but large in volume), retained discharges, and <b>consequences for Remchi</b>: western districts close to the bed, road bridges and culverts to be checked for Q100, areas not to be built on (see the "DEM, hydrology and floods" level for the flood-prone area map).</p>`,
      script: `<p>The script <code>py_13_bassin_remchi.py</code> (download below, also in <code>TP_Remchi.zip</code>) redoes the whole study and serves as the <b>answer key</b>. Here are the key formulas:</p>`,
      exercice: `<ol><li>Fill the workbook with <b>your</b> measurements and compare your discharges with the table above.</li><li>Redo the calculation with C = 0.45 (future urbanisation): by how much does Q100 increase?</li><li>Draw the 100-year flood hydrograph and compute its volume.</li><li>Write the summary and produce the final A4 map.</li></ol>` },
    quiz: [
      { question: "How many 30 m cells drain 1 km²?", choix: ["30", "333", "1111", "10,000"], explication: "1,000,000 m² / 900 m² ≈ 1111 cells." },
      { question: "Why snap the outlet with Snap Pour Point?", choix: ["To change the projection", "To place it on the neighbouring cell with the highest accumulation", "To smooth the DEM", "To compute the slope"], explication: "A point placed beside the channel gives a watershed of only a few cells." },
      { question: "A Gravelius index Kc ≈ 2 means the watershed is:", choix: ["Almost circular", "Very elongated", "Very steep", "Highly urbanised"], explication: "Kc = 1 for a circle; the higher it is, the more elongated the watershed." },
      { question: "H5 is the elevation:", choix: ["Exceeded by 5% of the watershed area", "Of the point 5 km from the outlet", "Minimum plus 5 m", "Mean of the 5 highest points"], explication: "H5 and H95 are read on the hypsometric curve." },
      { question: "The Giandotti formula gives:", choix: ["The peak discharge", "The time of concentration", "The 10-year rainfall", "The drainage density"], explication: "tc = (4√A + 1.5 L) / (0.8 √(Hmean − Hmin)), in hours." },
      { question: "With the Gumbel distribution, the rainfall of return period T is:", choix: ["mean × T", "x0 + α × (−ln(−ln(1 − 1/T)))", "α / T", "x0 − α × T"], explication: "u = −ln(−ln(1 − 1/T)) is the Gumbel reduced variate." },
      { question: "Rational method: C = 0.34, i = 8.9 mm/h, A = 77 km². Q is about:", choix: ["6.5 m³/s", "65 m³/s", "650 m³/s", "233 m³/s"], explication: "Q = 0.34 × 8.9 × 77 / 3.6 ≈ 65 m³/s." }
    ]
  };

  /* ================================================================ العربية */
  TXT.ar = {
    th: ["المرحلة", "الأداة", "مكانها"],
    etapes: { env: "ضبط بيئة العمل", remplir: "ملء المنخفضات", direction: "اتجاهات الجريان D8", accumulation: "تراكم الجريان", reseau: "استخراج الشبكة (عتبة 1 كم²)", strahler: "ترتيب الشبكة (ستراهلر)", vectoriser: "تحويل الشبكة إلى خطوط", exutoire: "ضبط المخرج على الشبكة", bassin: "تحديد الحوض التجميعي", polygone: "تحويل الحوض إلى مضلع", geometrie: "حساب المساحة والمحيط", decouper: "قص نموذج الارتفاع على الحوض", reclass: "تصنيف الارتفاعات", tabuler: "المساحة حسب فئة الارتفاع", pente: "خريطة الانحدارات", longueur: "طول أطول مسار جريان", profil: "المقطع الطولي للمجرى الرئيسي", tableur: "الحسابات في المصنف", carte: "إخراج الخريطة النهائية" },
    remarque: {
      arcmap: '<div class="astuce">ArcMap 10.8: فعّل <b>Spatial Analyst</b> و<b>3D Analyst</b> (Customize > Extensions). اعمل في قاعدة بيانات ملفية <code>C:\\ENIV\\TP\\Remchi\\Remchi.gdb</code> واستعمل أسماء قصيرة بلا فراغات ولا حروف معلمة (<code>fill</code>، <code>fdir</code>، <code>facc</code>…). البرنامج النصي <code>py_13_bassin_remchi.py</code> مكتوب بـ Python 3: شغّله في بيئة conda <b>eniv</b> للحصول على التصحيح ثم قارن بنتائجك.</div>',
      pro: '<div class="astuce">ArcGIS Pro: إضافة <b>Spatial Analyst</b> ضرورية، و<b>3D Analyst</b> لأداة Stack Profile. توجد أدوات <b>Fill</b> و<b>Flow Direction</b> وغيرها أيضًا كـ <b>Raster Functions</b> (Imagery > Raster Functions > Hydrology) لمعاينة فورية دون كتابة ملفات. يعمل البرنامج <code>py_13_bassin_remchi.py</code> في بيئة conda <b>eniv</b> (أو في Notebook داخل Pro بعد تثبيت geopandas).</div>',
      qgis: '<div class="astuce">QGIS: استعمل نسخة تحتوي على <b>GRASS</b> (في Windows: «QGIS Standalone» أو OSGeo4W) و<b>SAGA</b> (الإضافة «Processing Saga NextGen Provider»). في <b>r.watershed</b> اجعل «Minimum size of exterior watershed basin» يساوي 1111 خلية لتحصل أيضًا على الأحواض الفرعية. تحتاج <b>r.water.outlet</b> إلى الإحداثيات الدقيقة لخلية من الشبكة: اقرأها بأداة Identify. البرنامج <code>py_13_bassin_remchi.py</code> يعطي التصحيح.</div>',
      python: '<div class="astuce">فك ضغط <code>TP_Remchi.zip</code> في <code>C:\\ENIV</code> ثم شغّل <code>python py_13_bassin_remchi.py</code> في بيئة <b>eniv</b> (أقل من 30 ثانية). يكتب البرنامج في <code>TP\\Sorties\\Remchi</code>: الطبقات الشبكية من <code>01_mnt_rempli.tif</code> إلى <code>05_strahler.tif</code>، و<code>bv_remchi.shp</code>، و<code>hypsometrie.csv</code>، و<code>debits_de_crue.csv</code>، و<code>rapport_bassin_remchi.csv</code> وخمسة أشكال (الخريطة، المنحنى الهبسومتري، المقطع الطولي، غامبل، الهيدروغرام). غيّر <code>SEUIL_KM2</code> أو <code>C_RUISS</code> أو <code>B_CLIM</code> في أعلى البرنامج لتجربة أثرها.</div>'
    },
    niveau: { titre: "عمل تطبيقي: دراسة هيدرولوجية للحوض التجميعي لرمشي", resume: "عمل تطبيقي كامل من نموذج الارتفاع الرقمي إلى تدفق الفيضان: تحديد الحوض التجميعي للوادي الذي يحاذي مدينة رمشي (ولاية تلمسان) على نموذج ارتفاع حقيقي من Copernicus بدقة 30 م، وحساب خصائصه الهندسية والتضاريسية وخصائص شبكته وزمن تركيزه، ثم تقدير تدفقات الفيضان من 10 إلى 100 سنة وتحرير بطاقة الخلاصة." },
    l1: { titre: "المرحلة 1: تقديم الحوض وتحضير المعطيات",
      objectifs: ["تحديد موقع رمشي والحوض المدروس", "معرفة معطيات العمل التطبيقي ومصدرها", "تحضير فضاء عمل نظيف بنظام UTM 30N", "فهم منهجية الدراسة كاملة"],
      corps: `<p><b>رمشي</b> مدينة في ولاية تلمسان، على بعد نحو 25 كم شمال مقر الولاية، مبنية على هضبة بين 180 و230 م. ينحدر وادٍ من الجنوب (مرتفعات تفوق 700 م)، ويحاذي المدينة من جهة <b>الغرب</b> في وادٍ محفور، ثم يلتحق بالوادي الكبير في الشمال الغربي. خلال عواصف الخريف يستجيب هذا النوع من الأحواض الصغيرة في بضع ساعات: هذا هو الحوض الذي سندرسه. <i>تحقق من الاسم المحلي للوادي على الخريطة الطبوغرافية INCT بمقياس 1:50 000.</i></p>
<p><b>منهجية الدراسة</b> (مرحلة = درس):</p>
<ol><li>تحضير المعطيات.</li><li>المعالجة المسبقة لنموذج الارتفاع: المنخفضات، الاتجاهات، التراكم، الشبكة.</li><li>تحديد الحوض وحساب شكله.</li><li>دراسة التضاريس (المنحنى الهبسومتري، مؤشرات الانحدار).</li><li>دراسة الشبكة وزمن التركيز.</li><li>تقدير الأمطار وتدفقات الفيضان ثم الخلاصة بالنسبة لرمشي.</li></ol>
<p><b>المعطيات</b> (<code>TP_Remchi.zip</code>، يفك ضغطه في <code>C:\\ENIV</code>):</p>
<table class="tab"><tr><th>الملف</th><th>المحتوى</th></tr>
<tr><td><code>MNT\\MNT_Remchi_30m.tif</code></td><td>نموذج ارتفاع <b>حقيقي</b> Copernicus DEM GLO-30، معاد إسقاطه إلى WGS 84 / UTM 30N (EPSG:32630)، خلايا 30 م، 18 × 24 كم</td></tr>
<tr><td><code>Vecteurs\\exutoire_remchi.shp</code></td><td>مخرج الحوض (X 641 145، Y 3 881 655)، غرب المدينة</td></tr>
<tr><td><code>Vecteurs\\centre_remchi.shp</code></td><td>وسط المدينة (معلم)</td></tr>
<tr><td><code>Tables\\pluies_max_journalieres_remchi.csv</code></td><td>الأمطار اليومية القصوى 1981-2024 (سلسلة <b>افتراضية</b> للتمرين)</td></tr>
<tr><td><code>Tables\\occupation_sol_coefficients.csv</code></td><td>معاملات الجريان السطحي حسب نوع استعمال الأرض</td></tr>
<tr><td><code>Tables\\calcul_hydrologique_remchi.xlsx</code></td><td>مصنف: تُدخل قياساتك (الخانات الصفراء) وتحسب الصيغ الباقي</td></tr></table>
<p><b>التحضير خطوة بخطوة:</b></p>
<ol><li>فك ضغط الملف وتأكد من وجود <code>C:\\ENIV\\TP\\Remchi</code>.</li><li>أنشئ مستندًا (مشروعًا) جديدًا وأضف <code>MNT_Remchi_30m.tif</code> ثم طبقتي النقاط.</li><li>تحقق من نظام الإحداثيات: <b>WGS 1984 UTM Zone 30N</b>، بالمتر، خلية 30 م.</li><li>اقرأ الارتفاعين الأدنى والأقصى في خصائص النموذج (نحو 70 و854 م).</li><li>أنشئ مجلدًا أو قاعدة بيانات للنتائج واضبط بيئة المعالجة الجغرافية (الجدول أدناه).</li></ol>`,
      apres: `<div class="astuce"><b>لدراستك الخاصة</b>: يُحمَّل النموذج نفسه مجانًا من Copernicus Browser أو OpenTopography (Copernicus GLO-30)، انظر مستوى «اكتساب المعطيات». أعد إسقاطه دائمًا إلى UTM 30N قبل حساب أي مساحة أو انحدار.</div>`,
      exercice: `<ol><li>قس المسافة بين المخرج ووسط رمشي.</li><li>اعرض النموذج مع التظليل (Hillshade) وصف التضاريس: أين هضبة رمشي، ووادي المجرى، والمرتفعات الجنوبية؟</li><li>سجّل في تقريرك المصدر الدقيق للنموذج ودقته.</li></ol>` },
    l2: { titre: "المرحلة 2: المعالجة الهيدرولوجية المسبقة لنموذج الارتفاع",
      objectifs: ["ملء منخفضات النموذج", "حساب اتجاهات الجريان D8", "حساب تراكم الجريان", "استخراج الشبكة المائية وترتيبها"],
      corps: `<p>يحتوي النموذج الخام على <b>منخفضات</b> (خلايا أدنى من كل جاراتها) يحتبس فيها الماء. نملؤها، ثم تأخذ كل خلية <b>اتجاهًا</b> نحو الجارة ذات الانحدار الأشد (طريقة <b>D8</b>: 1 = شرق، 2 = جنوب شرق، 4 = جنوب، 8 = جنوب غرب، 16 = غرب، 32 = شمال غرب، 64 = شمال، 128 = شمال شرق). ويعدّ <b>التراكم</b> لكل خلية عدد الخلايا التي تصب فيها: القيم الكبيرة ترسم المجاري.</p>
<ol><li><b>Fill</b> على <code>MNT_Remchi_30m</code> ← <code>fill</code>. للتحقق: <code>fill − MNT</code> يجب أن يكون ≥ 0 في كل مكان.</li><li><b>Flow Direction</b> على <code>fill</code> ← <code>fdir</code> (8 قيم فقط).</li><li><b>Flow Accumulation</b> على <code>fdir</code> ← <code>facc</code>. اعرضه بفئات هندسية أو بتمديد لوغاريتمي.</li><li><b>عتبة الشبكة</b>: 1 كم² = 1 000 000 / (30 × 30) ≈ <b>1111 خلية</b>. <code>Con(facc >= 1111, 1)</code> ← <code>reseau</code>.</li><li><b>Stream Order</b> (ستراهلر) على <code>reseau</code> و<code>fdir</code> ← <code>strahler</code>.</li><li><b>Stream to Feature</b> ← <code>reseau_lignes</code> (خطوط مع حقل الرتبة).</li></ol>`,
      apres: `<div class="astuce"><b>العتبة تغيّر كل شيء</b>: مع 0,5 كم² تكون الشبكة أكثف، ومع 2 كم² لا تبقى إلا المجاري الكبرى. 1 كم² حل وسط جيد لنموذج 30 م في منطقة شبه جافة؛ برّر اختيارك بمقارنته مع الخريطة الطبوغرافية.</div>`,
      exercice: `<ol><li>ما القيمة القصوى لـ <code>facc</code>؟ حوّلها إلى كم².</li><li>قارن الشبكة الناتجة بعتبات 500 و1111 و2222 خلية.</li><li>ضع الشبكة فوق صورة فضائية (خريطة أساس أو SAS Planet): هل تقع المجاري على الأودية الحقيقية؟</li></ol>` },
    l3: { titre: "المرحلة 3: تحديد الحوض والخصائص الهندسية",
      objectifs: ["ضبط المخرج على الشبكة", "تحديد الحوض التجميعي لرمشي", "حساب المساحة والمحيط ومؤشر غرافيليوس", "حساب المستطيل المكافئ"],
      corps: `<p>الحوض التجميعي هو مجموعة الخلايا التي يمر ماؤها عبر <b>المخرج</b>. يجب أولًا وضع النقطة المعطاة بدقة على الخلية المجاورة ذات التراكم الأكبر، وإلا نحصل على حوض صغير جدًا.</p>
<ol><li><b>Snap Pour Point</b>: <code>exutoire_remchi</code>، الطبقة <code>facc</code>، مسافة 90 م ← <code>exu_recale</code>.</li><li><b>Watershed</b>: <code>fdir</code> + <code>exu_recale</code> ← <code>bv</code> (طبقة شبكية بقيمة واحدة).</li><li><b>Raster to Polygon</b> (مع التبسيط) ← <code>bv_remchi</code>.</li><li>أضف الحقلين <code>A_KM2</code> و<code>P_KM</code> واحسب المساحة (كم²) والمحيط (كم).</li><li>احسب في المصنف <b>مؤشر الاندماج لغرافيليوس</b> <code>Kc = 0,28 P / √A</code> (1 = دائرة؛ كلما كبر كان الحوض أكثر استطالة).</li><li>احسب <b>المستطيل المكافئ</b>: <code>L = Kc √A / 1,12 × [1 + √(1 − (1,12 / Kc)²)]</code> و<code>l = P / 2 − L</code>.</li></ol>`,
      apres: `<div class="astuce"><b>النتائج المنتظرة</b>: A ≈ <b>77 كم²</b>، P ≈ 60 إلى 64 كم (يتعلق المحيط بتبسيط المضلع)، Kc ≈ <b>2,0</b> (حوض مستطيل جدًا)، L ≈ 28 إلى 29 كم، l ≈ 2,6 إلى 2,8 كم. يجمع الحوض المستطيل مياهه أبطأ من حوض مندمج له المساحة نفسها.</div>`,
      exercice: `<ol><li>ماذا يحدث إذا شغّلت Watershed بالنقطة غير المضبوطة؟</li><li>احسب P مع تبسيط المضلع وبدونه: بكم يتغير Kc؟</li><li>ارسم المستطيل المكافئ بالمقياس وقارنه بالشكل الحقيقي للحوض.</li></ol>` },
    l4: { titre: "المرحلة 4: التضاريس والمنحنى الهبسومتري",
      objectifs: ["حساب الارتفاعات المميزة", "رسم المنحنى الهبسومتري", "حساب مؤشر الانحدار الشامل والفارق النوعي في الارتفاع", "تصنيف التضاريس حسب ORSTOM"],
      corps: `<p>يعطي <b>المنحنى الهبسومتري</b> لكل ارتفاع النسبة المئوية لمساحة الحوض الواقعة فوقه. نقرأ منه <b>H5</b> و<b>H95</b> (الارتفاعان اللذان تتجاوزهما 5 % و95 % من المساحة) و<b>H50</b> (الارتفاع الوسيط).</p>
<ol><li><b>Extract by Mask</b>: النموذج مقصوصًا بـ <code>bv</code> ← <code>mnt_bv</code>. اقرأ Hmin وHmax وHmoy في إحصاءاته.</li><li><b>Reclassify</b> إلى فئات من 50 م (100-150، 150-200… 700-750) ← <code>classes_alt</code>.</li><li><b>Zonal Statistics as Table</b> (أو Tabulate Area): مساحة كل فئة؛ صدّر الجدول إلى المصنف.</li><li>في المصنف: المساحة التراكمية من الأعلى (%) ثم رسم الارتفاع مقابل نسبة المساحة = المنحنى الهبسومتري. اقرأ H5 وH50 وH95.</li><li>مؤشر الانحدار الشامل <code>Ig = (H5 − H95) / L</code> (م/كم) والفارق النوعي <code>Ds = Ig √A</code> (م).</li><li><b>Slope</b> على <code>mnt_bv</code> لمتوسط الانحدار بالدرجات.</li></ol>
<table class="tab"><tr><th>فئة ORSTOM</th><th>Ig (م/كم)</th><th>Ds (م)</th></tr><tr><td>R1 / D1 ضعيف جدًا</td><td>&lt; 2</td><td>&lt; 10</td></tr><tr><td>R2 / D2 ضعيف</td><td>2 – 5</td><td>10 – 25</td></tr><tr><td>R3 / D3 ضعيف نسبيًا</td><td>5 – 10</td><td>25 – 50</td></tr><tr><td>R4 / D4 معتدل</td><td>10 – 20</td><td>50 – 100</td></tr><tr><td>R5 / D5 قوي نسبيًا</td><td>20 – 50</td><td>100 – 250</td></tr><tr><td>R6 / D6 قوي</td><td>50 – 100</td><td>250 – 500</td></tr><tr><td>R7 / D7 قوي جدًا</td><td>&gt; 100</td><td>&gt; 500</td></tr></table>`,
      apres: `<div class="astuce"><b>النتائج المنتظرة</b>: Hmin ≈ 98 م، Hmax ≈ 704 م، Hmoy ≈ 308 م، H5 ≈ 475 م، H50 ≈ 289 م، H95 ≈ 194 م، Ig ≈ <b>9,6 م/كم</b> (R3، تضاريس ضعيفة نسبيًا، على حدود R4)، Ds ≈ <b>85 م</b> (D4، تضاريس معتدلة)، متوسط الانحدار ≈ 4°. يبيّن المنحنى المقعر في أعلاه حوضًا تغلب عليه الهضاب مع رأس جبلي صغير في الجنوب.</div>`,
      exercice: `<ol><li>ارسم المنحنى الهبسومتري وعلّم عليه H5 وH50 وH95.</li><li>لماذا نستعمل H5 وH95 بدل Hmax وHmin في حساب Ig؟</li><li>صنّف التضاريس بـ Ig ثم بـ Ds: هل يتفق التصنيفان؟ أيهما أوثق لمقارنة أحواض مختلفة المساحة؟</li></ol>` },
    l5: { titre: "المرحلة 5: الشبكة المائية وزمن التركيز",
      objectifs: ["وصف الشبكة (ستراهلر، Dd، Rc)", "قياس المجرى الرئيسي ورسم مقطعه الطولي", "حساب زمن التركيز بثلاث صيغ", "اختيار قيمة tc وتبريرها"],
      corps: `<ol><li><b>رتب ستراهلر</b>: عدّ مقاطع كل رتبة في <code>reseau_lignes</code> (Summary Statistics أو الاختيار حسب الخاصية). نسبة التفرع <code>Rc = Nn / Nn+1</code>.</li><li><b>الطول الكلي للشبكة</b> Lt (مجموع أطوال الخطوط داخل الحوض) و<b>كثافة التصريف</b> <code>Dd = Lt / A</code> (كم/كم²).</li><li><b>Flow Length</b> (UPSTREAM) محصورًا في الحوض: قيمته القصوى = طول <b>المجرى الرئيسي</b> Lp. حدد خلية المنبع وتتبع المجرى حتى المخرج.</li><li><b>المقطع الطولي</b> للمجرى: الفارق في الارتفاع ومتوسط الانحدار <code>Ip = ΔH / Lp</code>.</li><li><b>زمن التركيز</b> (الزمن الذي يستغرقه الماء الساقط في أبعد نقطة للوصول إلى المخرج)، في المصنف:
<ul><li>جيوندوتي: <code>tc = (4 √A + 1,5 Lp) / (0,8 √(Hmoy − Hmin))</code> (ساعة؛ A بالكم²، Lp بالكم)</li><li>كيربيش: <code>tc = 0,01947 Lp<sup>0,77</sup> Ip<sup>−0,385</sup></code> (دقيقة؛ Lp بالمتر، Ip بـ م/م)</li><li>باسيني: <code>tc = 0,108 (A Lp)<sup>1/3</sup> / √Ip</code> (ساعة)</li></ul></li></ol>`,
      apres: `<div class="astuce"><b>النتائج المنتظرة</b>: 21 مقطعًا من الرتبة 1، و5 من الرتبة 2، و2 من الرتبة 3، و1 من الرتبة 4 (ستراهلر 4)، Rc ≈ 2,9، Lt ≈ 69 كم، Dd ≈ <b>0,89 كم/كم²</b> (تصريف ضعيف، تربة نفوذة وهضاب)، Lp ≈ <b>25 كم</b>، ΔH ≈ 600 م، Ip ≈ 2,4 %. tc: جيوندوتي ≈ <b>6,3 سا</b>، كيربيش ≈ 3,4 سا، باسيني ≈ 8,8 سا. نعتمد عادة <b>جيوندوتي</b>، الصيغة الأكثر استعمالًا في الجزائر والقريبة من متوسط الثلاث؛ والسرعة الموافقة (Lp / tc ≈ 4 كم/سا) واقعية.</div>`,
      exercice: `<ol><li>ارسم المقطع الطولي: أين يكون الانحدار أشد؟ لماذا؟</li><li>احسب متوسط قيم tc الثلاث وقارنه بجيوندوتي.</li><li>أعد حساب Dd بعتبة 0,5 كم²: ماذا تستنتج عن حساسية هذا المؤشر؟</li></ol>` },
    l6: { titre: "المرحلة 6: الأمطار وتدفقات الفيضان والخلاصة بالنسبة لرمشي",
      objectifs: ["ملاءمة قانون غامبل للأمطار اليومية القصوى", "الانتقال إلى مطر مدته tc (صيغة بودي)", "تقدير تدفقات الذروة من 10 إلى 100 سنة", "رسم هيدروغرام الفيضان وتحرير الخلاصة"],
      corps: `<ol><li><b>إحصاءات</b> <code>PJMAX_MM</code> (ورقة «Pluies»): المتوسط، الانحراف المعياري s، معامل التغير Cv.</li><li><b>قانون غامبل</b> (طريقة العزوم): <code>α = 0,78 s</code>، <code>x0 = المتوسط − 0,577 α</code>، ثم <code>Pj,T = x0 + α u</code> مع <code>u = −ln(−ln(1 − 1/T))</code>. تحقق من الملاءمة على رسم بياني (تردد هازن <code>F = (i − 0,5) / n</code>).</li><li><b>مطر قصير المدة</b> (صيغة بودي، ANRH): <code>Ptc = Pj,T (tc / 24)<sup>b</sup></code> مع الأس المناخي b ≈ 0,37 لمنطقة تلمسان؛ الشدة <code>i = Ptc / tc</code> (مم/سا).</li><li><b>معامل الجريان</b> المرجّح باستعمال الأرض (<code>occupation_sol_coefficients.csv</code>، يتحقق منه على صورة): <code>C = Σ Ci Si / A ≈ 0,34</code>.</li><li><b>تدفقات الذروة</b> لـ T = 10، 20، 50، 100 سنة:<ul><li>الطريقة العقلانية <code>Q = C i A / 3,6</code> (م³/ث؛ i بمم/سا، A بكم²)</li><li>مالي-غوتييه <code>Q = 2K log(1 + 20 Pa) × A / √Lp × √(1 + 4 log T − log A)</code> (Pa بالمتر، K = 2)</li></ul></li><li><b>هيدروغرام سوكولوفسكي</b>: الصعود <code>Q = Qmax (t / tm)²</code>، الهبوط <code>Q = Qmax ((tm + td − t) / td)³</code> مع tm = tc وtd = 2,5 tm.</li><li><b>الخريطة النهائية</b>: الحوض، الشبكة حسب رتبة ستراهلر، المخرج، رمشي، المفتاح، المقياس، الشمال، مصدر النموذج، المؤلف.</li></ol>`,
      apres: `<div class="astuce"><b>النتائج المنتظرة</b> (سلسلة افتراضية): المتوسط ≈ 41,4 مم، s ≈ 16,1 مم، Cv ≈ 0,39، α ≈ 12,6 مم، x0 ≈ 34,2 مم.<table class="tab"><tr><th>T (سنة)</th><th>Pj,T (مم)</th><th>Ptc (مم)</th><th>i (مم/سا)</th><th>Q العقلانية (م³/ث)</th><th>Q مالي-غوتييه (م³/ث)</th></tr><tr><td>10</td><td>62,4</td><td>38,1</td><td>6,0</td><td>44</td><td>101</td></tr><tr><td>20</td><td>71,5</td><td>43,6</td><td>6,9</td><td>50</td><td>119</td></tr><tr><td>50</td><td>83,2</td><td>50,8</td><td>8,0</td><td>59</td><td>140</td></tr><tr><td>100</td><td>92,0</td><td>56,1</td><td>8,9</td><td>65</td><td>153</td></tr></table>تختلف الطريقتان بنسبة 1 إلى 2,4: هذا عادي، ولذلك نعتمد <b>مجالًا</b>، ولتصميم منشأة تحمي المدينة نأخذ القيمة الأكثر حيطة. الفيضان المئوي: الحجم ≈ 1,4 هكم³ (الهيدروغرام العقلاني)، القاعدة ≈ 22 سا.</div>
<p><b>الخلاصة المطلوب تحريرها</b> (صفحة واحدة): بطاقة تعريف الحوض (جدول كل الخصائص)، التفسير (حوض مستطيل، تضاريس معتدلة، تصريف ضعيف، إذن فيضانات بطيئة الصعود لكنها كبيرة الحجم)، التدفقات المعتمدة، و<b>العواقب بالنسبة لرمشي</b>: الأحياء الغربية القريبة من المجرى، الجسور والقنوات تحت الطرق يجب التحقق منها لـ Q100، المناطق التي لا يجب البناء فيها (انظر مستوى «نموذج الارتفاع، الهيدرولوجيا والفيضانات» لخريطة المناطق المعرضة للغمر).</p>`,
      script: `<p>البرنامج <code>py_13_bassin_remchi.py</code> (للتحميل أدناه، وموجود أيضًا في <code>TP_Remchi.zip</code>) يعيد الدراسة كلها ويُستعمل <b>تصحيحًا</b>. هذه هي الصيغ الأساسية:</p>`,
      exercice: `<ol><li>املأ المصنف بقياساتك <b>أنت</b> وقارن تدفقاتك بالجدول أعلاه.</li><li>أعد الحساب بـ C = 0,45 (توسع عمراني مستقبلي): بكم يزداد Q100؟</li><li>ارسم هيدروغرام الفيضان المئوي واحسب حجمه.</li><li>حرّر الخلاصة وأنجز الخريطة النهائية بحجم A4.</li></ol>` },
    quiz: [
      { question: "كم خلية من 30 م تلزم لتصريف 1 كم²؟", choix: ["30", "333", "1111", "10 000"], explication: "1 000 000 م² / 900 م² ≈ 1111 خلية." },
      { question: "لماذا نضبط المخرج بأداة Snap Pour Point؟", choix: ["لتغيير الإسقاط", "لوضعه على الخلية المجاورة ذات التراكم الأكبر", "لتنعيم النموذج", "لحساب الانحدار"], explication: "نقطة موضوعة بجانب المجرى تعطي حوضًا من بضع خلايا فقط." },
      { question: "مؤشر غرافيليوس Kc ≈ 2 يعني أن الحوض:", choix: ["شبه دائري", "مستطيل جدًا", "شديد الانحدار جدًا", "كثيف العمران"], explication: "Kc = 1 للدائرة؛ كلما زاد كان الحوض أكثر استطالة." },
      { question: "H5 هو الارتفاع:", choix: ["الذي تتجاوزه 5 % من مساحة الحوض", "للنقطة الواقعة على بعد 5 كم من المخرج", "الأدنى زائد 5 م", "متوسط أعلى 5 نقاط"], explication: "نقرأ H5 وH95 على المنحنى الهبسومتري." },
      { question: "صيغة جيوندوتي تعطي:", choix: ["تدفق الذروة", "زمن التركيز", "المطر العشري", "كثافة التصريف"], explication: "tc = (4√A + 1,5 L) / (0,8 √(Hmoy − Hmin)) بالساعات." },
      { question: "في قانون غامبل، مطر فترة العودة T يساوي:", choix: ["المتوسط × T", "x0 + α × (−ln(−ln(1 − 1/T)))", "α / T", "x0 − α × T"], explication: "u = −ln(−ln(1 − 1/T)) هو المتغير المختزل لغامبل." },
      { question: "الطريقة العقلانية: C = 0,34، i = 8,9 مم/سا، A = 77 كم². قيمة Q تقريبًا:", choix: ["6,5 م³/ث", "65 م³/ث", "650 م³/ث", "233 م³/ث"], explication: "Q = 0,34 × 8,9 × 77 / 3,6 ≈ 65 م³/ث." }
    ]
  };

  /* ================================================================ TAMAZIƔT */
  TXT.ber = {
    th: ["Amecwaṛ", "Afecku", "Anda ara t-taf"],
    etapes: { env: "Seggem tawennaṭ n umahil", remplir: "Ččar tiɣelṭin (cuvettes)", direction: "Iwellihen n tazzla n waman D8", accumulation: "Asegrew n tazzla", reseau: "Ssufeɣ aẓeṭṭa n yisaffen (tilist 1 km²)", strahler: "Ssefreq aẓeṭṭa (Strahler)", vectoriser: "Bddel aẓeṭṭa ɣer yizirigen", exutoire: "Sers tufɣa ɣef uẓeṭṭa", bassin: "Sbadu asaru n waman", polygone: "Bddel asaru ɣer upoligun", geometrie: "Ḥseb tiɣwalt d tazzayt", decouper: "Gzem MNT ɣef usaru", reclass: "Sggaw iɛellayen", tabuler: "Tiɣwalt n yal taggayt n uɛellay", pente: "Takarḍa n yisubar", longueur: "Teɣzi n ubrid aɣezfan", profil: "Amyezwer aɣezfan n wasif agejdan", tableur: "Imḍanen deg ufaylu Excel", carte: "Heggi takarḍa taneggarut" },
    remarque: {
      arcmap: '<div class="astuce">ArcMap 10.8: rmed <b>Spatial Analyst</b> d <b>3D Analyst</b> (Customize > Extensions). Xdem deg tefrest n yisefka <code>C:\\ENIV\\TP\\Remchi\\Remchi.gdb</code> s yismawen imeẓyanen war tallunt (<code>fill</code>, <code>fdir</code>, <code>facc</code>…). Askript <code>py_13_bassin_remchi.py</code> d Python 3: sekker-it deg twennaṭ conda <b>eniv</b> akken ad tawiḍ tiririt, syen serwes-itt d igmaḍ-ik.</div>',
      pro: '<div class="astuce">ArcGIS Pro: <b>Spatial Analyst</b> yettwaḥtam, <b>3D Analyst</b> i Stack Profile. <b>Fill</b>, <b>Flow Direction</b> d wiyaḍ llan daɣen d <b>Raster Functions</b> (Imagery > Raster Functions > Hydrology) i twalt tazrurt war afaylu. Askript <code>py_13_bassin_remchi.py</code> iteddu deg twennaṭ conda <b>eniv</b>.</div>',
      qgis: '<div class="astuce">QGIS: seqdec lqem s <b>GRASS</b> (Windows: « QGIS Standalone » neɣ OSGeo4W) d <b>SAGA</b> (asiɣzef « Processing Saga NextGen Provider »). Deg <b>r.watershed</b>, err « Minimum size of exterior watershed basin » ɣer 1111 n texxamin. <b>r.water.outlet</b> yesra tikoordunin n texxamt n uẓeṭṭa: ɣer-itent s ufecku Identify. Askript <code>py_13_bassin_remchi.py</code> yettak tiririt.</div>',
      python: '<div class="astuce">Ldi <code>TP_Remchi.zip</code> deg <code>C:\\ENIV</code>, syen sekker <code>python py_13_bassin_remchi.py</code> deg twennaṭ <b>eniv</b> (ddaw n 30 s). Askript yettaru deg <code>TP\\Sorties\\Remchi</code>: <code>01_mnt_rempli.tif</code> ar <code>05_strahler.tif</code>, <code>bv_remchi.shp</code>, <code>hypsometrie.csv</code>, <code>debits_de_crue.csv</code>, <code>rapport_bassin_remchi.csv</code> d semmus n tugniwin. Beddel <code>SEUIL_KM2</code>, <code>C_RUISS</code> neɣ <code>B_CLIM</code> akken ad twaliḍ amdus-nsen.</div>'
    },
    niveau: { titre: "Amahil usnig: tazrawt n waman n usaru n Remchi", resume: "Amahil usnig ummid, seg MNT ar tḥemlet: sbadu asaru n wasif i yettɛeddin ɣer yidis n Remchi (tawilayt n Tlemsan) ɣef MNT n tidet Copernicus n 30 m, ḥseb tiktiwin-is n talɣa, n wakal d uẓeṭṭa d wakud n usegrew, syen ẓer tiḥemlin n 10 ar 100 n yiseggasen u aru tasebgant n tegrayt." },
    l1: { titre: "Amecwaṛ 1: asaru d uheyyi n yisefka",
      objectifs: ["Af-d anda tella Remchi d usaru", "Issin isefka n umahil d uɣbalu-nsen", "Heyyi tallunt n umahil s UTM 30N", "Fhem abrid n tezrawt meṛṛa"],
      corps: `<p><b>Remchi</b> d tamdint n twilayt n Tlemsan, qrib 25 km ɣer ugafa n tmanaɣt, tettwabna ɣef usawen gar 180 d 230 m. Yiwen wasif yettrus-d seg unẓul (idurar ugar n 700 m), yettɛeddi ɣer yidis <b>amalu</b> n temdint deg yiɣzer, syen yettlaqa-d d yiɣzer ameqqran ɣer ugafa-amalu. Deg tbuɛeqqyin n tmenzut, asaru amecṭuḥ am wa yettarra-d s kra n yisragen: d netta ara nezrew. <i>Isem n wasif ilaq ad yettwasenqed ɣef tkarḍa INCT 1:50 000.</i></p>
<p><b>Abrid n tezrawt</b> (amecwaṛ = tamsirt):</p>
<ol><li>Heyyi isefka.</li><li>Aheyyi n MNT: tiɣelṭin, iwellihen, asegrew, aẓeṭṭa.</li><li>Sbadu asaru u ḥseb talɣa-s.</li><li>Zrew akal (taɣawsa hypsométrique, imataren n usubar).</li><li>Zrew aẓeṭṭa d wakud n usegrew.</li><li>Ẓer ageffur d tḥemlin, syen agrud i Remchi.</li></ol>
<p><b>Isefka</b> (<code>TP_Remchi.zip</code>, ldi-t deg <code>C:\\ENIV</code>):</p>
<table class="tab"><tr><th>Afaylu</th><th>Agbur</th></tr>
<tr><td><code>MNT\\MNT_Remchi_30m.tif</code></td><td>MNT n <b>tidet</b> Copernicus DEM GLO-30, UTM 30N (EPSG:32630), 30 m, 18 × 24 km</td></tr>
<tr><td><code>Vecteurs\\exutoire_remchi.shp</code></td><td>Tufɣa n usaru (X 641 145, Y 3 881 655), ɣer umalu n temdint</td></tr>
<tr><td><code>Vecteurs\\centre_remchi.shp</code></td><td>Alemmas n temdint</td></tr>
<tr><td><code>Tables\\pluies_max_journalieres_remchi.csv</code></td><td>Ageffur afellay n wass 1981-2024 (tasedda <b>tasugant</b>)</td></tr>
<tr><td><code>Tables\\occupation_sol_coefficients.csv</code></td><td>Imsuggiten n tazzla n waman ɣef yal anaw n wakal</td></tr>
<tr><td><code>Tables\\calcul_hydrologique_remchi.xlsx</code></td><td>Afaylu Excel: tessekcameḍ iktazalen-ik (tixxamin tiwraɣ), tisemsal ḥesbent ayen i d-yeqqimen</td></tr></table>
<p><b>Aheyyi s wecwaṛ:</b></p>
<ol><li>Ldi afaylu; senqed ma yella <code>C:\\ENIV\\TP\\Remchi</code>.</li><li>Rnu <code>MNT_Remchi_30m.tif</code> d snat n tissiwin n tenqiḍin.</li><li>Senqed anagraw n tkoordunin: <b>WGS 1984 UTM Zone 30N</b>, s lmitru, taxxamt n 30 m.</li><li>Ɣer aɛellay adday d unnig n MNT (qrib 70 d 854 m).</li><li>Rnu akaram n yigmaḍ u seggem tawennaṭ (tafelwit ddaw).</li></ol>`,
      apres: `<div class="astuce"><b>I tezrawt-ik</b>: MNT-a yettwasader baṭel seg Copernicus Browser neɣ OpenTopography (Copernicus GLO-30), wali aswir « Asekcem n yisefka ». Ales-as asenfaṛ ɣer UTM 30N uqbel ad tḥesbeḍ tiɣwalin neɣ isubar.</div>`,
      exercice: `<ol><li>Ktazel ameccaq gar tufɣa d wammas n Remchi.</li><li>Sken MNT s tili (Hillshade) syen glem akal: anda yella usawen n Remchi, iɣzer n wasif, idurar n unẓul?</li><li>Aru aɣbalu n MNT d tseddi-s deg uneqqis-ik.</li></ol>` },
    l2: { titre: "Amecwaṛ 2: aheyyi n MNT i tussna n waman",
      objectifs: ["Ččar tiɣelṭin n MNT", "Ḥseb iwellihen n tazzla D8", "Ḥseb asegrew n tazzla", "Ssufeɣ u ssefreq aẓeṭṭa n yisaffen"],
      corps: `<p>MNT aḥercaw yesɛa <b>tiɣelṭin</b> (tixxamin ddaw n akk tiyad i ten-yezzin) anda ara qqimen waman. Nččar-itent, syen yal taxxamt tettaṭṭaf <b>awellih</b> ɣer tin yesɛan asubar ameqqran (tarrayt <b>D8</b>: 1 = asammar, 2 = anẓul-asammar, 4 = anẓul, 8 = anẓul-amalu, 16 = amalu, 32 = agafa-amalu, 64 = agafa, 128 = agafa-asammar). <b>Asegrew</b> yettḥsab i yal taxxamt amḍan n texxamin i d-yettazzalen ɣur-s: azalen imeqqranen sekanen-d isaffen.</p>
<ol><li><b>Fill</b> ɣef <code>MNT_Remchi_30m</code> → <code>fill</code>. Asenqed: <code>fill − MNT</code> ≥ 0 anda nniḍen.</li><li><b>Flow Direction</b> ɣef <code>fill</code> → <code>fdir</code> (8 n wazalen kan).</li><li><b>Flow Accumulation</b> ɣef <code>fdir</code> → <code>facc</code>.</li><li><b>Tilist n uẓeṭṭa</b>: 1 km² = 1 000 000 / (30 × 30) ≈ <b>1111 n texxamin</b>. <code>Con(facc >= 1111, 1)</code> → <code>reseau</code>.</li><li><b>Stream Order</b> (Strahler) ɣef <code>reseau</code> d <code>fdir</code> → <code>strahler</code>.</li><li><b>Stream to Feature</b> → <code>reseau_lignes</code>.</li></ol>`,
      apres: `<div class="astuce"><b>Tilist tbeddel kullec</b>: s 0,5 km² aẓeṭṭa yeẓẓaẓ ugar, s 2 km² ttqimen kan yiɣzeran imeqqranen. 1 km² d amyezwer igerrzen i MNT n 30 m deg temnaḍt taqeḥlant; sbeggen-d afran-ik s tkarḍa.</div>`,
      exercice: `<ol><li>D acu i d azal afellay n <code>facc</code>? Bddel-it ɣer km².</li><li>Serwes aẓeṭṭa s tlisa n 500, 1111 d 2222 n texxamin.</li><li>Sers aẓeṭṭa ɣef tugna n usatilit: isaffen ttemlilin d yisaffen n tidet?</li></ol>` },
    l3: { titre: "Amecwaṛ 3: asbadu n usaru d tiktiwin n talɣa",
      objectifs: ["Sers tufɣa ɣef uẓeṭṭa", "Sbadu asaru n Remchi", "Ḥseb tiɣwalt, tazzayt d umatar n Gravelius", "Ḥseb amkuẓ amsawi"],
      corps: `<p>Asaru d akk tixxamin ideg ttɛeddin waman-nsent seg <b>tufɣa</b>. Tanqiḍt i d-nefka ilaq ad tettwasers ɣef texxamt yesɛan asegrew ameqqran, neɣ m ulac ad d-yeffeɣ usaru d amecṭuḥ aṭas.</p>
<ol><li><b>Snap Pour Point</b>: <code>exutoire_remchi</code>, <code>facc</code>, ameccaq 90 m → <code>exu_recale</code>.</li><li><b>Watershed</b>: <code>fdir</code> + <code>exu_recale</code> → <code>bv</code>.</li><li><b>Raster to Polygon</b> (s usishel) → <code>bv_remchi</code>.</li><li>Rnu urtan <code>A_KM2</code> d <code>P_KM</code> syen ḥseb tiɣwalt (km²) d tazzayt (km).</li><li>Ḥseb <b>amatar n Gravelius</b> <code>Kc = 0,28 P / √A</code> (1 = tawinest; mi yemɣer, asaru yeɣzef).</li><li>Ḥseb <b>amkuẓ amsawi</b>: <code>L = Kc √A / 1,12 × [1 + √(1 − (1,12 / Kc)²)]</code> d <code>l = P / 2 − L</code>.</li></ol>`,
      apres: `<div class="astuce"><b>Igmaḍ i yettwarǧan</b>: A ≈ <b>77 km²</b>, P ≈ 60 ar 64 km, Kc ≈ <b>2,0</b> (asaru yeɣzef aṭas), L ≈ 28 ar 29 km, l ≈ 2,6 ar 2,8 km. Asaru aɣezfan yesegraw aman-is s leɛqel ugar n usaru yemlalen n yiwet n tɣwalt.</div>`,
      exercice: `<ol><li>Acu ara yeḍrun ma tsekkreḍ Watershed s tenqiḍt ur nettwasers ara?</li><li>Ḥseb P s usishel d war asishel: acḥal i yettbeddil Kc?</li><li>Suneɣ amkuẓ amsawi u serwes-it d talɣa n tidet.</li></ol>` },
    l4: { titre: "Amecwaṛ 4: akal d tɣawsa hypsométrique",
      objectifs: ["Ḥseb iɛellayen igejdanen", "Suneɣ taɣawsa hypsométrique", "Ḥseb amatar n usubar amatu d Ds", "Sggaw akal s ORSTOM"],
      corps: `<p><b>Taɣawsa hypsométrique</b> tettak-d, i yal aɛellay, afmiḍi n tɣwalt n usaru i yellan nnig-s. Seg-s ad nɣer <b>H5</b> d <b>H95</b> (iɛellayen i ttεeddint 5 % d 95 % n tɣwalt) d <b>H50</b> (aɛellay alemmas).</p>
<ol><li><b>Extract by Mask</b>: MNT yettwagezmen s <code>bv</code> → <code>mnt_bv</code>. Ɣer Hmin, Hmax d Hmoy.</li><li><b>Reclassify</b> s taggayin n 50 m → <code>classes_alt</code>.</li><li><b>Zonal Statistics as Table</b> (neɣ Tabulate Area): tiɣwalt n yal taggayt; sifeḍ tafelwit ɣer Excel.</li><li>Deg Excel: tiɣwalt yettwasegrawen seg ufella (%) syen udlif aɛellay / % = taɣawsa hypsométrique. Ɣer H5, H50, H95.</li><li>Amatar n usubar amatu <code>Ig = (H5 − H95) / L</code> (m/km) d <code>Ds = Ig √A</code> (m).</li><li><b>Slope</b> ɣef <code>mnt_bv</code> i usubar alemmas s tfesniwin.</li></ol>
<table class="tab"><tr><th>Taggayt ORSTOM</th><th>Ig (m/km)</th><th>Ds (m)</th></tr><tr><td>R1 / D1 d amecṭuḥ aṭas</td><td>&lt; 2</td><td>&lt; 10</td></tr><tr><td>R2 / D2 d amecṭuḥ</td><td>2 – 5</td><td>10 – 25</td></tr><tr><td>R3 / D3 qrib d amecṭuḥ</td><td>5 – 10</td><td>25 – 50</td></tr><tr><td>R4 / D4 alemmas</td><td>10 – 20</td><td>50 – 100</td></tr><tr><td>R5 / D5 qrib d ajehdan</td><td>20 – 50</td><td>100 – 250</td></tr><tr><td>R6 / D6 ajehdan</td><td>50 – 100</td><td>250 – 500</td></tr><tr><td>R7 / D7 ajehdan aṭas</td><td>&gt; 100</td><td>&gt; 500</td></tr></table>`,
      apres: `<div class="astuce"><b>Igmaḍ i yettwarǧan</b>: Hmin ≈ 98 m, Hmax ≈ 704 m, Hmoy ≈ 308 m, H5 ≈ 475 m, H50 ≈ 289 m, H95 ≈ 194 m, Ig ≈ <b>9,6 m/km</b> (R3, ɣef tlisa n R4), Ds ≈ <b>85 m</b> (D4, akal alemmas), asubar alemmas ≈ 4°. Asaru yuget deg-s usawen, s uqerru n wedrar amecṭuḥ deg unẓul.</div>`,
      exercice: `<ol><li>Suneɣ taɣawsa hypsométrique u creḍ H5, H50, H95.</li><li>Acimi i nesseqdac H5 d H95 deg wadeg n Hmax d Hmin?</li><li>Sggaw akal s Ig syen s Ds: msefhamen? Anwa i yelhan i userwes n yisuyar imgaradnen?</li></ol>` },
    l5: { titre: "Amecwaṛ 5: aẓeṭṭa n yisaffen d wakud n usegrew",
      objectifs: ["Glem aẓeṭṭa (Strahler, Dd, Rc)", "Ktazel asif agejdan u suneɣ amyezwer-is aɣezfan", "Ḥseb akud n usegrew s kraḍ n tisemsal", "Fren azal n tc u sbeggen-it"],
      corps: `<ol><li><b>Iswiren n Strahler</b>: ḥseb ibeddi n yal aswir deg <code>reseau_lignes</code>. Assaɣ n beṭṭu <code>Rc = Nn / Nn+1</code>.</li><li><b>Teɣzi tamatut n uẓeṭṭa</b> Lt d <b>teẓẓi n usizdeg</b> <code>Dd = Lt / A</code> (km/km²).</li><li><b>Flow Length</b> (UPSTREAM) deg usaru: azal-is afellay = teɣzi n <b>wasif agejdan</b> Lp.</li><li><b>Amyezwer aɣezfan</b> n wasif: ΔH d usubar alemmas <code>Ip = ΔH / Lp</code>.</li><li><b>Akud n usegrew</b> (akud i yessefk i waman n tenqiḍt yebɛden akk ad awḍen ɣer tufɣa), deg Excel:
<ul><li>Giandotti: <code>tc = (4 √A + 1,5 Lp) / (0,8 √(Hmoy − Hmin))</code> (isragen)</li><li>Kirpich: <code>tc = 0,01947 Lp<sup>0,77</sup> Ip<sup>−0,385</sup></code> (tisdidin; Lp s lmitru)</li><li>Passini: <code>tc = 0,108 (A Lp)<sup>1/3</sup> / √Ip</code> (isragen)</li></ul></li></ol>`,
      apres: `<div class="astuce"><b>Igmaḍ i yettwarǧan</b>: 21 n yibeddi n uswir 1, 5 n uswir 2, 2 n uswir 3, 1 n uswir 4 (Strahler 4), Rc ≈ 2,9, Lt ≈ 69 km, Dd ≈ <b>0,89 km/km²</b>, Lp ≈ <b>25 km</b>, ΔH ≈ 600 m, Ip ≈ 2,4 %. tc: Giandotti ≈ <b>6,3 h</b>, Kirpich ≈ 3,4 h, Passini ≈ 8,8 h. S umata nettaṭṭaf <b>Giandotti</b>, tasemselt yettwasqedcen aṭas deg Lezzayer; arured (Lp / tc ≈ 4 km/h) d ilaw.</div>`,
      exercice: `<ol><li>Suneɣ amyezwer aɣezfan: anda i yemɣer usubar? Acimi?</li><li>Ḥseb talemmast n kraḍ n tc u serwes-itt d Giandotti.</li><li>Ales Dd s tilist n 0,5 km²: d acu i d-tessufɣeḍ?</li></ol>` },
    l6: { titre: "Amecwaṛ 6: ageffur, tiḥemlin d tegrayt i Remchi",
      objectifs: ["Seqdec tasemselt n Gumbel ɣef ugeffur afellay n wass", "Ɛeddi ɣer ugeffur n tc (Body)", "Ẓer tiḥemlin n 10 ar 100 n yiseggasen", "Suneɣ hydrogramme u aru tagrayt"],
      corps: `<ol><li><b>Tidaddanin</b> n <code>PJMAX_MM</code> (asebter « Pluies »): talemmast, amseḍreb s, Cv.</li><li><b>Tasemselt n Gumbel</b>: <code>α = 0,78 s</code>, <code>x0 = talemmast − 0,577 α</code>, syen <code>Pj,T = x0 + α u</code> s <code>u = −ln(−ln(1 − 1/T))</code>.</li><li><b>Ageffur awezlan</b> (Body, ANRH): <code>Ptc = Pj,T (tc / 24)<sup>b</sup></code>, b ≈ 0,37 i temnaḍt n Tlemsan; <code>i = Ptc / tc</code> (mm/h).</li><li><b>Amsuggit n tazzla</b> s wakal (<code>occupation_sol_coefficients.csv</code>): <code>C = Σ Ci Si / A ≈ 0,34</code>.</li><li><b>Tiḥemlin</b> i T = 10, 20, 50, 100 n yiseggasen:<ul><li>tarrayt tamegzut <code>Q = C i A / 3,6</code> (m³/s)</li><li>Mallet-Gauthier <code>Q = 2K log(1 + 20 Pa) × A / √Lp × √(1 + 4 log T − log A)</code> (Pa s lmitru, K = 2)</li></ul></li><li><b>Hydrogramme n Sokolovsky</b>: <code>Q = Qmax (t / tm)²</code> deg ulluy, <code>Q = Qmax ((tm + td − t) / td)³</code> deg tuɣalin, tm = tc, td = 2,5 tm.</li><li><b>Takarḍa taneggarut</b>: asaru, aẓeṭṭa s yiswiren n Strahler, tufɣa, Remchi, tasarut, taskala, agafa, aɣbalu n MNT, ameskar.</li></ol>`,
      apres: `<div class="astuce"><b>Igmaḍ i yettwarǧan</b> (tasedda tasugant): talemmast ≈ 41,4 mm, s ≈ 16,1 mm, Cv ≈ 0,39, α ≈ 12,6 mm, x0 ≈ 34,2 mm.<table class="tab"><tr><th>T (iseggasen)</th><th>Pj,T (mm)</th><th>Ptc (mm)</th><th>i (mm/h)</th><th>Q tamegzut (m³/s)</th><th>Q Mallet-Gauthier (m³/s)</th></tr><tr><td>10</td><td>62,4</td><td>38,1</td><td>6,0</td><td>44</td><td>101</td></tr><tr><td>20</td><td>71,5</td><td>43,6</td><td>6,9</td><td>50</td><td>119</td></tr><tr><td>50</td><td>83,2</td><td>50,8</td><td>8,0</td><td>59</td><td>140</td></tr><tr><td>100</td><td>92,0</td><td>56,1</td><td>8,9</td><td>65</td><td>153</td></tr></table>Snat n trayin mgaradent s 1 ɣer 2,4: d ayen yellan, ihi nettaṭṭaf <b>tagnit</b>, u i lbni ara yeḥerzen tamdint nettaṭṭaf azal yettḥadaren ugar. Taḥemlet n 100 n yiseggasen: ≈ 1,4 hm³, ≈ 22 h.</div>
<p><b>Tagrayt ara taruḍ</b> (yiwen usebter): takarḍa n usulu n usaru (tafelwit n akk tiktiwin), asegzi (asaru aɣezfan, akal alemmas, asizdeg amecṭuḥ: tiḥemlin ttalint s leɛqel maca meqqrit), tiḥemlin yettwaṭṭfen, d <b>wayen yerzan Remchi</b>: tiɣremt n umalu qrib n wasif, iqnaṭar d yibuqal ddaw n yiberdan ilaq ad ttwasenqden i Q100, tamnaḍin ur ilaq ara ad ttwabnunt (wali aswir « MNT, tussna n waman d tḥemlin »).</p>`,
      script: `<p>Askript <code>py_13_bassin_remchi.py</code> (sader-it ddaw, yella daɣen deg <code>TP_Remchi.zip</code>) yettales tazrawt meṛṛa, d <b>tiririt</b>. Ha-tent-a tisemsal tigejdanin:</p>`,
      exercice: `<ol><li>Ččar afaylu Excel s yiktazalen-<b>ik</b> u serwes tiḥemlin-ik d tfelwit nnig.</li><li>Ales amḍan s C = 0,45 (lebni ad d-yasen): acḥal ara yernu Q100?</li><li>Suneɣ hydrogramme n 100 n yiseggasen u ḥseb ableɣ-is.</li><li>Aru tagrayt u heyyi takarḍa taneggarut A4.</li></ol>` },
    quiz: [
      { question: "Acḥal n texxamin n 30 m i yessefken i 1 km²?", choix: ["30", "333", "1111", "10 000"], explication: "1 000 000 m² / 900 m² ≈ 1111 n texxamin." },
      { question: "Acimi i nesers tufɣa s Snap Pour Point?", choix: ["Akken ad nbeddel asenfaṛ", "Akken ad tili ɣef texxamt yesɛan asegrew ameqqran", "Akken ad nessefsay MNT", "Akken ad nḥseb asubar"], explication: "Tanqiḍt ɣer yidis n wasif tettak-d asaru n kra n texxamin kan." },
      { question: "Amatar n Gravelius Kc ≈ 2 yebɣa ad yini asaru:", choix: ["Qrib d tawinest", "Yeɣzef aṭas", "Yesɛa asubar ameqqran aṭas", "Yebna aṭas"], explication: "Kc = 1 i tewinest; mi yemɣer, asaru yeɣzef." },
      { question: "H5 d aɛellay:", choix: ["I ttɛeddint 5 % n tɣwalt n usaru", "N tenqiḍt ɣef 5 km seg tufɣa", "Adday + 5 m", "Talemmast n 5 n tenqiḍin yuεlayen"], explication: "H5 d H95 ttwaɣren ɣef tɣawsa hypsométrique." },
      { question: "Tasemselt n Giandotti tettak-d:", choix: ["Taḥemlet tafellayt", "Akud n usegrew", "Ageffur n 10 n yiseggasen", "Teẓẓi n usizdeg"], explication: "tc = (4√A + 1,5 L) / (0,8 √(Hmoy − Hmin)), s yisragen." },
      { question: "S Gumbel, ageffur n tallit T d:", choix: ["talemmast × T", "x0 + α × (−ln(−ln(1 − 1/T)))", "α / T", "x0 − α × T"], explication: "u = −ln(−ln(1 − 1/T)) d amutti yettwasenqsen n Gumbel." },
      { question: "Tarrayt tamegzut: C = 0,34, i = 8,9 mm/h, A = 77 km². Q qrib:", choix: ["6,5 m³/s", "65 m³/s", "650 m³/s", "233 m³/s"], explication: "Q = 0,34 × 8,9 × 77 / 3,6 ≈ 65 m³/s." }
    ]
  };

  function tableau(t, outils, cles) {
    if (!cles.length) return "";
    var h = '<table class="tab"><tr><th>' + t.th[0] + '</th><th>' + t.th[1] + '</th><th>' + t.th[2] + '</th></tr>';
    cles.forEach(function (k) { h += '<tr><td>' + t.etapes[k] + '</td><td><b>' + outils[k][0].replace(/</g, "&lt;") + '</b></td><td><i>' + outils[k][1].replace(/>/g, "&gt;") + '</i></td></tr>'; });
    return h + '</table>';
  }

  function contenu(lang, logCle, L) {
    var t = TXT[lang], x = t[L.cle];
    var h = x.corps + tableau(t, OUTILS[logCle], L.outils) + (x.apres || "");
    if (L.cle === "l1") h += '<p style="text-align:center"><img src="fichiers/remchi_bassin_versant.jpg" alt="BV Remchi" style="max-width:100%;height:auto;border:1px solid #ccc"></p>';
    if (L.cle === "l6") h += t.remarque[logCle] + x.script + CODE;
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
