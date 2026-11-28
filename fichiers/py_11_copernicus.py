# -*- coding: utf-8 -*-
"""
py_11_copernicus.py : chercher, télécharger et préparer une image Sentinel-2
de la plateforme Copernicus (Copernicus Data Space Ecosystem) sur Tlemcen.
SIG ENIV, enseignant : BOUHAFSI SIDDIQ.

Python 3 uniquement (environnement conda « eniv » du parcours Python).
Ne fonctionne pas dans la fenêtre Python d'ArcMap 10.8 (Python 2.7).

  Partie 1  Recherche dans le catalogue (aucun compte nécessaire)
  Partie 2  Téléchargement du produit (compte gratuit sur dataspace.copernicus.eu)
  Partie 3  Extraction des bandes 10 m, découpage sur la zone, NDVI

Lancement :
  conda activate eniv
  python py_11_copernicus.py              (parties 1 et 3 si le zip est déjà là)
  set CDSE_USER=votre_adresse             (Windows ; export sous Linux/macOS)
  set CDSE_PASSWORD=votre_mot_de_passe
  python py_11_copernicus.py --telecharger
Ne mettez jamais votre mot de passe dans le script.
"""
import csv
import glob
import os
import sys
import zipfile

import requests

# ------------------------------------------------------------------ réglages
DOSSIER = r"C:\ENIV\Copernicus"
# Zone d'étude autour de Tlemcen, en degrés WGS 84 (ouest, sud, est, nord)
ZONE = (-1.45, 34.80, -1.20, 34.95)
DATE_DEBUT = "2025-06-01"
DATE_FIN = "2025-08-31"
NUAGES_MAX = 10          # % de couverture nuageuse
NB_RESULTATS = 10

CATALOGUE = "https://catalogue.dataspace.copernicus.eu/odata/v1/Products"
JETON = ("https://identity.dataspace.copernicus.eu/auth/realms/CDSE/"
         "protocol/openid-connect/token")
TELECHARGEMENT = "https://zipper.dataspace.copernicus.eu/odata/v1/Products({})/$value"


def polygone_wkt(zone):
    o, s, e, n = zone
    return "POLYGON(({o} {s},{e} {s},{e} {n},{o} {n},{o} {s}))".format(o=o, s=s, e=e, n=n)


def filtre_odata(zone, debut, fin, nuages):
    """Construit le filtre OData : Sentinel-2, niveau L2A, zone, dates, nuages."""
    return (
        "Collection/Name eq 'SENTINEL-2'"
        " and OData.CSC.Intersects(area=geography'SRID=4326;{}')".format(polygone_wkt(zone)) +
        " and ContentDate/Start gt {}T00:00:00.000Z".format(debut) +
        " and ContentDate/Start lt {}T23:59:59.000Z".format(fin) +
        " and Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'productType'"
        " and att/OData.CSC.StringAttribute/Value eq 'S2MSI2A')"
        " and Attributes/OData.CSC.DoubleAttribute/any(att:att/Name eq 'cloudCover'"
        " and att/OData.CSC.DoubleAttribute/Value lt {:.2f})".format(nuages)
    )


def nuages_du_produit(produit):
    for att in produit.get("Attributes", []):
        if att.get("Name") == "cloudCover":
            return float(att.get("Value"))
    return None


