# -*- coding: utf-8 -*-
"""SIG ENIV · TP « Étude hydrologique du bassin versant de Remchi » · Enseignant : BOUHAFSI SIDDIQ

Refait en Python 3 (environnement conda « eniv ») toute l'étude, étape par étape, et sert de CORRIGÉ :
  1. MNT : comblement des cuvettes, directions D8, accumulation des flux
  2. Bassin versant : exutoire recalé, délimitation, polygone
  3. Paramètres géométriques : surface, périmètre, Gravelius, rectangle équivalent
  4. Relief : courbe hypsométrique, H5/H50/H95, indice de pente global, dénivelée spécifique
  5. Réseau : seuil 1 km², ordre de Strahler, densité de drainage, thalweg principal, temps de concentration
  6. Pluies et crues : Gumbel, pluie de courte durée (Body), débits de pointe (rationnelle, Mallet-Gauthier),
     hydrogramme de crue de Sokolovsky

Données : TP_Remchi.zip décompressé dans C:\\ENIV (on obtient C:\\ENIV\\TP\\Remchi).
Variable d'environnement ENIV_TP pour un autre dossier. Dépendances : numpy, rasterio, shapely, geopandas, matplotlib.
Le MNT est RÉEL (Copernicus GLO-30) ; la série de pluies est FICTIVE.
"""
import os, csv, heapq, math
import numpy as np
import rasterio
from rasterio import features
from shapely.geometry import shape, mapping
from shapely.ops import unary_union
import geopandas as gpd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

DOSSIER = os.environ.get("ENIV_TP", r"C:\ENIV\TP")
R = os.path.join(DOSSIER, "Remchi")
SORTIES = os.path.join(DOSSIER, "Sorties", "Remchi")
os.makedirs(SORTIES, exist_ok=True)
SEUIL_KM2 = 1.0          # surface drainée minimale pour qu'une cellule soit un cours d'eau
EXUTOIRE = (641145.0, 3881655.0)
C_RUISS = 0.34           # coefficient de ruissellement pondéré (étape 6.4)
B_CLIM = 0.37            # exposant climatique (formule de Body) : à prendre dans les cartes ANRH
K_MG = 2.0               # coefficient de Mallet-Gauthier (0,5 à 6 ; 2 en zone semi-aride)
GAMMA = 2.5              # coefficient de forme de l'hydrogramme de Sokolovsky (2 à 4)
rapport = []


def note(etape, nom, valeur, unite=""):
    rapport.append([etape, nom, valeur, unite])
    print(f"  {nom:<45} {valeur} {unite}")


def ecrire(nom, tableau, dtype="float32", nodata=None):
    p = prof.copy(); p.update(dtype=dtype, nodata=nodata, compress="lzw", count=1)
    with rasterio.open(os.path.join(SORTIES, nom), "w", **p) as d:
        d.write(tableau.astype(dtype), 1)


# ---------------------------------------------------------------- 1. MNT
print("1. Prétraitement du MNT")
with rasterio.open(os.path.join(R, "MNT", "MNT_Remchi_30m.tif")) as s:
    mnt = s.read(1).astype("float64"); prof = s.profile; T = s.transform
nl, nc = mnt.shape
cell = T.a
# Voisins D8 dans l'ordre des codes ESRI : E, SE, S, SO, O, NO, N, NE
DR = np.array([0, 1, 1, 1, 0, -1, -1, -1]); DC = np.array([1, 1, 0, -1, -1, -1, 0, 1])
CODES = np.array([1, 2, 4, 8, 16, 32, 64, 128]); DIST = np.array([1, 1.4142, 1, 1.4142, 1, 1.4142, 1, 1.4142]) * cell

# 1.1 Comblement des cuvettes (Fill) : « priority-flood » avec une petite pente epsilon
rempli = mnt.copy(); vu = np.zeros_like(mnt, bool); tas = []
for r in range(nl):
    for c in (0, nc - 1):
        heapq.heappush(tas, (rempli[r, c], r, c)); vu[r, c] = True
for c in range(1, nc - 1):
    for r in (0, nl - 1):
        heapq.heappush(tas, (rempli[r, c], r, c)); vu[r, c] = True
