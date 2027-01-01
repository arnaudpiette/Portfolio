"""Prépare l'animation des visuels de Call of Light (fiche CRÉA).

Pour chaque visuel : une carte d'énergie (public/projets/call-of-light/energie/<nom>.webp) et une ligne de réglages
dans src/data/callOfLightMotion.json. Les fichiers « _ » du même dossier (bruit, cercle de runes, sol nu)
viennent du site de lancement et ne sont pas refaits ici. À relancer depuis la racine du projet si un visuel change :
    pip install numpy pillow scipy && python3 scripts/call-of-light-energie.py

Carte : rouge = cœur brûlant, vert et bleu = sens d'écoulement (0,5 = immobile), transparence = décor qui peut bouger
(de 50 % pour figé à 100 % pour libre). Toutes les positions sont des fractions de l'image, origine en haut à gauche.
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter as flou

DOSSIER = 'public/projets/call-of-light/'
SORTIE = DOSSIER + 'energie/'
LARGEUR = 448

def rampe(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

def boite(x, y, z, bord=.012):
    x0, y0, x1, y1 = z
    return rampe(x0 - bord, x0 + bord, x) * rampe(x1 + bord, x1 - bord, x) * rampe(y0 - bord, y0 + bord, y) * rampe(y1 + bord, y1 - bord, y)

def ovale(x, y, z):
    cx, cy, rx, ry = z
    return 1 - rampe(.85, 1.35, np.hypot((x - cx) / rx, (y - cy) / ry))

def segment(x0, y0, x1, y1, l):
    def f(x, y, asp):
        X, Y = x * asp, y; a, b, c, d = x0 * asp, y0, x1 * asp, y1; dx, dy = c - a, d - b
        q = np.clip(((X - a) * dx + (Y - b) * dy) / (dx * dx + dy * dy), 0, 1)
        return 1 - rampe(l * .6, l, np.hypot(X - a - q * dx, Y - b - q * dy))
    return f

SENS = {
    'haut': lambda x, y: (0 * x, -1 + 0 * y), 'bas': lambda x, y: (0 * x, 1 + 0 * y),
    'droite': lambda x, y: (1 + 0 * x, .3 + 0 * y), 'gauche': lambda x, y: (-1 + 0 * x, -.4 + 0 * y),
}
def rayons(cx, cy): return lambda x, y: ((x - cx) * 1.78, y - cy)
def torii(cx, top): return lambda x, y: (np.where(y < top, np.sign(x - cx), 0 * x), np.where(y < top, -.25, -1.))

# Arche verte du pitch : contour tracé sur l'illustration (1920 x 1080).
def arche(W, H):
    k = 3; im = Image.new('L', (W * k, H * k), 0); d = ImageDraw.Draw(im)
    P = lambda pts: [((560 + a) / 1920 * W * k, (100 + b) / 1080 * H * k) for a, b in pts]
    for poly in ([(27, 28), (200, 62), (400, 66), (620, 60), (775, 24), (745, 95), (725, 118), (420, 125), (85, 118), (65, 92)], [(94, 158), (702, 158), (702, 193), (94, 195)],
                 [(192, 118), (247, 118), (210, 530), (137, 530)], [(550, 118), (604, 118), (662, 530), (592, 530)], [(374, 118), (424, 118), (424, 160), (374, 160)]):
        d.polygon(P(poly), fill=255)
    a = np.asarray(im.resize((W, H), Image.BOX)).astype(float) / 255
    g = flou(a, .7); bord = np.hypot(np.gradient(g, axis=0), np.gradient(g, axis=1)); bord /= bord.max()
    return np.clip(bord * 1.5, 0, 1) * .95 + a * .12

# Les niveaux 1 à 4 reprennent le cadrage des armes du site de lancement, décalé par le bandeau.
A = lambda x: .175 + .825 * x

def V(force=1., brume=.3, ton=(.4, .4, .45), teinte=None, derive=.004, yeux=0., mode=0, orbes=(), **carte):
    """force : énergie ; brume et ton : brouillard ; teinte : couleur imposée (4e valeur : 1, ou 2 pour des éclairs fins) ;
    derive : mouvement du décor ; yeux : regards rouges qui s'allument ; mode : scène particulière ; orbes : [x, y, rayon, intensité]."""
    return dict(rendu=dict(force=force, brume=brume, ton=ton, teinte=teinte or (0, 0, 0, 0), derive=derive, yeux=yeux, mode=mode, orbes=[list(o) for o in orbes]), carte=carte)

