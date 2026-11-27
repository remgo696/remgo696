"""Genera un DXF: circulo principal con 3 circulos inscritos (D35, D25, D15)
cuyos centros estan a la misma distancia del centro del circulo principal."""
import math

DIAMETROS = [35.0, 25.0, 15.0]   # mm
ANGULOS = [120.0, 0.0, 240.0]    # grados (como en el boceto)
R_CENTROS = 20.0                 # mm, distancia centro principal -> centros
MARGEN = 5.0                     # mm, pared minima entre circulo grande y borde

R_MAIN = R_CENTROS + max(DIAMETROS) / 2 + MARGEN  # 42.5 mm -> D85

def circle(x, y, r, layer):
    return f"0\nCIRCLE\n8\n{layer}\n10\n{x:.4f}\n20\n{y:.4f}\n30\n0.0\n40\n{r:.4f}\n"

ents = circle(0, 0, R_MAIN, "PRINCIPAL")
for d, a in zip(DIAMETROS, ANGULOS):
    t = math.radians(a)
    ents += circle(R_CENTROS * math.cos(t), R_CENTROS * math.sin(t), d / 2, "INSCRITOS")

dxf = ("0\nSECTION\n2\nHEADER\n9\n$INSUNITS\n70\n4\n0\nENDSEC\n"
       "0\nSECTION\n2\nENTITIES\n" + ents + "0\nENDSEC\n0\nEOF\n")
with open("circulos.dxf", "w") as f:
    f.write(dxf)

# comprobaciones
pts = [(R_CENTROS*math.cos(math.radians(a)), R_CENTROS*math.sin(math.radians(a)), d/2)
       for d, a in zip(DIAMETROS, ANGULOS)]
for i in range(3):
    for j in range(i+1, 3):
        (x1,y1,r1),(x2,y2,r2) = pts[i], pts[j]
        print(f"separacion D{2*r1:g}-D{2*r2:g}: {math.dist((x1,y1),(x2,y2))-r1-r2:.2f} mm")
    print(f"pared D{2*pts[i][2]:g}-borde: {R_MAIN-R_CENTROS-pts[i][2]:.2f} mm")
print(f"Circulo principal: D{2*R_MAIN:g} mm")