EPS = 1e-4
while tas:
    z, r, c = heapq.heappop(tas)
    for k in range(8):
        rr, cc = r + DR[k], c + DC[k]
        if 0 <= rr < nl and 0 <= cc < nc and not vu[rr, cc]:
            vu[rr, cc] = True
            rempli[rr, cc] = max(rempli[rr, cc], z + EPS)
            heapq.heappush(tas, (rempli[rr, cc], rr, cc))
note("1", "Volume des cuvettes comblées", round(float((rempli - mnt).sum() * cell * cell / 1e6), 3), "hm³")
ecrire("01_mnt_rempli.tif", rempli)

# 1.2 Directions des écoulements D8 (plus forte pente vers l'un des 8 voisins)
pad = np.pad(rempli, 1, constant_values=-1e9)
pentes = np.stack([(rempli - pad[1 + DR[k]:1 + DR[k] + nl, 1 + DC[k]:1 + DC[k] + nc]) / DIST[k] for k in range(8)])
kmax = pentes.argmax(0)
direction = CODES[kmax]
direction[0, :] = direction[-1, :] = direction[:, 0] = direction[:, -1] = 0     # bords : sortie du MNT
ecrire("02_direction_d8.tif", direction, "uint8", 0)

# 1.3 Accumulation des flux (nombre de cellules amont), de l'amont vers l'aval
ordre = np.argsort(-rempli, axis=None)
aval = np.full(nl * nc, -1)
rr, cc = np.divmod(np.arange(nl * nc), nc)
ok = direction.ravel() > 0
aval[ok] = (rr[ok] + DR[kmax.ravel()[ok]]) * nc + cc[ok] + DC[kmax.ravel()[ok]]
acc = np.ones(nl * nc)
for i in ordre:
    j = aval[i]
    if j >= 0:
        acc[j] += acc[i]
acc2 = acc.reshape(nl, nc)
ecrire("03_accumulation.tif", acc2)
note("1", "Accumulation maximale du MNT", round(float(acc.max() * cell * cell / 1e6), 1), "km²")

# ---------------------------------------------------------------- 2. Bassin versant
print("2. Délimitation du bassin versant")
c0 = int((EXUTOIRE[0] - T.c) / cell); r0 = int((EXUTOIRE[1] - T.f) / T.e)
f = acc2[r0 - 3:r0 + 4, c0 - 3:c0 + 4]                        # Snap Pour Point : 3 cellules = 90 m
dr, dc = np.unravel_index(f.argmax(), f.shape); r0 += dr - 3; c0 += dc - 3
ex = r0 * nc + c0
note("2", "Exutoire recalé X", round(T.c + (c0 + .5) * cell), "m")
note("2", "Exutoire recalé Y", round(T.f + (r0 + .5) * T.e), "m")
bv = np.zeros(nl * nc, bool); bv[ex] = True
for i in ordre[::-1]:                                          # de l'aval vers l'amont
    if aval[i] >= 0 and bv[aval[i]]:
        bv[i] = True
bv2 = bv.reshape(nl, nc)
ecrire("04_bassin_versant.tif", bv2, "uint8", 0)
poly = unary_union([shape(g) for g, v in features.shapes(bv2.astype("uint8"), mask=bv2, transform=T) if v == 1])
lisse = poly.simplify(cell / 2)                                # comme « Simplifier les polygones » d'ArcGIS
gpd.GeoDataFrame({"NOM": ["BV Remchi"]}, geometry=[lisse], crs=prof["crs"]).to_file(os.path.join(SORTIES, "bv_remchi.shp"))

# ---------------------------------------------------------------- 3. Géométrie
print("3. Paramètres géométriques")
A = bv.sum() * cell * cell / 1e6
P = lisse.length / 1000
Kc = 0.28 * P / math.sqrt(A)
L = Kc * math.sqrt(A) / 1.12 * (1 + math.sqrt(max(0, 1 - (1.12 / Kc) ** 2)))
l = P / 2 - L
note("3", "Surface A", round(A, 2), "km²"); note("3", "Périmètre P", round(P, 2), "km")
note("3", "Indice de compacité de Gravelius Kc", round(Kc, 2))
note("3", "Longueur du rectangle équivalent L", round(L, 2), "km"); note("3", "Largeur du rectangle équivalent l", round(l, 2), "km")

