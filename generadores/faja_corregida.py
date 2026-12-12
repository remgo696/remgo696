"""Faja transportadora — plano corregido con las medidas tomadas de la foto con cinta métrica (12/12/2026)."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
import plano
from plano import PdfPages, Rectangle, Circle, hoja, dim

OUT = os.path.join(os.path.dirname(__file__), "..", "faja") + "/"
os.makedirs(OUT, exist_ok=True)
E, LUZ, BANDA = 18.0, 122.0, 120.0          # espesor pared (aglomerado), luz entre paredes, ancho de banda
L, EJE = 1000.0, 30.0                       # largo de pared, eje a 30 de cada extremo
ROD = 40.0                                  # rodillo Ø40
TACO, TACO_A = 92.0, 70.0                   # taco de madera del motor: sale 92 de la pared, 70 de ancho
ACOP, ACOP_D = 25.0, 19.0                   # acople flexible
MOT, MOT_D = 65.0, 37.0                     # motorreductor GGM (cuerpo + reductor)
W = 2 * E + LUZ
f = lambda v: f"{v:.2f}".rstrip("0").rstrip(".")
MAD, AGL, BAN, MET, AZ = "#E8D8B5", "#E4E0D5", "#263238", "#90A4AE", "#1565C0"

def lam(ax):
    ax.text(105, 276, "FAJA TRANSPORTADORA — MEDIDAS (mm)", fontsize=10, ha="center", weight="bold")
    ax.text(105, 262, "MATERIAL: AGLOMERADO  —  ESPESOR 18 mm", fontsize=12, ha="center", weight="bold")
    # vista aérea 1:7
    s = 1 / 7; ox, oy = 33, 218
    T = lambda x, y: (ox + x * s, oy + y * s)
    for yy in (0, E + LUZ):
        ax.add_patch(Rectangle(T(0, yy), L * s, E * s, fc=AGL, ec="black", lw=0.8))
    ax.add_patch(Rectangle(T(EJE - ROD / 2, E + 1), (L - 2 * EJE + ROD) * s, BANDA * s, fc=BAN, ec="black", lw=0.6))
    ax.add_patch(Rectangle(T(L - EJE - TACO_A / 2, -TACO), TACO_A * s, TACO * s, fc=MAD, ec="black", lw=0.6))
    dim(ax, T(0, W), T(L, W), f(L), 6); dim(ax, T(0, W), T(EJE, W), f(EJE), 2.5, fs=4.5)
    dim(ax, T(EJE, W), T(L - EJE, W), f(L - 2 * EJE), 2.5, fs=4.5)
    dim(ax, T(L, 0), T(L, W), f(W), 6, vert=True, fs=4.8)
    dim(ax, T(L, -TACO), T(L, 0), f(TACO), 6, vert=True, fs=4.6)
    ax.text(105, 205, "VISTA AÉREA — escala 1:7", fontsize=6.5, ha="center", weight="bold")
    # detalle extremo motriz 1:1.6
    s = 1 / 2.5; ox, oy = 62, 72
    T = lambda x, y: (ox + x * s, oy + y * s)
    xe = 150                                                     # eje del rodillo motriz en el detalle
    for yy in (TACO, TACO + E + LUZ):
        ax.add_patch(Rectangle(T(0, yy), 190 * s, E * s, fc=AGL, ec="black", lw=0.9))
    ax.add_patch(Rectangle(T(0, TACO + E + 1), (xe + ROD / 2) * s, BANDA * s, fc=BAN, ec="black", lw=0.6))
    ax.add_patch(Rectangle(T(xe - ROD / 2, TACO + E + 1), ROD * s, BANDA * s, fc="#455A64", ec="white", lw=0.5, ls="--"))
    ax.add_patch(Rectangle(T(xe - 3, TACO - 5), 6 * s, (W + 10) * s, fc=MET, ec="black", lw=0.6))
    ax.add_patch(Rectangle(T(xe - TACO_A / 2, 0), TACO_A * s, TACO * s, fc=MAD, ec="black", lw=0.8))
    ax.add_patch(Rectangle(T(xe - ACOP_D / 2, TACO - ACOP), ACOP_D * s, ACOP * s, fc="#B0BEC5", ec="black", lw=0.6))
    ax.add_patch(Rectangle(T(xe - MOT_D / 2, TACO - ACOP - MOT), MOT_D * s, MOT * s, fc=AZ, ec="black", lw=0.6))
    # cotas
    dim(ax, T(190, TACO), T(190, TACO + E), f(E), 4, vert=True, fs=4.6)
    dim(ax, T(190, TACO + E), T(190, TACO + E + LUZ), f(LUZ), 4, vert=True, fs=4.8)
    dim(ax, T(190, TACO + E + LUZ), T(190, TACO + W), f(E), 4, vert=True, fs=4.6)
    dim(ax, T(190, TACO), T(190, TACO + W), f(W), 12, vert=True)
    dim(ax, T(0, TACO + E + 1), T(0, TACO + E + 1 + BANDA), f(BANDA), -5, vert=True, fs=4.8)
    dim(ax, T(190, 0), T(190, TACO), f(TACO), 12, vert=True, fs=4.8)
    dim(ax, T(xe - TACO_A / 2, 0), T(xe + TACO_A / 2, 0), f(TACO_A), -5, fs=4.8)
    dim(ax, T(xe - MOT_D / 2, TACO - ACOP - MOT), T(xe + MOT_D / 2, TACO - ACOP - MOT), f"Ø{f(MOT_D)}", 3, fs=4.6)
    dim(ax, T(xe - TACO_A / 2, TACO - ACOP - MOT), T(xe - TACO_A / 2, TACO - ACOP), f(MOT), -4, vert=True, fs=4.6)
    dim(ax, T(xe - TACO_A / 2, TACO - ACOP), T(xe - TACO_A / 2, TACO), f(ACOP), -4, vert=True, fs=4.4)
    dim(ax, T(xe - ROD / 2, TACO + W + 4), T(xe + ROD / 2, TACO + W + 4), f"Ø{f(ROD)}", 3, fs=4.6)
    ax.text(105, 58, "DETALLE A — EXTREMO MOTRIZ (planta) — escala 1:2.5", fontsize=6.5, ha="center", weight="bold")

with PdfPages(OUT + "faja_corregida.pdf") as pdf:
    hoja(pdf, "Faja transportadora:\nvista aérea y motor", "FAJ-02", 1, 1, "1:7 / 1:2.5", 1, lam,
         fecha="12/12/2026", material="Aglomerado\ne = 18 mm")
print("ok", W)
