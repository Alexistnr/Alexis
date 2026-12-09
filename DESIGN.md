---
version: alpha
name: Baie de brassage (portfolio BTS SIO SISR)
description: "Documentation claire et très lisible pour un jury : fond blanc, encre bleu nuit, police Atkinson Hyperlegible Next en 18px, colonne de lecture de 68 caractères. La signature est la baie de brassage : chaque compétence est un port, coloré comme une gaine de câble selon son bloc (bleu, vert, orange), plein quand une réalisation la démontre."
colors:
  ink: "#141b26"
  text: "#2a3240"
  mute: "#566071"
  line: "#dfe3ea"
  line-strong: "#c4cad5"
  bg: "#ffffff"
  soft: "#f4f6f9"
  b1: "#1b5bb0"
  b1-tint: "#e8f0fb"
  b2: "#17784c"
  b2-tint: "#e5f4ec"
  b3: "#a84a14"
  b3-tint: "#fbeee5"
  link: "#1b5bb0"
  code-bg: "#141b26"
  code-text: "#e9edf3"
typography:
  display:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 2.8rem
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: -0.02em
  heading-lg:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 2.4rem
    fontWeight: 800
    lineHeight: 1.25
  heading-md:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.45rem
    fontWeight: 700
    lineHeight: 1.25
  heading-sm:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.15rem
    fontWeight: 700
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
  title-mobile:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.9rem
    fontWeight: 800
  lede:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.2rem
  ui:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1rem
  small:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 0.9rem
  code:
    fontFamily: JetBrains Mono
    fontSize: 0.85em
rounded:
  sm: 4px
  md: 6px
  lg: 10px
  full: 999px
---

# Baie de brassage

## Principes
- La lisibilité passe avant tout : texte en 18px, contraste élevé (texte #2a3240 sur blanc), mesure de 68 caractères maximum.
- Une seule police de lecture, Atkinson Hyperlegible Next (Braille Institute), auto-hébergée dans `assets/fonts/`. JetBrains Mono est réservée aux codes de compétence et aux commandes.
- Les couleurs ont une fonction : chaque bloc a sa couleur de gaine (B1 bleu, B2 vert, B3 orange), utilisée pour les étiquettes de compétence et les ports. Le reste est neutre.

## Composants
- **Port** (accueil) : rectangle 64×48, bord 2px de la couleur du bloc ; plein quand la compétence a au moins une preuve.
- **Étiquette de compétence** : code en mono gras sur la teinte claire du bloc, cliquable vers la compétence.
- **À compléter** : pastille grise à bord pointillé, pour tout champ vide.
- **Liste d'éléments** : lignes séparées par un filet, code à gauche, titre au centre, information secondaire à droite.
- **Clé : valeur** : grille 200px / reste, pour les fiches entreprise et service informatique.
- **Code** : bloc sombre #141b26, texte #e9edf3.

## À éviter
- Texte courant en police à chasse fixe.
- Ombres, dégradés, effets de verre.
- Couleurs de bloc utilisées comme décoration sans rapport avec un bloc.
