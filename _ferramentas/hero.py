"""
Hero em pixel art da 2Rivr.

Duas ondas-rio a curvar no mesmo sentido do logotipo (uma azul a frente,
uma roxa atras) que convergem num so caudal, e os dois fundadores em
silhueta no promontorio, a observar.

Saida: SVG com <rect> por corrida de pixeis.
"""
import math

GW, GH = 84, 60
PX = 8

AZUL = ["#0a2f7a", "#1657b8", "#2f80ed", "#4da3ff", "#9ad2ff", "#dceeff", "#ffffff"]
ROXO = ["#2b2270", "#4f42ad", "#6b5bd6", "#8f7dff", "#b3a9ff", "#ddd8ff", "#ffffff"]

grid = [[None] * GW for _ in range(GH)]


def por(x, y, cor, sobrepor=True):
    x, y = int(round(x)), int(round(y))
    if 0 <= x < GW and 0 <= y < GH:
        if sobrepor or grid[y][x] is None:
            grid[y][x] = cor


def onda(cx, cy, r0, decaimento, a0_graus, varrimento, esp0, esp1, rampa):
    """Espiral grossa: o exterior e claro (crista) e o interior escuro,
    replicando as camadas da onda do logotipo."""
    a0 = math.radians(a0_graus)
    a1 = math.radians(a0_graus + varrimento)
    passos = 900
    for i in range(passos):
        t = i / (passos - 1)
        ang = a0 + (a1 - a0) * t
        r = r0 * math.exp(-decaimento * (ang - a0))
        esp = esp0 + (esp1 - esp0) * t

        dx, dy = math.cos(ang), math.sin(ang)
        px, py = cx + dx * r, cy + dy * r

        n = max(2, int(esp * 3))
        for j in range(n + 1):
            f = j / n                      # 0 interior -> 1 exterior
            off = (f - 0.5) * esp
            idx = int(f * (len(rampa) - 1))
            por(px + dx * off, py + dy * off, rampa[idx])


def salpicos(pontos, rampa):
    for (x, y, c) in pontos:
        por(x, y, rampa[c])


# --------------------------------------------------------- sprites

# Silhueta humana de costas. So o corpo (D); a luz de contorno e o braco
# sao acrescentados a seguir, por codigo.
CORPO = [
    "..DD..",
    ".DDDD.",
    ".DDDD.",
    "..DD..",
    ".DDDD.",
    "DDDDDD",
    "DDDDDD",
    ".DDDD.",
    ".DDDD.",
    ".DDDD.",
    ".D..D.",
    ".D..D.",
    ".D..D.",
]


def figura(x0, y0, corpo_cor, rim_cor, lado, escala=2, braco=False):
    """Desenha a silhueta e ilumina a aresta virada para a onda.
    lado = +1 ilumina a direita, -1 ilumina a esquerda."""
    # 1. corpo
    for dy, linha in enumerate(CORPO):
        for dx, ch in enumerate(linha):
            if ch == "D":
                for sy in range(escala):
                    for sx in range(escala):
                        por(x0 + dx * escala + sx, y0 + dy * escala + sy, corpo_cor)

    # 2. luz de contorno na aresta virada para a luz da onda
    for dy, linha in enumerate(CORPO):
        cols = [dx for dx, ch in enumerate(linha) if ch == "D"]
        if not cols:
            continue
        borda = max(cols) if lado > 0 else min(cols)
        for sy in range(escala):
            por(x0 + borda * escala + (escala - 1 if lado > 0 else 0),
                y0 + dy * escala + sy, rim_cor)

    # 3. braco erguido a apontar para a confluencia
    if braco:
        ombro_x = x0 + (6 if lado > 0 else -1) * escala
        ombro_y = y0 + 5 * escala
        for k in range(4):
            for sy in range(escala):
                for sx in range(escala):
                    por(ombro_x + k * escala * lado + sx,
                        ombro_y - k * escala + sy, corpo_cor)
        # ponta da mao iluminada
        for sx in range(escala):
            por(ombro_x + 3 * escala * lado + sx, ombro_y - 3 * escala, rim_cor)


def sprite(mapa, x0, y0, cor_d, cor_r, cor_a, escala=1):
    paleta = {"D": cor_d, "R": cor_r, "A": cor_a}
    for dy, linha in enumerate(mapa):
        for dx, ch in enumerate(linha):
            if ch in paleta:
                for sy in range(escala):
                    for sx in range(escala):
                        por(x0 + dx * escala + sx, y0 + dy * escala + sy, paleta[ch])


