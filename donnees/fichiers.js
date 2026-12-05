/*
 * FICHIERS D'EXEMPLE À TÉLÉCHARGER
 * ------------------------------------------------------------------
 * Pour ajouter un fichier :
 *   1. copiez-le dans le dossier fichiers/ du site ;
 *   2. ajoutez un bloc { ... } ci-dessous (virgule entre les blocs).
 *
 * Champs :
 *   niveau      : "n1"…"n8" (ArcMap), "p1"… (ArcGIS Pro), "q1"… (QGIS), "t1"… (Python), ou "" pour un fichier général
 *   lecon       : identifiant de la leçon (ex. "n4-l2"), ou "" pour tout le niveau
 *   fichier     : chemin depuis le dossier du site, ex. "fichiers/mes_donnees.zip"
 *   titre, taille, description : texte affiché
 *
 * Les shapefiles doivent être zippés (un shapefile = plusieurs fichiers .shp, .shx, .dbf, .prj...).
 */
window.FICHIERS = [
  {
    "niveau": "",
    "lecon": "",
    "fichier": "fichiers/TP_ENIV_complet.zip",
    "titre": "Toutes les données de TP",
    "taille": "559 Ko",
    "description": "Shapefiles, tables, MNT et scripts. À décompresser dans C:\\ENIV\\ pour obtenir C:\\ENIV\\TP."
  },
  {
    "niveau": "n1",
    "lecon": "n1-l1",
    "fichier": "fichiers/TP_ENIV_complet.zip",
    "titre": "Toutes les données de TP",
    "taille": "559 Ko",
    "description": "Décompressez dans C:\\ENIV\\ puis créez la connexion au dossier C:\\ENIV\\TP."
  },
  {
    "niveau": "n1",
    "lecon": "n1-l2",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Couches de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Communes, routes, oueds, forages, écoles, occupation du sol, zone d'étude."
  },
  {
    "niveau": "n2",
    "lecon": "n2-l1",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Couches de base (shapefiles)",
    "taille": "13 Ko",
    "description": "À importer dans votre géodatabase TP.gdb."
  },
  {
    "niveau": "n2",
    "lecon": "n2-l2",
    "fichier": "fichiers/donnees_projections.zip",
    "titre": "Données pour les projections",
    "taille": "5 Ko",
    "description": "Communes_WGS84 (degrés) et Communes_NordSahara1959 (système des cartes INCT) à projeter en WGS 1984 UTM 30N, et Forages_sans_projection (sans fichier .prj) pour « Définir une projection »."
  },
  {
    "niveau": "n2",
    "lecon": "n2-l3",
    "fichier": "fichiers/population_communes.xlsx",
    "titre": "Population par commune (Excel)",
    "taille": "5 Ko",
    "description": "Champs CODE, POP_2008, POP_2020, MENAGES. Jointure avec Communes par le champ CODE."
  },
  {
    "niveau": "n2",
    "lecon": "n2-l3",
    "fichier": "fichiers/population_communes.csv",
    "titre": "Population par commune (CSV)",
    "taille": "1 Ko",
    "description": "Même table au format texte, séparateur point-virgule."
  },
  {
    "niveau": "n2",
    "lecon": "n2-l4",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Couches de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Forages, oueds et communes pour les sélections ; Forages pour la numérisation."
  },
  {
    "niveau": "n2",
    "lecon": "n2-l4",
    "fichier": "fichiers/releves_gps.csv",
    "titre": "Relevés GPS",
    "taille": "1 Ko",
    "description": "20 points avec X, Y (UTM) et LON, LAT. Fichier > Ajouter des données > Ajouter des données XY."
  },
  {
    "niveau": "n3",
    "lecon": "n3-l1",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Couches de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Occupation du sol (valeurs uniques) et communes (quantités)."
  },
  {
    "niveau": "n3",
    "lecon": "n3-l1",
    "fichier": "fichiers/population_communes.xlsx",
    "titre": "Population par commune (Excel)",
    "taille": "5 Ko",
    "description": "Pour calculer et représenter la densité."
  },
  {
    "niveau": "n3",
    "lecon": "n3-l3",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Couches de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Pour composer la carte A4 de la zone d'étude."
  },
  {
    "niveau": "n4",
    "lecon": "n4-l1",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Couches de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Données utilisées dans tout le niveau 4."
  },
  {
    "niveau": "n4",
    "lecon": "n4-l2",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Couches de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Forages (tampon de 200 m), communes (jointure spatiale)."
  },
  {
    "niveau": "n4",
    "lecon": "n4-l3",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Couches de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Routes, zone d'étude, occupation du sol, communes (Fusionner par WILAYA)."
  },
  {
    "niveau": "n4",
    "lecon": "n4-l4",
    "fichier": "fichiers/MNT_50m.zip",
    "titre": "Modèle numérique de terrain",
    "taille": "296 Ko",
    "description": "MNT_50m.asc, cellules de 50 m, altitudes de 275 à 1 192 m. Ajoutez-le directement ou convertissez-le avec ASCII vers raster."
  },
  {
    "niveau": "n5",
    "lecon": "n5-l1",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Couches de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Forages et occupation du sol pour le modèle « Zone de protection »."
  },
  {
    "niveau": "n6",
    "lecon": "n6-l1",
    "fichier": "fichiers/01_fenetre_python.py",
    "titre": "Script : fenêtre Python",
    "taille": "1 Ko",
    "description": "Lignes à coller dans la fenêtre Python d'ArcMap."
  },
  {
    "niveau": "n6",
    "lecon": "n6-l2",
    "fichier": "fichiers/02_lister_et_decouper.py",
    "titre": "Script : lister et découper",
    "taille": "1 Ko",
    "description": "Script autonome qui parcourt le dossier Shapefiles."
  },
  {
    "niveau": "n6",
    "lecon": "n6-l3",
    "fichier": "fichiers/03_curseurs.py",
    "titre": "Script : curseurs",
    "taille": "2 Ko",
    "description": "SearchCursor, UpdateCursor et InsertCursor à partir de releves_gps.csv."
  },
  {
    "niveau": "n6",
    "lecon": "n6-l3",
    "fichier": "fichiers/releves_gps.csv",
    "titre": "Relevés GPS",
    "taille": "1 Ko",
    "description": "Fichier lu par le script des curseurs."
  },
  {
    "niveau": "n6",
    "lecon": "n6-l4",
    "fichier": "fichiers/04_cartes_par_commune.py",
    "titre": "Script : une carte PDF par commune",
    "taille": "1 Ko",
    "description": "arcpy.mapping et assemblage d'un atlas PDF."
  },
  {
    "niveau": "n6",
    "lecon": "n6-l5",
    "fichier": "fichiers/05_outil_zone_protection.py",
    "titre": "Script : outil Zone de protection",
    "taille": "1 Ko",
    "description": "À ajouter comme outil script dans votre boîte à outils."
  },
  {
    "niveau": "n6",
    "lecon": "",
    "fichier": "fichiers/scripts_arcpy.zip",
    "titre": "Tous les scripts Python",
    "taille": "18 Ko",
    "description": "Scripts ArcPy 01 à 12 (ArcMap et ArcGIS Pro), outils_risques.py, script Pro et scripts PyQGIS."
  },
  {
    "niveau": "n7",
    "lecon": "n7-l1",
    "fichier": "fichiers/MNT_50m.zip",
    "titre": "MNT du bassin de l'oued Tamda (50 m)",
    "taille": "296 Ko",
    "description": "MNT_50m.asc et sa projection (WGS 1984 UTM 30N). À décompresser dans C:\\ENIV\\."
  },
  {
    "niveau": "n7",
    "lecon": "n7-l1",
    "fichier": "fichiers/outils_risques.py",
    "titre": "outils_risques.py (fonctions communes)",
    "taille": "3 Ko",
    "description": "À placer dans le même dossier que les scripts 06 à 12 : préparation de l'environnement, reclassement, somme pondérée, validation."
  },
  {
    "niveau": "n7",
    "lecon": "n7-l2",
    "fichier": "fichiers/06_hydrologie.py",
    "titre": "Script 06 : modèle hydrologique",
    "taille": "2 Ko",
    "description": "Fill, directions, accumulation, réseau de Strahler, bassin versant."
  },
  {
    "niveau": "n7",
    "lecon": "n7-l3",
    "fichier": "fichiers/risques_bassin_tamda.zip",
    "titre": "Données risques du bassin (avec l'exutoire)",
    "taille": "307 Ko",
    "description": "Exutoire, lithologie, failles, épicentres, foyers d'incendie, glissements, laisses de crue + MNT. Dossiers TP\\Risques et TP\\MNT."
  },
  {
    "niveau": "n7",
    "lecon": "n7-l3",
    "fichier": "fichiers/06_hydrologie.py",
    "titre": "Script 06 : modèle hydrologique",
    "taille": "2 Ko",
    "description": "Contient la délimitation du bassin versant et le calcul de sa surface."
  },
  {
    "niveau": "n7",
    "lecon": "n7-l4",
    "fichier": "fichiers/risques_bassin_tamda.zip",
    "titre": "Données risques du bassin (laisses de crue)",
    "taille": "307 Ko",
    "description": "Laisses_crues.shp sert à valider la carte d'inondation."
  },
  {
    "niveau": "n7",
    "lecon": "n7-l4",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Données de base (écoles, occupation du sol)",
    "taille": "13 Ko",
    "description": "Ecoles.shp et Occupation_sol.shp sont utilisés comme enjeux et critère."
  },
  {
    "niveau": "n7",
    "lecon": "n7-l4",
    "fichier": "fichiers/07_zones_inondables.py",
    "titre": "Script 07 : zones inondables",
    "taille": "2 Ko",
    "description": "Hauteur au-dessus de l'oued, multicritère, validation, écoles exposées. Lancer après le script 06."
  },
  {
    "niveau": "n8",
    "lecon": "n8-l1",
    "fichier": "fichiers/poids_multicritere.xlsx",
    "titre": "Table des poids multicritères",
    "taille": "9 Ko",
    "description": "Une feuille par risque : critères, classes, notes et poids (total 100 %)."
  },
  {
    "niveau": "n8",
    "lecon": "n8-l1",
    "fichier": "fichiers/outils_risques.py",
    "titre": "outils_risques.py (fonctions communes)",
    "taille": "3 Ko",
    "description": "Fonctions classer(), somme_ponderee(), cinq_classes(), valider()."
  },
  {
    "niveau": "n8",
    "lecon": "n8-l2",
    "fichier": "fichiers/risques_bassin_tamda.zip",
    "titre": "Données risques du bassin (foyers d'incendie)",
    "taille": "307 Ko",
    "description": "Foyers_incendies.shp : 45 départs de feu fictifs."
  },
  {
    "niveau": "n8",
    "lecon": "n8-l2",
    "fichier": "fichiers/08_risque_feux.py",
    "titre": "Script 08 : risque de feux de forêt",
    "taille": "2 Ko",
    "description": "Occupation du sol, pente, exposition, distance aux routes et aux lieux habités."
  },
  {
    "niveau": "n8",
    "lecon": "n8-l3",
    "fichier": "fichiers/risques_bassin_tamda.zip",
    "titre": "Données risques du bassin (failles, épicentres, lithologie)",
    "taille": "307 Ko",
    "description": "Failles.shp, Epicentres.shp (28 séismes fictifs), Lithologie.shp (champ AMPLIF)."
  },
  {
    "niveau": "n8",
    "lecon": "n8-l3",
    "fichier": "fichiers/09_risque_sismique.py",
    "titre": "Script 09 : vulnérabilité sismique",
    "taille": "2 Ko",
    "description": "Distance aux failles actives, densité de noyau, effet de site, pente."
  },
  {
    "niveau": "n8",
    "lecon": "n8-l4",
    "fichier": "fichiers/risques_cote_tsunami.zip",
    "titre": "Données côtières (tsunami)",
    "taille": "202 Ko",
    "description": "MNT côtier 25 m, trait de côte, route côtière et 12 enjeux. Dossier TP\\Risques_cote."
  },
  {
    "niveau": "n8",
    "lecon": "n8-l4",
    "fichier": "fichiers/10_tsunami.py",
    "titre": "Script 10 : tsunami et submersion",
    "taille": "1 Ko",
    "description": "Vulnérabilité côtière et scénario de vague de 5 m."
  },
  {
    "niveau": "n8",
    "lecon": "n8-l5",
    "fichier": "fichiers/risques_bassin_tamda.zip",
    "titre": "Données risques du bassin (glissements)",
    "taille": "307 Ko",
    "description": "Glissements.shp (32 points) et Lithologie.shp (champ SUSC_GLIS)."
  },
  {
    "niveau": "n8",
    "lecon": "n8-l5",
    "fichier": "fichiers/11_glissements.py",
    "titre": "Script 11 : glissements de terrain",
    "taille": "1 Ko",
    "description": "Lithologie, pente, oueds, occupation du sol, routes. Lancer après le script 06."
  },
  {
    "niveau": "n8",
    "lecon": "n8-l6",
    "fichier": "fichiers/12_synthese_multirisque.py",
    "titre": "Script 12 : synthèse multirisque",
    "taille": "1 Ko",
    "description": "Aléa maximal, cumul des aléas forts, bilan par commune. Lancer après les scripts 07 à 11."
  },
  {
    "niveau": "n8",
    "lecon": "",
    "fichier": "fichiers/poids_multicritere.xlsx",
    "titre": "Table des poids multicritères",
    "taille": "9 Ko",
    "description": "Pour adapter les poids de chaque carte."
  },
  {
    "niveau": "n8",
    "lecon": "",
    "fichier": "fichiers/TP_ENIV_complet.zip",
    "titre": "Toutes les données de TP",
    "taille": "559 Ko",
    "description": "Contient aussi les dossiers Risques, Risques_cote et les scripts 06 à 12."
  },
  {
    "niveau": "p1",
    "lecon": "p1-l1",
    "fichier": "fichiers/TP_ENIV_complet.zip",
    "titre": "Toutes les données de TP",
    "taille": "559 Ko",
    "description": "À décompresser dans C:\\ENIV\\. Mêmes données que le parcours ArcMap."
  },
  {
    "niveau": "p2",
    "lecon": "p2-l1",
    "fichier": "fichiers/donnees_projections.zip",
    "titre": "Données pour les projections",
    "taille": "5 Ko",
    "description": "Communes en WGS84 et Nord Sahara 1959, forages sans projection."
  },
  {
    "niveau": "p2",
    "lecon": "p2-l1",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Données de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Mêmes données que le parcours ArcMap."
  },
  {
    "niveau": "p2",
    "lecon": "p2-l2",
    "fichier": "fichiers/population_communes.xlsx",
    "titre": "Population des communes (Excel)",
    "taille": "5 Ko",
    "description": "Jointure par le champ CODE."
  },
  {
    "niveau": "p2",
    "lecon": "p2-l2",
    "fichier": "fichiers/population_communes.csv",
    "titre": "Population des communes (CSV)",
    "taille": "1 Ko",
    "description": "Séparateur point-virgule."
  },
  {
    "niveau": "p2",
    "lecon": "p2-l2",
    "fichier": "fichiers/releves_gps.csv",
    "titre": "Relevés GPS",
    "taille": "1 Ko",
    "description": "Coordonnées X, Y (UTM 30N) et LON, LAT."
  },
  {
    "niveau": "p3",
    "lecon": "p3-l1",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Données de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Mêmes données que le parcours ArcMap."
  },
  {
    "niveau": "p4",
    "lecon": "p4-l1",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Données de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Mêmes données que le parcours ArcMap."
  },
  {
    "niveau": "p4",
    "lecon": "p4-l3",
    "fichier": "fichiers/MNT_50m.zip",
    "titre": "MNT 50 m",
    "taille": "296 Ko",
    "description": "MNT_50m.asc et sa projection."
  },
  {
    "niveau": "p5",
    "lecon": "p5-l2",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Données de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Mêmes données que le parcours ArcMap."
  },
  {
    "niveau": "p7",
    "lecon": "p7-l1",
    "fichier": "fichiers/MNT_50m.zip",
    "titre": "MNT 50 m",
    "taille": "296 Ko",
    "description": "MNT du bassin de l'oued Tamda."
  },
  {
    "niveau": "p7",
    "lecon": "p7-l2",
    "fichier": "fichiers/risques_bassin_tamda.zip",
    "titre": "Données risques du bassin",
    "taille": "307 Ko",
    "description": "Exutoire, laisses de crue, lithologie, failles, épicentres, foyers, glissements + MNT."
  },
  {
    "niveau": "p8",
    "lecon": "p8-l1",
    "fichier": "fichiers/poids_multicritere.xlsx",
    "titre": "Table des poids multicritères",
    "taille": "9 Ko",
    "description": "Critères, classes, notes et poids de chaque carte."
  },
  {
    "niveau": "p8",
    "lecon": "p8-l2",
    "fichier": "fichiers/risques_bassin_tamda.zip",
    "titre": "Données risques du bassin",
    "taille": "307 Ko",
    "description": "Foyers d'incendie, failles, épicentres, lithologie, glissements."
  },
  {
    "niveau": "p8",
    "lecon": "p8-l2",
    "fichier": "fichiers/risques_cote_tsunami.zip",
    "titre": "Données côtières (tsunami)",
    "taille": "202 Ko",
    "description": "MNT côtier 25 m, trait de côte, route, enjeux."
  },
  {
    "niveau": "q1",
    "lecon": "q1-l1",
    "fichier": "fichiers/TP_ENIV_complet.zip",
    "titre": "Toutes les données de TP",
    "taille": "559 Ko",
    "description": "À décompresser dans C:\\ENIV\\. Mêmes données que le parcours ArcMap."
  },
  {
    "niveau": "q2",
    "lecon": "q2-l1",
    "fichier": "fichiers/donnees_projections.zip",
    "titre": "Données pour les projections",
    "taille": "5 Ko",
    "description": "Communes en WGS84 et Nord Sahara 1959, forages sans projection."
  },
  {
    "niveau": "q2",
    "lecon": "q2-l1",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Données de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Mêmes données que le parcours ArcMap."
  },
  {
    "niveau": "q2",
    "lecon": "q2-l2",
    "fichier": "fichiers/population_communes.xlsx",
    "titre": "Population des communes (Excel)",
    "taille": "5 Ko",
    "description": "Jointure par le champ CODE."
  },
  {
    "niveau": "q2",
    "lecon": "q2-l2",
    "fichier": "fichiers/population_communes.csv",
    "titre": "Population des communes (CSV)",
    "taille": "1 Ko",
    "description": "Séparateur point-virgule."
  },
  {
    "niveau": "q2",
    "lecon": "q2-l2",
    "fichier": "fichiers/releves_gps.csv",
    "titre": "Relevés GPS",
    "taille": "1 Ko",
    "description": "Coordonnées X, Y (UTM 30N) et LON, LAT."
  },
  {
    "niveau": "q3",
    "lecon": "q3-l1",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Données de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Mêmes données que le parcours ArcMap."
  },
  {
    "niveau": "q4",
    "lecon": "q4-l1",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Données de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Mêmes données que le parcours ArcMap."
  },
  {
    "niveau": "q4",
    "lecon": "q4-l2",
    "fichier": "fichiers/MNT_50m.zip",
    "titre": "MNT 50 m",
    "taille": "296 Ko",
    "description": "MNT_50m.asc et sa projection."
  },
  {
    "niveau": "q5",
    "lecon": "q5-l1",
    "fichier": "fichiers/donnees_base_shapefiles.zip",
    "titre": "Données de base (shapefiles)",
    "taille": "13 Ko",
    "description": "Mêmes données que le parcours ArcMap."
  },
  {
    "niveau": "q7",
    "lecon": "q7-l1",
    "fichier": "fichiers/MNT_50m.zip",
    "titre": "MNT 50 m",
    "taille": "296 Ko",
    "description": "MNT du bassin de l'oued Tamda."
  },
  {
    "niveau": "q7",
    "lecon": "q7-l2",
    "fichier": "fichiers/risques_bassin_tamda.zip",
    "titre": "Données risques du bassin",
    "taille": "307 Ko",
    "description": "Exutoire, laisses de crue, lithologie, failles, épicentres, foyers, glissements + MNT."
  },
  {
    "niveau": "q8",
    "lecon": "q8-l1",
    "fichier": "fichiers/poids_multicritere.xlsx",
    "titre": "Table des poids multicritères",
    "taille": "9 Ko",
    "description": "Critères, classes, notes et poids de chaque carte."
  },
  {
    "niveau": "q8",
    "lecon": "q8-l2",
    "fichier": "fichiers/risques_bassin_tamda.zip",
    "titre": "Données risques du bassin",
    "taille": "307 Ko",
    "description": "Foyers d'incendie, failles, épicentres, lithologie, glissements."
  },
  {
    "niveau": "q8",
    "lecon": "q8-l2",
    "fichier": "fichiers/risques_cote_tsunami.zip",
    "titre": "Données côtières (tsunami)",
    "taille": "202 Ko",
    "description": "MNT côtier 25 m, trait de côte, route, enjeux."
  },
  {
    "niveau": "p5",
    "lecon": "p5-l5",
    "fichier": "fichiers/MNT_50m.zip",
    "titre": "MNT 50 m",
    "taille": "296 Ko",
    "description": "Raster d'entrée de l'application pratique."
  },
  {
    "niveau": "p6",
    "lecon": "p6-l2",
    "fichier": "fichiers/01_fenetre_python.py",
    "titre": "Script 01 : fenêtre Python",
    "taille": "1 Ko",
    "description": "Fonctionne aussi dans ArcGIS Pro."
  },
  {
    "niveau": "p6",
    "lecon": "p6-l2",
    "fichier": "fichiers/03_curseurs.py",
    "titre": "Script 03 : curseurs",
    "taille": "2 Ko",
    "description": "Fonctionne dans ArcGIS Pro (Python 3)."
  },
  {
    "niveau": "p6",
    "lecon": "p6-l3",
    "fichier": "fichiers/pro_04_cartes_par_commune.py",
    "titre": "Script Pro : une carte PDF par commune",
    "taille": "1 Ko",
    "description": "arcpy.mp (ArcGIS Pro), remplace le script 04 d'ArcMap."
  },
  {
    "niveau": "p6",
    "lecon": "p6-l3",
    "fichier": "fichiers/05_outil_zone_protection.py",
    "titre": "Script 05 : outil zone de protection",
    "taille": "1 Ko",
    "description": "À transformer en outil script."
  },
  {
    "niveau": "p7",
    "lecon": "p7-l1",
    "fichier": "fichiers/06_hydrologie.py",
    "titre": "Script 06 : modèle hydrologique",
    "taille": "2 Ko",
    "description": "Fonctionne tel quel dans ArcGIS Pro."
  },
  {
    "niveau": "p7",
    "lecon": "p7-l1",
    "fichier": "fichiers/outils_risques.py",
    "titre": "outils_risques.py",
    "taille": "3 Ko",
    "description": "Fonctions communes aux scripts 06 à 12."
  },
  {
    "niveau": "p7",
    "lecon": "p7-l2",
    "fichier": "fichiers/07_zones_inondables.py",
    "titre": "Script 07 : zones inondables",
    "taille": "2 Ko",
    "description": "Lancer après le script 06."
  },
  {
    "niveau": "p8",
    "lecon": "p8-l2",
    "fichier": "fichiers/08_risque_feux.py",
    "titre": "Script 08 : feux de forêt",
    "taille": "2 Ko",
    "description": ""
  },
  {
    "niveau": "p8",
    "lecon": "p8-l2",
    "fichier": "fichiers/09_risque_sismique.py",
    "titre": "Script 09 : séisme",
    "taille": "2 Ko",
    "description": ""
  },
  {
    "niveau": "p8",
    "lecon": "p8-l2",
    "fichier": "fichiers/10_tsunami.py",
    "titre": "Script 10 : tsunami",
    "taille": "1 Ko",
    "description": ""
  },
  {
    "niveau": "p8",
    "lecon": "p8-l2",
    "fichier": "fichiers/11_glissements.py",
    "titre": "Script 11 : glissements",
    "taille": "1 Ko",
    "description": ""
  },
  {
    "niveau": "p8",
    "lecon": "p8-l3",
    "fichier": "fichiers/12_synthese_multirisque.py",
    "titre": "Script 12 : synthèse multirisque",
    "taille": "1 Ko",
    "description": ""
  },
  {
    "niveau": "q6",
    "lecon": "q6-l1",
    "fichier": "fichiers/qgis_01_bases.py",
    "titre": "Script PyQGIS 01 : premiers pas",
    "taille": "2 Ko",
    "description": "Charger des couches, processing.run, lire et modifier les attributs."
  },
  {
    "niveau": "q6",
    "lecon": "q6-l3",
    "fichier": "fichiers/qgis_01_bases.py",
    "titre": "Script PyQGIS 01 : premiers pas",
    "taille": "2 Ko",
    "description": ""
  },
  {
    "niveau": "q7",
    "lecon": "q7-l1",
    "fichier": "fichiers/qgis_02_hydrologie.py",
    "titre": "Script PyQGIS 02 : hydrologie avec GRASS",
    "taille": "3 Ko",
    "description": "r.fill.dir, r.watershed, r.to.vect, r.water.outlet."
  },
  {
    "niveau": "q7",
    "lecon": "q7-l2",
    "fichier": "fichiers/qgis_02_hydrologie.py",
    "titre": "Script PyQGIS 02 : hydrologie avec GRASS",
    "taille": "3 Ko",
    "description": "Délimite le bassin versant depuis Exutoire.shp."
  },
  {
    "niveau": "q8",
    "lecon": "q8-l2",
    "fichier": "fichiers/qgis_03_risque_feux.py",
    "titre": "Script PyQGIS 03 : risque de feux",
    "taille": "5 Ko",
    "description": "Rastérisation, proximité, reclassification, somme pondérée, validation."
  },
  {
    "niveau": "q9",
    "lecon": "q9-l1",
    "fichier": "fichiers/mcp_qgis_config.json",
    "titre": "Configuration Claude Desktop pour QGIS MCP",
    "taille": "1 Ko",
    "description": "Bloc à coller dans claude_desktop_config.json (serveur décompressé dans C:\\ENIV\\mcp\\qgis_mcp)."
  },
  {
    "niveau": "p9",
    "lecon": "p9-l1",
    "fichier": "fichiers/mcp_arcgispro_config.json",
    "titre": "Configuration Claude Desktop pour MCP-ArcGISPro",
    "taille": "1 Ko",
    "description": "Bloc à coller dans claude_desktop_config.json. Remplacez VOTRE_NOM par votre nom d'utilisateur Windows."
  },
  {
    "niveau": "n9",
    "lecon": "n9-l1",
    "fichier": "fichiers/MNT_50m.zip",
    "titre": "MNT du bassin de l'oued Tamda (50 m)",
    "taille": "296 Ko",
    "description": "MNT_50m.asc et sa projection (WGS 1984 UTM 30N). À décompresser dans C:\\ENIV\\."
  },
  {
    "niveau": "n9",
    "lecon": "n9-l4",
    "fichier": "fichiers/points_cotes.csv",
    "titre": "Points cotés pour l'interpolation",
    "taille": "6 Ko",
    "description": "250 points X ; Y ; Z (WGS 1984 UTM 30N, séparateur point-virgule) tirés du MNT, pour IDW, Spline et TIN."
  },
  {
    "niveau": "p10",
    "lecon": "p10-l1",
    "fichier": "fichiers/MNT_50m.zip",
    "titre": "MNT du bassin de l'oued Tamda (50 m)",
    "taille": "296 Ko",
    "description": "MNT_50m.asc et sa projection (WGS 1984 UTM 30N). À décompresser dans C:\\ENIV\\."
  },
  {
    "niveau": "p10",
    "lecon": "p10-l4",
    "fichier": "fichiers/points_cotes.csv",
    "titre": "Points cotés pour l'interpolation",
    "taille": "6 Ko",
    "description": "250 points X ; Y ; Z (WGS 1984 UTM 30N, séparateur point-virgule) tirés du MNT, pour IDW, Spline et TIN."
  },
  {
    "niveau": "q11",
    "lecon": "q11-l1",
    "fichier": "fichiers/MNT_50m.zip",
    "titre": "MNT du bassin de l'oued Tamda (50 m)",
    "taille": "296 Ko",
    "description": "MNT_50m.asc et sa projection (WGS 1984 UTM 30N). À décompresser dans C:\\ENIV\\."
  },
  {
    "niveau": "q11",
    "lecon": "q11-l4",
    "fichier": "fichiers/points_cotes.csv",
    "titre": "Points cotés pour l'interpolation",
    "taille": "6 Ko",
    "description": "250 points X ; Y ; Z (WGS 1984 UTM 30N, séparateur point-virgule) tirés du MNT, pour IDW, Spline et TIN."
  },
  {
    "niveau": "n10",
    "lecon": "n10-l2",
    "fichier": "fichiers/registre_risques.csv",
    "titre": "Registre des risques (fictif)",
    "taille": "2 Ko",
    "description": "12 risques fictifs par commune : aléa, probabilité P, impact I, stratégie, mesure, responsable, échéance, statut. Séparateur point-virgule, UTF-8."
  },
  {
    "niveau": "p11",
    "lecon": "p11-l2",
    "fichier": "fichiers/registre_risques.csv",
    "titre": "Registre des risques (fictif)",
    "taille": "2 Ko",
    "description": "12 risques fictifs par commune : aléa, probabilité P, impact I, stratégie, mesure, responsable, échéance, statut. Séparateur point-virgule, UTF-8."
  },
  {
    "niveau": "q12",
    "lecon": "q12-l2",
    "fichier": "fichiers/registre_risques.csv",
    "titre": "Registre des risques (fictif)",
    "taille": "2 Ko",
    "description": "12 risques fictifs par commune : aléa, probabilité P, impact I, stratégie, mesure, responsable, échéance, statut. Séparateur point-virgule, UTF-8."
  },
  {
    "niveau": "t1",
    "lecon": "t1-l1",
    "fichier": "fichiers/TP_ENIV_complet.zip",
    "titre": "Données de TP de base",
    "taille": "559 Ko",
    "description": "Shapefiles, tables, MNT et risques. À décompresser dans C:\\ENIV\\ (utilisées aux niveaux 1, 2, 3 et 8)."
  },
  {
    "niveau": "t1",
    "lecon": "t1-l1",
    "fichier": "fichiers/TP_Teledetection.zip",
    "titre": "Données de télédétection et scripts Python",
    "taille": "5,8 Mo",
    "description": "Deux images fictives de type Sentinel-2 (juin 2024 et août 2025, 6 bandes, 20 m), points d'entraînement et de validation, scripts py_01 à py_10 et environnement conda. À décompresser dans C:\\ENIV\\."
  },
  {
    "niveau": "t1",
    "lecon": "t1-l1",
    "fichier": "fichiers/environnement_eniv.yml",
    "titre": "Environnement conda « eniv »",
    "taille": "1 Ko",
    "description": "conda env create -f environnement_eniv.yml installe Python, NumPy, pandas, GeoPandas, rasterio, scikit-learn et JupyterLab."
  },
  {
    "niveau": "t1",
    "lecon": "t1-l3",
    "fichier": "fichiers/py_01_bases_python.py",
    "titre": "Script py_01 : bases, pandas et matplotlib",
    "taille": "2 Ko",
    "description": "Taux de croissance des communes et graphique en barres."
  },
  {
    "niveau": "t1",
    "lecon": "t1-l3",
    "fichier": "fichiers/population_communes.csv",
    "titre": "Population des communes (CSV)",
    "taille": "1 Ko",
    "description": "Séparateur point-virgule."
  },
  {
    "niveau": "t2",
    "lecon": "t2-l2",
    "fichier": "fichiers/py_02_vecteur_geopandas.py",
    "titre": "Script py_02 : GeoPandas",
    "taille": "3 Ko",
    "description": "Reprojection, jointures attributaire et spatiale, tampon, carte et GeoPackage."
  },
  {
    "niveau": "t2",
    "lecon": "t2-l1",
    "fichier": "fichiers/donnees_projections.zip",
    "titre": "Données pour les projections",
    "taille": "5 Ko",
    "description": "Communes_WGS84, Communes_NordSahara1959 et Forages_sans_projection."
  },
  {
    "niveau": "t3",
    "lecon": "t3-l1",
    "fichier": "fichiers/MNT_50m.zip",
    "titre": "MNT 50 m (ASCII)",
    "taille": "296 Ko",
    "description": "MNT fictif du bassin de l'oued Tamda, WGS 1984 UTM 30N."
  },
  {
    "niveau": "t3",
    "lecon": "t3-l3",
    "fichier": "fichiers/py_03_raster_mnt.py",
    "titre": "Script py_03 : rasterio et NumPy",
    "taille": "3 Ko",
    "description": "Pente, reclassement, découpage par commune et écriture de GeoTIFF."
  },
  {
    "niveau": "t4",
    "lecon": "t4-l2",
    "fichier": "fichiers/TP_Teledetection.zip",
    "titre": "Données de télédétection et scripts Python",
    "taille": "5,8 Mo",
    "description": "Images S2_2024-06-15_Tamda.tif et S2_2025-08-20_Tamda.tif : B2, B3, B4, B8, B11, B12, réflectance x 10 000."
  },
  {
    "niveau": "t4",
    "lecon": "t4-l3",
    "fichier": "fichiers/py_04_composites.py",
    "titre": "Script py_04 : compositions colorées",
    "taille": "3 Ko",
    "description": "Couleurs naturelles, infrarouge, SWIR et signatures spectrales des classes."
  },
  {
    "niveau": "t5",
    "lecon": "t5-l1",
    "fichier": "fichiers/py_05_indices.py",
    "titre": "Script py_05 : NDVI, SAVI, NDWI, NDBI",
    "taille": "3 Ko",
    "description": "Calcul des indices, GeoTIFF à 4 bandes et seuillage."
  },
  {
    "niveau": "t5",
    "lecon": "t5-l3",
    "fichier": "fichiers/py_06_changements_incendie.py",
    "titre": "Script py_06 : zone incendiée (dNBR)",
    "taille": "3 Ko",
    "description": "NBR avant/après, classes de sévérité, périmètre en shapefile."
  },
  {
    "niveau": "t6",
    "lecon": "t6-l2",
    "fichier": "fichiers/py_07_kmeans.py",
    "titre": "Script py_07 : K-means",
    "taille": "2 Ko",
    "description": "Classification non supervisée et méthode du coude."
  },
  {
    "niveau": "t6",
    "lecon": "t6-l4",
    "fichier": "fichiers/py_08_random_forest.py",
    "titre": "Script py_08 : Random Forest",
    "taille": "3 Ko",
    "description": "Extraction des pixels, entraînement, carte d'occupation du sol 2024."
  },
  {
    "niveau": "t7",
    "lecon": "t7-l1",
    "fichier": "fichiers/py_09_evaluation.py",
    "titre": "Script py_09 : évaluation",
    "taille": "4 Ko",
    "description": "Matrice de confusion, kappa, validation croisée, SVM et k-NN, filtre majoritaire, surfaces par commune."
  },
  {
    "niveau": "t8",
    "lecon": "t8-l1",
    "fichier": "fichiers/risques_bassin_tamda.zip",
    "titre": "Données risques du bassin",
    "taille": "307 Ko",
    "description": "Glissements, lithologie et autres couches de risques fictives (dossier TP\\Risques)."
  },
  {
    "niveau": "t8",
    "lecon": "t8-l2",
    "fichier": "fichiers/py_10_susceptibilite_glissements.py",
    "titre": "Script py_10 : susceptibilité aux glissements",
    "taille": "4 Ko",
    "description": "Random Forest présence/absence, courbe ROC, carte en 4 classes."
  },
  {
    "niveau": "t8",
    "lecon": "t8-l2",
    "fichier": "fichiers/scripts_python.zip",
    "titre": "Tous les scripts Python du parcours",
    "taille": "21 Ko",
    "description": "py_01 à py_12 et environnement_eniv.yml."
  },
  {
    "niveau": "n11",
    "lecon": "n11-l1",
    "fichier": "fichiers/zone_tlemcen.kml",
    "titre": "Zone d'étude Tlemcen (KML)",
    "taille": "1 Ko",
    "description": "Contour de la zone à charger dans SAS Planet ou dans le Copernicus Browser (WGS 84)."
  },
  {
    "niveau": "n11",
    "lecon": "n11-l3",
    "fichier": "fichiers/zone_tlemcen.geojson",
    "titre": "Zone d'étude Tlemcen (GeoJSON)",
    "taille": "1 Ko",
    "description": "Même contour au format GeoJSON, à importer dans le Copernicus Browser."
  },
  {
    "niveau": "n11",
    "lecon": "n11-l4",
    "fichier": "fichiers/py_11_copernicus.py",
    "titre": "Script py_11 : Sentinel-2 depuis Copernicus",
    "taille": "9 Ko",
    "description": "Python 3 (environnement eniv) : recherche dans le catalogue, téléchargement avec votre compte, composite 4 bandes découpé en UTM 30N et NDVI."
  },
  {
    "niveau": "p12",
    "lecon": "p12-l1",
    "fichier": "fichiers/zone_tlemcen.kml",
    "titre": "Zone d'étude Tlemcen (KML)",
    "taille": "1 Ko",
    "description": "Contour de la zone à charger dans SAS Planet ou dans le Copernicus Browser (WGS 84)."
  },
  {
    "niveau": "p12",
    "lecon": "p12-l3",
    "fichier": "fichiers/zone_tlemcen.geojson",
    "titre": "Zone d'étude Tlemcen (GeoJSON)",
    "taille": "1 Ko",
    "description": "Même contour au format GeoJSON, à importer dans le Copernicus Browser."
  },
  {
    "niveau": "p12",
    "lecon": "p12-l4",
    "fichier": "fichiers/py_11_copernicus.py",
    "titre": "Script py_11 : Sentinel-2 depuis Copernicus",
    "taille": "9 Ko",
    "description": "Python 3 (environnement eniv) : recherche dans le catalogue, téléchargement avec votre compte, composite 4 bandes découpé en UTM 30N et NDVI."
  },
  {
    "niveau": "q13",
    "lecon": "q13-l1",
    "fichier": "fichiers/zone_tlemcen.kml",
    "titre": "Zone d'étude Tlemcen (KML)",
    "taille": "1 Ko",
    "description": "Contour de la zone à charger dans SAS Planet ou dans le Copernicus Browser (WGS 84)."
  },
  {
    "niveau": "q13",
    "lecon": "q13-l3",
    "fichier": "fichiers/zone_tlemcen.geojson",
    "titre": "Zone d'étude Tlemcen (GeoJSON)",
    "taille": "1 Ko",
    "description": "Même contour au format GeoJSON, à importer dans le Copernicus Browser."
  },
  {
    "niveau": "q13",
    "lecon": "q13-l4",
    "fichier": "fichiers/py_11_copernicus.py",
    "titre": "Script py_11 : Sentinel-2 depuis Copernicus",
    "taille": "9 Ko",
    "description": "Python 3 (environnement eniv) : recherche dans le catalogue, téléchargement avec votre compte, composite 4 bandes découpé en UTM 30N et NDVI."
  },
  {
    "niveau": "t9",
    "lecon": "t9-l1",
    "fichier": "fichiers/zone_tlemcen.kml",
    "titre": "Zone d'étude Tlemcen (KML)",
    "taille": "1 Ko",
    "description": "Contour de la zone à charger dans SAS Planet ou dans le Copernicus Browser (WGS 84)."
  },
  {
    "niveau": "t9",
    "lecon": "t9-l3",
    "fichier": "fichiers/zone_tlemcen.geojson",
    "titre": "Zone d'étude Tlemcen (GeoJSON)",
    "taille": "1 Ko",
    "description": "Même contour au format GeoJSON, à importer dans le Copernicus Browser."
  },
  {
    "niveau": "t9",
    "lecon": "t9-l4",
    "fichier": "fichiers/py_11_copernicus.py",
    "titre": "Script py_11 : Sentinel-2 depuis Copernicus",
    "taille": "9 Ko",
    "description": "Python 3 (environnement eniv) : recherche dans le catalogue, téléchargement avec votre compte, composite 4 bandes découpé en UTM 30N et NDVI."
  },
  {
    "niveau": "n12",
    "lecon": "n12-l1",
    "fichier": "fichiers/TP_GeoImage.zip",
    "titre": "Données du niveau GeoImage : radar Sentinel-1 et série NDVI",
    "taille": "11 Mo",
    "description": "Données FICTIVES (oued Tamda, UTM 30N, 20 m) : 2 images de type Sentinel-1 VV/VH avant et après une crue, NDVI d'été 2019-2025 (7 bandes) et le script py_12. À décompresser dans C:\\ENIV."
  },
  {
    "niveau": "n12",
    "lecon": "n12-l1",
    "fichier": "fichiers/TP_Teledetection.zip",
    "titre": "Images Sentinel-2 fictives 2024 et 2025",
    "taille": "5,8 Mo",
    "description": "Images de type Sentinel-2 (6 bandes, 20 m) utilisées pour les indices spectraux."
  },
  {
    "niveau": "n12",
    "lecon": "n12-l5",
    "fichier": "fichiers/py_12_chaine_teledetection.py",
    "titre": "Script py_12 : chaîne complète de télédétection",
    "taille": "9 Ko",
    "description": "Python 3 (environnement eniv) : 11 indices, carte de crue radar (filtre de Lee, seuil), tendance et anomalie NDVI 2019-2025, gain/perte, rapport CSV."
  },
  {
    "niveau": "p13",
    "lecon": "p13-l1",
    "fichier": "fichiers/TP_GeoImage.zip",
    "titre": "Données du niveau GeoImage : radar Sentinel-1 et série NDVI",
    "taille": "11 Mo",
    "description": "Données FICTIVES (oued Tamda, UTM 30N, 20 m) : 2 images de type Sentinel-1 VV/VH avant et après une crue, NDVI d'été 2019-2025 (7 bandes) et le script py_12. À décompresser dans C:\\ENIV."
  },
  {
    "niveau": "p13",
    "lecon": "p13-l1",
    "fichier": "fichiers/TP_Teledetection.zip",
    "titre": "Images Sentinel-2 fictives 2024 et 2025",
    "taille": "5,8 Mo",
    "description": "Images de type Sentinel-2 (6 bandes, 20 m) utilisées pour les indices spectraux."
  },
  {
    "niveau": "p13",
    "lecon": "p13-l5",
    "fichier": "fichiers/py_12_chaine_teledetection.py",
    "titre": "Script py_12 : chaîne complète de télédétection",
    "taille": "9 Ko",
    "description": "Python 3 (environnement eniv) : 11 indices, carte de crue radar (filtre de Lee, seuil), tendance et anomalie NDVI 2019-2025, gain/perte, rapport CSV."
  },
  {
    "niveau": "q14",
    "lecon": "q14-l1",
    "fichier": "fichiers/TP_GeoImage.zip",
    "titre": "Données du niveau GeoImage : radar Sentinel-1 et série NDVI",
    "taille": "11 Mo",
    "description": "Données FICTIVES (oued Tamda, UTM 30N, 20 m) : 2 images de type Sentinel-1 VV/VH avant et après une crue, NDVI d'été 2019-2025 (7 bandes) et le script py_12. À décompresser dans C:\\ENIV."
  },
  {
    "niveau": "q14",
    "lecon": "q14-l1",
    "fichier": "fichiers/TP_Teledetection.zip",
    "titre": "Images Sentinel-2 fictives 2024 et 2025",
    "taille": "5,8 Mo",
    "description": "Images de type Sentinel-2 (6 bandes, 20 m) utilisées pour les indices spectraux."
  },
  {
    "niveau": "q14",
    "lecon": "q14-l5",
    "fichier": "fichiers/py_12_chaine_teledetection.py",
    "titre": "Script py_12 : chaîne complète de télédétection",
    "taille": "9 Ko",
    "description": "Python 3 (environnement eniv) : 11 indices, carte de crue radar (filtre de Lee, seuil), tendance et anomalie NDVI 2019-2025, gain/perte, rapport CSV."
  },
  {
    "niveau": "t10",
    "lecon": "t10-l1",
    "fichier": "fichiers/TP_GeoImage.zip",
    "titre": "Données du niveau GeoImage : radar Sentinel-1 et série NDVI",
    "taille": "11 Mo",
    "description": "Données FICTIVES (oued Tamda, UTM 30N, 20 m) : 2 images de type Sentinel-1 VV/VH avant et après une crue, NDVI d'été 2019-2025 (7 bandes) et le script py_12. À décompresser dans C:\\ENIV."
  },
  {
    "niveau": "t10",
    "lecon": "t10-l1",
    "fichier": "fichiers/TP_Teledetection.zip",
    "titre": "Images Sentinel-2 fictives 2024 et 2025",
    "taille": "5,8 Mo",
    "description": "Images de type Sentinel-2 (6 bandes, 20 m) utilisées pour les indices spectraux."
  },
  {
    "niveau": "t10",
    "lecon": "t10-l5",
    "fichier": "fichiers/py_12_chaine_teledetection.py",
    "titre": "Script py_12 : chaîne complète de télédétection",
    "taille": "9 Ko",
    "description": "Python 3 (environnement eniv) : 11 indices, carte de crue radar (filtre de Lee, seuil), tendance et anomalie NDVI 2019-2025, gain/perte, rapport CSV."
  },
  {
    "niveau": "n13",
    "lecon": "n13-l1",
    "fichier": "fichiers/TP_Remchi.zip",
    "titre": "Données du TP : bassin versant de Remchi",
    "taille": "1,1 Mo",
    "description": "MNT RÉEL Copernicus GLO-30 (30 m, UTM 30N) autour de Remchi, exutoire et centre-ville (shapefiles), pluies maximales journalières 1981-2024 (série fictive), coefficients de ruissellement, classeur de calcul Excel et script py_13. À décompresser dans C:\\ENIV."
  },
  {
    "niveau": "n13",
    "lecon": "n13-l6",
    "fichier": "fichiers/py_13_bassin_remchi.py",
    "titre": "Script py_13 : corrigé de l'étude du bassin de Remchi",
    "taille": "16 Ko",
    "description": "Python 3 (environnement eniv) : comblement, D8, accumulation, bassin, Gravelius, courbe hypsométrique, Strahler, temps de concentration, Gumbel, débits de crue, hydrogramme, rapport CSV et figures."
  },
  {
    "niveau": "p14",
    "lecon": "p14-l1",
    "fichier": "fichiers/TP_Remchi.zip",
    "titre": "Données du TP : bassin versant de Remchi",
    "taille": "1,1 Mo",
    "description": "MNT RÉEL Copernicus GLO-30 (30 m, UTM 30N) autour de Remchi, exutoire et centre-ville (shapefiles), pluies maximales journalières 1981-2024 (série fictive), coefficients de ruissellement, classeur de calcul Excel et script py_13. À décompresser dans C:\\ENIV."
  },
  {
    "niveau": "p14",
    "lecon": "p14-l6",
    "fichier": "fichiers/py_13_bassin_remchi.py",
    "titre": "Script py_13 : corrigé de l'étude du bassin de Remchi",
    "taille": "16 Ko",
    "description": "Python 3 (environnement eniv) : comblement, D8, accumulation, bassin, Gravelius, courbe hypsométrique, Strahler, temps de concentration, Gumbel, débits de crue, hydrogramme, rapport CSV et figures."
  },
  {
    "niveau": "q15",
    "lecon": "q15-l1",
    "fichier": "fichiers/TP_Remchi.zip",
    "titre": "Données du TP : bassin versant de Remchi",
    "taille": "1,1 Mo",
    "description": "MNT RÉEL Copernicus GLO-30 (30 m, UTM 30N) autour de Remchi, exutoire et centre-ville (shapefiles), pluies maximales journalières 1981-2024 (série fictive), coefficients de ruissellement, classeur de calcul Excel et script py_13. À décompresser dans C:\\ENIV."
  },
  {
    "niveau": "q15",
    "lecon": "q15-l6",
    "fichier": "fichiers/py_13_bassin_remchi.py",
    "titre": "Script py_13 : corrigé de l'étude du bassin de Remchi",
    "taille": "16 Ko",
    "description": "Python 3 (environnement eniv) : comblement, D8, accumulation, bassin, Gravelius, courbe hypsométrique, Strahler, temps de concentration, Gumbel, débits de crue, hydrogramme, rapport CSV et figures."
  },
  {
    "niveau": "t11",
    "lecon": "t11-l1",
    "fichier": "fichiers/TP_Remchi.zip",
    "titre": "Données du TP : bassin versant de Remchi",
    "taille": "1,1 Mo",
    "description": "MNT RÉEL Copernicus GLO-30 (30 m, UTM 30N) autour de Remchi, exutoire et centre-ville (shapefiles), pluies maximales journalières 1981-2024 (série fictive), coefficients de ruissellement, classeur de calcul Excel et script py_13. À décompresser dans C:\\ENIV."
  },
  {
    "niveau": "t11",
    "lecon": "t11-l6",
    "fichier": "fichiers/py_13_bassin_remchi.py",
    "titre": "Script py_13 : corrigé de l'étude du bassin de Remchi",
    "taille": "16 Ko",
    "description": "Python 3 (environnement eniv) : comblement, D8, accumulation, bassin, Gravelius, courbe hypsométrique, Strahler, temps de concentration, Gumbel, débits de crue, hydrogramme, rapport CSV et figures."
  }
];