ORANGE, VERT, BLEU, ROUGE, VIOLET = (1, .42, .08, 1), (.42, 1, .28, 2), (.24, .56, 1, 2), (1, .13, .11, 2), (.62, .30, 1, 1)
VISUELS = {
    # ── direction n° 3 ──
    'page-27.jpg': V(1, .0, derive=0, teinte=ORANGE, orbes=[(.5, .345, .02, .8)], fixe=[(.28, .22, .72, .64)], hors=[(.3, .75, .7, .9)]),
    'page-28.jpg': V(1.15, .34, (.95, .52, .20), mode=2, derive=.002, sens=torii(.5, .2), seuil=(.66, .92), veines=1, hors=[(0, .45, .24, 1), (.7, .45, 1, 1), (.41, .24, .59, 1)], heros=[(.5, .62, .1, .3)]),
    'page-29.jpg': V(1.5, .45, (.22, .55, .26), teinte=(.34, 1, .30, 2), derive=.004, sens=torii(.5, .27), chaud=arche, orbes=[(.504, .355, .012, .8)], fixe=[(.34, .30, .66, .5)], hors=[(.28, .62, .74, .95)]),
    'page-30.jpg': V(1, .4, (.6, .4, .24), teinte=ORANGE, derive=.005, yeux=.4, sens=torii(.5, .2), seuil=(.6, .88), fixe=[(.35, .5, .65, .8)], heros=[(.5, .42, .07, .2)]),
    'page-31.jpg': V(1.15, 0, derive=0, teinte=ORANGE, orbes=[(.497, .505, .04, 1)], fixe=[(.3, .41, .7, .66)], sens=torii(.5, .4), zone=[(.21, .14, .8, .85)]),
    'page-32.jpg': V(1.15, .5, (.36, .40, .36), ORANGE, .008, 1, 3, sens='droite', zones=segment(A(.335), .545, A(.565), .71, .08), seuil=(.62, .9), sat=(.35, .6), heros=[(A(.36), .53, .11, .30)], fixe=[(.06, 0, .17, .9)]),
    'page-33.jpg': V(1.25, .55, (.22, .34, .62), BLEU, .008, 1, 4, sens='droite', zone=[(A(.10), .40, A(.745), .75)], seuil=(.5, .8), sat=(.35, .6), heros=[(A(.395), .50, .083, .20)], fixe=[(.06, 0, .17, .9)]),
    'page-34.jpg': V(1.25, .6, (.24, .50, .42), VERT, .008, 1, 5, sens=rayons(A(.567), .53), zones=lambda x, y, a: 1 - rampe(.25, .31, np.hypot((x - A(.567)) * a, y - .53)), seuil=(.45, .75), sat=(.25, .45), heros=[(A(.215), .60, .09, .23)], fixe=[(.06, 0, .17, .9)]),
    'page-35.jpg': V(1.35, .55, (.36, .32, .42), ROUGE, .008, 1, 6, sens=lambda x, y: (np.where((y > .4) & (y < .48), 1., 0), np.where((y > .4) & (y < .48), 0, -1.)),
                     zones=lambda x, y, a: np.maximum(np.maximum(segment(A(.335), .424, A(.63), .424, .032)(x, y, a), segment(A(.335), .45, A(.63), .457, .032)(x, y, a)), ((x > A(.465)) & (x < A(.512)) & (y > .19) & (y < .70)) * 1.),
                     seuil=(.35, .65), sat=(.3, .5), heros=[(A(.29), .60, .14, .33)], fixe=[(.06, 0, .17, .9)]),
    'page-36.jpg': V(.95, .18, (.5, .42, .4), derive=0, yeux=1, seuil=(.55, .85), fixe=[(.04, .05, .28, .34)]),
    'page-38.jpg': V(1, .2, (.62, .27, .14), ORANGE, .003, 0, 1, sens=rayons(.4946, .62), zones=lambda x, y, a: np.maximum.reduce([segment(*s)(x, y, a) for s in ((.323, .511, .4, .572, .045), (.396, .42, .447, .498, .045), (.521, .547, .631, .354, .045), (.633, .579, .674, .547, .045))]), seuil=(.6, .9)),
    'page-39.jpg': V(1.1, .5, (.44, .34, .50), derive=.007, yeux=1, sens='droite', seuil=(.55, .85), sat=(.25, .45), zone=[(0, .28, .34, .48), (.43, .33, .57, .46)], fixe=[(.11, .2, .2, .75)], heros=[(.33, .44, .08, .16), (.62, .5, .12, .22)]),
    'page-40.jpg': V(1.25, .42, (.30, .29, .42), VIOLET, .012, 1, 0, sens='droite', zones=lambda x, y, a: np.exp(-((y - .55 - (x - .5) * .5) / .09) ** 4) * (x > .49) * (x < .78), seuil=(.36, .62), sat=(.04, .12), heros=[(.46, .52, .13, .3)], hors=[(.12, .22, .23, .8)]),
    'page-41.jpg': V(1.3, .45, (.34, .30, .48), VIOLET, .012, 0, 0, sens='gauche', seuil=(.3, .7), sat=(.2, .4), heros=[(.51, .5, .2, .24)]),
    'salon.webp': V(.8, .16, (.5, .42, .5), derive=0, yeux=1, seuil=(.72, .95), sat=(.5, .7), zone=[(0, 0, 1, .66)]),
    'site-apercu.webp': V(1.1, .3, (.42, .36, .46), derive=.004, yeux=1, seuil=(.55, .85), fixe=[(.04, .08, .42, .5)], hors=[(0, .55, .42, 1), (.8, 0, 1, .1), (.7, .92, 1, 1), (0, .9, 1, 1)], heros=[(.62, .62, .2, .4), (.65, .2, .2, .2)]),
    'personnages-1.webp': V(.8, .1, (.5, .3, .2), derive=0, yeux=1, seuil=(.6, .88)),
    'personnages-2.webp': V(1, .1, (.5, .3, .2), derive=0, yeux=1, seuil=(.55, .85)),
    'campagne-abribus.webp': V(.95, .14, (.42, .36, .40), derive=0, yeux=0, seuil=(.6, .88), sat=(.4, .62), zone=[(.49, .2, .78, .8)], hors=[(.49, .7, .78, .9)]),
    'campagne-lancement.webp': V(1.05, .3, (.42, .38, .46), derive=.003, yeux=1, sens=torii(.5, .2), seuil=(.62, .9), sat=(.4, .62), zone=[(.14, .2, .3, .36), (.22, .04, .8, .8), (.76, .06, .88, .25), (.05, .5, .12, .68)], fixe=[(.33, .67, .67, .99)], hors=[(.33, .74, .67, .99)], heros=[(.53, .48, .17, .32), (.5, .3, .22, .3)]),
    'campagne-panda.webp': V(1.15, .28, (.2, .32, .3), derive=.004, yeux=1, sens='droite', orbes=[(.845, .45, .02, .7)], seuil=(.5, .8), sat=(.35, .6), zone=[(.24, .32, 1, .74), (.05, .39, .22, .5), (.88, .78, 1, .85)], fixe=[(.09, .83, .36, .97)],
                             hors=[(.05, .03, .6, .23), (.49, .248, .91, .286), (.07, .553, .24, .585), (.865, .322, .945, .352), (.6, .87, .96, .98), (.5, .42, .63, .5)], heros=[(.62, .5, .33, .25), (.25, .69, .25, .12), (.845, .45, .09, .07)]),
    'campagne-post.webp': V(.95, .0, derive=0, yeux=1, seuil=(.6, .88), sat=(.42, .65), fixe=[(.36, .62, .74, .82)], hors=[(.2, .8, .85, 1)]),
    # La boîte du jeu et l'affiche restent fixes : pas de réglage, pas d'animation.
    # l'écran du téléphone s'anime, pas l'interface ni les bords tranchés
    'campagne-instagram.webp': V(1, .0, derive=0, yeux=.6, seuil=(.6, .88), sat=(.42, .65), zone=[(.15, .19, .85, .57)], fixe=[(.3, .49, .72, .61)], hors=[(0, .59, 1, 1)]),
    # vignettes : cadrages et cartes repris des scènes de jeu (call-of-light-newsletter.py)
    'campagne-newsletter.webp': V(1.1, .0, derive=0, yeux=0, seuil=(.6, .88), sat=(.42, .65), fixe=[(.3, .0, .72, .087)], hors=[(.08, .437, .95, .92), (.2, .9, .9, 1)], vignettes=1),
    'bande-da3.webp': V(1.1, .3, (.42, .36, .46), derive=.004, yeux=1, seuil=(.55, .85), sat=(.4, .62), heros=[(.47, .55, .16, .4), (.5, .15, .16, .2)]),
    # ── direction n° 1 ──
    'page-01.jpg': V(1, .5, (.55, .46, .52), ORANGE, .012, sens=rayons(.5, .47), orbes=[(.5, .5, .05, .6)], seuil=(.62, .9), fixe=[(.2, .33, .79, .6)]),
    'page-02.jpg': V(1, .35, (.42, .36, .26), ORANGE, .006, 1, 7, orbes=[(.545, .215, .042, 1)], seuil=(.62, .9), fixe=[(.23, .2, .49, .43)], hors=[(.66, .54, .94, .88)], heros=[(.545, .6, .08, .32)]),
    'page-03.jpg': V(1.1, .3, (.5, .36, .22), ORANGE, .005, 1, orbes=[(.475, .21, .05, 1)], seuil=(.66, .92), sat=(.4, .6), fixe=[(.28, .68, .7, .94)], hors=[(.76, .5, 1, 1), (0, .5, .26, 1)], heros=[(.48, .5, .08, .22)]),
    'page-04.jpg': V(1.25, .35, (.24, .32, .55), None, .006, 1, 7, orbes=[(.46, .26, .035, 1)], seuil=(.55, .85), sat=(.3, .5), heros=[(.53, .52, .09, .24)]),
    'page-05.jpg': V(1.2, .4, (.34, .36, .42), (.86, .92, 1, 1), .007, 1, orbes=[(.585, .48, .05, 1)], seuil=(.6, .85), sat=(-.2, -.1), zone=[(.5, .32, .66, .66), (.19, .62, .27, .76)], heros=[(.38, .48, .13, .26)]),
    'page-06.jpg': V(1.15, .15, (.4, .36, .36), derive=.002, yeux=.25, orbes=[(.165, .255, .05, 1), (.54, .365, .032, 1), (.83, .19, .045, 1)], seuil=(.66, .92), sat=(.35, .55), hors=[(0, .6, .3, 1), (.72, .55, 1, 1)], heros=[(.17, .5, .09, .2), (.49, .55, .1, .22), (.83, .5, .08, .2)]),
    'page-07.jpg': V(1.2, .3, (.36, .36, .48), derive=.004, yeux=1, orbes=[(.145, .38, .042, 1), (.515, .27, .045, 1), (.845, .385, .036, 1)], seuil=(.62, .9), sat=(.12, .3), zone=[(.04, .25, .26, .68), (.4, .12, .65, .65), (.73, .25, .97, .7)], heros=[(.15, .65, .09, .17), (.51, .57, .09, .2), (.845, .62, .08, .18)]),
    'page-08.jpg': V(1.15, .5, (.34, .36, .26), ORANGE, .006, 1, orbes=[(.497, .36, .024, 1)], seuil=(.6, .88), heros=[(.497, .52, .03, .12)]),
    'page-09.jpg': V(.95, .0, derive=0, yeux=1, orbes=[(.112, .56, .03, .8), (.21, .56, .03, .8), (.31, .56, .03, .8), (.405, .56, .03, .8), (.505, .56, .03, .8), (.637, .3, .035, 1)], seuil=(.66, .92), sat=(.4, .6), hors=[(.08, .1, .72, .17)], fixe=[(.72, .07, .94, .18)]),
    'page-10.jpg': V(1.05, .12, (.4, .36, .5), derive=0, yeux=1, orbes=[(.825, .275, .035, 1), (.526, .6, .018, 1), (.355, .55, .014, .8)], seuil=(.55, .85), sat=(.25, .45), hors=[(.07, .16, .29, .26)], fixe=[(.07, .06, .28, .16)]),
    'page-11.jpg': V(1.25, .5, (.38, .32, .60), VIOLET, .012, 1, orbes=[(.5, .305, .045, 1)], seuil=(.62, .9), sat=(.2, .4), zone=[(.36, .14, .64, .66), (.48, .73, .52, .81)], heros=[(.5, .82, .1, .28)]),
    'page-12.jpg': V(1.2, .5, (.36, .31, .56), VIOLET, .012, 1, orbes=[(.473, .45, .032, 1), (.53, .45, .026, .6)], sens='gauche', seuil=(.5, .8), sat=(.15, .35), zone=[(0, .14, .52, .4), (.4, .34, .58, .58), (.22, .66, .32, .78)], heros=[(.38, .48, .11, .28), (.67, .48, .13, .24)]),
    'page-13.jpg': V(1, 0, derive=0, teinte=ORANGE, orbes=[(.502, .475, .035, 1)], fixe=[(.36, .36, .64, .68)]),
    # ── direction n° 2 ──
    'page-14.jpg': V(.7, 0, derive=0, teinte=(1, .72, .16, 1), orbes=[(.5, .56, .03, 1)], fixe=[(.38, .26, .62, .66)], hors=[(.3, .75, .7, .88), (.38, .26, .62, .5)]),
    'page-15.jpg': V(.9, .45, (.40, .32, .56), (1, .55, .14, 1), .010, orbes=[(.287, .33, .042, 1), (.285, .67, .02, .8)], seuil=(.7, .94), sat=(.45, .65), zone=[(.2, .2, .44, .44), (.24, .62, .33, .78)], hors=[(.52, .42, .93, .73)], heros=[(.285, .5, .19, .3)]),
    'page-16.jpg': V(1, .22, (.8, .85, .95), (1, .72, .18, 1), .003, orbes=[(.5, .27, .045, 1)], seuil=(.8, .97), sat=(.35, .55), dore=1, zone=[(.37, .14, .64, .66)], heros=[(.5, .55, .1, .25)]),
    'page-17.jpg': V(1.25, .5, (.50, .20, .20), ROUGE, .008, orbes=[(.5, .3, .045, 1)], seuil=(.6, .88), sat=(.45, .65), heros=[(.5, .56, .09, .26)]),
    'page-18.jpg': V(.9, .4, (.85, .90, 1.), derive=.009, orbes=[(.21, .285, .012, .8), (.493, .28, .016, .9), (.768, .22, .012, .8)], seuil=(.6, .88), sat=(.4, .6), zone=[(.34, .18, .4, .4), (.57, .32, .66, .5)], heros=[(.22, .45, .16, .3), (.38, .32, .08, .2), (.5, .45, .13, .3), (.62, .38, .09, .24), (.78, .42, .15, .3)]),
    'page-19.jpg': V(.7, .45, (.95, .88, .82), (1, .8, .3, 1), .010, orbes=[(.503, .22, .03, 1), (.51, .03, .02, .5)], dore=1, zone=[(.46, .1, .55, .32)], seuil=(.86, .98), heros=[(.5, .5, .27, .4), (.23, .28, .09, .16), (.78, .28, .11, .16), (.82, .9, .2, .12)]),
    'page-20.jpg': V(1.25, .5, (.48, .26, .20), (1, .36, .06, 1), .008, sens='bas', seuil=(.55, .85), orbes=[(.56, .5, .012, .9)], hors=[(.7, .78, .96, .96)], heros=[(.49, .55, .25, .42)]),
    'page-21.jpg': V(.9, .45, (.85, .93, 1.), (.55, .85, 1, 1), .008, sens='bas', orbes=[(.432, .28, .016, 1)], seuil=(.9, 1.), sat=(-.2, -.1), zone=[(.42, .24, .45, .34)], heros=[(.5, .52, .22, .45), (.83, .87, .2, .14)]),
    'page-22.jpg': V(1, .6, (.42, .44, .52), (.86, .92, 1, 1), .008, mode=8, orbes=[(.467, .2, .022, 1)], seuil=(.85, .99), sat=(-.2, -.1), zone=[(.44, .14, .5, .26)], heros=[(.46, .52, .27, .45), (.76, .3, .1, .2), (.79, .62, .1, .2), (.83, .88, .2, .14)]),
    'page-23.jpg': V(.7, .22, (.75, .68, .85), derive=0, seuil=(.8, .97), sat=(.5, .7), zone=[(.1, .1, .8, .32), (.6, .34, .8, .58)], hors=[(.1, .1, .2, .32), (.22, .1, .33, .32), (.45, .1, .6, .32)]),
    'page-24.jpg': V(1.05, .22, (.7, .82, .9), (1, .68, .16, 1), .003, orbes=[(.497, .3, .02, 1), (.265, .17, .01, .6), (.375, .44, .012, .6), (.645, .37, .01, .6), (.828, .3, .01, .6)], seuil=(.8, .97), sat=(.4, .6), zone=[(.36, .2, .65, .73)], hors=[(.38, .47, .46, .6), (.55, .47, .62, .6)], heros=[(.5, .58, .16, .3)]),
    'page-25.jpg': V(.8, .5, (.44, .34, .62), (1, .7, .2, 1), .010, orbes=[(.495, .53, .03, 1)], fixe=[(.35, .3, .64, .7)], hors=[(.35, .3, .455, .7), (.535, .3, .64, .7), (.35, .3, .64, .44)]),
    'page-26.jpg': V(.7, 0, derive=0, teinte=(1, .7, .2, 1), orbes=[(.25, .5, .028, 1), (.752, .47, .024, .8)], hors=[(0, 0, .21, 1), (.29, 0, 1, 1)], fixe=[(.1, .3, .4, .7)]),
    # ── écrans de jeu des directions n° 1 et 2 (hors : jauges, chiffres, barre des pouvoirs) ──
    'da1-menu.webp': V(1.15, .15, (.24, .24, .5), derive=0, orbes=[(.5, .19, .04, .8)], seuil=(.5, .8), zone=[(.36, .08, .64, .76), (.02, .2, .29, .58)], hors=[(.44, .28, .56, .43), (.7, .12, 1, .64), (0, .74, 1, 1), (0, 0, 1, .07)], heros=[(.5, .5, .1, .25)]),
    'da1-ruines.webp': V(1.2, .4, (.22, .3, .5), derive=.005, yeux=.5, orbes=[(.471, .305, .03, .8)], seuil=(.5, .8), zone=[(.28, .22, .54, .62), (.7, .4, .9, .68)], hors=[(0, 0, .29, .17), (.86, 0, 1, .2), (.76, .28, .96, .48), (.28, .85, .66, 1), (0, .88, .12, 1), (.59, .22, .68, .28)], heros=[(.4, .56, .08, .24)]),
    'da1-foret.webp': V(1.2, .42, (.2, .38, .32), derive=.006, yeux=.6, orbes=[(.47, .372, .025, .8), (.768, .38, .025, .8)], seuil=(.5, .8), zone=[(.36, .3, .55, .62), (.63, .36, .85, .6)], hors=[(0, 0, .3, .13), (.9, 0, 1, .1), (.62, .24, .91, .33), (.36, .84, .66, 1), (.86, .72, 1, 1), (0, .86, .13, 1)], heros=[(.44, .62, .07, .22)]),
    'da1-orage.webp': V(1.25, .4, (.22, .32, .55), BLEU, .005, .7, orbes=[(.34, .32, .03, .8)], seuil=(.5, .8), zone=[(.08, .2, .98, .86)], hors=[(0, 0, .27, .15), (.9, 0, 1, .2), (.48, .14, .65, .25), (.77, .19, .93, .31), (.81, .48, .97, .62), (.33, .86, .66, 1), (0, .9, .17, 1)], heros=[(.32, .6, .1, .24)]),
    'da1-fusion.webp': V(1.25, .4, (.42, .28, .2), ORANGE, .005, .6, orbes=[(.485, .285, .04, .8)], seuil=(.55, .85), zone=[(.1, .18, .92, .82)], hors=[(0, 0, .3, .13), (.89, 0, 1, .18), (.67, .11, .81, .26), (.7, .36, .9, .54), (.33, .85, .67, 1), (0, .88, .11, 1), (.88, .88, 1, 1)], heros=[(.42, .58, .1, .2)]),
    'da1-vortex.webp': V(1.25, .5, (.38, .28, .55), VIOLET, .008, .5, orbes=[(.528, .515, .03, .8), (.612, .32, .02, .8)], seuil=(.5, .8), zone=[(.05, .15, 1, .85)], hors=[(0, 0, .24, .15), (.25, 0, .78, .1), (.9, 0, 1, .08), (.64, .28, .7, .36), (.34, .85, .67, 1), (0, .88, .08, 1), (.88, .88, 1, 1)], heros=[(.5, .74, .07, .18)]),
    'da2-menu.webp': V(.95, .0, derive=0, orbes=[(.397, .185, .025, .9)], seuil=(.75, .95), sat=(.35, .55), zone=[(.36, .1, .46, .36), (.38, .68, .64, .8), (.03, .24, .28, .72)], hors=[(0, 0, 1, .11), (.7, .14, 1, .76), (0, .82, 1, 1)], heros=[(.5, .45, .1, .3)]),
    'da2-cascades.webp': V(.95, .22, (.75, .86, .95), derive=.005, orbes=[(.643, .365, .02, .9)], seuil=(.72, .93), sat=(.4, .6), zone=[(.55, .3, .72, .6), (.53, .55, .67, .68)], hors=[(0, 0, .28, .17), (.88, 0, 1, .08), (.79, .22, 1, .3), (.33, .84, .67, 1), (.84, .7, 1, 1)], heros=[(.41, .6, .06, .24)]),
    'da2-sables.webp': V(.95, .16, (.95, .84, .64), derive=.004, orbes=[(.628, .42, .02, .9), (.521, .065, .014, .8)], seuil=(.78, .96), sat=(.4, .6), zone=[(.47, .36, .73, .64), (.43, .55, .75, .66), (.26, .43, .33, .53), (.86, .33, .93, .42), (.49, .02, .55, .12)], hors=[(0, 0, .26, .16), (.87, 0, 1, .08), (.57, .28, .69, .36), (.33, .83, .67, 1)], heros=[(.56, .6, .08, .2)]),
    'da2-cryogene.webp': V(.95, .3, (.72, .84, 1.), (.4, .82, 1, 1), .005, orbes=[(.437, .44, .018, .9)], seuil=(.78, .96), sat=(.25, .45), zone=[(.2, .35, .85, .78)], hors=[(0, 0, .31, .16), (.84, 0, 1, .1), (.48, .1, .61, .15), (.76, .23, .88, .28), (.66, .46, .78, .52), (.55, .28, .62, .34), (.7, .38, .77, .44), (.6, .58, .67, .65), (.33, .82, .67, 1)], heros=[(.33, .5, .07, .18)]),
    'da2-fusion.webp': V(1.15, .25, (.55, .36, .26), (1, .45, .08, 1), .004, orbes=[(.474, .49, .016, .8), (.922, .175, .012, .7)], seuil=(.7, .93), sat=(.5, .7), zone=[(.25, .3, .92, .72), (.65, .66, 1, 1), (.2, .1, .45, .35)], hors=[(0, 0, .3, .17), (.88, 0, 1, .08), (.26, .17, .39, .24), (.54, .16, .7, .22), (.75, .32, .89, .38), (.34, .29, .4, .35), (.59, .32, .66, .38), (.78, .47, .85, .54), (.33, .82, .67, 1)], heros=[(.39, .57, .08, .18)]),
    'da2-gardien.webp': V(1, .2, (.8, .9, .9), derive=.005, orbes=[(.205, .475, .02, .8)], seuil=(.72, .94), sat=(.4, .6), zone=[(.17, .4, .43, .76), (.3, .4, .78, .78)], hors=[(0, 0, .27, .16), (.26, 0, .74, .1), (.87, 0, 1, .08), (.33, .82, .67, 1), (.33, .26, .41, .3), (.6, .13, .7, .18), (.81, .43, .9, .47)], heros=[(.29, .56, .08, .18)]),
}

