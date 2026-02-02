const predefinedSizeLimits = [
  {
    item: "Hat",
    imageName: "knitted1.png",
    minWidth: 2,
    maxWidth: 40,
    minHeight: 3,
    maxHeight: 22,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the hat in the attached image.` +
      `The hat is 35 stitches wide and 44 rows high. Center the motif on the front of the hat,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the hat to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the hat, appearing like it was hand-knitted as part of the garment. `,
    itemName: "hat-bigMerino"
  },
  {
    item: "Hat (repetitive motifs)",
    imageName: "knitted1.png",
    minWidth: 2,
    maxWidth: 15,
    minHeight: 3,
    maxHeight: 22,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) ` +
      ` onto the hat in the attached image as many times next to each other with 2 stitches between in a row above the ribbing as many times as it gets place.` +
      `The hat is 35 stitches wide and 44 rows high. Center the middle motif on the front of the hat,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the hat to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the hat, appearing like it was hand-knitted as part of the garment. `,
    itemName: "hat-bigMerino"
  },
  {
    item: "Pillow cover on soffa",
    imageName: "knitted2.png",
    minWidth: 60,
    maxWidth: 90,
    minHeight: 82,
    maxHeight: 112,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the pillow cover in the attached image.` +
      ` The cover is 96 stitches wide and 120 rows high. Center the motif on the front of the pillow,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. ` +
      `Make sure the motif blends naturally into the texture and lighting of the pillow cover, appearing like it was hand-knitted as part of the garment. `,
    itemName: "pillowcase-babyMerino"
  },
  {
    item: "Pillow cases on chairs",
    imageName: "knitted3.png",
    minWidth: 60,
    maxWidth: 90,
    minHeight: 82,
    maxHeight: 112,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the knitted pillow covers in the attached image.` +
      ` The cover is 96 stitches wide and 120 rows high. Center the motif on the middle of the pillows,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. ` +
      `Make sure the motif blends naturally into the texture and lighting of the pillow cover, appearing like it was hand-knitted as part of the garment. `,
    itemName: "pillowcase-babyMerino"
  },
  {
    item: "Pillow covers on the soffa",
    imageName: "knitted4.png",
    minWidth: 60,
    maxWidth: 90,
    minHeight: 82,
    maxHeight: 112,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the pillow covers in the attached image.` +
      ` The cover is 96 stitches wide and 120 rows high. Center the motif on the middle of the pillows,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. ` +
      `Make sure the motif blends naturally into the texture and lighting of the pillow cover, appearing like it was hand-knitted as part of the garment. `,
    itemName: "pillowcase-babyMerino"
  },
  {
    item: "Baby blanket on the baby bad",
    imageName: "Knitted5.png",
    minWidth: 54,
    maxWidth: 100,
    minHeight: 92,
    maxHeight: 180,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the baby blanket in the attached image.` +
      `The blanket is 108 stitches wide exclusive the edges and the visual part is around 120 rows high. Center the motif on the middle of the blanket,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the blanket to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the blanket, appearing like it was hand-knitted as part of the garment. `,
    itemName: "babyblanket-bigMerino"
  },
  {
    item: "Scarf on girl",
    imageName: "knitted6.png",
    minWidth: 8,
    maxWidth: 14,
    minHeight: 8,
    maxHeight: 30,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the girls scarf in the attached image.` +
      `The scarfs front part is 14 stitches wide and 40rows high. Center the motif on the middle the front of the scarf.` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the scarf to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the scarf, appearing like it was hand-knitted as part of the garment. `,
    itemName: "scarf-girl-bigMerino"
  },
  {
    item: "Woman and child in blue sweater",
    imageName: "knitted7.png",
    minWidth: 50,
    maxWidth: 96,
    minHeight: 74,
    maxHeight: 146,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the woman’s and the girls knitted sweater in the attached image. ` +
      `The womans sweater is 130 stitches wide and 210 rows high. The girls sweater is 100stitches wide and 150 stitches heigh. Center the motif on the middle of each sweater’s front, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. Recolor the sweater to the motif’s background color if needed. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweaters, appearing like it was hand-knitted as part of the garment.`,
    itemName: "sweater-woman-kid-babyCashmerino"
  },
  {
    item: "Teen girl jumping on beach",
    imageName: "knitted8.png",
    minWidth: 45,
    maxWidth: 85,
    minHeight: 68,
    maxHeight: 133,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the girl’s knitted sweater in the attached image. ` +
      `The sweater is 89 stitches wide and 137 rows high between the neckline and ribbing. Center the motif on the middle of the sweater’s front, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. Recolor the sweater to the motif’s background color if needed. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment.`,
    itemName: "sweater-teen-bigMerino"
  },
  {
    item: "Girl and boy in knitted sweater",
    imageName: "knitted9.png",
    minWidth: 60,
    maxWidth: 116,
    minHeight: 75,
    maxHeight: 152,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the childrens knitted sweaters in the attached image. ` +
      `The sweaters are 120 stitches wide and 156 rows high between the neckline and ribbing. Center the motif on the middle of each sweater’s front, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. Recolor the sweaters to the motif’s background color if needed. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweaters, appearing like it was hand-knitted as part of the garment.`,
    itemName: "sweater-kid-mint-babyMerino"
  },
  {
    item: "Man in white cardigan",
    imageName: "knitted10.png",
    minWidth: 54,
    maxWidth: 104,
    minHeight: 85,
    maxHeight: 170,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the man’s knitted cardigan in the attached image. ` +
      `The cardigan left side is 52 stitches wide and 174 rows high between the neckline and ribbing. Center the motif on the main front panel (one side), ` +
      `keeping its scale proportional and visually realistic as a knitted piece. Keep the buttonband visible and unchanged. ` +
      `Make sure the motif blends naturally into the texture and lighting of the cardigan, appearing like it was hand-knitted as part of the garment.`,
    itemName: "cardigan-man-ecoBommul"
  },
  {
    item: "Plain white sweater flatlay",
    imageName: "knitted11.png",
    minWidth: 57,
    maxWidth: 111,
    minHeight: 85,
    maxHeight: 170,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the knitted sweater in the attached image. ` +
      `The sweater is 115 stitches wide and 174 rows high between the neckline and ribbing. Center the motif on the middle of the sweater’s front, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. Recolor the sweater to the motif’s background color if needed. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment.`,
    itemName: "sweater-flatlay-merinoExtraFine"
  },
  {
    item: "Mans sweater, city background",
    imageName: "knitted12.png",
    minWidth: 60,
    maxWidth: 115,
    minHeight: 30,
    maxHeight: 148,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the mans knitted sweater in the attached image.` +
      `The sweater is 120 stitches wide and 150 rows high between the neckline and ribbing. Center the motif on the middle of the sweaters front,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the sweater to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment. `,
    itemName: "sweater-man-babyMerino"
  },
  {
    item: "Kardigan woman in city (pocket)",
    imageName: "knitted13.png",
    minWidth: 12,
    maxWidth: 25,
    minHeight: 12,
    maxHeight: 33,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the pockets of the womans knitted cardigan in the attached image.` +
      `The pockets are 25 stitches wide and 33 rows high. Center the motif on the middle of both pockets,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the cardigan to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment. `,
    itemName: "cardigan-woman-bigMerino"
  },
  {
    item: "West (Woman S size)",
    imageName: "knitted14.png",
    minWidth: 48,
    maxWidth: 105,
    minHeight: 30,
    maxHeight: 207,
    prompt: (width, height) =>
      `Generate a combined image of the west and the motif please. ` +
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the knitted west in the attached image.` +
      `The west is 105 stitches wide and 166 rows high between the ribbing and the neck area. Center the motif on the middle this fron area,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the west to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the west, appearing like it was hand-knitted as part of the garment. `,
    itemName: "West-woman-DebbieBliss-BabyCashmerino"
  },
  {
    item: "Boy with scarf",
    imageName: "knitted15.png",
    minWidth: 2,
    maxWidth: 14,
    minHeight: 2,
    maxHeight: 42,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the knitted scarf in the attached image. ` +
      `The scarf is 44 stitches wide and 360 rows high. Place the motif on the visible front hanging part of the scarf, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. ` +
      `Make sure the motif blends naturally into the texture and lighting of the scarf, appearing like it was hand-knitted as part of the item.`,
    itemName: "scarf-boy-alpacaSoftDK"
  },
  {
    item: "Mans sweater, winter background",
    imageName: "knitted16.png",
    minWidth: 65,
    maxWidth: 125,
    minHeight: 30,
    maxHeight: 156,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the mans knitted sweater in the attached image.` +
      `The sweater is 131 stitches wide and 159 rows high between the neckline and ribbing. Center the motif on the middle of the sweaters front,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the sweater to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment. `,
    itemName: "sweater-man-babyMerino"
  },
  {
    item: "Knitted tote bag",
    imageName: "knitted17.png",
    minWidth: 34,
    maxWidth: 64,
    minHeight: 44,
    maxHeight: 84,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the front side of the knitted tote bag in the attached image. ` +
      `The tote is 68 stitches wide and 88 rows high. Center the motif on the flat front area of the bag, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. Do not alter the handles. ` +
      `Make sure the motif blends naturally into the texture and lighting of the bag, appearing like it was hand-knitted as part of the item.`,
    itemName: "tote-bag-cotton-aran"
  },
  {
    item: "Woman with cream scarf",
    imageName: "knitted18.png",
    minWidth: 6,
    maxWidth: 48,
    minHeight: 310,
    maxHeight: 616,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the knitted scarf in the attached image. ` +
      `The scarf is 52 stitches wide and 620 rows high. Center the motif on the visible hanging part of the scarf, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. Recolor the scarf to the motif’s background color if needed. ` +
      `Make sure the motif blends naturally into the texture and lighting of the scarf, appearing like it was hand-knitted as part of the item.`,
    itemName: "scarf-woman-merinoExtraFine"
  },
  {
    item: "Child with scarf",
    imageName: "knitted19.png",
    minWidth: 6,
    maxWidth: 40,
    minHeight: 6,
    maxHeight: 48,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the front of the child’s knitted scarf in the attached image. ` +
      `The scarf is 44 stitches wide and the visual flat part is 48 rows high. Center the motif on the front hanging part of the scarf, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. Recolor the scarf to the motif’s background color if needed. ` +
      `Make sure the motif blends naturally into the texture and lighting of the scarf, appearing like it was hand-knitted as part of the garment.`,
    itemName: "scarf-kid-bigMerino"
  },
  {
    item: "Wall hanging with tassels",
    imageName: "knitted20.png",
    minWidth: 42,
    maxWidth: 81,
    minHeight: 70,
    maxHeight: 136,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the knitted wall hanging in the attached image. ` +
      `The wall hanging is 85 stitches wide and 140 rows high. Center the motif on the main flat panel above the tassels, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. Keep the wooden rod and tassels unchanged. ` +
      `Make sure the motif blends naturally into the texture and lighting of the hanging, appearing like it was hand-knitted as part of the item.`,
    itemName: "wall-hanging-cotton-aran"
  },
  {
    item: "Cup with knitted sleeve",
    imageName: "knitted21.png",
    minWidth: 2,
    maxWidth: 20,
    minHeight: 2,
    maxHeight: 22,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the knitted cup sleeve in the attached image. ` +
      `The sleeve is 44 stitches wide and 42 rows high. Center the motif on the middle front of the sleeve, following the cup’s curvature, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. Do not alter the cup, lid, or background — only add the motif to the sleeve. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sleeve, appearing like it was hand-knitted as part of it.`,
    itemName: "cup-sleeve-wool"
  },
  {
    item: "Boy in winter landscape",
    imageName: "knitted22.png",
    minWidth: 35,
    maxWidth: 71,
    minHeight: 40,
    maxHeight: 96,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the childrens knitted sweater in the attached image.` +
      `The sweater is 90 stitches wide and 130 rows high between the neckline and ribbing. Center the motif on the middle of the sweaters front,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the sweater to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment. `,
    itemName: "sweater-kid-DebbieBliss-babyCashmerino"
  },
  {
    item: "Woman with coffee at window",
    imageName: "knitted23.png",
    minWidth: 62,
    maxWidth: 120,
    minHeight: 110,
    maxHeight: 216,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the womans knitted sweater in the attached image.` +
      `The sweater is 125 stitches wide and 178 rows high between the neckline and ribbing. Center the motif on the middle of the sweaters front,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the sweater to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment. `,
    itemName: "sweater-woman-DebbieBliss-babyCashmerino"
  },
  {
    item: "Woman with coffee at window longer",
    imageName: "knitted24.png",
    minWidth: 62,
    maxWidth: 120,
    minHeight: 110,
    maxHeight: 216,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the womans knitted sweater in the attached image.` +
      `The sweater is 125 stitches wide and 178 rows high between the neckline and ribbing. Center the motif on the middle of the sweaters front,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the sweater to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment. `,
    itemName: "sweater-woman-DebbieBliss-babyCashmerino"
  },
  {
    item: "Knitted tote with cat",
    imageName: "knitted25.png",
    minWidth: 28,
    maxWidth: 64,
    minHeight: 22,
    maxHeight: 84,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the front side of the knitted tote bag in the attached image. ` +
      `The tote is 68 stitches wide and 88 rows high. Center the motif on the visible flat area of the bag (above the floor and below the opening), ` +
      `keeping its scale proportional and visually realistic as a knitted piece. ` +
      `Make sure the motif blends naturally into the texture and lighting of the bag, appearing like it was hand-knitted as part of the item.`,
    itemName: "tote-bag-cotton-aran"
  },
  {
    item: "Young boys in green sweater",
    imageName: "knitted26.png",
    minWidth: 40,
    maxWidth: 96,
    minHeight: 75,
    maxHeight: 126,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the young childrens knitted sweater in the attached image. ` +
      `The smaller sweater is 100 stitches wide and 132 rows high between the neckline and ribbing.` +
      `The larger sweater is 118 stitches wide and 164 rows high between the neckline and ribbing. Center the motif on the middle of each sweater’s front, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. Recolor the sweaters to the motif’s background color if needed. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment.`,
    itemName: "sweater-kid-green-cottonDK"
  },
  {
    item: "Man’s plain crew-neck sweater",
    imageName: "knitted27.png",
    minWidth: 57,
    maxWidth: 110,
    minHeight: 74,
    maxHeight: 144,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the man’s knitted sweater in the attached image. ` +
      `The sweater is 114 stitches wide and 174 rows high between the neckline and bottom ribbing. Center the motif on the middle of the sweater’s front, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. Recolor the sweater to the motif’s background color if needed. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment.`,
    itemName: "sweater-man-merinoExtraFine"
  },
  {
    item: "Winning boy 6 year",
    imageName: "knitted28.png",
    minWidth: 30,
    maxWidth: 90,
    minHeight: 60,
    maxHeight: 130,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the childrens knitted sweater in the attached image.` +
      `The sweater is 90 stitches wide and 130 rows high between the neckline and ribbing. Center the motif on the middle of the sweaters front,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the sweater to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment. `,
    itemName: "sweater-kid-DebbieBliss-babyCashmerino"
  },
  {
    item: "Sport bag",
    imageName: "knitted29.png",
    minWidth: 30,
    maxWidth: 66,
    minHeight: 45,
    maxHeight: 100,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the knitted sport bag in the attached image.` +
      `The sportbag is 70 stitches wide and 106 rows high. Center the motif on the middle of the sportbags front,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the sportbag to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sport bag, appearing like it was hand-knitted as part of the garment. `,
    itemName: "sportbag-kid-Drops-cottonmerino"
  },
  {
    item: "Santa sock",
    imageName: "knitted30.png",
    minWidth: 2,
    maxWidth: 24,
    minHeight: 2,
    maxHeight: 40,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the Sant's knitted socks in the attached image.` +
      `The sock is 24 stitches wide and 40 rows high between the ankle and ribbing. Repeat the motif in such way around the sock, that one is placed on the middle of the socks front,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the sock to the motifs background color. ` +
      `Make sure the motifs blend naturally into the texture and lighting of the sock, appearing like it was hand-knitted as part of the garment. `,
    itemName: "socks-santa-DebbieBliss-"
  },
  {
    item: "Baby blanket",
    imageName: "Knitted31.png",
    minWidth: 54,
    maxWidth: 100,
    minHeight: 92,
    maxHeight: 180,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the baby blanket in the attached image.` +
      `The blanket is 108 stitches wide exclusive the edges and 184 rows high exclusive the edges. Center the motif on the middle the blanket,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. Recolor the blanket to the motifs background color. ` +
      `Make sure the motif blends naturally into the texture and lighting of the blanket, appearing like it was hand-knitted as part of the garment. `,
    itemName: "babyblanket-bigMerino"
  },
  {
    item: "Green knitted tank top (flatlay)",
    imageName: "knitted32.png",
    minWidth: 60,
    maxWidth: 116,
    minHeight: 85,
    maxHeight: 150,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the knitted tank top in the attached image. ` +
      `The tank top is 120 stitches wide and 154 rows high. Center the motif on the main front panel, avoiding the ribbing at the hem and neckline, ` +
      `keeping its scale proportional and visually realistic as a knitted piece. ` +
      `Make sure the motif blends naturally into the texture and lighting of the garment, appearing like it was hand-knitted as part of it.`,
    itemName: "tanktop-cotton-viscose"
  },
  {
    item: "Woman sweater",
    imageName: "knitted33.png",
    minWidth: 45,
    maxWidth: 100,
    minHeight: 45,
    maxHeight: 135,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the sweater worn by the woman in the attached image.` +
      `The sweater is 100 stitches wide and 140 rows high. Center the motif on the front of the sweater,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment. `,
    itemName: "sweater-DebbieBliss"
  },
  {
    item: "Woman sweater",
    imageName: "knitted34.png",
    minWidth: 45,
    maxWidth: 100,
    minHeight: 45,
    maxHeight: 135,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the sweater worn by the woman in the attached image.` +
      `The sweater is 100 stitches wide and 140 rows high. Center the motif on the front of the sweater,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment. `,
    itemName: "sweater-DebbieBliss"
  },
  {
    item: "Woman sweater",
    imageName: "knitted35.png",
    minWidth: 45,
    maxWidth: 100,
    minHeight: 45,
    maxHeight: 135,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the sweater worn by the woman in the attached image.` +
      `The sweater is 100 stitches wide and 140 rows high. Center the motif on the front of the sweater,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment. `,
    itemName: "sweater-DebbieBliss"
  },
  {
    item: "Woman sweater",
    imageName: "knitted36.png",
    minWidth: 45,
    maxWidth: 100,
    minHeight: 45,
    maxHeight: 135,
    prompt: (width, height) =>
      `Place the attached knitting motif (${width} stitches wide x ${height} rows high) onto the sweater worn by the woman in the attached image.` +
      `The sweater is 100 stitches wide and 140 rows high. Center the motif on the front of the sweater,` +
      ` keeping its scale proportional and visually realistic as a knitted piece. ` +
      `Make sure the motif blends naturally into the texture and lighting of the sweater, appearing like it was hand-knitted as part of the garment. `,
    itemName: "sweater-DebbieBliss"
  }
];

export default predefinedSizeLimits;
