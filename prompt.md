████████████████████████████████████████████████████████████
★★★★★  FLOWRIA.AI — PROMPT DE CRÉATION DE SITE WEB  ★★★★★
████████████████████████████████████████████████████████████

########################################################
#                  IDENTITÉ DU SITE                    #
########################################################

Nom du site         : Flowria.ai
Slogan              : Premium AI Automation
Type                : Site one-page vitrine + conversion
Langue              : Français
Secteur             : Automatisation IA / Agence digitale
Cible               : TPE, PME, entrepreneurs, dirigeants
Objectif principal  : Générer des prises de contact et RDV

########################################################
#                 PALETTE DE COULEURS                  #
########################################################

★ Fond principal          → #0d0b2e  (bleu nuit profond)
★ Fond secondaire         → #0e0c35  (bleu nuit légèrement plus clair)
★ Fond cards              → rgba(255,255,255,0.05)
★ Violet primaire         → #6e49ee
★ Violet clair            → #b06ef3
★ Cyan accent             → #4bc1f5
★ Bleu doux               → #6ea9fe
★ Blanc texte principal   → #ffffff
★ Blanc texte secondaire  → rgba(255,255,255,0.6)
★ Bordure cards           → rgba(110,73,238,0.3)
★ Bordure hover           → #6e49ee

