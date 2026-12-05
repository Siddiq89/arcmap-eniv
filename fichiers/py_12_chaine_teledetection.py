# -*- coding: utf-8 -*-
"""SIG ENIV · Niveau « Chaîne complète de télédétection (type GeoImage Manager) » · Enseignant : BOUHAFSI SIDDIQ

Refait avec des outils GRATUITS (Python 3, environnement conda « eniv ») la chaîne de travail
d'une plateforme intégrée de télédétection :
  A. analyse spectrale : 11 indices sur l'image Sentinel-2 fictive de 2024
  B. radar Sentinel-1 : décibels, filtre de Lee, seuillage, surface inondée
  C. série temporelle 2019-2025 : tendance (pente), anomalie, gain / perte de végétation
  D. automatisation : un rapport CSV et une figure produits sans clic

Données FICTIVES : TP_Teledetection.zip et TP_GeoImage.zip décompressés dans C:\\ENIV
(variable d'environnement ENIV_TP pour un autre dossier). Dépendances : numpy, scipy, rasterio, matplotlib.
"""
import os, csv
import numpy as np
import rasterio
from scipy import ndimage
import matplotlib
import matplotlib.pyplot as plt

DOSSIER = os.environ.get("ENIV_TP", r"C:\ENIV\TP")
TD = os.path.join(DOSSIER, "Teledetection")
GI = os.path.join(DOSSIER, "GeoImage")
SORTIES = os.path.join(DOSSIER, "Sorties", "GeoImage")
os.makedirs(SORTIES, exist_ok=True)
rapport = []                                             # lignes du rapport final


def nd(a, b):
    """Différence normalisée (a - b) / (a + b) sans division par zéro."""
    with np.errstate(divide="ignore", invalid="ignore"):
        return np.where(a + b == 0, 0, (a - b) / (a + b)).astype("float32")


def ecrire(nom, tableau, profil, noms=None, dtype="float32"):
    t = tableau[None] if tableau.ndim == 2 else tableau
    p = profil.copy(); p.update(count=t.shape[0], dtype=dtype, nodata=None,
                                predictor=3 if dtype == "float32" else 2)
    with rasterio.open(os.path.join(SORTIES, nom), "w", **p) as d:
        d.write(t.astype(dtype))
        for i, n in enumerate(noms or []):
            d.set_band_description(i + 1, n)


# ======================================================== A. INDICES SPECTRAUX
with rasterio.open(os.path.join(TD, "S2_2024-06-15_Tamda.tif")) as s:
    B2, B3, B4, B8, B11, B12 = s.read().astype("float32") / 10000
    profil = s.profile
    ha = s.res[0] * s.res[1] / 10000                     # 0,04 ha par pixel de 20 m

L = 0.5
INDICES = {
    "NDVI":  nd(B8, B4),                                  # végétation
    "GNDVI": nd(B8, B3),                                  # chlorophylle (vert au lieu du rouge)
    "SAVI":  (1 + L) * (B8 - B4) / (B8 + B4 + L),         # végétation clairsemée
    "MSAVI": (2 * B8 + 1 - np.sqrt((2 * B8 + 1) ** 2 - 8 * (B8 - B4))) / 2,
    "EVI":   2.5 * (B8 - B4) / (B8 + 6 * B4 - 7.5 * B2 + 1),
    "NDWI":  nd(B3, B8),                                  # eau libre (McFeeters)
    "MNDWI": nd(B3, B11),                                 # eau, bâti mieux rejeté (Xu) ; = NDSI pour la neige
    "NDMI":  nd(B8, B11),                                 # humidité de la végétation
    "NDBI":  nd(B11, B8),                                 # bâti et sols nus
    "BSI":   nd(B11 + B4, B8 + B2),                       # sols nus
    "NBR":   nd(B8, B12),                                 # zones brûlées
}
print("A. Indices spectraux (image fictive du 15/06/2024)")
for n, v in INDICES.items():
    v = np.asarray(v, "float32"); INDICES[n] = v
    print(f"   {n:6s} min {v.min():6.2f}  moyenne {v.mean():6.2f}  max {v.max():6.2f}")
    rapport.append(["A", n + " moyen", round(float(v.mean()), 3)])
ecrire("indices_2024.tif", np.stack(list(INDICES.values())), profil, list(INDICES))
eau_optique = INDICES["MNDWI"] > 0.2
rapport.append(["A", "Eau MNDWI > 0,2 (ha)", round(eau_optique.sum() * ha, 1)])


# ======================================================== B. RADAR SENTINEL-1
def lire_db(nom):
    with rasterio.open(os.path.join(GI, "Radar", nom)) as s:
        vv, vh = s.read()
    return vv, vh


def lee(img, taille=7, enl=4):
    """Filtre de Lee sur l'intensité linéaire. enl = nombre équivalent de vues (4 pour ces images)."""
    m = ndimage.uniform_filter(img, taille)                       # moyenne locale
    var = np.maximum(ndimage.uniform_filter(img * img, taille) - m * m, 0)
    cu2 = 1.0 / enl                                               # variation due au seul chatoiement
    ci2 = var / np.maximum(m * m, 1e-12)                          # variation observée
    k = np.clip(1 - cu2 / np.maximum(ci2, 1e-12), 0, 1)          # 0 = zone homogène, 1 = contour
    return m + k * (img - m)