# ------------------------------------------------------------------ partie 1
def chercher():
    params = {
        "$filter": filtre_odata(ZONE, DATE_DEBUT, DATE_FIN, NUAGES_MAX),
        "$orderby": "ContentDate/Start desc",
        "$top": str(NB_RESULTATS),
        "$expand": "Attributes",
    }
    r = requests.get(CATALOGUE, params=params, timeout=60)
    r.raise_for_status()
    produits = r.json().get("value", [])
    if not produits:
        print("Aucune image : élargissez les dates ou augmentez NUAGES_MAX.")
        return []
    os.makedirs(DOSSIER, exist_ok=True)
    sortie = os.path.join(DOSSIER, "resultats_recherche.csv")
    with open(sortie, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow(["date", "nuages_%", "taille_Mo", "nom", "id"])
        for p in produits:
            date = p["ContentDate"]["Start"][:10]
            nuages = nuages_du_produit(p)
            taille = round(p.get("ContentLength", 0) / 1e6)
            w.writerow([date, nuages, taille, p["Name"], p["Id"]])
            print("{}  nuages {:>5} %  {:>5} Mo  {}".format(date, nuages, taille, p["Name"]))
    print("Liste enregistrée :", sortie)
    return produits


# ------------------------------------------------------------------ partie 2
def jeton_acces():
    utilisateur = os.environ.get("CDSE_USER")
    mot_de_passe = os.environ.get("CDSE_PASSWORD")
    if not utilisateur or not mot_de_passe:
        sys.exit("Définissez CDSE_USER et CDSE_PASSWORD (compte gratuit dataspace.copernicus.eu).")
    r = requests.post(JETON, data={
        "client_id": "cdse-public", "grant_type": "password",
        "username": utilisateur, "password": mot_de_passe}, timeout=60)
    r.raise_for_status()
    return r.json()["access_token"]


def telecharger(produit):
    """Télécharge le produit complet (.zip, environ 0,5 à 1,2 Go)."""
    destination = os.path.join(DOSSIER, produit["Name"].replace(".SAFE", "") + ".zip")
    if os.path.exists(destination):
        print("Déjà téléchargé :", destination)
        return destination
    session = requests.Session()
    session.headers["Authorization"] = "Bearer " + jeton_acces()
    url = TELECHARGEMENT.format(produit["Id"])
    with session.get(url, stream=True, timeout=600) as r:
        r.raise_for_status()
        total, recu = int(r.headers.get("Content-Length", 0)), 0
        with open(destination + ".part", "wb") as f:
            for bloc in r.iter_content(chunk_size=8 * 1024 * 1024):
                f.write(bloc)
                recu += len(bloc)
                if total:
                    print("\r{:5.1f} %".format(100.0 * recu / total), end="")
    os.replace(destination + ".part", destination)
    print("\nTéléchargé :", destination)
    return destination


# ------------------------------------------------------------------ partie 3
BANDES = ["B02", "B03", "B04", "B08"]   # bleu, vert, rouge, proche infrarouge (10 m)


def extraire_bandes(chemin_zip):
    """Décompresse seulement les 4 bandes à 10 m du produit .SAFE."""
    dossier_bandes = os.path.join(DOSSIER, "bandes")
    os.makedirs(dossier_bandes, exist_ok=True)
    trouves = {}
    with zipfile.ZipFile(chemin_zip) as z:
        for nom in z.namelist():
            if "/IMG_DATA/R10m/" in nom and nom.endswith(".jp2"):
                for b in BANDES:
                    if nom.endswith("_{}_10m.jp2".format(b)):
                        cible = os.path.join(dossier_bandes, os.path.basename(nom))
                        if not os.path.exists(cible):
                            with z.open(nom) as src, open(cible, "wb") as dst:
                                dst.write(src.read())
                        trouves[b] = cible
    manque = [b for b in BANDES if b not in trouves]
    if manque:
        sys.exit("Bandes absentes du zip : " + ", ".join(manque))
    return [trouves[b] for b in BANDES]


def preparer(chemin_zip):
    """Composite 4 bandes découpé sur la zone (UTM 30N) + NDVI, en GeoTIFF."""
    import numpy as np
    import rasterio
    from rasterio.warp import transform_bounds
    from rasterio.windows import from_bounds

    fichiers = extraire_bandes(chemin_zip)
    with rasterio.open(fichiers[0]) as ref:
        crs = ref.crs                                    # EPSG:32630 pour Tlemcen
        o, s, e, n = transform_bounds("EPSG:4326", crs, *ZONE)
        fenetre = from_bounds(o, s, e, n, ref.transform).round_offsets().round_lengths()
        transform = ref.window_transform(fenetre)
        profil = ref.profile.copy()

    couches = []
    for f in fichiers:
        with rasterio.open(f) as src:
            couches.append(src.read(1, window=fenetre, boundless=True, fill_value=0))
    nombres = np.stack(couches).astype("float32")
    # Réflectance de surface : (valeur - 1000) / 10000 pour les produits récents
    # (version de traitement 04.00 et plus, depuis janvier 2022).
    reflectance = np.clip((nombres - 1000.0) / 10000.0, 0, 1)
    reflectance[:, nombres[0] == 0] = np.nan             # pixels sans donnée

    profil.update(driver="GTiff", dtype="float32", count=4, nodata=np.nan,
                  width=reflectance.shape[2], height=reflectance.shape[1],
                  transform=transform, crs=crs, compress="deflate")
    composite = os.path.join(DOSSIER, "S2_Tlemcen_B2348_10m.tif")
    with rasterio.open(composite, "w", **profil) as dst:
        dst.write(reflectance)
        dst.descriptions = ("bleu B02", "vert B03", "rouge B04", "PIR B08")

    rouge, pir = reflectance[2], reflectance[3]
    with np.errstate(divide="ignore", invalid="ignore"):
        ndvi = (pir - rouge) / (pir + rouge)
    profil.update(count=1)
    sortie_ndvi = os.path.join(DOSSIER, "S2_Tlemcen_NDVI.tif")
    with rasterio.open(sortie_ndvi, "w", **profil) as dst:
        dst.write(ndvi.astype("float32"), 1)
    print("Composite :", composite)
    print("NDVI      :", sortie_ndvi, " moyenne = {:.2f}".format(float(np.nanmean(ndvi))))
    print("Système   :", crs)


if __name__ == "__main__":
    produits = chercher()
    zips = sorted(glob.glob(os.path.join(DOSSIER, "S2*_MSIL2A_*.zip")))
    if "--telecharger" in sys.argv and produits:
        # le moins nuageux de la liste
        meilleur = min(produits, key=lambda p: nuages_du_produit(p) or 100)
        zips = [telecharger(meilleur)]
    if zips:
        preparer(zips[-1])
    else:
        print("Pas encore de produit dans", DOSSIER, ": relancez avec --telecharger,")
        print("ou téléchargez-le depuis le Copernicus Browser et copiez le .zip ici.")