Dégradé principal (boutons, accents) :
→ linear-gradient(135deg, #6e49ee, #4bc1f5)

Dégradé titres en surbrillance :
→ linear-gradient(135deg, #b06ef3, #4bc1f5)

Dégradé fond hero :
→ radial-gradient(ellipse 80% 60% at 50% 0%,
   rgba(110,73,238,0.35), transparent 70%)
   + radial-gradient(ellipse 50% 50% at 80% 80%,
   rgba(75,193,245,0.2), transparent 60%)

########################################################
#                    TYPOGRAPHIE                       #
########################################################

★ Police titres   : Syne — Google Fonts
  → Poids utilisés : 700, 800
  → Utilisation : H1, H2, H3, nom du logo, numéros steps

★ Police corps    : DM Sans — Google Fonts
  → Poids utilisés : 300, 400, 500
  → Utilisation : paragraphes, labels, boutons, nav

★ Tailles de texte :
  → H1 hero          : clamp(38px, 6vw, 80px)
  → H2 sections      : clamp(28px, 4vw, 48px)
  → H3 cartes        : 19–22px
  → Corps paragraphe : 15–18px
  → Labels section   : 12px, uppercase, letterspacing 0.15em
  → Nav liens        : 14px, uppercase, letterspacing 0.04em

########################################################
#                 STYLE GLOBAL & AMBIANCE              #
########################################################

★ Thème général    : Dark luxury tech — sombre, premium, futuriste
★ Ambiance visuelle : IA haut de gamme, cosmos, professionnel
★ Arrière-plans    : Fond bleu nuit + overlays radial gradient violet/cyan
★ Effets visuels   :
   → Étoiles animées (scintillement) dans section hero
   → Lignes lumineuses dégradées sur hover des cartes
   → Glow box-shadow violet sur cards featured et boutons
   → Backdrop-filter blur sur la navbar (glassmorphism léger)

★ Bordures         : 1px solid rgba(110,73,238,0.3) partout
★ Border-radius    :
   → Boutons CTA    : 50px (pilule)
   → Cards services : 20px
   → Cards pricing  : 24px
   → Cards témoins  : 18px
   → Inputs form    : 12px
   → Icônes service : 16px

★ Transitions      : all 0.2–0.3s ease sur hover
★ Hover cards      : translateY(-6px) + border violet + background rgba(110,73,238,0.1)

########################################################
#                    LOGO & NAVBAR                     #
########################################################

★ LOGO :
   → Icône fleur géométrique à 8 pétales en SVG
   → Pétales en dégradé : violet #b06ef3 → cyan #4bc1f5
   → Taille icône : 36x36px
   → Texte "FLOWRIA" en Syne 800, blanc, 22px
   → Suffixe ".ai" en cyan #4bc1f5, DM Sans 400, 13px

★ NAVBAR :
   → Position : fixed, top 0, pleine largeur
   → Background : rgba(13,11,46,0.85) + backdrop-filter blur(12px)
   → Border-bottom : 1px solid rgba(110,73,238,0.2)
   → Padding : 18px 6%
   → Disposition : logo à gauche / liens au centre / CTA à droite

★ LIENS DE NAVIGATION :
   → Services
   → Processus
   → Offres
   → Contact
   → Couleur : rgba(255,255,255,0.6) → blanc au hover
   → Style : uppercase, letterspacing, 14px

★ BOUTON CTA NAVBAR :
   → Texte : "Démarrer un projet"
   → Style : dégradé violet→cyan, border-radius 50px, 11px 26px
   → Hover : opacity 0.85

########################################################
#               SECTION 1 — HERO                      #
########################################################

★ Hauteur         : 100vh minimum
★ Fond            : radial gradient violet + étoiles animées
★ Alignement      : centré horizontalement et verticalement
★ Padding         : 120px top, 80px bottom

★ BADGE ANIMÉ :
   → Texte : "Premium AI Automation"
   → Background : rgba(110,73,238,0.15)
   → Border : 1px solid rgba(110,73,238,0.4)
   → Border-radius : 50px
   → Point animé à gauche : cyan, animation pulse infinie
   → Couleur texte : cyan #4bc1f5
   → Font-size : 13px

★ TITRE H1 :
   → Ligne 1 : "Automatisation IA"
   → Ligne 2 : "POUR BOOSTER" — en dégradé violet→cyan
   → Ligne 3 : "votre croissance"
   → Police : Syne 800
   → Taille : clamp(38px, 6vw, 80px)
   → Line-height : 1.1
   → Max-width : 900px centré

★ SOUS-TITRE :
   → "Des outils intelligents pour gagner du temps, automatiser
      vos process et accélérer votre développement avec l'IA."
   → Couleur : rgba(255,255,255,0.6)
   → Font-size : 18px, line-height 1.7
   → Max-width : 560px centré

★ BOUTONS HERO :
   → Bouton 1 — Primaire :
      Texte : "Réserver un appel gratuit"
      Style : dégradé violet→cyan, pilule 50px, 16px 36px padding
      Box-shadow : 0 8px 32px rgba(110,73,238,0.4)
      Hover : translateY(-2px) + shadow plus fort

   → Bouton 2 — Secondaire :
      Texte : "Voir nos services"
      Style : transparent, border 1px solid rgba(255,255,255,0.25)
      Hover : border violet + background rgba(110,73,238,0.1)

★ ÉTOILES HERO :
   → 80 étoiles générées en JS
   → Taille : 0.5px à 3px, aléatoire
   → Position : aléatoire sur toute la section
   → Animation : scintillement opacity 0.2 → 0.9, durée 2–5s
   → Delay aléatoire pour effet naturel

########################################################
#               SECTION 2 — BARRE DE STATS            #
########################################################

★ Background : rgba(255,255,255,0.04)
★ Borders top & bottom : 1px solid rgba(110,73,238,0.3)
★ Padding : 32px 6%
★ Disposition : flex, centré, gap 80px, flex-wrap

★ 4 STATISTIQUES :
   → 50+   — "Clients satisfaits"
   → 30+   — "Avis clients"
   → 98%   — "Taux de satisfaction"
   → 24/7  — "Support disponible"

★ Style chiffres : Syne 800, 36px, dégradé violet→cyan
★ Style labels   : 13px, uppercase, letterspacing 0.06em, muted

########################################################
#               SECTION 3 — SERVICES                  #
########################################################

★ Fond   : linear-gradient(180deg, #0d0b2e, #0e0c35)
★ Padding : 100px 6%

★ EN-TÊTE DE SECTION :
   → Label : "NOS SERVICES" — violet, uppercase, 12px
   → Titre : "Solutions digitales conçues pour convertir & fidéliser"
   → Sous-titre : descriptif en muted 17px

★ GRILLE : 4 colonnes auto-fit, minmax 260px, gap 24px

★ CARTE SERVICE (x4) :
   → Background : rgba(255,255,255,0.05)
   → Border : 1px solid rgba(110,73,238,0.3)
   → Border-radius : 20px, padding 36px 32px
   → Ligne lumineuse en haut : dégradé violet→cyan, visible au hover
   → Hover : translateY(-6px), border violet, bg légèrement violet

★ ICÔNE :
   → Taille 56x56px, border-radius 16px
   → Background : gradient violet/cyan transparent
   → Border : 1px solid rgba(110,73,238,0.3)
   → Emoji ou SVG icon, font-size 26px

★ LES 4 SERVICES :
   ┌─────────────────────────────────────────────┐
   │ 🤖 Automatisation & IA                      │
   │ Workflows n8n/Make, agents IA, intégrations │
   │ API. Automatisez tout, gagnez du temps.     │
   ├─────────────────────────────────────────────┤
   │ 📞 Réceptionniste IA                        │
   │ Standard 24/7 qui répond, qualifie          │
   │ et fixe des RDV automatiquement.            │
   ├─────────────────────────────────────────────┤
   │ 💻 Applications Web                         │
   │ CRM sur-mesure, portails clients,           │
   │ dashboards rapides et sécurisés.            │
   ├─────────────────────────────────────────────┤
   │ 🌐 Sites Web Professionnels                 │
   │ Rapides, pensés pour convertir et           │
   │ intégrés à votre écosystème digital.        │
   └─────────────────────────────────────────────┘

########################################################
#               SECTION 4 — PROCESSUS                 #
########################################################

★ Fond    : #0d0b2e
★ Padding : 100px 6%
★ Max-width liste : 780px

★ EN-TÊTE :
   → Label : "NOTRE PROCESSUS"
   → Titre : "Un parcours simple, clair et rapide"

★ 5 ÉTAPES VERTICALES :
   → Séparateur : border-bottom 1px solid rgba(110,73,238,0.15)
   → Layout : flex row, gap 32px, padding 32px 0

★ NUMÉRO D'ÉTAPE :
   → Cercle 52x52px
   → Background : dégradé violet→cyan
   → Police : Syne 800, 16px
   → Box-shadow : 0 4px 20px rgba(110,73,238,0.4)

★ DÉTAIL DES 5 ÉTAPES :
   ① Appel de découverte
      → Échange pour comprendre activité, besoins, enjeux
      → Analyse des objectifs et opportunités IA

   ② Analyse des besoins & cadrage
      → Fonctionnalités clés, process à optimiser
      → Intégrations nécessaires, périmètre et budget

   ③ Conception & Maquette
      → Architecture fonctionnelle, prototype
      → Validation par le client avant développement

   ④ Développement & Intégration
      → Code, automatisations, config IA
      → Tests et ajustements avant déploiement

   ⑤ Lancement & Accompagnement
      → Mise en ligne, formation, support technique
      → Solution clé en main opérationnelle J+1

########################################################
#               SECTION 5 — OFFRES / PRICING          #
########################################################

★ Fond   : radial-gradient violet centré + #0d0b2e
★ Padding : 100px 6%

★ EN-TÊTE :
   → Label : "NOS OFFRES"
   → Titre : "Votre solution digitale clé en main"

★ GRILLE : 2 colonnes auto-fit, minmax 300px, gap 28px

★ CARTE 1 — DÉVELOPPEMENT (standard) :
   → Border : 1px solid rgba(110,73,238,0.3)
   → Background : rgba(255,255,255,0.05)
   → Titre : "Développement"
   → Description : solution pour démarrer rapidement
   → Features :
      ✔ Suivi personnalisé
      ✔ Maintenance annuelle
      ✔ Conseils stratégiques mensuels
      ✔ Suivi régulier et assistance
   → CTA : "Commencer maintenant" — dégradé full-width pilule

★ CARTE 2 — SUR-MESURE PRO (featured) :
   → Border : 1px solid #6e49ee (plus visible)
   → Background : gradient violet/cyan très transparent
   → Box-shadow : 0 0 60px rgba(110,73,238,0.25)
   → Badge "⭐ PRO" en haut à droite — dégradé, font 11px uppercase
   → Titre : "Sur-mesure"
   → Description : projets avancés IA & automatisations complexes
   → Features :
      ✔ Améliorations continues
      ✔ Développement sur-mesure
      ✔ Intégrations API avancées
      ✔ Agents IA & workflows n8n/Make
      ✔ Accompagnement stratégique
   → CTA : "Commencer maintenant" — dégradé full-width pilule

★ FEATURE ITEMS :
   → Puce : mini cercle 18px dégradé violet→cyan
   → Texte : 15px, rgba(255,255,255,0.8)

########################################################
#               SECTION 6 — TÉMOIGNAGES               #
########################################################

★ Fond    : #0e0c35
★ Padding : 100px 6%

★ EN-TÊTE :
   → Label : "AVIS CLIENTS"
   → Titre : "Ce que disent nos clients"

★ GRILLE : 3 colonnes auto-fit, minmax 280px, gap 22px

★ CARTE TÉMOIGNAGE :
   → Background : rgba(255,255,255,0.05)
   → Border : 1px solid rgba(110,73,238,0.3)
   → Border-radius : 18px, padding 28px
   → Hover : border-color violet

★ CONTENU CARTE :
   → Étoiles : ★★★★★ en cyan, font-size 14px, letterspacing 2px
   → Texte citation : 15px, rgba(255,255,255,0.75), line-height 1.7
   → Avatar : cercle 40px, dégradé violet→cyan, initiales en blanc 14px 700
   → Nom auteur : 14px, font-weight 600
   → Rôle auteur : 12px, muted

★ LES 3 TÉMOIGNAGES :
   → SD — Séréna Dadié, Entrepreneuse
      "Site simple, pro et bien référencé. Je recommande !"
   → TS — Tommy Serrano, E-commerçant
      "Les automatisations ont ramené mes premiers clients."
   → CJ — Cedric Janssens, Dirigeant PME
      "L'automatisation m'a fait gagner un temps fou."

########################################################
#               SECTION 7 — FORMULAIRE CONTACT        #
########################################################

★ Fond    : #0d0b2e
★ Padding : 100px 6%
★ Formulaire centré, max-width 640px

★ EN-TÊTE :
   → Label : "CONTACT" centré
   → Titre : "Contactez-nous" centré
   → Sous-titre : "Expliquez-nous vos besoins, on s'occupe du reste."

★ CHAMPS DU FORMULAIRE :
   → Row 1 : Prénom + Nom (2 colonnes, gap 16px)
   → Row 2 : Email (pleine largeur)
   → Row 3 : Select "Objectif principal"
      Options :
      — Automatiser mes tâches
      — Mettre en place une IA
      — Créer un site professionnel
      — Améliorer mon site actuel
      — Autre
   → Row 4 : Textarea "Message" (min-height 120px, resizable)

★ STYLE DES INPUTS :
   → Background : rgba(255,255,255,0.05)
   → Border : 1px solid rgba(110,73,238,0.3)
   → Border-radius : 12px, padding 14px 18px
   → Couleur texte : blanc
   → Focus : border-color #6e49ee
   → Placeholder : muted

★ BOUTON SUBMIT :
   → Texte : "Envoyer ma demande →"
   → Largeur : 100%
   → Background : dégradé violet→cyan
   → Border-radius : 50px, padding 17px
   → Police : Syne 800, 16px
   → Box-shadow : 0 8px 32px rgba(110,73,238,0.4)
   → Hover : opacity 0.88 + translateY(-2px)

########################################################
#                      FOOTER                         #
########################################################

★ Fond    : #090823 (encore plus sombre)
★ Border-top : 1px solid rgba(110,73,238,0.2)
★ Padding : 40px 6%
★ Layout : flex, space-between, flex-wrap, gap 20px

★ GAUCHE :
   → Logo textuel "FLOWRIA" blanc + ".ai" cyan
   → Police : Syne 800, 20px

★ CENTRE :
   → "© 2026 Flowria.ai — Premium AI Automation.
      Tous droits réservés."
   → Couleur : muted, 13px

★ DROITE :
   → Liens : "Mentions légales" + "contact@flowria.ai"
   → Couleur : muted → cyan au hover
   → Font-size : 13px

########################################################
#                ANIMATIONS & EFFETS                  #
########################################################

★ Navbar scroll   : glassmorphism blur 12px permanent
★ Hero badge      : point cyan avec animation pulse infinie
★ Hero étoiles    : 80 étoiles JS, twinkle opacity 0.2→0.9
★ Cards services  : hover translateY(-6px) + ligne lumineuse top
★ Cards pricing   : hover translateY(-4px)
★ Cards témoins   : hover border violet
★ Boutons CTA     : hover translateY(-2px) + shadow amplifié
★ Inputs focus    : border-color transition violet
★ Liens nav       : color transition muted → blanc

########################################################
#              RESPONSIVE / MOBILE                    #
########################################################

★ Nav mobile        : masquer liens, garder logo + CTA
★ Hero h1           : clamp responsive 38px→80px
★ Grille services   : 1 colonne sur mobile
★ Grille pricing    : 1 colonne sur mobile
★ Grille témoins    : 1 colonne sur mobile
★ Stats bar         : flex-wrap, gap réduit
★ Form row          : 1 colonne sur mobile
★ Footer            : flex-direction column, centré

########################################################
#           INFORMATIONS DE CONTACT DU SITE           #
########################################################

★ Nom société   : Flowria.ai
★ Email         : contact@flowria.ai
★ Site web      : www.flowria.ai
★ Slogan        : Premium AI Automation
★ CTA principal : "Réserver un appel gratuit"
★ CTA secondaire: "Voir nos services"

████████████████████████████████████████████████████████████
★★★★★★★   FIN DU PROMPT — FLOWRIA.AI WEBSITE   ★★★★★★★
████████████████████████████████████████████████████████████