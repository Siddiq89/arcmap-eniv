/*
 * NIVEAU « ACQUISITION DE DONNÉES : SAS PLANET ET COPERNICUS » pour les quatre parcours.
 * ------------------------------------------------------------------
 * Ajoute n11 (ArcMap), p12 (ArcGIS Pro), q13 (QGIS) et t9 (Python) et leurs
 * traductions (en, ar, ber). Texte commun ; seuls le tableau des outils et
 * une remarque changent selon le logiciel.
 * Fichiers : fichiers/zone_tlemcen.kml, zone_tlemcen.geojson, py_11_copernicus.py
 * À charger après risques.js, avant app.js.
 */
(function () {
  var OUTILS = {
    arcmap: {
      definir: ["Define Projection", "ArcToolbox > Data Management Tools > Projections and Transformations"],
      projeter: ["Project Raster → EPSG:32630", "ArcToolbox > Data Management Tools > Projections and Transformations > Raster"],
      caler: ["Georeferencing: Add Control Points, Rectify", "Customize > Toolbars > Georeferencing"],
      decouper: ["Clip (Raster)", "ArcToolbox > Data Management Tools > Raster > Raster Processing"],
      numeriser: ["Editor: Create Features", "Editor toolbar"],
      composite: ["Composite Bands", "ArcToolbox > Data Management Tools > Raster > Raster Processing"],
      calcul: ["Raster Calculator", "ArcToolbox > Spatial Analyst Tools > Map Algebra"],
      mosaique: ["Mosaic To New Raster", "ArcToolbox > Data Management Tools > Raster > Raster Dataset"]
    },
    pro: {
      definir: ["Define Projection", "Analysis > Tools > Data Management > Projections and Transformations"],
      projeter: ["Project Raster → EPSG:32630", "Analysis > Tools > Data Management > Projections and Transformations"],
      caler: ["Georeference: Add Control Points, Save as New", "Imagery > Georeference"],
      decouper: ["Clip Raster", "Analysis > Tools > Data Management > Raster > Raster Processing"],
      numeriser: ["Create Features", "Edit > Create"],
      composite: ["Composite Bands", "Analysis > Tools > Data Management > Raster > Raster Processing"],
      calcul: ["Raster Calculator (or NDVI raster function)", "Spatial Analyst > Map Algebra / Imagery > Raster Functions"],
      mosaique: ["Mosaic To New Raster", "Analysis > Tools > Data Management > Raster > Raster Dataset"]
    },
    qgis: {
      definir: ["Assign projection", "Processing Toolbox > GDAL > Raster projections"],
      projeter: ["Warp (reproject) → EPSG:32630", "Raster > Projections"],
      caler: ["Georeferencer", "Layer > Georeferencer"],
      decouper: ["Clip raster by extent / by mask layer", "Raster > Extraction"],
      numeriser: ["Toggle Editing + Add Polygon Feature", "Digitizing toolbar"],
      composite: ["Build Virtual Raster (separate bands)", "Raster > Miscellaneous"],
      calcul: ["Raster Calculator", "Raster > Raster Calculator"],
      mosaique: ["Merge", "Raster > Miscellaneous"]
    },
    python: {
      definir: ["rasterio: dst.crs = \"EPSG:3857\"", "rasterio.open(fichier, \"r+\")"],
      projeter: ["rasterio.warp.reproject → EPSG:32630", "rasterio.warp"],
      caler: ["gdal_translate -gcp … + gdalwarp -t_srs EPSG:32630", "GDAL (conda eniv)"],
      decouper: ["rasterio.mask.mask / windows.from_bounds", "rasterio"],
      numeriser: ["QGIS, then geopandas.read_file()", "geopandas"],
      composite: ["numpy.stack + rasterio (count=4)", "numpy / rasterio"],
      calcul: ["NumPy array algebra", "numpy"],
      mosaique: ["rasterio.merge.merge", "rasterio.merge"]
    }
  };

  var LOG = {
    arcmap: { cours: "COURS", id: "n11", numero: 11 },
    pro: { cours: "COURS_PRO", id: "p12", numero: 12 },
    qgis: { cours: "COURS_QGIS", id: "q13", numero: 13 },
    python: { cours: "COURS_PYTHON", id: "t9", numero: 9 }
  };

  var CODE = '<pre><code># Extrait de py_11_copernicus.py (Python 3) : chercher les images Sentinel-2\n# de Tlemcen dans le catalogue Copernicus, sans compte.\nimport requests\nzone = "POLYGON((-1.45 34.80,-1.20 34.80,-1.20 34.95,-1.45 34.95,-1.45 34.80))"\nfiltre = ("Collection/Name eq \'SENTINEL-2\'"\n  " and OData.CSC.Intersects(area=geography\'SRID=4326;" + zone + "\')"\n  " and ContentDate/Start gt 2025-06-01T00:00:00.000Z"\n  " and Attributes/OData.CSC.StringAttribute/any(att:att/Name eq \'productType\'"\n  " and att/OData.CSC.StringAttribute/Value eq \'S2MSI2A\')"\n  " and Attributes/OData.CSC.DoubleAttribute/any(att:att/Name eq \'cloudCover\'"\n  " and att/OData.CSC.DoubleAttribute/Value lt 10.00)")\nr = requests.get("https://catalogue.dataspace.copernicus.eu/odata/v1/Products",\n                 params={"$filter": filtre, "$top": "10",\n                         "$orderby": "ContentDate/Start desc"})\nfor p in r.json()["value"]:\n    print(p["ContentDate"]["Start"][:10], p["Name"])</code></pre>';

  var TXT = {};

  /* ================================================================ FRANÇAIS */
  TXT.fr = {
    th: ["Étape", "Outil", "Où le trouver"],
    etapes: { definir: "Déclarer le système d'origine (si le .prj manque)", projeter: "Reprojeter en UTM 30N", caler: "Caler une image sans coordonnées", decouper: "Découper sur la zone d'étude", numeriser: "Numériser sur l'image", composite: "Assembler les bandes", calcul: "Réflectance et NDVI", mosaique: "Mosaïquer les dalles du MNT" },
    remarque: {
      arcmap: '<div class="astuce">ArcMap 10.8 utilise Python 2.7 : lancez <code>py_11_copernicus.py</code> dans l\'environnement conda <b>eniv</b> (parcours Python), puis ouvrez les GeoTIFF produits dans ArcMap. Les fichiers <code>.jp2</code> s\'ouvrent directement dans ArcMap.</div>',
      pro: '<div class="astuce">ArcGIS Pro ouvre directement le fichier <code>MTD_MSIL2A.xml</code> du dossier .SAFE comme produit Sentinel-2 multibande, avec les compositions prêtes. Le script <code>py_11_copernicus.py</code> se lance dans l\'environnement conda <b>eniv</b>.</div>',
      qgis: '<div class="astuce">Dans QGIS, l\'extension <b>Copernicus Data Space Ecosystem</b> (Plugins > Manage and Install Plugins) affiche les images Sentinel directement dans la carte. Le script <code>py_11_copernicus.py</code> se lance dans l\'environnement conda <b>eniv</b> ou dans la console Python de QGIS si <code>rasterio</code> y est installé.</div>',
      python: '<div class="astuce">Lancez <code>python py_11_copernicus.py</code> dans l\'environnement <b>eniv</b> : partie 1 recherche, partie 2 téléchargement (option <code>--telecharger</code>), partie 3 composite et NDVI. La bibliothèque <code>requests</code> est ajoutée au fichier <code>environnement_eniv.yml</code>.</div>'
    },
    niveau: { titre: "Acquisition de données : SAS Planet et Copernicus", resume: "Récupérer soi-même des images pour Tlemcen : images à très haute résolution avec SAS Planet, images Sentinel-1 et Sentinel-2 et MNT Copernicus DEM gratuits sur la plateforme Copernicus, puis les intégrer proprement dans le SIG (projection UTM 30N, découpage, NDVI)." },
    l1: { titre: "SAS Planet : télécharger et assembler une image satellite", duree: "45 min",
      objectifs: ["Installer SAS Planet et choisir une source d'images", "Sélectionner la zone de Tlemcen et choisir le bon niveau de zoom", "Assembler les tuiles en un GeoTIFF géoréférencé", "Connaître les limites et les conditions d'utilisation"],
      corps: `<p><b>SAS Planet</b> est un logiciel gratuit pour Windows (sasgis.org) qui affiche les fonds de carte en ligne (Google, Bing, Esri World Imagery, OpenStreetMap…), les télécharge par <b>tuiles</b> de 256 × 256 pixels, puis les <b>assemble</b> en une seule image géoréférencée. Il ne s'installe pas : on décompresse le zip et on lance <code>SASPlanet.exe</code>.</p>
<h3>1. Choisir la source et aller à Tlemcen</h3>
<ol><li>Menu <b>Cartes</b> (Maps) : choisissez une couche d'images, par exemple <i>Esri World Imagery</i> ou <i>Bing Maps (satellite)</i>.</li>
<li>Allez à Tlemcen : bouton de recherche ou <b>Ctrl+G</b> puis latitude <code>34.88</code>, longitude <code>-1.32</code>.</li>
<li>Comparez plusieurs sources : les dates de prise de vue et la netteté ne sont pas les mêmes partout.</li></ol>
<h3>2. Sélectionner la zone et télécharger</h3>
<ol><li>Outil <b>Sélection rectangulaire</b> (ou polygonale) dans la barre d'outils : tracez la zone. Vous pouvez aussi charger le contour <code>zone_tlemcen.kml</code> fourni.</li>
<li>La fenêtre <b>Opérations sur la sélection</b> s'ouvre. Onglet <b>Télécharger</b> (Download) : choisissez la carte et le <b>zoom</b>, puis <b>Démarrer</b>.</li></ol>
<table class="tab"><tr><th>Zoom</th><th>Taille d'un pixel à Tlemcen (35° N)</th><th>Usage</th></tr>
<tr><td>15</td><td>≈ 3,9 m</td><td>Commune entière, occupation du sol</td></tr>
<tr><td>16</td><td>≈ 2,0 m</td><td>Quartiers, routes</td></tr>
<tr><td>17</td><td>≈ 1,0 m</td><td>Bâtiments, parcelles</td></tr>
<tr><td>18</td><td>≈ 0,5 m</td><td>Détail fin (petite zone seulement)</td></tr></table>
<p>Taille du pixel = 156 543 × cos(latitude) / 2<sup>zoom</sup> mètres. Chaque zoom en plus multiplie par 4 le nombre de tuiles : commencez petit.</p>
<h3>3. Assembler en GeoTIFF</h3>
<ol><li>Onglet <b>Coller</b> / <b>Assembler</b> (Stitch) : même carte, même zoom.</li>
<li>Format <b>GeoTIFF</b> (ou ECW / JPEG + fichier de calage <code>.w</code>).</li>
<li>Projection : laissez <b>Mercator sphérique (EPSG:3857)</b>, celle des tuiles, ou choisissez <b>WGS 84 (EPSG:4326)</b>. Cochez la création du fichier <code>.prj</code> et du fichier de calage.</li>
<li>Enregistrez dans <code>C:\\ENIV\\SASPlanet\\tlemcen_z17.tif</code>, puis <b>Démarrer</b>.</li></ol>
<div class="astuce"><b>À respecter :</b> les images appartiennent à leurs fournisseurs (Google, Microsoft, Esri, Maxar…). Usage pédagogique et personnel seulement, pas de revente ni de diffusion de l'image brute, citez toujours la source sur vos cartes. La date de prise de vue est souvent inconnue et peut varier d'une tuile à l'autre : pour un suivi dans le temps, préférez Sentinel-2 (leçons 3 et 4).</div>`,
      exercice: `<ol><li>Téléchargez la zone <code>zone_tlemcen.kml</code> au zoom 16 avec deux sources différentes et comparez-les.</li><li>Calculez la taille du pixel au zoom 17 et vérifiez-la dans les propriétés du GeoTIFF.</li><li>Notez le nombre de tuiles annoncé au zoom 18 : pourquoi faut-il limiter la zone ?</li></ol>` },
    l2: { titre: "Intégrer l'image SAS Planet dans le SIG", duree: "45 min",
      objectifs: ["Vérifier et déclarer le système de coordonnées de l'image", "Reprojeter de Web Mercator vers UTM 30N", "Caler une image sans fichier de calage", "Numériser des objets sur l'image"],
      corps: `<p>L'image sortie de SAS Planet est en <b>Web Mercator (EPSG:3857)</b>. C'est pratique pour l'affichage, mais les distances et les surfaces y sont fausses : à Tlemcen, une longueur est agrandie d'environ 1,22 fois et une surface d'environ <b>1,49 fois</b>. Pour mesurer, il faut passer en <b>UTM zone 30 Nord (EPSG:32630)</b>, le système des données du TP.</p>`,
      apres: `<h3>Démarche</h3>
<ol><li>Ajoutez le GeoTIFF. S'il se place au mauvais endroit, le <code>.prj</code> manque : déclarez EPSG:3857 (ou 4326 selon votre choix à l'assemblage).</li>
<li>Reprojetez en EPSG:32630, rééchantillonnage <b>bilinéaire</b> ou <b>cubique</b> (image continue), taille de cellule ronde (1 m au zoom 17).</li>
<li>Si vous n'avez qu'un JPEG sans calage, calez-le avec au moins <b>4 points de contrôle</b> bien répartis (carrefours, angles de bâtiments) pris sur les couches du TP ; gardez une erreur RMS inférieure à 2 pixels.</li>
<li>Découpez sur la zone d'étude pour alléger le fichier.</li>
<li>Superposez les routes et les communes du TP : un décalage de quelques mètres est normal, notez-le.</li></ol>`,
      exercice: `<ol><li>Reprojetez <code>tlemcen_z17.tif</code> en UTM 30N et comparez la surface d'un même stade mesurée avant et après.</li><li>Calez une copie JPEG de l'image avec 4 points et notez l'erreur RMS.</li><li>Numérisez 10 bâtiments et 1 km de route dans une nouvelle couche en UTM 30N.</li></ol>` },
    l3: { titre: "Copernicus Browser : trouver et télécharger Sentinel-1, Sentinel-2 et le MNT", duree: "45 min",
      objectifs: ["Créer un compte gratuit sur la plateforme Copernicus", "Chercher une image Sentinel-2 L2A peu nuageuse sur Tlemcen", "Télécharger un produit complet ou une image découpée", "Savoir quand utiliser Sentinel-1 et le Copernicus DEM"],
      corps: `<p>Le programme européen <b>Copernicus</b> diffuse gratuitement toutes ses données sur le <b>Copernicus Data Space Ecosystem</b> (dataspace.copernicus.eu). L'application en ligne <b>Copernicus Browser</b> (browser.dataspace.copernicus.eu) permet de les voir, de les comparer et de les télécharger.</p>
<table class="tab"><tr><th>Données</th><th>Résolution</th><th>Utilité à Tlemcen</th></tr>
<tr><td><b>Sentinel-2 L2A</b> (optique, 13 bandes)</td><td>10 / 20 / 60 m, tous les 5 jours</td><td>Végétation (NDVI), occupation du sol, zones brûlées</td></tr>
<tr><td><b>Sentinel-1 GRD</b> (radar VV/VH)</td><td>10 m, tous les 6 à 12 jours</td><td>Inondations, même sous les nuages et la nuit</td></tr>
<tr><td><b>Copernicus DEM GLO-30</b></td><td>30 m</td><td>Pentes, hydrologie, risques</td></tr></table>
<h3>1. Compte et zone</h3>
<ol><li>Créez un compte gratuit (bouton <b>Login</b> puis <b>Register</b>) et confirmez l'adresse.</li>
<li>Dans le Browser, dessinez la zone (outil polygone à droite) ou importez <code>zone_tlemcen.geojson</code> / <code>.kml</code>.</li></ol>
<h3>2. Chercher Sentinel-2</h3>
<ol><li>Onglet <b>Search</b> : cochez <b>Sentinel-2 > L2A</b> (réflectance de surface, déjà corrigée de l'atmosphère).</li>
<li>Couverture nuageuse maximale : 10 %. Dates : par exemple juin à août 2025.</li>
<li><b>Search</b>, puis <b>Visualize</b> sur un résultat : essayez <i>True color</i>, <i>False color</i> et <i>NDVI</i>.</li></ol>
<p>Lire le nom d'un produit : <code>S2B_MSIL2A_20250615T105619_N0511_R094_T30SXD_…</code> = satellite S2B, niveau L2A, date et heure de prise de vue, version de traitement, orbite relative, <b>tuile</b> de 100 × 100 km (Tlemcen est en zone UTM 30, tuile T30S…).</p>
<h3>3. Deux façons de télécharger</h3>
<ul><li><b>Produit complet</b> : icône de téléchargement du résultat, fichier <code>.zip</code> (format .SAFE) de 0,5 à 1,2 Go avec toutes les bandes.</li>
<li><b>Image découpée</b> : bouton <b>Download image</b> (barre de droite), onglet <b>Analytical</b> : format TIFF 32 bits, résolution, système <b>UTM</b>, bandes brutes (B02, B03, B04, B08…). Seule votre zone est téléchargée : idéal avec une connexion lente.</li></ul>
<h3>4. Sentinel-1 et MNT</h3>
<p>Pour une crue, choisissez <b>Sentinel-1 > GRD, polarisation VV</b> : l'eau calme apparaît très sombre. Pour le relief, la collection <b>Copernicus DEM</b> fournit le MNT à 30 m ; téléchargez-le avec <b>Download image > Analytical</b> sur votre zone.</p>`,
      exercice: `<ol><li>Trouvez l'image Sentinel-2 L2A la moins nuageuse de l'été 2025 sur Tlemcen et notez son nom, sa date et sa tuile.</li><li>Téléchargez-la découpée (B02, B03, B04, B08, UTM, TIFF 32 bits).</li><li>Téléchargez le Copernicus DEM de la même zone.</li><li>Bonus : comparez une image Sentinel-1 VV d'un jour de pluie et d'un jour sec.</li></ol>` },
    l4: { titre: "Préparer les données Copernicus dans le SIG", duree: "60 min",
      objectifs: ["Retrouver les bandes dans un produit .SAFE", "Assembler, découper et convertir en réflectance", "Calculer le NDVI", "Préparer le MNT (mosaïque, projection)"],
      corps: `<h3>Où sont les bandes ?</h3>
<p>Après décompression : <code>….SAFE\\GRANULE\\L2A_T30S…\\IMG_DATA\\R10m\\</code> contient les bandes à 10 m en <code>.jp2</code> : <b>B02</b> bleu, <b>B03</b> vert, <b>B04</b> rouge, <b>B08</b> proche infrarouge. Les dossiers <code>R20m</code> et <code>R60m</code> contiennent les autres (B11 et B12 pour les incendies, SCL pour les nuages).</p>
<h3>Des nombres à la réflectance</h3>
<p>Les pixels sont des entiers. Réflectance = <b>(valeur − 1000) / 10 000</b> pour les produits traités depuis janvier 2022 (version N0400 et plus), et valeur / 10 000 pour les plus anciens. Les images découpées en TIFF 32 bits du Browser sont déjà en réflectance.</p>
<p>NDVI = (B08 − B04) / (B08 + B04) : de −1 à 1 ; plus de 0,5 = végétation dense (forêts de Lalla Setti), proche de 0 = sol nu ou bâti, négatif = eau.</p>`,
      script: `<p>Le script <code>py_11_copernicus.py</code> (téléchargeable plus bas) fait toute la chaîne : recherche dans le catalogue, téléchargement avec votre compte (mot de passe dans une variable d'environnement, jamais dans le script), extraction des 4 bandes, découpage sur Tlemcen en UTM 30N et NDVI. Voici la partie recherche :</p>`,
      exercice: `<ol><li>Assemblez B02, B03, B04 et B08 de votre image, découpez-les sur la zone et affichez une composition fausses couleurs (8-4-3).</li><li>Calculez le NDVI et classez-le en 4 classes ; comparez avec le NDVI fictif du parcours Python.</li><li>Mosaïquez et reprojetez le Copernicus DEM en UTM 30N, puis calculez les pentes.</li><li>Lancez <code>py_11_copernicus.py</code> et comparez son NDVI avec le vôtre.</li></ol>` },
    quiz: [
      { question: "Dans quel système SAS Planet livre-t-il ses tuiles par défaut ?", choix: ["UTM 30N (EPSG:32630)", "Web Mercator (EPSG:3857)", "Nord Sahara 1959", "Lambert Nord Algérie"], explication: "Les fonds de carte en ligne utilisent Web Mercator : il faut reprojeter en UTM 30N avant de mesurer." },
      { question: "Au zoom 17, à Tlemcen, un pixel SAS Planet mesure environ :", choix: ["10 m", "4 m", "1 m", "0,1 m"], explication: "156 543 × cos(35°) / 2^17 ≈ 0,98 m." },
      { question: "Pourquoi ne pas mesurer une surface directement en Web Mercator à Tlemcen ?", choix: ["Elle est environ 1,5 fois trop grande", "Elle est 2 fois trop petite", "Elle est exacte", "Les surfaces sont impossibles en raster"], explication: "Le facteur d'échelle vaut 1/cos(35°) ≈ 1,22 en longueur, soit ≈ 1,49 en surface." },
      { question: "Quel niveau Sentinel-2 est déjà corrigé de l'atmosphère ?", choix: ["L0", "L1C", "L2A", "GRD"], explication: "L2A = réflectance de surface ; L1C = réflectance au sommet de l'atmosphère." },
      { question: "Pour cartographier une crue sous un ciel couvert, on choisit :", choix: ["Sentinel-2 L2A", "Sentinel-1 GRD (radar)", "Une image SAS Planet", "Le Copernicus DEM"], explication: "Le radar traverse les nuages ; l'eau calme est très sombre en VV." },
      { question: "Le NDVI se calcule avec les bandes Sentinel-2 :", choix: ["B02 et B03", "B04 et B08", "B11 et B12", "B01 et B09"], explication: "NDVI = (B08 − B04) / (B08 + B04) : proche infrarouge et rouge." }
    ]
  };

  /* ================================================================ ENGLISH */
  TXT.en = {
    th: ["Step", "Tool", "Where to find it"],
    etapes: { definir: "Declare the source system (if the .prj is missing)", projeter: "Reproject to UTM 30N", caler: "Georeference an image without coordinates", decouper: "Clip to the study area", numeriser: "Digitize on the image", composite: "Stack the bands", calcul: "Reflectance and NDVI", mosaique: "Mosaic the DEM tiles" },
    remarque: {
      arcmap: '<div class="astuce">ArcMap 10.8 uses Python 2.7: run <code>py_11_copernicus.py</code> in the <b>eniv</b> conda environment (Python course), then open the resulting GeoTIFFs in ArcMap. <code>.jp2</code> files open directly in ArcMap.</div>',
      pro: '<div class="astuce">ArcGIS Pro opens the <code>MTD_MSIL2A.xml</code> file of the .SAFE folder directly as a multiband Sentinel-2 product with ready-made composites. Run <code>py_11_copernicus.py</code> in the <b>eniv</b> conda environment.</div>',
      qgis: '<div class="astuce">In QGIS, the <b>Copernicus Data Space Ecosystem</b> plugin (Plugins > Manage and Install Plugins) shows Sentinel images right in the map. Run <code>py_11_copernicus.py</code> in the <b>eniv</b> conda environment, or in the QGIS Python console if <code>rasterio</code> is installed there.</div>',
      python: '<div class="astuce">Run <code>python py_11_copernicus.py</code> in the <b>eniv</b> environment: part 1 search, part 2 download (<code>--telecharger</code> option), part 3 composite and NDVI. The <code>requests</code> library has been added to <code>environnement_eniv.yml</code>.</div>'
    },
    niveau: { titre: "Data acquisition: SAS Planet and Copernicus", resume: "Get your own imagery of Tlemcen: very high resolution images with SAS Planet, free Sentinel-1 and Sentinel-2 images and the Copernicus DEM from the Copernicus platform, then bring them properly into the GIS (UTM 30N projection, clipping, NDVI)." },
    l1: { titre: "SAS Planet: download and stitch a satellite image",
      objectifs: ["Install SAS Planet and choose an imagery source", "Select the Tlemcen area and pick the right zoom level", "Stitch the tiles into a georeferenced GeoTIFF", "Know the limits and terms of use"],
      corps: `<p><b>SAS Planet</b> is free Windows software (sasgis.org) that displays online basemaps (Google, Bing, Esri World Imagery, OpenStreetMap…), downloads them as 256 × 256 pixel <b>tiles</b>, then <b>stitches</b> them into a single georeferenced image. No installation: unzip it and run <code>SASPlanet.exe</code>.</p>
<h3>1. Choose the source and go to Tlemcen</h3>
<ol><li><b>Maps</b> menu: choose an imagery layer, for example <i>Esri World Imagery</i> or <i>Bing Maps (satellite)</i>.</li>
<li>Go to Tlemcen: search button or <b>Ctrl+G</b>, then latitude <code>34.88</code>, longitude <code>-1.32</code>.</li>
<li>Compare several sources: acquisition dates and sharpness differ from place to place.</li></ol>
<h3>2. Select the area and download</h3>
<ol><li><b>Rectangular selection</b> (or polygon) tool on the toolbar: draw the area. You can also load the supplied <code>zone_tlemcen.kml</code> outline.</li>
<li>The <b>Selection operations</b> window opens. <b>Download</b> tab: choose the map and the <b>zoom</b>, then <b>Start</b>.</li></ol>
<table class="tab"><tr><th>Zoom</th><th>Pixel size in Tlemcen (35° N)</th><th>Use</th></tr>
<tr><td>15</td><td>≈ 3.9 m</td><td>Whole municipality, land cover</td></tr>
<tr><td>16</td><td>≈ 2.0 m</td><td>Neighbourhoods, roads</td></tr>
<tr><td>17</td><td>≈ 1.0 m</td><td>Buildings, plots</td></tr>
<tr><td>18</td><td>≈ 0.5 m</td><td>Fine detail (small area only)</td></tr></table>
<p>Pixel size = 156,543 × cos(latitude) / 2<sup>zoom</sup> metres. Each extra zoom level multiplies the number of tiles by 4: start small.</p>
<h3>3. Stitch into a GeoTIFF</h3>
<ol><li><b>Stitch</b> tab: same map, same zoom.</li>
<li><b>GeoTIFF</b> format (or ECW / JPEG + <code>.w</code> world file).</li>
<li>Projection: keep <b>Spherical Mercator (EPSG:3857)</b>, the tiles' own, or choose <b>WGS 84 (EPSG:4326)</b>. Tick the options that create the <code>.prj</code> and world files.</li>
<li>Save as <code>C:\\ENIV\\SASPlanet\\tlemcen_z17.tif</code>, then <b>Start</b>.</li></ol>
<div class="astuce"><b>Please respect:</b> the images belong to their providers (Google, Microsoft, Esri, Maxar…). Teaching and personal use only, no resale or distribution of the raw image, and always credit the source on your maps. The acquisition date is often unknown and can vary from tile to tile: to monitor change over time, use Sentinel-2 instead (lessons 3 and 4).</div>`,
      exercice: `<ol><li>Download the <code>zone_tlemcen.kml</code> area at zoom 16 from two different sources and compare them.</li><li>Compute the pixel size at zoom 17 and check it in the GeoTIFF properties.</li><li>Note the number of tiles announced at zoom 18: why must the area be limited?</li></ol>` },
    l2: { titre: "Bring the SAS Planet image into the GIS",
      objectifs: ["Check and declare the image coordinate system", "Reproject from Web Mercator to UTM 30N", "Georeference an image without a world file", "Digitize features on the image"],
      corps: `<p>The SAS Planet output is in <b>Web Mercator (EPSG:3857)</b>. It is handy for display, but distances and areas are wrong: in Tlemcen a length is enlarged about 1.22 times and an area about <b>1.49 times</b>. To measure, switch to <b>UTM zone 30 North (EPSG:32630)</b>, the system of the course data.</p>`,
      apres: `<h3>Procedure</h3>
<ol><li>Add the GeoTIFF. If it lands in the wrong place, the <code>.prj</code> is missing: declare EPSG:3857 (or 4326, depending on your stitching choice).</li>
<li>Reproject to EPSG:32630 with <b>bilinear</b> or <b>cubic</b> resampling (continuous image) and a round cell size (1 m at zoom 17).</li>
<li>If you only have a JPEG without a world file, georeference it with at least <b>4 well-spread control points</b> (crossroads, building corners) taken from the course layers; keep the RMS error under 2 pixels.</li>
<li>Clip to the study area to lighten the file.</li>
<li>Overlay the course roads and municipalities: an offset of a few metres is normal, note it.</li></ol>`,
      exercice: `<ol><li>Reproject <code>tlemcen_z17.tif</code> to UTM 30N and compare the area of the same stadium measured before and after.</li><li>Georeference a JPEG copy of the image with 4 points and note the RMS error.</li><li>Digitize 10 buildings and 1 km of road in a new layer in UTM 30N.</li></ol>` },
    l3: { titre: "Copernicus Browser: find and download Sentinel-1, Sentinel-2 and the DEM",
      objectifs: ["Create a free account on the Copernicus platform", "Search a low-cloud Sentinel-2 L2A image of Tlemcen", "Download a full product or a clipped image", "Know when to use Sentinel-1 and the Copernicus DEM"],
      corps: `<p>The European <b>Copernicus</b> programme distributes all its data free of charge on the <b>Copernicus Data Space Ecosystem</b> (dataspace.copernicus.eu). The <b>Copernicus Browser</b> web app (browser.dataspace.copernicus.eu) lets you view, compare and download them.</p>
<table class="tab"><tr><th>Data</th><th>Resolution</th><th>Use in Tlemcen</th></tr>
<tr><td><b>Sentinel-2 L2A</b> (optical, 13 bands)</td><td>10 / 20 / 60 m, every 5 days</td><td>Vegetation (NDVI), land cover, burnt areas</td></tr>
<tr><td><b>Sentinel-1 GRD</b> (radar VV/VH)</td><td>10 m, every 6 to 12 days</td><td>Floods, even under clouds and at night</td></tr>
<tr><td><b>Copernicus DEM GLO-30</b></td><td>30 m</td><td>Slopes, hydrology, hazards</td></tr></table>
<h3>1. Account and area</h3>
<ol><li>Create a free account (<b>Login</b> then <b>Register</b>) and confirm your e-mail.</li>
<li>In the Browser, draw the area (polygon tool on the right) or upload <code>zone_tlemcen.geojson</code> / <code>.kml</code>.</li></ol>
<h3>2. Search Sentinel-2</h3>
<ol><li><b>Search</b> tab: tick <b>Sentinel-2 > L2A</b> (surface reflectance, already corrected for the atmosphere).</li>
<li>Maximum cloud cover: 10%. Dates: for example June to August 2025.</li>
<li><b>Search</b>, then <b>Visualize</b> on a result: try <i>True color</i>, <i>False color</i> and <i>NDVI</i>.</li></ol>
<p>Reading a product name: <code>S2B_MSIL2A_20250615T105619_N0511_R094_T30SXD_…</code> = satellite S2B, level L2A, acquisition date and time, processing baseline, relative orbit, 100 × 100 km <b>tile</b> (Tlemcen is in UTM zone 30, tile T30S…).</p>
<h3>3. Two ways to download</h3>
<ul><li><b>Full product</b>: the result's download icon, a 0.5 to 1.2 GB <code>.zip</code> (.SAFE format) with all bands.</li>
<li><b>Clipped image</b>: <b>Download image</b> button (right bar), <b>Analytical</b> tab: 32-bit TIFF, resolution, <b>UTM</b> system, raw bands (B02, B03, B04, B08…). Only your area is downloaded: ideal on a slow connection.</li></ul>
<h3>4. Sentinel-1 and DEM</h3>
<p>For a flood, choose <b>Sentinel-1 > GRD, VV polarisation</b>: calm water looks very dark. For relief, the <b>Copernicus DEM</b> collection provides the 30 m DEM; download it with <b>Download image > Analytical</b> over your area.</p>`,
      exercice: `<ol><li>Find the least cloudy Sentinel-2 L2A image of summer 2025 over Tlemcen and note its name, date and tile.</li><li>Download it clipped (B02, B03, B04, B08, UTM, 32-bit TIFF).</li><li>Download the Copernicus DEM of the same area.</li><li>Bonus: compare a Sentinel-1 VV image of a rainy day and a dry day.</li></ol>` },
    l4: { titre: "Prepare Copernicus data in the GIS",
      objectifs: ["Find the bands inside a .SAFE product", "Stack, clip and convert to reflectance", "Compute NDVI", "Prepare the DEM (mosaic, projection)"],
      corps: `<h3>Where are the bands?</h3>
<p>After unzipping: <code>….SAFE\\GRANULE\\L2A_T30S…\\IMG_DATA\\R10m\\</code> holds the 10 m bands as <code>.jp2</code>: <b>B02</b> blue, <b>B03</b> green, <b>B04</b> red, <b>B08</b> near infrared. The <code>R20m</code> and <code>R60m</code> folders hold the others (B11 and B12 for fires, SCL for clouds).</p>
<h3>From numbers to reflectance</h3>
<p>Pixels are integers. Reflectance = <b>(value − 1000) / 10,000</b> for products processed since January 2022 (baseline N0400 and later), and value / 10,000 for older ones. 32-bit TIFF clips from the Browser are already in reflectance.</p>
<p>NDVI = (B08 − B04) / (B08 + B04): from −1 to 1; above 0.5 = dense vegetation (Lalla Setti forests), near 0 = bare soil or built-up, negative = water.</p>`,
      script: `<p>The <code>py_11_copernicus.py</code> script (download below) runs the whole chain: catalogue search, download with your account (password in an environment variable, never in the script), extraction of the 4 bands, clipping to Tlemcen in UTM 30N and NDVI. Here is the search part:</p>`,
      exercice: `<ol><li>Stack B02, B03, B04 and B08 of your image, clip them to the area and display a false-colour composite (8-4-3).</li><li>Compute NDVI and classify it into 4 classes; compare with the fictional NDVI of the Python course.</li><li>Mosaic and reproject the Copernicus DEM to UTM 30N, then compute slopes.</li><li>Run <code>py_11_copernicus.py</code> and compare its NDVI with yours.</li></ol>` },
    quiz: [
      { question: "In which system does SAS Planet deliver its tiles by default?", choix: ["UTM 30N (EPSG:32630)", "Web Mercator (EPSG:3857)", "Nord Sahara 1959", "Lambert North Algeria"], explication: "Online basemaps use Web Mercator: reproject to UTM 30N before measuring." },
      { question: "At zoom 17 in Tlemcen, a SAS Planet pixel is about:", choix: ["10 m", "4 m", "1 m", "0.1 m"], explication: "156,543 × cos(35°) / 2^17 ≈ 0.98 m." },
      { question: "Why not measure an area directly in Web Mercator in Tlemcen?", choix: ["It is about 1.5 times too large", "It is 2 times too small", "It is exact", "Areas are impossible in raster"], explication: "The scale factor is 1/cos(35°) ≈ 1.22 in length, so ≈ 1.49 in area." },
      { question: "Which Sentinel-2 level is already corrected for the atmosphere?", choix: ["L0", "L1C", "L2A", "GRD"], explication: "L2A = surface reflectance; L1C = top-of-atmosphere reflectance." },
      { question: "To map a flood under overcast skies, you choose:", choix: ["Sentinel-2 L2A", "Sentinel-1 GRD (radar)", "A SAS Planet image", "The Copernicus DEM"], explication: "Radar sees through clouds; calm water is very dark in VV." },
      { question: "NDVI is computed with Sentinel-2 bands:", choix: ["B02 and B03", "B04 and B08", "B11 and B12", "B01 and B09"], explication: "NDVI = (B08 − B04) / (B08 + B04): near infrared and red." }
    ]
  };

  /* ================================================================ العربية */
  TXT.ar = {
    th: ["المرحلة", "الأداة", "أين نجدها"],
    etapes: { definir: "تعريف نظام الإحداثيات الأصلي (إذا غاب ملف .prj)", projeter: "إعادة الإسقاط إلى UTM 30N", caler: "الإرجاع الجغرافي لصورة بدون إحداثيات", decouper: "القص على منطقة الدراسة", numeriser: "الترقيم على الصورة", composite: "تجميع النطاقات", calcul: "الانعكاسية وNDVI", mosaique: "تجميع (فسيفساء) بلاطات نموذج الارتفاع" },
    remarque: {
      arcmap: '<div class="astuce">يستعمل ArcMap 10.8 لغة Python 2.7: شغّل <code>py_11_copernicus.py</code> في بيئة conda <b>eniv</b> (مسار Python)، ثم افتح ملفات GeoTIFF الناتجة في ArcMap. تُفتح ملفات <code>.jp2</code> مباشرة في ArcMap.</div>',
      pro: '<div class="astuce">يفتح ArcGIS Pro ملف <code>MTD_MSIL2A.xml</code> من مجلد .SAFE مباشرة كمنتج Sentinel-2 متعدد النطاقات مع تركيبات جاهزة. شغّل <code>py_11_copernicus.py</code> في بيئة conda <b>eniv</b>.</div>',
      qgis: '<div class="astuce">في QGIS، تعرض إضافة <b>Copernicus Data Space Ecosystem</b> (Plugins > Manage and Install Plugins) صور Sentinel مباشرة في الخريطة. شغّل <code>py_11_copernicus.py</code> في بيئة conda <b>eniv</b> أو في وحدة Python الخاصة بـ QGIS إذا كانت مكتبة <code>rasterio</code> مثبتة فيها.</div>',
      python: '<div class="astuce">شغّل <code>python py_11_copernicus.py</code> في بيئة <b>eniv</b>: الجزء 1 البحث، الجزء 2 التحميل (الخيار <code>--telecharger</code>)، الجزء 3 التركيب وNDVI. أُضيفت مكتبة <code>requests</code> إلى ملف <code>environnement_eniv.yml</code>.</div>'
    },
    niveau: { titre: "اكتساب البيانات: SAS Planet وكوبرنيكوس", resume: "احصل بنفسك على صور لتلمسان: صور عالية الدقة جدًا عبر SAS Planet، وصور Sentinel-1 وSentinel-2 ونموذج الارتفاع Copernicus DEM مجانًا من منصة كوبرنيكوس، ثم أدمجها بشكل سليم في نظام المعلومات الجغرافية (إسقاط UTM 30N، القص، NDVI)." },
    l1: { titre: "SAS Planet: تحميل صورة فضائية وتجميعها",
      objectifs: ["تثبيت SAS Planet واختيار مصدر الصور", "تحديد منطقة تلمسان واختيار مستوى التكبير المناسب", "تجميع البلاطات في ملف GeoTIFF مُرجع جغرافيًا", "معرفة الحدود وشروط الاستعمال"],
      corps: `<p><b>SAS Planet</b> برنامج مجاني لنظام Windows (sasgis.org) يعرض الخرائط الأساسية على الإنترنت (Google وBing وEsri World Imagery وOpenStreetMap…)، ويحمّلها على شكل <b>بلاطات</b> بحجم 256 × 256 بكسل، ثم <b>يجمعها</b> في صورة واحدة مُرجعة جغرافيًا. لا يحتاج إلى تثبيت: فُك الضغط عن الملف وشغّل <code>SASPlanet.exe</code>.</p>
<h3>1. اختيار المصدر والانتقال إلى تلمسان</h3>
<ol><li>قائمة <b>Maps</b> (الخرائط): اختر طبقة صور، مثل <i>Esri World Imagery</i> أو <i>Bing Maps (satellite)</i>.</li>
<li>انتقل إلى تلمسان: زر البحث أو <b>Ctrl+G</b> ثم خط العرض <code>34.88</code> وخط الطول <code>-1.32</code>.</li>
<li>قارن بين عدة مصادر: تواريخ الالتقاط ودرجة الوضوح تختلف من مكان إلى آخر.</li></ol>
<h3>2. تحديد المنطقة والتحميل</h3>
<ol><li>أداة <b>التحديد المستطيل</b> (أو المضلع) في شريط الأدوات: ارسم المنطقة. يمكنك أيضًا تحميل الحدود الجاهزة <code>zone_tlemcen.kml</code>.</li>
<li>تُفتح نافذة <b>العمليات على التحديد</b>. تبويب <b>Download</b> (تحميل): اختر الخريطة و<b>مستوى التكبير</b> ثم <b>Start</b>.</li></ol>
<table class="tab"><tr><th>التكبير</th><th>حجم البكسل في تلمسان (35° شمالًا)</th><th>الاستعمال</th></tr>
<tr><td>15</td><td>≈ 3.9 م</td><td>بلدية كاملة، استعمال الأرض</td></tr>
<tr><td>16</td><td>≈ 2.0 م</td><td>الأحياء والطرق</td></tr>
<tr><td>17</td><td>≈ 1.0 م</td><td>المباني والقطع الأرضية</td></tr>
<tr><td>18</td><td>≈ 0.5 م</td><td>تفاصيل دقيقة (منطقة صغيرة فقط)</td></tr></table>
<p>حجم البكسل = 156543 × جتا(خط العرض) / 2<sup>التكبير</sup> متر. كل مستوى تكبير إضافي يضاعف عدد البلاطات 4 مرات: ابدأ بمنطقة صغيرة.</p>
<h3>3. التجميع في GeoTIFF</h3>
<ol><li>تبويب <b>Stitch</b> (تجميع): نفس الخريطة ونفس التكبير.</li>
<li>الصيغة <b>GeoTIFF</b> (أو ECW / JPEG مع ملف الإرجاع <code>.w</code>).</li>
<li>الإسقاط: اترك <b>Mercator الكروي (EPSG:3857)</b> وهو إسقاط البلاطات، أو اختر <b>WGS 84 (EPSG:4326)</b>. فعّل خيارات إنشاء ملف <code>.prj</code> وملف الإرجاع.</li>
<li>احفظ في <code>C:\\ENIV\\SASPlanet\\tlemcen_z17.tif</code> ثم <b>Start</b>.</li></ol>
<div class="astuce"><b>يجب احترام ما يلي:</b> الصور ملك لمزوديها (Google وMicrosoft وEsri وMaxar…). الاستعمال تعليمي وشخصي فقط، دون بيع أو نشر للصورة الخام، مع ذكر المصدر دائمًا على خرائطك. تاريخ الالتقاط غالبًا غير معروف وقد يختلف من بلاطة إلى أخرى: لمتابعة التغيرات عبر الزمن استعمل Sentinel-2 (الدرسان 3 و4).</div>`,
      exercice: `<ol><li>حمّل منطقة <code>zone_tlemcen.kml</code> بالتكبير 16 من مصدرين مختلفين وقارن بينهما.</li><li>احسب حجم البكسل عند التكبير 17 وتحقق منه في خصائص ملف GeoTIFF.</li><li>سجّل عدد البلاطات المعلن عند التكبير 18: لماذا يجب تقليص المنطقة؟</li></ol>` },
    l2: { titre: "إدماج صورة SAS Planet في نظام المعلومات الجغرافية",
      objectifs: ["التحقق من نظام إحداثيات الصورة وتعريفه", "إعادة الإسقاط من Web Mercator إلى UTM 30N", "الإرجاع الجغرافي لصورة بدون ملف إرجاع", "ترقيم عناصر على الصورة"],
      corps: `<p>الصورة الناتجة عن SAS Planet تكون بإسقاط <b>Web Mercator (EPSG:3857)</b>. هذا مفيد للعرض، لكن المسافات والمساحات فيه خاطئة: في تلمسان يُكبَّر الطول بنحو 1.22 مرة والمساحة بنحو <b>1.49 مرة</b>. للقياس يجب الانتقال إلى <b>UTM المنطقة 30 شمال (EPSG:32630)</b>، وهو نظام بيانات الأعمال التطبيقية.</p>`,
      apres: `<h3>الخطوات</h3>
<ol><li>أضف ملف GeoTIFF. إذا ظهر في مكان خاطئ فملف <code>.prj</code> غائب: عرّف EPSG:3857 (أو 4326 حسب اختيارك عند التجميع).</li>
<li>أعد الإسقاط إلى EPSG:32630 بإعادة معاينة <b>ثنائية الخطية</b> أو <b>تكعيبية</b> (صورة متصلة)، وبحجم خلية مستدير (1 م عند التكبير 17).</li>
<li>إذا كانت لديك صورة JPEG فقط بدون ملف إرجاع، أرجعها جغرافيًا بـ <b>4 نقاط تحكم</b> على الأقل موزعة جيدًا (تقاطعات، زوايا مبانٍ) مأخوذة من طبقات الأعمال التطبيقية؛ وحافظ على خطأ RMS أقل من 2 بكسل.</li>
<li>قص الصورة على منطقة الدراسة لتخفيف حجم الملف.</li>
<li>ضع طبقتي الطرق والبلديات فوقها: انزياح ببضعة أمتار أمر عادي، سجّله.</li></ol>`,
      exercice: `<ol><li>أعد إسقاط <code>tlemcen_z17.tif</code> إلى UTM 30N وقارن مساحة الملعب نفسه قبل الإسقاط وبعده.</li><li>أرجع نسخة JPEG من الصورة جغرافيًا بـ 4 نقاط وسجّل خطأ RMS.</li><li>رقّم 10 مبانٍ و1 كم من الطريق في طبقة جديدة بنظام UTM 30N.</li></ol>` },
    l3: { titre: "Copernicus Browser: البحث عن Sentinel-1 وSentinel-2 ونموذج الارتفاع وتحميلها",
      objectifs: ["إنشاء حساب مجاني على منصة كوبرنيكوس", "البحث عن صورة Sentinel-2 L2A قليلة السحب لتلمسان", "تحميل منتج كامل أو صورة مقصوصة", "معرفة متى نستعمل Sentinel-1 وCopernicus DEM"],
      corps: `<p>ينشر البرنامج الأوروبي <b>كوبرنيكوس</b> جميع بياناته مجانًا على <b>Copernicus Data Space Ecosystem</b> (dataspace.copernicus.eu). يتيح تطبيق الويب <b>Copernicus Browser</b> (browser.dataspace.copernicus.eu) عرضها ومقارنتها وتحميلها.</p>
<table class="tab"><tr><th>البيانات</th><th>الدقة</th><th>الفائدة في تلمسان</th></tr>
<tr><td><b>Sentinel-2 L2A</b> (بصري، 13 نطاقًا)</td><td>10 / 20 / 60 م، كل 5 أيام</td><td>الغطاء النباتي (NDVI)، استعمال الأرض، المناطق المحروقة</td></tr>
<tr><td><b>Sentinel-1 GRD</b> (رادار VV/VH)</td><td>10 م، كل 6 إلى 12 يومًا</td><td>الفيضانات، حتى تحت السحب وفي الليل</td></tr>
<tr><td><b>Copernicus DEM GLO-30</b></td><td>30 م</td><td>الانحدارات، الهيدرولوجيا، الأخطار</td></tr></table>
<h3>1. الحساب والمنطقة</h3>
<ol><li>أنشئ حسابًا مجانيًا (<b>Login</b> ثم <b>Register</b>) وأكّد بريدك الإلكتروني.</li>
<li>في المتصفح، ارسم المنطقة (أداة المضلع على اليمين) أو حمّل <code>zone_tlemcen.geojson</code> / <code>.kml</code>.</li></ol>
<h3>2. البحث عن Sentinel-2</h3>
<ol><li>تبويب <b>Search</b>: اختر <b>Sentinel-2 > L2A</b> (انعكاسية السطح، مصححة من تأثير الغلاف الجوي).</li>
<li>الحد الأقصى للسحب: 10٪. التواريخ: مثلًا من جوان إلى أوت 2025.</li>
<li><b>Search</b> ثم <b>Visualize</b> على إحدى النتائج: جرّب <i>True color</i> و<i>False color</i> و<i>NDVI</i>.</li></ol>
<p>قراءة اسم المنتج: <code>S2B_MSIL2A_20250615T105619_N0511_R094_T30SXD_…</code> = القمر S2B، المستوى L2A، تاريخ الالتقاط وساعته، نسخة المعالجة، المدار النسبي، <b>البلاطة</b> 100 × 100 كم (تلمسان في منطقة UTM 30، بلاطة T30S…).</p>
<h3>3. طريقتان للتحميل</h3>
<ul><li><b>المنتج الكامل</b>: أيقونة التحميل في النتيجة، ملف <code>.zip</code> (صيغة .SAFE) من 0.5 إلى 1.2 جيغابايت بجميع النطاقات.</li>
<li><b>صورة مقصوصة</b>: زر <b>Download image</b> (الشريط الأيمن)، تبويب <b>Analytical</b>: صيغة TIFF بـ 32 بت، الدقة، نظام <b>UTM</b>، النطاقات الخام (B02 وB03 وB04 وB08…). تُحمَّل منطقتك فقط: مثالي مع اتصال بطيء.</li></ul>
<h3>4. Sentinel-1 ونموذج الارتفاع</h3>
<p>لفيضان، اختر <b>Sentinel-1 > GRD، الاستقطاب VV</b>: المياه الهادئة تظهر داكنة جدًا. وللتضاريس، توفر مجموعة <b>Copernicus DEM</b> نموذج ارتفاع بدقة 30 م؛ حمّله عبر <b>Download image > Analytical</b> على منطقتك.</p>`,
      exercice: `<ol><li>ابحث عن أقل صورة Sentinel-2 L2A سحبًا في صيف 2025 فوق تلمسان وسجّل اسمها وتاريخها وبلاطتها.</li><li>حمّلها مقصوصة (B02 وB03 وB04 وB08، UTM، TIFF بـ 32 بت).</li><li>حمّل Copernicus DEM للمنطقة نفسها.</li><li>إضافي: قارن صورة Sentinel-1 VV ليوم ممطر وأخرى ليوم جاف.</li></ol>` },
    l4: { titre: "تحضير بيانات كوبرنيكوس في نظام المعلومات الجغرافية",
      objectifs: ["إيجاد النطاقات داخل منتج .SAFE", "التجميع والقص والتحويل إلى انعكاسية", "حساب NDVI", "تحضير نموذج الارتفاع (فسيفساء، إسقاط)"],
      corps: `<h3>أين توجد النطاقات؟</h3>
<p>بعد فك الضغط: المجلد <code>….SAFE\\GRANULE\\L2A_T30S…\\IMG_DATA\\R10m\\</code> يحتوي على النطاقات بدقة 10 م بصيغة <code>.jp2</code>: <b>B02</b> أزرق، <b>B03</b> أخضر، <b>B04</b> أحمر، <b>B08</b> تحت الحمراء القريبة. ويحتوي المجلدان <code>R20m</code> و<code>R60m</code> على البقية (B11 وB12 للحرائق، SCL للسحب).</p>
<h3>من الأرقام إلى الانعكاسية</h3>
<p>قيم البكسلات أعداد صحيحة. الانعكاسية = <b>(القيمة − 1000) / 10000</b> للمنتجات المعالجة منذ جانفي 2022 (النسخة N0400 وما بعدها)، والقيمة / 10000 للمنتجات الأقدم. صور TIFF بـ 32 بت المقصوصة من المتصفح هي أصلًا بالانعكاسية.</p>
<p>NDVI = (B08 − B04) / (B08 + B04): من −1 إلى 1؛ أكثر من 0.5 = غطاء نباتي كثيف (غابات لالة ستي)، قريب من 0 = تربة عارية أو مبانٍ، سالب = ماء.</p>`,
      script: `<p>ينفّذ السكريبت <code>py_11_copernicus.py</code> (قابل للتحميل أسفله) السلسلة كاملة: البحث في الفهرس، التحميل بحسابك (كلمة المرور في متغير بيئة، وليس داخل السكريبت أبدًا)، استخراج النطاقات الأربعة، القص على تلمسان بنظام UTM 30N وحساب NDVI. هذا جزء البحث:</p>`,
      exercice: `<ol><li>جمّع النطاقات B02 وB03 وB04 وB08 لصورتك، وقصّها على المنطقة واعرض تركيبًا بألوان كاذبة (8-4-3).</li><li>احسب NDVI وصنّفه إلى 4 فئات؛ قارنه بـ NDVI الافتراضي في مسار Python.</li><li>اصنع فسيفساء Copernicus DEM وأعد إسقاطه إلى UTM 30N، ثم احسب الانحدارات.</li><li>شغّل <code>py_11_copernicus.py</code> وقارن NDVI الناتج بما حسبته.</li></ol>` },
    quiz: [
      { question: "في أي نظام يسلّم SAS Planet بلاطاته افتراضيًا؟", choix: ["UTM 30N (EPSG:32630)", "Web Mercator (EPSG:3857)", "Nord Sahara 1959", "Lambert شمال الجزائر"], explication: "الخرائط الأساسية على الإنترنت تستعمل Web Mercator: يجب إعادة الإسقاط إلى UTM 30N قبل القياس." },
      { question: "عند التكبير 17 في تلمسان، يبلغ حجم بكسل SAS Planet تقريبًا:", choix: ["10 م", "4 م", "1 م", "0.1 م"], explication: "156543 × جتا(35°) / 2^17 ≈ 0.98 م." },
      { question: "لماذا لا نقيس مساحة مباشرة في Web Mercator بتلمسان؟", choix: ["لأنها أكبر بنحو 1.5 مرة", "لأنها أصغر بمرتين", "لأنها دقيقة", "لأن المساحات مستحيلة في الراستر"], explication: "معامل المقياس 1/جتا(35°) ≈ 1.22 في الطول، أي ≈ 1.49 في المساحة." },
      { question: "أي مستوى من Sentinel-2 مصحح من تأثير الغلاف الجوي؟", choix: ["L0", "L1C", "L2A", "GRD"], explication: "L2A = انعكاسية السطح؛ L1C = الانعكاسية في أعلى الغلاف الجوي." },
      { question: "لرسم خريطة فيضان تحت سماء غائمة نختار:", choix: ["Sentinel-2 L2A", "Sentinel-1 GRD (رادار)", "صورة SAS Planet", "Copernicus DEM"], explication: "الرادار يخترق السحب؛ والمياه الهادئة داكنة جدًا في VV." },
      { question: "يُحسب NDVI بنطاقي Sentinel-2:", choix: ["B02 وB03", "B04 وB08", "B11 وB12", "B01 وB09"], explication: "NDVI = (B08 − B04) / (B08 + B04): تحت الحمراء القريبة والأحمر." }
    ]
  };

  /* ================================================================ TAMAZIƔT */
  TXT.ber = {
    th: ["Amecwar", "Afecku", "Anda ara t-id-naf"],
    etapes: { definir: "Sbeddi anagraw n tazwara (ma ulac .prj)", projeter: "Ales asenfaṛ ɣer UTM 30N", caler: "Sers tugna war tikoordunin", decouper: "Gzem ɣef temnaḍt n leqraya", numeriser: "Sukken ɣef tugna", composite: "Sdukkel tisura", calcul: "Tuɣalin d NDVI", mosaique: "Sdukkel tifelwin n MNT" },
    remarque: {
      arcmap: '<div class="astuce">ArcMap 10.8 yesseqdac Python 2.7: sekker <code>py_11_copernicus.py</code> deg twennaḍt conda <b>eniv</b> (abrid Python), syen ldi ifuyla GeoTIFF deg ArcMap. Ifuyla <code>.jp2</code> ttwaldin srid deg ArcMap.</div>',
      pro: '<div class="astuce">ArcGIS Pro yettldi srid afaylu <code>MTD_MSIL2A.xml</code> n ukaram .SAFE am ufaris Sentinel-2 s waṭas n tisura. Sekker <code>py_11_copernicus.py</code> deg twennaḍt conda <b>eniv</b>.</div>',
      qgis: '<div class="astuce">Deg QGIS, asiɣzef <b>Copernicus Data Space Ecosystem</b> (Plugins > Manage and Install Plugins) yesskan tugniwin Sentinel srid deg tkarḍa. Sekker <code>py_11_copernicus.py</code> deg twennaḍt conda <b>eniv</b> neɣ deg tkunsult Python n QGIS ma yella <code>rasterio</code> yebded.</div>',
      python: '<div class="astuce">Sekker <code>python py_11_copernicus.py</code> deg twennaḍt <b>eniv</b>: aḥric 1 anadi, aḥric 2 asider (afran <code>--telecharger</code>), aḥric 3 asdukkel d NDVI. Tamkarḍit <code>requests</code> tettwarna ɣer <code>environnement_eniv.yml</code>.</div>'
    },
    niveau: { titre: "Alqaḍ n yisefka: SAS Planet d Copernicus", resume: "Awi-d s yiman-ik tugniwin n Tlemsan: tugniwin s tefrit meqqren s SAS Planet, tugniwin Sentinel-1 d Sentinel-2 d MNT Copernicus DEM baṭel seg tɣerɣert Copernicus, syen sekcem-itent akken iwata deg SIG (asenfaṛ UTM 30N, agzam, NDVI)." },
    l1: { titre: "SAS Planet: sider syen sdukkel tugna n usatellit",
      objectifs: ["Sebded SAS Planet syen fren aɣbalu n tugniwin", "Fren tamnaḍt n Tlemsan d uswir n usimɣer iwatan", "Sdukkel tifelwin deg yiwen GeoTIFF yesɛan tikoordunin", "Issin tilisa d tewtilin n useqdec"],
      corps: `<p><b>SAS Planet</b> d ahil baṭel i Windows (sasgis.org) i yesskanen tikarḍiwin n deffir deg Internet (Google, Bing, Esri World Imagery, OpenStreetMap…), yessidir-itent s <b>tfelwin</b> n 256 × 256 n yipiksilen, syen <b>yessdukkul-itent</b> deg yiwet n tugna s tikoordunin. Ur yettwasebded ara: kkes askussem i zip syen sekker <code>SASPlanet.exe</code>.</p>
<h3>1. Fren aɣbalu syen ddu ɣer Tlemsan</h3>
<ol><li>Umuɣ <b>Maps</b>: fren tissi n tugniwin, amedya <i>Esri World Imagery</i> neɣ <i>Bing Maps (satellite)</i>.</li>
<li>Ddu ɣer Tlemsan: taqeffalt n unadi neɣ <b>Ctrl+G</b>, syen tarrumt <code>34.88</code>, tazegrart <code>-1.32</code>.</li>
<li>Serwes gar waṭas n yiɣbula: azemz n tugna d tfaṛast mxallafent seg wadeg ɣer wayeḍ.</li></ol>
<h3>2. Fren tamnaḍt syen sider</h3>
<ol><li>Afecku <b>Afran amesrem</b> (neɣ s waṭas n yidisan) deg ufeggag n yifecka: suneɣ tamnaḍt. Tzemreḍ daɣen ad d-tessaliḍ talast <code>zone_tlemcen.kml</code>.</li>
<li>Asfaylu <b>Timhalin ɣef ufran</b> ad yeldi. Iccer <b>Download</b>: fren takarḍa d <b>usimɣer</b>, syen <b>Start</b>.</li></ol>
<table class="tab"><tr><th>Asimɣer</th><th>Tiddi n upiksil deg Tlemsan (35° N)</th><th>Aseqdec</th></tr>
<tr><td>15</td><td>≈ 3,9 m</td><td>Taɣiwant meṛṛa, aseqdec n wakal</td></tr>
<tr><td>16</td><td>≈ 2,0 m</td><td>Tiɣremt, iberdan</td></tr>
<tr><td>17</td><td>≈ 1,0 m</td><td>Tizeɣwa, iferdisen n wakal</td></tr>
<tr><td>18</td><td>≈ 0,5 m</td><td>Talqayt tamecṭuḥt (tamnaḍt tamecṭuḥt kan)</td></tr></table>
<p>Tiddi n upiksil = 156 543 × cos(tarrumt) / 2<sup>asimɣer</sup> n yimitren. Yal aswir n usimɣer nniḍen yesgutul amḍan n tfelwin s 4: bdu s tamnaḍt tamecṭuḥt.</p>
<h3>3. Sdukkel deg GeoTIFF</h3>
<ol><li>Iccer <b>Stitch</b>: yiwet n tkarḍa, yiwen n usimɣer.</li>
<li>Amasal <b>GeoTIFF</b> (neɣ ECW / JPEG + afaylu n userser <code>.w</code>).</li>
<li>Asenfaṛ: eǧǧ <b>Mercator azaɣlan (EPSG:3857)</b>, win n tfelwin, neɣ fren <b>WGS 84 (EPSG:4326)</b>. Ṛcem ifranen i d-yesnulfuyen afaylu <code>.prj</code> d ufaylu n userser.</li>
<li>Sekles deg <code>C:\\ENIV\\SASPlanet\\tlemcen_z17.tif</code>, syen <b>Start</b>.</li></ol>
<div class="astuce"><b>Ilaq ad yettwaqader:</b> tugniwin d ayla n yimefkan-nsent (Google, Microsoft, Esri, Maxar…). Aseqdec n uselmed d win n yiman-ik kan, ulac azenzi neɣ asebgen n tugna taɣelfant, bder yal tikkelt aɣbalu ɣef tkarḍiwin-ik. Azemz n tugna ur yettwassen ara s waṭas yerna yezmer ad ibeddel seg tfelwit ɣer tayeḍ: i uḍfar n yimbeddlen deg wakud, seqdec Sentinel-2 (timsirin 3 d 4).</div>`,
      exercice: `<ol><li>Sider tamnaḍt <code>zone_tlemcen.kml</code> s usimɣer 16 seg sin n yiɣbula yemgaraden syen serwes-itent.</li><li>Ḥseb tiddi n upiksil s usimɣer 17 syen senqed-itt deg tɣaltin n GeoTIFF.</li><li>Aru amḍan n tfelwin i d-yettwabedren s usimɣer 18: acimi ilaq ad tesneqseḍ tamnaḍt?</li></ol>` },
    l2: { titre: "Sekcem tugna n SAS Planet deg SIG",
      objectifs: ["Senqed syen sbeddi anagraw n tikoordunin n tugna", "Ales asenfaṛ seg Web Mercator ɣer UTM 30N", "Sers tugna war afaylu n userser", "Sukken iɣawalen ɣef tugna"],
      corps: `<p>Tugna i d-yeffɣen seg SAS Planet tella s <b>Web Mercator (EPSG:3857)</b>. Telha i uskan, maca imeccaq d tɣiwalin ur ṣeḥḥent ara: deg Tlemsan, teɣzi tettwasimɣer s 1,22 n tikkal, tɣiwalt s <b>1,49 n tikkal</b>. I wakken ad tettwaktaleḍ, ilaq ad tɛeddiḍ ɣer <b>UTM tamnaḍt 30 Agafa (EPSG:32630)</b>, anagraw n yisefka n TP.</p>`,
      apres: `<h3>Abrid</h3>
<ol><li>Rnu GeoTIFF. Ma yeqqim deg wadeg ur nelli ara d ayla-s, <code>.prj</code> ulac-it: sbeddi EPSG:3857 (neɣ 4326 akken i tferneḍ deg usdukkel).</li>
<li>Ales asenfaṛ ɣer EPSG:32630 s tullsa n tmeẓrit <b>bilinéaire</b> neɣ <b>cubique</b> (tugna tamaḍit), d tiddi n texxamt tazurant (1 m s usimɣer 17).</li>
<li>Ma tesɛiḍ kan JPEG war aserser, sers-it s <b>4 n tenqiḍin n usenqed</b> ma drus, yebḍan akken iwata (ibarduyen, tiɣemmar n yizeɣwa) yettwaksen seg tissiyin n TP; eǧǧ tuccḍa RMS ddaw 2 n yipiksilen.</li>
<li>Gzem ɣef temnaḍt n leqraya i wakken ad yifsus ufaylu.</li>
<li>Sers iberdan d tɣiwanin n TP nnig-s: amseḍreb n kra n yimitren d ayen iwatan, aru-t.</li></ol>`,
      exercice: `<ol><li>Ales asenfaṛ n <code>tlemcen_z17.tif</code> ɣer UTM 30N syen serwes tiɣwalt n yiwen n ustadyum uqbel d deffir.</li><li>Sers anɣal JPEG n tugna s 4 n tenqiḍin syen aru tuccḍa RMS.</li><li>Sukken 10 n yizeɣwa d 1 km n ubrid deg tissi tamaynut s UTM 30N.</li></ol>` },
    l3: { titre: "Copernicus Browser: af-d syen sider Sentinel-1, Sentinel-2 d MNT",
      objectifs: ["Snulfu-d amiḍan baṭel deg tɣerɣert Copernicus", "Nadi tugna Sentinel-2 L2A s drus n usigna ɣef Tlemsan", "Sider afaris meṛṛa neɣ tugna yettwagezmen", "Issin melmi ara tesqedceḍ Sentinel-1 d Copernicus DEM"],
      corps: `<p>Ahil aṛubi <b>Copernicus</b> yessebgan akk isefka-s baṭel deg <b>Copernicus Data Space Ecosystem</b> (dataspace.copernicus.eu). Asnas web <b>Copernicus Browser</b> (browser.dataspace.copernicus.eu) yettaǧǧa ad ten-twaliḍ, ad ten-tserwseḍ, ad ten-tessidreḍ.</p>
<table class="tab"><tr><th>Isefka</th><th>Tafrit</th><th>Aseqdec deg Tlemsan</th></tr>
<tr><td><b>Sentinel-2 L2A</b> (tamuɣli, 13 n tisura)</td><td>10 / 20 / 60 m, yal 5 n wussan</td><td>Imɣi (NDVI), aseqdec n wakal, timnaḍin yeɣlin s tmes</td></tr>
<tr><td><b>Sentinel-1 GRD</b> (radar VV/VH)</td><td>10 m, yal 6 ar 12 n wussan</td><td>Tiḥemlin, ula ddaw usigna d yiḍ</td></tr>
<tr><td><b>Copernicus DEM GLO-30</b></td><td>30 m</td><td>Isezɣaren, tasnamant, iɣilifen</td></tr></table>
<h3>1. Amiḍan d tamnaḍt</h3>
<ol><li>Snulfu-d amiḍan baṭel (<b>Login</b> syen <b>Register</b>) syen sentem imayl-ik.</li>
<li>Deg Browser, suneɣ tamnaḍt (afecku n waṭas n yidisan ɣer yefus) neɣ sali-d <code>zone_tlemcen.geojson</code> / <code>.kml</code>.</li></ol>
<h3>2. Nadi Sentinel-2</h3>
<ol><li>Iccer <b>Search</b>: ṛcem <b>Sentinel-2 > L2A</b> (tuɣalin n wudem, yettwaseɣten seg tegnawt).</li>
<li>Asigna afellay: 10 %. Izemzen: amedya seg yunyu ar ɣuct 2025.</li>
<li><b>Search</b>, syen <b>Visualize</b> ɣef yiwen n ugmuḍ: ɛreḍ <i>True color</i>, <i>False color</i> d <i>NDVI</i>.</li></ol>
<p>Taɣuri n yisem n ufaris: <code>S2B_MSIL2A_20250615T105619_N0511_R094_T30SXD_…</code> = asatellit S2B, aswir L2A, azemz d usrag n tugna, lqem n usesfer, abrid n uzzay, <b>tafelwit</b> n 100 × 100 km (Tlemsan tella deg tmnaḍt UTM 30, tafelwit T30S…).</p>
<h3>3. Sin n yiberdan n usider</h3>
<ul><li><b>Afaris meṛṛa</b>: tignit n usider n ugmuḍ, afaylu <code>.zip</code> (amasal .SAFE) seg 0,5 ar 1,2 n Go s tisura meṛṛa.</li>
<li><b>Tugna yettwagezmen</b>: taqeffalt <b>Download image</b> (afeggag ayeffus), iccer <b>Analytical</b>: TIFF n 32 n yibiten, tafrit, anagraw <b>UTM</b>, tisura tiɣelfanin (B02, B03, B04, B08…). Tamnaḍt-ik kan ara d-yettwasidren: telha ma yella tuqqna d taẓayant.</li></ul>
<h3>4. Sentinel-1 d MNT</h3>
<p>I tḥemlet, fren <b>Sentinel-1 > GRD, VV</b>: aman yersen ttbanen d iberkanen aṭas. I wudem n wakal, tagrumma <b>Copernicus DEM</b> tefka MNT n 30 m; sider-it s <b>Download image > Analytical</b> ɣef temnaḍt-ik.</p>`,
      exercice: `<ol><li>Af-d tugna Sentinel-2 L2A s drus n usigna n unebdu 2025 ɣef Tlemsan syen aru isem-is, azemz-is d tfelwit-is.</li><li>Sider-itt tettwagzem (B02, B03, B04, B08, UTM, TIFF 32 n yibiten).</li><li>Sider Copernicus DEM n yiwet n tmnaḍt.</li><li>Tarnawt: serwes tugna Sentinel-1 VV n wass n ugeffur d wass aquran.</li></ol>` },
    l4: { titre: "Heyyi isefka n Copernicus deg SIG",
      objectifs: ["Af-d tisura deg ufaris .SAFE", "Sdukkel, gzem syen bddel ɣer tuɣalin", "Ḥseb NDVI", "Heyyi MNT (asdukkel, asenfaṛ)"],
      corps: `<h3>Anda llant tisura?</h3>
<p>Deffir tukksa n ukussem: <code>….SAFE\\GRANULE\\L2A_T30S…\\IMG_DATA\\R10m\\</code> yegber tisura n 10 m s <code>.jp2</code>: <b>B02</b> azegzaw, <b>B03</b> adal, <b>B04</b> azeggaɣ, <b>B08</b> ddaw-azeggaɣ uqrib. Ikaramen <code>R20m</code> d <code>R60m</code> gebren tiyaḍ (B11 d B12 i tmes, SCL i usigna).</p>
<h3>Seg yimḍanen ɣer tuɣalin</h3>
<p>Ipiksilen d imḍanen imeddayen. Tuɣalin = <b>(azal − 1000) / 10 000</b> i yifarisen yettwasesfren seg yennayer 2022 (lqem N0400 d wayen d-iteddun), d azal / 10 000 i yiqburen. Tugniwin TIFF n 32 n yibiten yettwagezmen seg Browser llant yakan s tuɣalin.</p>
<p>NDVI = (B08 − B04) / (B08 + B04): seg −1 ar 1; ugar n 0,5 = imɣi ižuren (tizgwa n Lalla Setti), qrib 0 = akal aḥercaw neɣ yebnan, ddaw 0 = aman.</p>`,
      script: `<p>Askript <code>py_11_copernicus.py</code> (ad t-tessidreḍ ddaw) yexdem akk tazrirt: anadi deg ukatalug, asider s umiḍan-ik (awal uffir deg umutti n twennaḍt, maši deg uskript), tukksa n 4 n tisura, agzam ɣef Tlemsan s UTM 30N d NDVI. Ha-t-a uḥric n unadi:</p>`,
      exercice: `<ol><li>Sdukkel B02, B03, B04 d B08 n tugna-k, gzem-itent ɣef temnaḍt syen sken asdukkel s yiniten n tkerkas (8-4-3).</li><li>Ḥseb NDVI syen bḍu-t ɣef 4 n taggayin; serwes-it d NDVI asugan n ubrid Python.</li><li>Sdukkel syen ales asenfaṛ n Copernicus DEM ɣer UTM 30N, syen ḥseb isezɣaren.</li><li>Sekker <code>py_11_copernicus.py</code> syen serwes NDVI-ines d win-ik.</li></ol>` },
    quiz: [
      { question: "S wanwa anagraw i d-yettak SAS Planet tifelwin-is s wudem amezwer?", choix: ["UTM 30N (EPSG:32630)", "Web Mercator (EPSG:3857)", "Nord Sahara 1959", "Lambert n ugafa n Lezzayer"], explication: "Tikarḍiwin n deffir deg Internet sseqdacent Web Mercator: ales asenfaṛ ɣer UTM 30N uqbel ad tektaleḍ." },
      { question: "S usimɣer 17 deg Tlemsan, apiksil n SAS Planet yesɛa qrib:", choix: ["10 m", "4 m", "1 m", "0,1 m"], explication: "156 543 × cos(35°) / 2^17 ≈ 0,98 m." },
      { question: "Acimi ur nettakti ara tiɣwalt srid s Web Mercator deg Tlemsan?", choix: ["Meqqret s 1,5 n tikkal", "Meẓẓiyet s 2 n tikkal", "Ṣeḥḥa", "Tiɣwalin ur zmirent ara deg raster"], explication: "Amsakal n uskala d 1/cos(35°) ≈ 1,22 deg teɣzi, ihi ≈ 1,49 deg tɣiwalt." },
      { question: "Anwa aswir n Sentinel-2 yettwaseɣten yakan seg tegnawt?", choix: ["L0", "L1C", "L2A", "GRD"], explication: "L2A = tuɣalin n wudem n wakal; L1C = tuɣalin deg uqerru n tegnawt." },
      { question: "I tkarḍa n tḥemlet ddaw yigenni yeččuren d asigna, nfernen:", choix: ["Sentinel-2 L2A", "Sentinel-1 GRD (radar)", "Tugna SAS Planet", "Copernicus DEM"], explication: "Radar yettɛeddi seg usigna; aman yersen d iberkanen aṭas deg VV." },
      { question: "NDVI yettwaḥsab s tisura n Sentinel-2:", choix: ["B02 d B03", "B04 d B08", "B11 d B12", "B01 d B09"], explication: "NDVI = (B08 − B04) / (B08 + B04): ddaw-azeggaɣ uqrib d uzeggaɣ." }
    ]
  };

  var LECONS = [
    { cle: "l1", duree: "45 min", outils: [] },
    { cle: "l2", duree: "45 min", outils: ["definir", "projeter", "caler", "decouper", "numeriser"] },
    { cle: "l3", duree: "45 min", outils: [] },
    { cle: "l4", duree: "60 min", outils: ["composite", "decouper", "calcul", "mosaique", "projeter"] }
  ];

  function tableau(t, outils, cles) {
    if (!cles.length) return "";
    var h = '<table class="tab"><tr><th>' + t.th[0] + '</th><th>' + t.th[1] + '</th><th>' + t.th[2] + '</th></tr>';
    cles.forEach(function (k) { h += '<tr><td>' + t.etapes[k] + '</td><td><b>' + outils[k][0].replace(/</g, "&lt;") + '</b></td><td><i>' + outils[k][1].replace(/>/g, "&gt;") + '</i></td></tr>'; });
    return h + '</table>';
  }

  function contenu(lang, logCle, L) {
    var t = TXT[lang], x = t[L.cle];
    if (L.cle === "l2") return x.corps + tableau(t, OUTILS[logCle], L.outils) + x.apres;
    if (L.cle === "l4") return x.corps + tableau(t, OUTILS[logCle], L.outils) + t.remarque[logCle] + x.script + CODE;
    return x.corps;
  }

  Object.keys(LOG).forEach(function (logCle) {
    var log = LOG[logCle], c = window[log.cours];
    if (!c || !c.niveaux) return;
    var fr = TXT.fr;
    if (!c.niveaux.some(function (n) { return n.id === log.id; })) {
      c.niveaux.push({
        id: log.id, numero: log.numero, titre: fr.niveau.titre, echelle: "1:25 000", resume: fr.niveau.resume,
        lecons: LECONS.map(function (L, i) {
          return { id: log.id + "-l" + (i + 1), titre: fr[L.cle].titre, duree: L.duree, objectifs: fr[L.cle].objectifs,
                   contenu: contenu("fr", logCle, L), exercice: fr[L.cle].exercice };
        }),
        quiz: fr.quiz
      });
    }
    ["en", "ar", "ber"].forEach(function (lang) {
      window.TRAD = window.TRAD || {};
      var D = window.TRAD[lang] = window.TRAD[lang] || {}, t = TXT[lang];
      D[log.id] = { titre: t.niveau.titre, resume: t.niveau.resume, quiz: t.quiz };
      LECONS.forEach(function (L, i) {
        D[log.id + "-l" + (i + 1)] = { titre: t[L.cle].titre, objectifs: t[L.cle].objectifs, contenu: contenu(lang, logCle, L), exercice: t[L.cle].exercice };
      });
    });
  });
})();
