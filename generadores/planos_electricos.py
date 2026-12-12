"""Planos eléctricos y de conexiones de la planta (PLC S7-1200 1214C AC/DC/RLY).

Basado en: tabla de variables del proyecto (Lab 3), diagrama pictórico, fotos del cableado del tablero
(bornera +24 / GND / S1 S2 S3 y bornera START / STOP) y la distribución del primer piso.
"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
import plano
from plano import PdfPages, Rectangle, hoja
import matplotlib.pyplot as plt

plano.RED = plano.BLUE = plano.GR = "black"; plano.FILL = "white"
OUT = os.path.join(os.path.dirname(__file__), "..", "planos_electricos") + "/"
os.makedirs(OUT, exist_ok=True)
F = "12/12/2026"
C = dict(p24="#C62828", m="#1565C0", ac="#6D4C41", sig="#2E7D32", s5="#EF6C00", s3="#7B1FA2", s12="#AD1457")

def caja(ax, x, y, w, h, t, fs=6, fc="white", lw=1.0, bold=True):
    ax.add_patch(Rectangle((x, y), w, h, fc=fc, ec="black", lw=lw))
    ax.text(x + w / 2, y + h / 2, t, fontsize=fs, ha="center", va="center", weight="bold" if bold else "normal")

def borne(ax, x, y, t, lado="r", fs=4.6):
    ax.plot([x], [y], "o", ms=2.6, mfc="white", mec="black", mew=0.7)
    ax.text(x + (1.3 if lado == "r" else -1.3), y, t, fontsize=fs, ha="left" if lado == "r" else "right", va="center")

def cable(ax, pts, col, lw=0.9, ls="-"):
    xs, ys = zip(*pts); ax.plot(xs, ys, c=col, lw=lw, ls=ls, solid_capstyle="round")

def leyenda(ax, x, y, items):
    for i, (t, c) in enumerate(items):
        ax.plot([x, x + 6], [y - i * 4] * 2, c=c, lw=1.4); ax.text(x + 8, y - i * 4, t, fontsize=5, va="center")

# ---------------------------------------------------------------- hoja 1: alimentación
def h_alim(ax):
    ax.text(105, 276, "PLANO ELÉCTRICO 1 — ALIMENTACIÓN Y POTENCIA", fontsize=10, ha="center", weight="bold")
    # red
    caja(ax, 16, 236, 26, 18, "RED\n220 VAC\n60 Hz", 6.5)
    for i, t in enumerate(["L", "N", "PE"]): borne(ax, 42, 251 - i * 6, t)
    caja(ax, 58, 238, 22, 14, "Q1\nInterruptor\n2P 6 A", 5.5)
    cable(ax, [(42, 251), (58, 248)], C["ac"]); cable(ax, [(42, 245), (58, 242)], C["m"])
    # barra AC
    cable(ax, [(80, 248), (190, 248)], C["ac"], 1.3); cable(ax, [(80, 242), (190, 242)], C["m"], 1.3)
    ax.text(186, 250, "L", fontsize=5); ax.text(186, 244, "N", fontsize=5)
    # PLC
    caja(ax, 92, 196, 40, 32, "PLC SIEMENS S7-1200\nCPU 1214C AC/DC/RLY\n(6ES7 214-1BG31-0XB0)", 5.6)
    borne(ax, 98, 228, "L1", "r"); borne(ax, 108, 228, "N", "r"); borne(ax, 118, 228, "PE", "r")
    cable(ax, [(98, 248), (98, 228)], C["ac"]); cable(ax, [(108, 242), (108, 228)], C["m"])
    borne(ax, 132, 210, "L+  24 VDC (salida sensores, 400 mA)", "r", 4.4); borne(ax, 132, 204, "M", "r", 4.4)
    cable(ax, [(132, 210), (150, 210), (150, 186)], C["p24"]); cable(ax, [(132, 204), (146, 204), (146, 186)], C["m"])
    caja(ax, 138, 172, 28, 14, "BORNERA TABLERO\n+24  |  GND", 5.2)
    ax.text(152, 168, "→ sensores S1–S3, START, STOP", fontsize=4.6, ha="center")
    # fuente 24 V
    caja(ax, 22, 196, 40, 22, "FUENTE CONMUTADA\n220 VAC / 24 VDC\n(entrada X3: +24V / 0V)", 5.5)
    cable(ax, [(30, 248), (30, 218)], C["ac"]); cable(ax, [(40, 242), (40, 218)], C["m"])
    borne(ax, 30, 218, "L", "l"); borne(ax, 40, 218, "N", "r")
    borne(ax, 30, 196, "+24V", "l"); borne(ax, 52, 196, "0V", "r")
    # bus 24 V
    cable(ax, [(30, 196), (30, 160), (180, 160)], C["p24"], 1.3); cable(ax, [(52, 196), (52, 154), (180, 154)], C["m"], 1.3)
    ax.text(182, 160, "+24 V", fontsize=5, va="center"); ax.text(182, 154, "0 V", fontsize=5, va="center")
    # XL4015 -> L298N -> motores
    caja(ax, 22, 118, 34, 20, "XL4015\nreductor DC-DC\n24 V → 12 V", 5.5)
    cable(ax, [(30, 160), (30, 138)], C["p24"]); cable(ax, [(48, 154), (48, 138)], C["m"])
    caja(ax, 22, 76, 34, 26, "L298N\npuente H\nENA/IN1/IN2 (A1)\nENB/IN3/IN4 (A8)", 5.0)
    cable(ax, [(30, 118), (30, 102)], C["s12"]); cable(ax, [(48, 118), (48, 102)], C["m"])
    ax.text(31, 110, "+12V", fontsize=4.5, color=C["s12"]); ax.text(49, 110, "GND", fontsize=4.5, color=C["m"])
    caja(ax, 12, 52, 22, 12, "A1 motorreductor\nfaja GGM KGC-3429", 4.4)
    caja(ax, 40, 52, 22, 12, "A8 motorreductor\nmartillo JGA25-370", 4.4)
    cable(ax, [(26, 76), (23, 64)], C["s12"]); cable(ax, [(52, 76), (51, 64)], C["s12"])
    ax.text(14, 70, "OUT1/OUT2", fontsize=4.2); ax.text(46, 70, "OUT3/OUT4", fontsize=4.2)
    # XL4016 -> PCA9685 -> servos
    caja(ax, 80, 118, 34, 20, "XL4016\nreductor DC-DC\n24 V → 5 V (servos)", 5.5)
    cable(ax, [(88, 160), (88, 138)], C["p24"]); cable(ax, [(106, 154), (106, 138)], C["m"])
    caja(ax, 80, 76, 34, 26, "PCA9685\nV+ = 5 V servos\nVCC = 3V3 lógica\nCH0 – CH7", 5.0)
    cable(ax, [(88, 118), (88, 102)], C["s5"]); cable(ax, [(106, 118), (106, 102)], C["m"])
    ax.text(89, 110, "+5V", fontsize=4.5, color=C["s5"])
    caja(ax, 72, 50, 50, 14, "SERVOS SG90 (8)\nA2–A7, A9 + reserva", 5.0)
    cable(ax, [(97, 76), (97, 64)], C["s5"], 1.0)
    # ESP32
    caja(ax, 138, 100, 40, 30, "ESP32 DevKit V1\n(tablero de control)\nI2C: SDA GPIO21\n         SCL GPIO22", 5.0)
    cable(ax, [(114, 92), (138, 108)], C["sig"]); ax.text(118, 103, "I2C", fontsize=4.6, color=C["sig"])
    cable(ax, [(114, 86), (138, 104)], C["s3"]); ax.text(118, 92, "3V3 / GND", fontsize=4.4, color=C["s3"])
    ax.text(158, 95, "Alimentación ESP32: 5 V del XL4016 (pin VIN)\no USB durante la programación", fontsize=4.4, ha="center")
    cable(ax, [(106, 112), (130, 112), (130, 126), (138, 126)], C["s5"], 0.8, "--")
    leyenda(ax, 140, 76, [("220 VAC (L)", C["ac"]), ("Neutro / 0 V / GND", C["m"]), ("+24 VDC", C["p24"]),
                          ("+12 VDC (motores)", C["s12"]), ("+5 VDC (servos)", C["s5"]), ("Señal / I2C", C["sig"])])
    ax.text(105, 269, "Todas las masas (0 V de la fuente, GND del XL4015/XL4016, L298N, PCA9685 y ESP32) se unen en un punto común.",
            fontsize=4.8, ha="center")

# ---------------------------------------------------------------- hoja 2: conexiones del PLC
def h_io(ax):
    ax.text(105, 276, "PLANO ELÉCTRICO 2 — CONEXIONES DE ENTRADAS Y SALIDAS DEL PLC", fontsize=10, ha="center", weight="bold")
    caja(ax, 82, 70, 46, 190, "", fc="#F5F5F5")
    ax.text(105, 255, "S7-1200\nCPU 1214C\nAC/DC/RLY", fontsize=6.5, ha="center", va="top", weight="bold")
    # entradas
    ent = [("1M", None, "0 V común entradas"), ("I0.0", "START (NA) — pull_arr", None), ("I0.1", "STOP (NC) — pull_stop", None),
           ("I0.2", "S1 capacitivo — s_capa1", None), ("I0.3", "S2 capacitivo — s_capa2", None), ("I0.4", "S3 capacitivo — s_capa3", None),
           ("2M", None, "0 V analógica"), ("AI0", "S5 celda de carga (0–10 V) — %IW64", None)]
    y = 236
    for tag, disp, txt in ent:
        borne(ax, 82, y, tag, "r")
        if disp:
            if "capacitivo" in disp:
                caja(ax, 16, y - 4, 32, 8, disp.split(" — ")[0] + "\nLJC24A3-T-Z/BY PNP", 4.2)
                cable(ax, [(48, y), (82, y)], C["sig"])
                cable(ax, [(16, y + 2), (12, y + 2)], C["p24"]); cable(ax, [(16, y - 2), (10, y - 2)], C["m"])
                ax.text(49, y + 1.2, "negro", fontsize=3.8, color=C["sig"])
            elif "AI0" in tag:
                caja(ax, 16, y - 5, 32, 10, "Transmisor celda\n0–10 V (S5)", 4.4)
                cable(ax, [(48, y), (82, y)], C["sig"])
            else:
                caja(ax, 30, y - 3.5, 18, 7, disp.split(" — ")[0], 4.6)
                cable(ax, [(48, y), (82, y)], C["sig"]); cable(ax, [(30, y), (12, y)], C["p24"])
            ax.text(56, y - 2.6, disp.split(" — ")[-1] if " — " in disp else "", fontsize=3.9)
        else:
            cable(ax, [(82, y), (60, y)], C["m"]); ax.text(58, y, txt, fontsize=4.4, ha="right", va="center")
        y -= 13
    cable(ax, [(12, 240), (12, 120)], C["p24"], 1.3); ax.text(11, 242, "+24 V (L+)", fontsize=4.6, color=C["p24"])
    cable(ax, [(10, 236), (10, 118)], C["m"], 1.3); ax.text(9, 116, "0 V (M)", fontsize=4.6, color=C["m"], ha="left")
    ax.text(16, 132, "Sensor capacitivo: marrón = +24 V, azul = 0 V, negro = señal\n(bornera del tablero: +24 | GND | S1 S2 S3)",
            fontsize=4.3)
    # salidas
    sal = [("1L", "común Q0.0–Q0.3 → 3V3 del ESP32"), ("Q0.0", "motor_faja → L298N IN1 (A1)"), ("Q0.1", "servo_tope1 → ESP32 GPIO32"),
           ("Q0.2", "abre_cierra_tolva → ESP32 GPIO33"), ("Q0.3", "servo_baja_tapa → ESP32 GPIO25"),
           ("2L", "común Q0.4–Q1.1 → 3V3 del ESP32"), ("Q0.4", "abre_tope3 → ESP32 GPIO26"), ("Q0.5", "abre_tope4 → ESP32 GPIO27"),
           ("Q0.6", "tapa_presion → L298N IN3 (A8)"), ("Q0.7", "reserva"), ("Q1.0", "reserva"), ("Q1.1", "reserva")]
    y = 240
    for tag, txt in sal:
        borne(ax, 128, y, tag, "l")
        col = C["s3"] if tag.endswith("L") else (C["sig"] if "reserva" not in txt else "#999")
        cable(ax, [(128, y), (146, y)], col)
        ax.text(147, y, txt, fontsize=4.4, va="center", color="black" if "reserva" not in txt else "#777")
        y -= 13.5
    caja(ax, 150, 74, 44, 16, "ESP32: entradas con resistencia\npull-down de 10 kΩ a GND;\nmueve los servos por el PCA9685", 4.4)
    ax.text(16, 96, "Notas:", fontsize=5.4, weight="bold")
    notas = ["• Las salidas del 1214C son relés (contacto seco): no generan PWM. El PLC da la orden y el ESP32 posiciona los servos.",
             "• Los comunes 1L y 2L llevan 3V3 del ESP32, así las señales que llegan al ESP32 y al L298N no superan 3.3 V.",
             "• STOP es un pulsador NC: en reposo I0.1 = 1 y se programa como contacto NA (ver Network 1).",
             "• La celda de carga necesita un transmisor 0–10 V; la AI0 del 1214C solo acepta tensión (0–10 V = 0–27648)."]
    for i, t in enumerate(notas): ax.text(16, 90 - i * 5, t, fontsize=4.5)
    leyenda(ax, 150, 64, [("+24 VDC", C["p24"]), ("0 V", C["m"]), ("Señal", C["sig"]), ("3V3 común salidas", C["s3"])])

with PdfPages(OUT + "planos_electricos.pdf") as pdf:
    hoja(pdf, "Plano eléctrico 1:\nalimentación", "ELE-01", 1, 2, "s/e", 1, h_alim, fecha=F, material="—")
    hoja(pdf, "Plano eléctrico 2:\nconexiones del PLC", "ELE-02", 2, 2, "s/e", 1, h_io, fecha=F, material="—")
print("ok")