def carte(nom, reglages):
    c = Image.open(DOSSIER + nom).convert('RGB'); H = round(LARGEUR * c.height / c.width); W = LARGEUR; asp = c.width / c.height
    c = np.asarray(c.resize((W, H), Image.LANCZOS)).astype(float) / 255; y, x = np.mgrid[0:H, 0:W]; x = (x + .5) / W; y = (y + .5) / H
    g = reglages; m = c.max(2); s = m - c.min(2)
    if 'chaud' in g: chaud = g['chaud'](W, H)
    else:
        chaud = rampe(*g.get('seuil', (.5, .85)), m) * rampe(*g.get('sat', (.3, .55)), s)
        chaud = np.maximum(chaud, rampe(.86, .97, m) * rampe(.05, .2, flou(s, 3)) * (g.get('sat', (0, 0))[0] < .4))
        if g.get('dore'): chaud *= rampe(.02, .2, c[..., 0] - c[..., 2])   # seulement les lumières chaudes : pas les cascades
    if g.get('veines'): chaud *= .25 + .75 * rampe(-.01, .10, m - flou(m, 7))
    if 'zone' in g: chaud *= np.maximum.reduce([boite(x, y, z) for z in g['zone']])
    if 'zones' in g:
        zones = g['zones'](x, y, asp)
        if g.get('fixe'): zones = np.maximum(zones, .4 * np.maximum.reduce([boite(x, y, z) for z in g['fixe']]))
        chaud *= zones
    for z in g.get('hors', ()): chaud *= 1 - boite(x, y, z)
    chaud = np.clip(chaud, 0, 1)
    # Sens d'écoulement : le long des formes lumineuses, orienté par le sens demandé.
    pref = g.get('sens', 'haut'); pref = SENS[pref] if isinstance(pref, str) else pref
    b = flou(chaud, 1.5); gx, gy = np.gradient(b, axis=1), np.gradient(b, axis=0); xx, yy, xy = flou(gx * gx, 4), flou(gy * gy, 4), flou(gx * gy, 4)
    th = .5 * np.arctan2(2 * xy, xx - yy) + np.pi / 2; fx, fy = np.cos(th), np.sin(th)
    px, py = pref(x, y); q = np.hypot(px, py) + 1e-6; px, py = px / q, py / q; k = np.sign(fx * px + fy * py); fx, fy = fx * k, fy * k
    coh = np.sqrt((xx - yy) ** 2 + 4 * xy ** 2) / (xx + yy + 1e-9); fx, fy = fx * coh + px * (1 - coh) * .8, fy * coh + py * (1 - coh) * .8
    w = flou(chaud, 3) + 1e-4; fx, fy = flou(fx * w, 6) / flou(w, 6), flou(fy * w, 6) / flou(w, 6); q = np.hypot(fx, fy) + 1e-6; l = np.clip(q * 1.4, 0, 1) * rampe(.002, .03, flou(chaud, 4))
    fixe = np.maximum.reduce([boite(x, y, z, .02) for z in g['fixe']]) if g.get('fixe') else 0 * x
    fx, fy = fx / q * l * (1 - fixe), fy / q * l * (1 - fixe)   # les lettres ne se déforment pas
    libre = 1 - fixe
    for z in g.get('heros', ()): libre = np.minimum(libre, 1 - ovale(x, y, z))
    for z in g.get('hors', ()): libre = np.minimum(libre, 1 - boite(x, y, z, .02))
    r = np.clip(flou(chaud, 1.1) * 1.25, 0, 1)
    pas = lambda v, n: np.round(np.clip(v, 0, 1) * n) / n
    o = np.stack([pas(r, 63), pas(fx * .5 + .5, 32), pas(fy * .5 + .5, 32), .5 + .5 * pas(libre, 31)], 2)
    im = Image.fromarray((o * 255 + .5).astype('uint8'), 'RGBA')
    if g.get('vignettes'):
        from importlib import import_module
        for scene, c, p in import_module('call-of-light-newsletter').cases():
            e = Image.open(f'{SORTIE}{scene}.webp').convert('RGBA'); d = [round(v * n) for v, n in zip(p, (W, H) * 2)]
            v = np.asarray(e.crop([round(v * n) for v, n in zip(c, e.size * 2)]).resize((d[2] - d[0], d[3] - d[1]), Image.LANCZOS)).astype(float)
            # à cette taille, un écoulement plein format baverait : il est réduit, et rien ne sort du cadre
            b, a = np.mgrid[0:v.shape[0], 0:v.shape[1]]; bord = np.minimum.reduce([a, b, v.shape[1] - 1 - a, v.shape[0] - 1 - b]); v[..., 0] *= rampe(1, 8, bord)
            v[..., 1:3] = 127.5 + (v[..., 1:3] - 127.5) * .12 * rampe(1, 8, bord)[..., None]
            im.paste(Image.fromarray(np.clip(v + .5, 0, 255).astype('uint8'), 'RGBA'), d[:2])
    im.save(SORTIE + nom.rsplit('.', 1)[0] + '.webp', lossless=True, exact=True, method=6)

os.makedirs(SORTIE, exist_ok=True)
demandes = sys.argv[1:] or VISUELS
for nom in demandes: carte(nom, VISUELS[nom]['carte'])
# les visuels de jeu ont leurs propres réglages (call-of-light-jeu.py) : on les garde
jeu = {n.rsplit('/', 1)[1]: {'rendu': v} for n, v in json.load(open('src/data/callOfLightMotion.json')).items() if '/jeu-' in n}
with open('src/data/callOfLightMotion.json', 'w') as f:
    f.write('{\n' + ',\n'.join(f'  "/projets/call-of-light/{n}": ' + json.dumps(v['rendu'], separators=(', ', ': ')) for n, v in {**VISUELS, **jeu}.items()) + '\n}\n')
print(len(VISUELS), 'visuels')