# --------------------------------------------------------- cena

# Onda grande (rio Douro) — crista aberta a esquerda que curva e engancha
# a direita, tal como no logotipo. Varrimento curto para nao fechar em anel.
onda(cx=40, cy=24, r0=26, decaimento=0.105, a0_graus=186, varrimento=272,
     esp0=12.5, esp1=2.8, rampa=AZUL)

# Onda interior (rio Arda) — encaixa no vazio da grande, mesmo sentido
onda(cx=48, cy=31, r0=13.5, decaimento=0.115, a0_graus=192, varrimento=258,
     esp0=6.8, esp1=1.8, rampa=ROXO)

# Dissolucao em pixeis a sair da crista, como no logotipo
salpicos([
    (63, 12, 6), (66, 10, 5), (69, 13, 4), (65, 16, 6), (71, 9, 4),
    (68, 18, 5), (73, 15, 3), (70, 21, 4), (75, 12, 3), (67, 7, 5),
    (72, 24, 3), (76, 19, 2), (74, 27, 2), (78, 23, 2), (77, 30, 1),
    (62, 6, 4), (59, 8, 5), (64, 22, 4), (60, 26, 3),
], ROXO)

salpicos([
    (44, 8, 6), (47, 5, 5), (41, 6, 6), (50, 9, 4), (38, 4, 5),
    (53, 6, 4), (45, 12, 5), (35, 7, 4), (56, 11, 3), (48, 2, 4),
], AZUL)

# Promontorio: apenas uma faixa de terreno, para nao pesar na composicao
TOPO = 48
for x in range(2, 40):
    if x < 7:
        topo = TOPO + 2
    elif x < 33:
        topo = TOPO
    else:
        topo = TOPO + 1
    for y in range(topo, min(GH, topo + 4)):
        if y == topo:
            cor = "#2d4570"                     # aresta iluminada pela onda
        elif y == topo + 1:
            cor = "#1a2b4e"
        else:
            cor = "#101c38"
        por(x, y, cor)

# Reflexos na agua, a direita do promontorio
for x in range(42, 80, 3):
    por(x, TOPO + 4, "#16264a")
for x in range(45, 76, 5):
    por(x, TOPO + 7, "#111e3c")
for x in range(48, 72, 7):
    por(x, TOPO + 10, "#0e1a34")

# Os dois fundadores, de costas, sobre o promontorio.
# O corpo e escuro mas distinguivel do fundo; a onda ilumina-lhes o lado direito.
figura(9,  TOPO - 26, corpo_cor="#22335a", rim_cor="#9ad2ff", lado=+1)
figura(21, TOPO - 26, corpo_cor="#22335a", rim_cor="#c9bfff", lado=+1, braco=True)

# --------------------------------------------------------- SVG

# Recorte automatico: elimina as margens vazias para a arte encher a caixa
xs = [x for y in range(GH) for x in range(GW) if grid[y][x]]
ys = [y for y in range(GH) for x in range(GW) if grid[y][x]]
x0, x1 = min(xs), max(xs)
y0, y1 = min(ys), max(ys)
MARGEM = 1
x0 = max(0, x0 - MARGEM); y0 = max(0, y0 - MARGEM)
x1 = min(GW - 1, x1 + MARGEM); y1 = min(GH - 1, y1 + MARGEM)
CW, CH = x1 - x0 + 1, y1 - y0 + 1

partes = []
for y in range(y0, y1 + 1):
    x = x0
    while x <= x1:
        cor = grid[y][x]
        if cor is None:
            x += 1
            continue
        w = 1
        while x + w <= x1 and grid[y][x + w] == cor:
            w += 1
        partes.append(
            f'<rect x="{(x-x0)*PX}" y="{(y-y0)*PX}" width="{w*PX}" height="{PX}" fill="{cor}"/>'
        )
        x += w

svg = (
    f'<svg viewBox="0 0 {CW*PX} {CH*PX}" xmlns="http://www.w3.org/2000/svg" '
    f'role="img" shape-rendering="crispEdges" '
    f'aria-label="Ilustracao em pixel art: dois rios a convergir num so caudal, '
    f'com os dois fundadores da 2Rivr a observar do promontorio">'
    + "".join(partes) + "</svg>"
)

with open(r"C:\Projetos\Coelho\site\assets\hero-rios.svg", "w", encoding="utf-8") as f:
    f.write(svg)

print(f"rects: {len(partes)}  |  {len(svg)/1024:.1f} KB  |  viewBox {CW*PX}x{CH*PX}")
