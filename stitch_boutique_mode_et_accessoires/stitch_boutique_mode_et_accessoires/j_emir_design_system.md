---
name: "J~EMIR — Atelier Pop-Chic & Accessoires"
description: "Système de design espiègle et féminin pour la boutique J~EMIR, mêlant rose cerise glossy, imprimé léopard rose, brun cacao ourson et typographie arrondie."
---

## Overview

**J~EMIR** adopte une direction **Pop-Chic & Y2K Douce** inspirée par l'univers des cerises glossy rose vif, de l'imprimé léopard rose poudré et d'un petit ourson cacao minimaliste. L'interface conserve sa structure éditoriale claire et aérée, tout en s'animant de contrastes gourmands (rouge cerise, rose bonbon, brun ourson) et de formes généreusement arrondies.

## Colors

La palette associe un **Rouge Cerise** (`primary`) vibrant pour les actions principales, un **Brun Cacao Ourson** (`secondary`) chaleureux pour les bordures et détails de caractère, et un **Vert Tige** (`tertiary`) pour les confirmations, sur un fond **Crème Fraise** (`surface`) doux. Les aplats **Rose Glossy** (`surface-variant`) et les touches léopard rose rythment les bannières et cartes mises en avant.

```yaml
colors:
  blush-tint: "#FFECED"
  cherry-pop: "#DD335A"
  teddy-cocoa: "#7C5640"
  gold-line: "#7C5640"
  success: "#29590A"
  on-success: "#FFFFFF"
  light:
    primary: "#9E0035"
    on-primary: "#FFFFFF"
    primary-container: "#C41E4A"
    on-primary-container: "#FFDCDE"
    secondary: "#7C5640"
    on-secondary: "#FFFFFF"
    secondary-container: "#FDCAAE"
    on-secondary-container: "#79533D"
    tertiary: "#29590A"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#417223"
    on-tertiary-container: "#BBF595"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8FA"
    on-background: "#1D1B1C"
    surface: "#FFF8FA"
    surface-dim: "#DFD8DA"
    surface-bright: "#FFF8FA"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F9F2F4"
    surface-container: "#F3ECEE"
    surface-container-high: "#EDE6E8"
    surface-container-highest: "#E7E1E3"
    on-surface: "#1D1B1C"
    surface-variant: "#FFD9DC"
    on-surface-variant: "#5A4042"
    outline: "#8E6F72"
    outline-variant: "#E2BEC0"
    inverse-surface: "#323031"
    inverse-on-surface: "#F6EFF1"
    inverse-primary: "#FFB2BA"
  dark:
    primary: "#FFB2BA"
    on-primary: "#670020"
    primary-container: "#C41E4A"
    on-primary-container: "#FFDCDE"
    secondary: "#EEBCA1"
    on-secondary: "#482916"
    secondary-container: "#64412C"
    on-secondary-container: "#DFAE93"
    tertiary: "#9ED67A"
    on-tertiary: "#143800"
    tertiary-container: "#417223"
    on-tertiary-container: "#BBF595"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#151314"
    on-background: "#E7E1E3"
    surface: "#151314"
    surface-dim: "#151314"
    surface-bright: "#3B383A"
    surface-container-lowest: "#100E0F"
    surface-container-low: "#1D1B1C"
    surface-container: "#211F21"
    surface-container-high: "#2C292B"
    surface-container-highest: "#373436"
    on-surface: "#E7E1E3"
    surface-variant: "#5A4042"
    on-surface-variant: "#E2BEC0"
    outline: "#A9898B"
    outline-variant: "#5A4042"
    inverse-surface: "#E7E1E3"
    inverse-on-surface: "#323031"
    inverse-primary: "#BA1343"
```

## Typography

L'identité typographique associe **Boogaloo** pour les titres espiègles et expressifs, **Capriola** pour une lecture douce et arrondie des fiches produits et formulaires, et **Source Code Pro** pour les références et montants tabulaires.

```yaml
typography:
  display-lg:
    fontFamily: "Boogaloo"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 62px
    letterSpacing: 0px
  display-lg-mobile:
    fontFamily: "Boogaloo"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: 0px
  display-md:
    fontFamily: "Boogaloo"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 46px
    letterSpacing: 0px
  display-md-mobile:
    fontFamily: "Boogaloo"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Boogaloo"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Boogaloo"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Capriola"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Capriola"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Capriola"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 25px
    letterSpacing: 0px
  body-md:
    fontFamily: "Capriola"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Capriola"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.3px
  label-sm:
    fontFamily: "Capriola"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
```

## Layout & Spacing

Le site web adopte une grille fluide centrée jusqu'à `1280px` sur ordinateur avec de larges marges latérales (`48px` sur grand écran, `20px` sur mobile) et une échelle d'espacement stricte multiple de `4px` / `8px`. Les galeries produits utilisent des grilles à 3 ou 4 colonnes sur bureau et 2 colonnes sur tablette/mobile, avec des gouttières généreuses pour laisser respirer chaque silhouette.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

La hiérarchie visuelle repose sur des **couches tonales douces** (`surface` → `surface-container-low` → `surface-container-lowest`) et des **bordures fines** (`outline-variant` ou filets dorés `gold-line` très discrets), sans ombres portées lourdes. Seuls les tiroirs, modales ou menus déroulants utilisent une ombre ambiante très légère teintée de rose sombre.

## Shapes

Les visuels éditoriaux et cartes produits utilisent des rayons subtils (`md: 12px` ou `lg: 16px`), tandis que les boutons d'action, puces de filtres et badges adoptent des formes pilules (`full: 9999px`) ou légèrement adoucies (`sm: 6px`), rappelant la douceur organique des pétales et courbes dorées des visuels d'inspiration.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Les transitions sont fluides et soyeuses : un changement d'état sur un bouton ou un filtre réagit en `150ms`, tandis que l'ouverture d'un aperçu ou d'un panneau de paiement décélère en `280ms`. Aucun élément ne boucle sans raison.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Toute l'interface est rédigée en **français** avec un ton **chaleureux, élégant et précis** :
- **Casse :** Casse de phrase (*Sentence case*) pour les titres, boutons et étiquettes.
- **Actions :** Verbes d'action clairs et orientés résultat (`Découvrir la collection`, `Ajouter au panier`, `Régler 145,00 €`).
- **Prix et mesures :** Montants formatés à la française (`145,00 €`) avec espacement insécable et police tabulaire.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
