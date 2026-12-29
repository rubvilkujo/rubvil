/* ============================================================
   RUBVIL — réglages du site (textes, liens, mise en page)
   Les IMAGES et la VIDÉO se changent en remplaçant les fichiers
   dans le dossier "media" (voir LISEZMOI.txt).
   Ce fichier ne contient que des textes / réglages.
   ============================================================ */
window.SITE = {
  thermal: false,   // trainée thermique qui suit la souris : true = active, false = retirée
  intro: "scan",   // animation d'ouverture : "scan" (scan radiographique), "counter" (compteur + logo) ou "" (aucune) — jouée une fois par session
  homeBgThumb: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAbADADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwC6WVSAzAZqRpSmNkbMQcciqd1G8pVo8cDBq7EQIV3n5sYJB61VguBuGDEGFjnoQQM06Of+FomHvkHNV7lZXdfKlCLjBzTUNxEVVz5gZ+SONoo5WK5b3K5A2sM+oqEFWyFYHFS7xtbB+Yjqao2sbxSyNJjngUrDuVYrv3qeG4LO+WJB6D0rFUkHrU8bN6mtbGdzUJPb9TSxsylix6+/SqKu3940M7f3jRYOY0JZgnQ5FVZLv3qm7N6mq7Ek9aLBc//Z",   // miniature floue affichée pendant le chargement du fond (générée automatiquement)
  homeBgThumbMobile: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAA7ABsDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwC1HI7QkmIA5x97FK7ybT+7QHGMF6RSGG09G6fWmsuGcM5bcemcbfpTAkDSbQPKHA676Ql8/wCqP/fQpwV9vy4Hp9KUh80hkUeAMsSADwCvNQPcgnd8vNXy5wR7VlfYbg/wj/vqqSJuaEEyyJ8xHHpS+f8A9M3/ACqmHlsoQrKNzvjrV/e1Fh3IxKvelWZeRnp71Rk+9uUHd9OtISWB+Rhxx7VVhF8yKR0zTfMFQwZZcHI+vWkLYJHpRYRVWf6U/wA76VQQn1qQE1diLlo3DLyDg1H9oP1+tV3J9aiJOetFguf/2Q==",
  homeBgMobile: "media/fond/bureau_iphone_v38.jpg",   // fond mobile (portrait)
  homeBg: "media/fond/bureau_xray_v323_saturation.jpg",   // fond de la page d'accueil (image). Supprime cette ligne pour remettre la vidéo fond.mp4
  bgStretch: 0,   // mobile portrait : 0 = image recadrée sans déformation, 0.25 = légèrement étirée, 1 = étirée à l'écran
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