# ---------------------------------------------------------------- 4. Relief
print("4. Relief et courbe hypsométrique")
z = mnt[bv2]
Hmin, Hmax, Hmoy = z.min(), z.max(), z.mean()
H5, H50, H95 = np.percentile(z, [95, 50, 5])                   # H5 = altitude dépassée par 5 % de la surface
Ig = (H5 - H95) / L                                            # m/km
Ds = Ig * math.sqrt(A)
for n, v in [("Altitude minimale", Hmin), ("Altitude maximale", Hmax), ("Altitude moyenne", Hmoy),
             ("H5", H5), ("H50 (médiane)", H50), ("H95", H95)]:
    note("4", n, round(float(v)), "m")
note("4", "Indice de pente global Ig", round(Ig, 1), "m/km")
classe_ig = next(c for s, c in [(2, "R1 très faible"), (5, "R2 faible"), (10, "R3 assez faible"), (20, "R4 modéré"),
                                (50, "R5 assez fort"), (100, "R6 fort"), (1e9, "R7 très fort")] if Ig < s)
classe_ds = next(c for s, c in [(10, "D1 très faible"), (25, "D2 faible"), (50, "D3 assez faible"), (100, "D4 modérée"),
                                (250, "D5 assez forte"), (500, "D6 forte"), (1e9, "D7 très forte")] if Ds < s)
note("4", "Classe de relief ORSTOM (Ig)", classe_ig)
note("4", "Dénivelée spécifique Ds", round(Ds), "m"); note("4", "Classe de relief ORSTOM (Ds)", classe_ds)
pente = np.degrees(np.arctan(np.hypot(*np.gradient(mnt, cell))))
note("4", "Pente moyenne du bassin", round(float(pente[bv2].mean()), 1), "°")
classes = np.arange(math.floor(Hmin / 50) * 50, Hmax + 50, 50)
with open(os.path.join(SORTIES, "hypsometrie.csv"), "w", newline="", encoding="utf-8") as fh:
    w = csv.writer(fh, delimiter=";"); w.writerow(["CLASSE_M", "SURFACE_KM2", "CUMUL_AU_DESSUS_PCT"])
    for a, b in zip(classes[:-1], classes[1:]):
        w.writerow([f"{a:.0f}-{b:.0f}", round(((z >= a) & (z < b)).sum() * cell * cell / 1e6, 2),
                    round(100 * (z >= a).mean(), 1)])
zs = np.sort(z)[::-1]
plt.figure(figsize=(6, 4.5)); plt.plot(np.linspace(0, 100, zs.size), zs, "b")
for h, n in [(H5, "H5"), (H50, "H50"), (H95, "H95")]:
    plt.axhline(h, ls=":", c="grey"); plt.text(101, h, n, va="center")
plt.xlabel("Surface au-dessus de l'altitude (%)"); plt.ylabel("Altitude (m)"); plt.grid(alpha=.3)
plt.title("Courbe hypsométrique · BV de Remchi"); plt.tight_layout(); plt.savefig(os.path.join(SORTIES, "courbe_hypsometrique.png"), dpi=150)

# ---------------------------------------------------------------- 5. Réseau
print("5. Réseau hydrographique et temps de concentration")
seuil = SEUIL_KM2 * 1e6 / (cell * cell)
reseau = (acc >= seuil) & bv
strahler = np.zeros(nl * nc, int); mx = np.zeros(nl * nc, int); nb = np.zeros(nl * nc, int)
for i in ordre:
    if not reseau[i]:
        continue
    strahler[i] = 1 if mx[i] == 0 else mx[i] + (1 if nb[i] >= 2 else 0)
    j = aval[i]
    if j >= 0 and reseau[j]:
        if strahler[i] > mx[j]:
            mx[j], nb[j] = strahler[i], 1
        elif strahler[i] == mx[j]:
            nb[j] += 1
ecrire("05_strahler.tif", strahler.reshape(nl, nc), "uint8", 0)
pas = DIST[kmax.ravel()]
Lt = pas[reseau].sum() / 1000
note("5", "Seuil de réseau", SEUIL_KM2, "km²")
note("5", "Longueur totale du réseau Lt", round(Lt, 1), "km")
note("5", "Densité de drainage Dd = Lt / A", round(Lt / A, 2), "km/km²")
omax = strahler.max(); N = {}
for k in range(1, omax + 1):
    fin = reseau & (strahler == k) & ((aval < 0) | (strahler[np.maximum(aval, 0)] != k) | (np.arange(nl * nc) == ex))
    N[k] = int(fin.sum()); note("5", f"Nombre de tronçons d'ordre {k}", N[k])
