"""Prépare les visuels de jeu de Call of Light (fiche CRÉA) à partir du site de lancement.

    python3 scripts/call-of-light-jeu.py SOURCES SITE POLICE.ttf [noms…]
SOURCES : images d'origine (src-e1.webp, src-09.webp…). SITE : copie du dépôt Call-of-light (repères et cartes d'énergie). POLICE : Montserrat gras.
Écrit public/projets/call-of-light/jeu-*.webp, leur carte d'énergie et leurs réglages dans src/data/callOfLightMotion.json.
Les combats reçoivent la barre d'armes du jeu : trois armes aux bambous, quatre face à Usaretama.
"""
import json, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy.ndimage import gaussian_filter as flou

SOURCES, SITE, POLICE = sys.argv[1:4]
DOSSIER = 'public/projets/call-of-light/'
REGLAGES = 'src/data/callOfLightMotion.json'
L, H = 1920, 1080
# nom du fichier : repère sur le site, armes disponibles, arme en main
VISUELS = {
    'jeu-village': ('e1', 0, 0), 'jeu-marais': ('e2', 0, 0), 'jeu-bambous': ('e3', 0, 0), 'jeu-marchand': ('e4', 0, 0), 'jeu-equipement': ('menu', 0, 0),
    'jeu-panda': ('09', 3, 2), 'jeu-cercle-solaire': ('13', 4, 0),
    # ces dix-là, et le marchand, arrivent avec leur propre barre d'armes, dessinée dans l'image
    'jeu-neige': ('e5', 0, 0), 'jeu-riziere': ('e6', 0, 0), 'jeu-equipement-arc': ('menu2', 0, 0), 'jeu-fleches': ('14', 0, 0), 'jeu-chaine': ('15', 0, 0), 'jeu-rapides': ('20', 0, 0), 'jeu-sanctuaire': ('21', 0, 0),
    'jeu-pont': ('e10', 0, 0), 'jeu-cerf': ('17', 0, 0), 'jeu-abime': ('18', 0, 0),
}
DESSINEE = ('e4', 'e5', 'e6', '14', '15', '20', '21', 'e10', '17', '18')
COULEURS = [(255, 154, 61), (109, 180, 255), (141, 255, 94), (255, 74, 58)]
T, ECART = 84, 16  # côté d'une icône, écart

planche = Image.open(f'{SITE}/public/img/arsenal.webp').convert('RGB')  # les quatre icônes du site, côte à côte
armes = [planche.crop((i * planche.height, 0, (i + 1) * planche.height, planche.height)).resize((T, T), Image.LANCZOS) for i in range(4)]
police = ImageFont.truetype(POLICE, 19)
plans = {p['id']: p for p in json.load(open(f'{SITE}/src/jeu.json'))}


def barre(im, n, main):
    x0, y0 = (L - (n * T + (n - 1) * ECART)) // 2, H - T - 58; d = ImageDraw.Draw(im)
    for i in range(n):
        x = x0 + i * (T + ECART); actif = i == main; m = Image.new('L', (T + 80, T + 80)); ImageDraw.Draw(m).rectangle((40, 40, 39 + T, 39 + T), fill=255)
        im.paste(Image.new('RGB', m.size, COULEURS[i] if actif else (0, 0, 0)), (x - 40, y0 - 40), m.filter(ImageFilter.GaussianBlur(12)).point(lambda v: int(v * .6)))
        im.paste(armes[i].point(lambda c: min(255, int(c * (1.12 if actif else .62)))), (x, y0))
        d.rounded_rectangle((x - 3, y0 - 3, x + T + 2, y0 + T + 2), 4, outline=(26, 18, 10), width=1); d.rounded_rectangle((x - 2, y0 - 2, x + T + 1, y0 + T + 1), 4, outline=(243, 211, 139) if actif else (169, 131, 72), width=3)
        c = x + T // 2; d.rounded_rectangle((c - 15, y0 + T - 11, c + 15, y0 + T + 17), 4, fill=(18, 12, 8), outline=(169, 131, 72), width=2); d.text((c, y0 + T + 3), str(i + 1), font=police, fill=(246, 223, 176), anchor='mm')
    return [(x0 - 30, y0 - 20, x0 + n * (T + ECART) + 20, H)] if n else []


reglages = json.load(open(REGLAGES))
for nom, (ident, n, main) in VISUELS.items():
    if sys.argv[4:] and nom not in sys.argv[4:]: continue
    p = plans[ident]; im = Image.open(f'{SOURCES}/src-{ident}.webp').convert('RGB').resize((L, H), Image.LANCZOS); fige = barre(im, n, main) or ([(560, 920, 1360, H)] if ident in DESSINEE else [])
    im.save(f'{DOSSIER}{nom}.webp', quality=84, method=6)
    e = np.asarray(Image.open(f'{SITE}/public/img/jeu-{ident}-e.webp').convert('RGB').resize((448, 252), Image.LANCZOS)).astype(float) / 255
    y, x = np.mgrid[0:252, 0:448]; X, Y = (x + .5) / 448 * 2000, (y + .5) / 252 * 1125; plein = np.zeros((252, 448)); corps = plein.copy()
    for b in p['ui'] + ([p['degats']] if p['degats'] else []): plein[(X > b[0] - 14) & (X < b[2] + 14) & (Y > b[1] - 14) & (Y < b[3] + 14)] = 1
    for b in fige: plein[(X * .96 > b[0]) & (X * .96 < b[2]) & (Y * .96 > b[1])] = 1
    for c in [p['heros']] + p['monstres']: corps = np.maximum(corps, np.clip(1.5 - np.hypot((X - c[0]) / c[2], (Y - c[1]) / c[3]), 0, 1))
    if not p.get('panneaux'): e[..., 0] *= 1 - flou(plein, .8)
    else: plein[:] = 1
    libre = np.clip(1 - flou(np.maximum(plein, corps), 2.5), 0, 1)
    Image.fromarray((np.clip(np.dstack([e, .5 + .5 * libre]), 0, 1) * 255 + .5).astype('uint8')).save(f'{DOSSIER}energie/{nom}.webp', lossless=True, exact=True, method=6)
    reglages[f'/projets/call-of-light/{nom}.webp'] = {'force': round(p['force'], 2), 'brume': round(p['brume'] * .75, 2), 'ton': p['ton'], 'teinte': p['teinte'], 'derive': 0 if p.get('panneaux') else .006, 'yeux': 0 if p.get('calme') else .7,
        'mode': 0, 'orbes': [[round(a / 2000, 3), round(b / 1125, 3), .012, round(c * .8, 2)] for a, b, c in p['impacts'][:5 if p.get('tour') else 2]] if p.get('calme') and not p.get('panneaux') else []}
    print(nom)
with open(REGLAGES, 'w') as f: f.write('{\n' + ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in reglages.items()) + '\n}\n')
