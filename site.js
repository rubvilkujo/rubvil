/* ============================================================
   RUBVIL — réglages du site (textes, liens, mise en page)
   Les IMAGES et la VIDÉO se changent en remplaçant les fichiers
   dans le dossier "media" (voir LISEZMOI.txt).
   Ce fichier ne contient que des textes / réglages.
   ============================================================ */
window.SITE = {
  thermal: true,   // trainée thermique qui suit la souris : true = active, false = retirée
  intro: "scan",   // animation d'ouverture : "scan" (scan radiographique), "counter" (compteur + logo) ou "" (aucune) — jouée une fois par session
  email: "rubvil@icloud.com",
  logo: "RUBVIL",
  copyright: "2027 RUBEN VILMEN — ALL RIGHTS RESERVED",

  // Carte "LAST PROJECT" de l'accueil : masquée dans ta maquette Figma. Mets true pour l'afficher.
  showLastProject: false,
  lastProject: {
    label: "LAST PROJECT",
    note: "NOT AFFILIATE WITH THE BRAND",
    title: "“KO’MI IV”",
    lines: ["ART DIRECTION", "CGI", "COMPOSITING"],
    goTo: "rombaut"
  },

  info: {
    title: "RUBEN VILMEN",
    text: "Freelance visual creator working across 3D, compositing, motion design and art direction. I take an idea from first sketch to final frame, building images and moving pieces for brands and artists.",
    location: "Based in Paris, France",
    services: "Services\n\nArt direction\nCompositing\nCGI\nAI",
    instagram: "@RUBVIL_",
    instagramUrl: "https://www.instagram.com/rubvil_/"
  },

  // Position (x, y, largeur, hauteur) des cartes sur la page WORK, en pixels sur une page de 1920 × 1080
  projects: [
    { id: "oakley", dir: "oakley",
      caption: "2026 / OAKLEY / CGI / ART DIRECTION / EDIT",
      cardTitle: "OAKLEY_FLAK_BLACK.PSD", pageName: "PROJET – OAKLEY FLAK",
      work: { x: 661, y: 436, w: 353, h: 478 },
      textPos: { x: 269, y: 402 },
      text: ["OAKLEY FLAK 2.0 BLACK IRIDIUM", "CGI / ART DIRECTION / EDIT", "2026"],
      win: { x: 993, y: 72, w: 679, h: 904, r: 12, bar: 40 },
      youtube: null,
      slots: [ [247,1052,679,844], [993,1051,679,844], [247,1972,679,844], [993,1971,679,844], [620,2891,679,844] ],
      slotRadius: 12 },

    { id: "rombaut", dir: "rombaut", bg: "plain", workBg: true,  // fond flou de sa carte (supprime "bg" et "workBg" pour remettre la vidéo)
      caption: "2026 / ROMBAUT / CGI / COMPOSITING",
      cardTitle: "KOMI_IV_ROMBAUT.MOV", pageName: "PROJET – ROMBAUT KO’MI IV",
      work: { x: 345, y: 162, w: 353, h: 478 },
      textPos: { x: 243, y: 391 },
      text: ["“ROMBAUT” KO’MI IV", "CGI / COMPOSITING", "NOT AFFILIATED WITH THE BRAND", "2026"],
      win: { x: 993, y: 72, w: 679, h: 904, r: 12, bar: 40 },
      youtube: null,
      slots: [ [219,1054,679,844], [994,1054,679,844] ],
      slotRadius: 12 },

    { id: "break-that", dir: "break-that", bg: "plain", workBg: true, veil: true,  // fond uni #1A2023 (supprime "bg" pour remettre la vidéo)
      caption: "2025 / BREAK THAT / COMPOSITING / CGI",
      cardTitle: "BREAK_THAT_DI_MEH.MOV", pageName: "PROJET – BREAK THAT DIMEH",
      work: { x: 976, y: 713, w: 679, h: 382 },
      textPos: { x: 138, y: 399 },
      text: ["BREAK THAT", "COMPOSITING & CGI", "CLIENT : DI-MEH", "2025"],
      win: { x: 739, y: 149, w: 1134, h: 628, r: 12, bar: 40 },
      youtube: "k8pQMqnjjJI",
      slots: [ [47,838,880,543], [993,838,880,543] ],
      slotRadius: 12 },

    { id: "s3xy", dir: "s3xy", bg: "plain", workBg: true,  // fond uni #1A2023 (supprime "bg" pour remettre la vidéo)
      caption: "2025 / S3XY II / COMPOSITING / CGI",
      cardTitle: "S3XY_II_AKKAI.MOV", pageName: "PROJET – S3XY",
      work: { x: 976, y: 126, w: 679, h: 382 },
      textPos: { x: 138, y: 399 },
      text: ["S3XY II", "COMPOSITING & CGI", "CLIENT : AKKAI", "2025"],
      win: { x: 739, y: 154, w: 1134, h: 628, r: 12, bar: 40 },
      youtube: "MC3zP3WrKN4",
      slots: [ [47,847,880,543], [993,847,880,543] ],
      slotRadius: 12 },

    { id: "insomnia", dir: "insomnia", bg: "plain", clickPlay: true,
      caption: "2024 / INSOMNIA / COMPOSITING / EDITING",
      cardTitle: "INSOMNIA.MOV", pageName: "PROJET – INSOMNIA",
      work: { x: 976, y: 126, w: 679, h: 382 },
      textPos: { x: 138, y: 399 },
      text: ["INSOMNIA", "COMPOSITING & EDITING", "2025"],
      win: { x: 739, y: 154, w: 1134, h: 628, r: 12, bar: 40 },
      youtube: null,
      slots: [ [47,847,880,543], [993,847,880,543], [520,1466,880,543] ],
      slotRadius: 12 }
  ]
};