vv_sec, _ = lire_db("S1_2025-01-08_sec.tif")
vv_crue, vh_crue = lire_db("S1_2025-01-20_crue.tif")
db = lambda x: 10 * np.log10(np.maximum(x, 1e-6))
sec_f, crue_f = db(lee(vv_sec)), db(lee(vv_crue))
SEUIL = -18.0                                            # dB : en dessous = eau calme
eau_sec, eau_crue = sec_f < SEUIL, crue_f < SEUIL
inonde = eau_crue & ~eau_sec                             # eau nouvelle = surface inondée
inonde = ndimage.binary_opening(inonde, iterations=1)   # retire les pixels isolés
print(f"\nB. Radar : eau permanente {eau_sec.sum() * ha:.1f} ha, surface inondée {inonde.sum() * ha:.1f} ha")
rapport += [["B", "Eau permanente (ha)", round(eau_sec.sum() * ha, 1)],
            ["B", "Surface inondée le 20/01/2025 (ha)", round(inonde.sum() * ha, 1)]]
ecrire("crue_2025-01-20.tif", inonde.astype("uint8") + eau_sec.astype("uint8") * 2, profil,
       ["0 sec, 1 inonde, 2 eau permanente"], "uint8")


# ======================================================== C. SÉRIE TEMPORELLE
with rasterio.open(os.path.join(GI, "Series", "NDVI_ete_2019-2025.tif")) as s:
    serie = s.read().astype("float32")                  # (7, lignes, colonnes)
ans = np.arange(2019, 2026)
n = len(ans)
# Pente de la droite des moindres carrés, pixel par pixel (unité : NDVI par an)
x = ans - ans.mean()
pente = np.tensordot(x, serie - serie.mean(0), axes=1) / (x ** 2).sum()
# Anomalie 2025 : écart à la moyenne 2019-2024 en nombre d'écarts-types (score z)
ref = serie[:-1]
z = (serie[-1] - ref.mean(0)) / np.maximum(ref.std(0), 0.01)
# Avant / après : NDVI 2025 - NDVI 2019
diff = serie[-1] - serie[0]
gain, perte = diff > 0.15, diff < -0.15
print(f"\nC. Série 2019-2025 : gain {gain.sum() * ha:.1f} ha, perte {perte.sum() * ha:.1f} ha, "
      f"tendance > +0,02/an {(pente > 0.02).sum() * ha:.1f} ha, < -0,02/an {(pente < -0.02).sum() * ha:.1f} ha, "
      f"anomalies 2025 (z < -3) {(z < -3).sum() * ha:.1f} ha")
moy = serie.reshape(n, -1).mean(1)
for a, m in zip(ans, moy):
    rapport.append(["C", f"NDVI moyen {a}", round(float(m), 3)])
rapport += [["C", "Gain NDVI > 0,15 (ha)", round(gain.sum() * ha, 1)],
            ["C", "Perte NDVI < -0,15 (ha)", round(perte.sum() * ha, 1)],
            ["C", "Anomalie 2025 z < -3 (ha)", round((z < -3).sum() * ha, 1)]]
ecrire("tendance_anomalie_2019-2025.tif", np.stack([pente, z, diff]), profil,
       ["pente_NDVI_par_an", "anomalie_z_2025", "difference_2025_2019"])


# ======================================================== D. AUTOMATISATION
with open(os.path.join(SORTIES, "rapport_chaine.csv"), "w", newline="", encoding="utf-8-sig") as f:
    w = csv.writer(f, delimiter=";")
    w.writerow(["Partie", "Mesure", "Valeur"]); w.writerows(rapport)

fig, ax = plt.subplots(2, 3, figsize=(17, 10))
ax[0, 0].imshow(INDICES["NDVI"], cmap="RdYlGn", vmin=-0.2, vmax=0.8); ax[0, 0].set_title("A. NDVI 2024")
ax[0, 1].imshow(INDICES["MNDWI"], cmap="Blues", vmin=-0.6, vmax=0.6); ax[0, 1].set_title("A. MNDWI 2024")
ax[0, 2].imshow(crue_f, cmap="gray", vmin=-25, vmax=0); ax[0, 2].contour(inonde, [0.5], colors="cyan", linewidths=.6)
ax[0, 2].set_title("B. VV filtré (dB) et surface inondée")
im = ax[1, 0].imshow(pente, cmap="RdBu", vmin=-0.05, vmax=0.05); ax[1, 0].set_title("C. Tendance NDVI / an")
fig.colorbar(im, ax=ax[1, 0], shrink=.7)
im = ax[1, 1].imshow(z, cmap="RdBu", vmin=-6, vmax=6); ax[1, 1].set_title("C. Anomalie 2025 (score z)")
fig.colorbar(im, ax=ax[1, 1], shrink=.7)
ax[1, 2].plot(ans, moy, "o-", color="green"); ax[1, 2].set_title("C. NDVI moyen de la zone")
ax[1, 2].set_xlabel("Année"); ax[1, 2].grid(alpha=.3)
for a_ in ax.flat[:5]:
    a_.set_xticks([]); a_.set_yticks([])
plt.tight_layout(); plt.savefig(os.path.join(SORTIES, "chaine_teledetection.png"), dpi=110)
print("\nD. Rapport :", os.path.join(SORTIES, "rapport_chaine.csv"))
if matplotlib.get_backend().lower() != "agg":
    plt.show()