rc = [N[k] / N[k + 1] for k in range(1, omax) if N[k + 1]]
note("5", "Ordre maximal (Strahler)", omax); note("5", "Rapport de confluence moyen Rc", round(float(np.mean(rc)), 2))
# Thalweg principal = plus long chemin d'écoulement jusqu'à l'exutoire
dist = np.zeros(nl * nc)
for i in ordre[::-1]:
    if bv[i] and i != ex:
        dist[i] = dist[aval[i]] + pas[i]
i = int(np.argmax(np.where(bv, dist, -1))); Lp = dist[i] / 1000
profil = []
while True:
    profil.append((dist[i] / 1000, mnt.ravel()[i]))
    if i == ex:
        break
    i = aval[i]
dz = profil[0][1] - profil[-1][1]
Ip = dz / (Lp * 1000)
note("5", "Longueur du thalweg principal Lp", round(Lp, 2), "km")
note("5", "Dénivelée du thalweg", round(float(dz)), "m"); note("5", "Pente moyenne du thalweg Ip", round(Ip * 100, 2), "%")
d_, h_ = zip(*profil)
plt.figure(figsize=(7, 3.8)); plt.plot(Lp - np.array(d_), h_, "b"); plt.xlabel("Distance depuis la source (km)")
plt.ylabel("Altitude (m)"); plt.title("Profil en long du thalweg principal"); plt.grid(alpha=.3); plt.tight_layout()
plt.savefig(os.path.join(SORTIES, "profil_en_long.png"), dpi=150)
tc_g = (4 * math.sqrt(A) + 1.5 * Lp) / (0.8 * math.sqrt(Hmoy - Hmin))
tc_k = 0.01947 * (Lp * 1000) ** 0.77 * Ip ** -0.385 / 60
tc_p = 0.108 * (A * Lp) ** (1 / 3) / math.sqrt(Ip)
note("5", "tc Giandotti", round(tc_g, 2), "h"); note("5", "tc Kirpich", round(tc_k, 2), "h"); note("5", "tc Passini", round(tc_p, 2), "h")
tc = tc_g
note("5", "tc retenu (Giandotti)", round(tc, 2), "h"); note("5", "Vitesse moyenne de ruissellement Lp/tc", round(Lp / tc, 2), "km/h")

# ---------------------------------------------------------------- 6. Pluies et crues
print("6. Pluies et débits de crue")
with open(os.path.join(R, "Tables", "pluies_max_journalieres_remchi.csv"), encoding="utf-8") as fh:
    lignes = list(csv.DictReader(fh, delimiter=";"))
pj = np.array([float(x["PJMAX_MM"]) for x in lignes]); pa = np.array([float(x["P_ANNUELLE_MM"]) for x in lignes])
m, s = pj.mean(), pj.std(ddof=1)
a_g = 0.78 * s; x0 = m - 0.577 * a_g                            # Gumbel, méthode des moments
note("6", "Pj max moyenne", round(m, 1), "mm"); note("6", "Écart-type", round(s, 1), "mm")
note("6", "Cv", round(s / m, 2)); note("6", "Gradex alpha (Gumbel)", round(a_g, 2), "mm"); note("6", "Paramètre de position x0", round(x0, 2), "mm")
note("6", "Pluie annuelle moyenne", round(pa.mean()), "mm")
res = []
for Tr in (10, 20, 50, 100):
    y = -math.log(-math.log(1 - 1 / Tr))
    Pj = x0 + a_g * y
    Ptc = Pj * (tc / 24) ** B_CLIM                               # formule de Body (ANRH)
    it = Ptc / tc
    Qrat = C_RUISS * it * A / 3.6
    Qmg = 2 * K_MG * math.log10(1 + 20 * pa.mean() / 1000) * A / math.sqrt(Lp) * math.sqrt(max(0, 1 + 4 * math.log10(Tr) - math.log10(A)))
    res.append([Tr, round(y, 3), round(Pj, 1), round(Ptc, 1), round(it, 2), round(Qrat, 1), round(Qmg, 1)])
    note("6", f"T = {Tr} ans : Pj / Ptc / i", f"{Pj:.1f} mm / {Ptc:.1f} mm / {it:.2f} mm/h")
    note("6", f"T = {Tr} ans : Q rationnelle / Mallet-Gauthier", f"{Qrat:.1f} / {Qmg:.1f}", "m³/s")
