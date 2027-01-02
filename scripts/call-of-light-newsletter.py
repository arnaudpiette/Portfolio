"""Remplace les vignettes de jeu de la newsletter Call of Light par six nouvelles scènes.

    python3 scripts/call-of-light-newsletter.py SOURCES NEWSLETTER.webp && python3 scripts/call-of-light-energie.py campagne-newsletter.webp
SOURCES : scènes d'origine (src-09.webp, nu-e5.png…). NEWSLETTER : version à quatre vignettes (1024 x 1536).
La page est allongée pour la troisième rangée. Les cadrages servent aussi à la carte d'énergie.
"""
import sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter as flou

ECHELLE = 2                     # la newsletter passe de 1024 à 2048 px de large
HAUT, BAS, AJOUT = 970, 1395, 223  # la zone des vignettes (en px d'origine) s'allonge d'AJOUT
LARGE, HAUTEUR = 389, 175
COLONNES, RANGEES = (116, 520), (1018, 1247, 1436)
# scène (sa carte d'énergie est dans energie/, même si le visuel n'est plus sur la fiche), image d'origine, cadrage dans la scène (x, y, x de fin, sur 2000 x 1125)
VIGNETTES = [
    ('jeu-neige', 'nu-e5.png', 628, 402, 1532), ('jeu-riziere', 'nu-e6.png', 880, 430, 1800),
    ('jeu-panda', 'src-09.webp', 200, 130, 1840), ('jeu-scorpion', 'nu-16.png', 560, 92, 1950),
    ('jeu-cercle-solaire', 'src-13.webp', 200, 122, 1840), ('jeu-chaine', 'nu-15.png', 330, 150, 1930),
]


def cases():
    """Pour chaque vignette : scène, cadre dans la scène, place dans la newsletter (fractions, origine en haut à gauche)."""
    H = 1536 + AJOUT
    for i, (scene, _, x, y, fin) in enumerate(VIGNETTES):
        a, b = COLONNES[i % 2], RANGEES[i // 2]
        yield scene, (x / 2000, y / 1125, fin / 2000, (y + (fin - x) * HAUTEUR / LARGE) / 1125), (a / 1024, b / H, (a + LARGE) / 1024, (b + HAUTEUR) / H)


if __name__ == '__main__':
    sources, origine = sys.argv[1:3]; K = ECHELLE; o = Image.open(origine).convert('RGB'); H = 1536 + AJOUT
    s = Image.new('RGB', (1024 * K, H * K))
    s.paste(o.crop((0, 0, 1024, HAUT)).resize((1024 * K, HAUT * K), Image.LANCZOS), (0, 0))
    s.paste(o.crop((0, HAUT, 1024, BAS)).resize((1024 * K, (BAS - HAUT + AJOUT) * K), Image.LANCZOS), (0, HAUT * K))
    s.paste(o.crop((0, BAS, 1024, 1536)).resize((1024 * K, (1536 - BAS) * K), Image.LANCZOS), (0, (BAS + AJOUT) * K))
    # le fond noir est repris des marges, de chaque côté des vignettes
    a = np.asarray(s).astype(float); y0, y1 = (HAUT + 2) * K, (BAS + AJOUT) * K; g, d = 100 * K, 926 * K
    bords = [flou(a[y0:y1, c - 8 * K:c].mean(1), (30, 0)) for c in (g, d + 8 * K)]
    t = np.linspace(0, 1, d - g)[None, :, None]; fond = bords[0][:, None] * (1 - t) + bords[1][:, None] * t
    m = np.zeros((y1 - y0, d - g)); m[6 * K:-6 * K, 6 * K:-6 * K] = 1; m = flou(m, 3 * K)[..., None]
    a[y0:y1, g:d] = a[y0:y1, g:d] * (1 - m) + (fond + np.random.default_rng(3).normal(0, .8, fond.shape[:2])[..., None]) * m
    # les deux titres d'origine, recentrés chacun au-dessus de ses scènes
    for x0, x1, y in ((110, 510, 976), (520, 922, 1205)):
        mot = np.asarray(o.crop((x0, 976, x1, 1010)).resize(((x1 - x0) * K, 34 * K), Image.LANCZOS)).astype(float); X = (1025 - (x1 - x0)) // 2 * K
        zone = a[y * K:(y + 34) * K, X:X + mot.shape[1]]; zone[:] = np.maximum(zone, mot)
    s = Image.fromarray(np.clip(a, 0, 255).astype('uint8'))
    for (_, fichier, *_), (_, c, p) in zip(VIGNETTES, cases()):
        im = Image.open(f'{sources}/{fichier}').convert('RGB'); L, h = LARGE * K, HAUTEUR * K
        im = im.crop([round(v * n) for v, n in zip(c, im.size * 2)]).resize((L, h), Image.LANCZOS)
        k = 4; q = 9 * K * k; W, Z = L * k, h * k; coins = lambda e: [(q, e), (W - q, e), (W - e, q), (W - e, Z - q), (W - q, Z - e), (q, Z - e), (e, Z - q), (e, q)]
        masque = Image.new('L', (W, Z), 0); ImageDraw.Draw(masque).polygon(coins(0), fill=255)
        filet = Image.new('L', (W, Z), 0); P = coins(5); ImageDraw.Draw(filet).line(P + P[:2], fill=255, width=10, joint='curve')
        place = (round(p[0] * 1024 * K), round(p[1] * H * K)); im.paste((226, 150, 58), (0, 0), filet.resize((L, h), Image.LANCZOS)); s.paste(im, place, masque.resize((L, h), Image.LANCZOS))
    s.save('public/projets/call-of-light/campagne-newsletter.webp', quality=88, method=6); print(s.size)