with open(os.path.join(SORTIES, "debits_de_crue.csv"), "w", newline="", encoding="utf-8") as fh:
    w = csv.writer(fh, delimiter=";"); w.writerow(["T_ANS", "VARIABLE_GUMBEL", "PJ_MM", "PTC_MM", "I_MM_H", "Q_RATIONNELLE_M3S", "Q_MALLET_GAUTHIER_M3S"]); w.writerows(res)
# Ajustement graphique de Gumbel
xs = np.sort(pj); F = (np.arange(1, xs.size + 1) - 0.5) / xs.size; yv = -np.log(-np.log(F))
plt.figure(figsize=(6, 4.5)); plt.plot(yv, xs, "o", label="Pj max observées (Hazen)")
yy = np.linspace(-1.6, 5, 50); plt.plot(yy, x0 + a_g * yy, "r", label="Droite de Gumbel")
for Tr in (10, 50, 100):
    y = -math.log(-math.log(1 - 1 / Tr)); plt.axvline(y, ls=":", c="grey"); plt.text(y, xs.min(), f"{Tr} ans", rotation=90)
plt.xlabel("Variable réduite de Gumbel u"); plt.ylabel("Pj max (mm)"); plt.legend(); plt.grid(alpha=.3)
plt.title("Ajustement de Gumbel · série fictive 1981-2024"); plt.tight_layout(); plt.savefig(os.path.join(SORTIES, "gumbel.png"), dpi=150)
# Hydrogramme de Sokolovsky pour la crue centennale
Qmax = res[-1][5]; tm = tc; td = GAMMA * tm
t = np.linspace(0, tm + td, 200)
Q = np.where(t <= tm, Qmax * (t / tm) ** 2, Qmax * ((tm + td - t) / td) ** 3)
V = np.trapezoid(Q, t * 3600) if hasattr(np, "trapezoid") else np.trapz(Q, t * 3600)
note("6", "Hydrogramme T=100 : temps de montée / base", f"{tm:.2f} h / {tm + td:.2f} h")
note("6", "Volume de la crue centennale", round(V / 1e6, 2), "hm³")
plt.figure(figsize=(6.5, 4)); plt.plot(t, Q, "b"); plt.fill_between(t, Q, alpha=.15)
plt.xlabel("Temps (h)"); plt.ylabel("Débit (m³/s)"); plt.title("Hydrogramme de crue centennale (Sokolovsky)")
plt.grid(alpha=.3); plt.tight_layout(); plt.savefig(os.path.join(SORTIES, "hydrogramme_T100.png"), dpi=150)

# Carte de synthèse
fig, ax = plt.subplots(figsize=(7, 8))
ext = [T.c, T.c + nc * cell, T.f + nl * T.e, T.f]
ax.imshow(np.where(bv2, mnt, np.nan), cmap="terrain", extent=ext, vmin=Hmin, vmax=Hmax)
ax.imshow(np.where(~bv2, mnt, np.nan), cmap="Greys", extent=ext, alpha=.35)
so = strahler.reshape(nl, nc)
for k in range(1, omax + 1):
    ax.imshow(np.where(so == k, 1, np.nan), cmap=matplotlib.colors.ListedColormap(["#1f4e9c"]), extent=ext, alpha=min(1, .35 + .2 * k))
ax.plot(*EXUTOIRE, "rv", ms=10, label="Exutoire"); ax.plot(643110, 3881020, "k*", ms=14, label="Remchi")
ax.set_xlim(lisse.bounds[0] - 1500, lisse.bounds[2] + 1500); ax.set_ylim(lisse.bounds[1] - 1500, lisse.bounds[3] + 1500)
ax.legend(loc="lower left"); ax.set_title(f"Bassin versant de Remchi · A = {A:.1f} km², Strahler {omax}")
plt.tight_layout(); plt.savefig(os.path.join(SORTIES, "carte_bassin_remchi.png"), dpi=150)

with open(os.path.join(SORTIES, "rapport_bassin_remchi.csv"), "w", newline="", encoding="utf-8") as fh:
    w = csv.writer(fh, delimiter=";"); w.writerow(["ETAPE", "PARAMETRE", "VALEUR", "UNITE"]); w.writerows(rapport)
print("Terminé. Résultats dans", SORTIES)
