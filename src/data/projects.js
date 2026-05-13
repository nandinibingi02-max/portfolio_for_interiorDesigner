const image = (fileName) => `${import.meta.env.BASE_URL}assets/projects/${encodeURIComponent(fileName)}`;

export const categories = [
  "Bedroom Designs",
  "Kitchen Designs",
  "Living Hall Designs",
  "Cafe Interior Designs",
  "Workspace Designs",
];

export const projects = [
  {
    id: 1,
    title: "Elvino Cafe Interior",
    category: "Cafe Interior Designs",
    image: image("cafe.jpeg"),
    featured: true,
    description:
      "A cinematic cafe concept with branded marble backdrop, glowing arches, pendant lighting, patterned flooring, and balanced customer seating.",
  },
  {
    id: 2,
    title: "Champagne Bedroom Suite",
    category: "Bedroom Designs",
    image: image("work2.jpeg"),
    description:
      "Soft champagne panels, integrated wardrobes, sheer curtains, and warm ceiling lighting for a refined residential bedroom.",
  },
  {
    id: 3,
    title: "Boutique Dressing Wardrobe",
    category: "Bedroom Designs",
    image: image("work1.jpeg"),
    tall: true,
    description:
      "Smoked glass wardrobes, open display shelves, backlit oval mirror, vanity drawer, and marble flooring arranged like a private boutique.",
  },
  {
    id: 4,
    title: "Blush Modular Kitchen",
    category: "Kitchen Designs",
    image: image("kitchenview2.jpeg"),
    description:
      "A blush-toned L-shaped kitchen with marble counters, black framed shutters, overhead storage, and clean preparation zones.",
  },
  {
    id: 5,
    title: "Textured Living Lounge",
    category: "Living Hall Designs",
    image: image("livingroom.jpeg"),
    description:
      "A calm living room with sculpted 3D wall texture, white seating, curated artwork, wood accents, and teal highlights.",
  },
  {
    id: 6,
    title: "Chocolate Accent Bedroom",
    category: "Bedroom Designs",
    image: image("bedroomview1.jpeg"),
    description:
      "Rich brown wardrobes, fluted wall accents, glowing ceiling detail, and layered lighting for a premium bedroom mood.",
  },
  {
    id: 7,
    title: "Warm TV Feature Wall",
    category: "Living Hall Designs",
    image: image("halltvstand.jpeg"),
    description:
      "A modern hall TV wall with vertical wooden slats, illuminated display shelving, gold accents, and low storage.",
  },
  {
    id: 8,
    title: "Crockery Display Unit",
    category: "Living Hall Designs",
    image: image("crockery.jpeg"),
    description:
      "Glass shutters, warm internal lighting, closed storage, and a geometric backsplash for a polished dining-side unit.",
  },
  {
    id: 9,
    title: "Rose Gold Kitchen View",
    category: "Kitchen Designs",
    image: image("kitchenview1.jpeg"),
    description:
      "Glossy rose cabinetry, chimney focus, marble backsplash, display shelves, and compact cooking ergonomics.",
  },
  {
    id: 10,
    title: "Utility Kitchen Corner",
    category: "Kitchen Designs",
    image: image("kitchenview3.jpeg"),
    description:
      "A practical kitchen angle showing refrigerator placement, sink zone, dark glass shutters, and continuous marble cladding.",
  },
  {
    id: 11,
    title: "Wardrobe Wall Perspective",
    category: "Bedroom Designs",
    image: image("work3.jpeg"),
    description:
      "A storage-focused bedroom view with full-height wardrobes, black linear profiles, AC placement, and clean bed composition.",
  },
  {
    id: 12,
    title: "Compact Dressing Wardrobe",
    category: "Bedroom Designs",
    image: image("work4.jpeg"),
    description:
      "A narrow dressing wardrobe view with mirrored depth, compact storage planning, warm backlight, and easy wardrobe access.",
  },
  {
    id: 13,
    title: "Window Storage Bedroom",
    category: "Bedroom Designs",
    image: image("bedroomview2.jpeg"),
    description:
      "A coordinated bedroom with window-side seating, display shelves, wardrobe storage, and warm brown cream finishes.",
  },
  {
    id: 14,
    title: "Soft Grey Wardrobe Bedroom",
    category: "Bedroom Designs",
    image: image("WhatsApp Image 2026-05-11 at 10.00.14 AM.jpeg"),
    description:
      "A calm bedroom composition with full-height wardrobes, muted grey shutters, integrated loft storage, and soft cove lighting.",
  },
  {
    id: 15,
    title: "Marble TV Unit With Display Shelf",
    category: "Living Hall Designs",
    image: image("WhatsApp Image 2026-05-11 at 10.00.33 AM.jpeg"),
    description:
      "A refined TV unit with marble cladding, vertical wooden detail, floating base storage, and warm side display shelving.",
  },
  {
    id: 16,
    title: "Grey Fluted TV Unit",
    category: "Living Hall Designs",
    image: image("WhatsApp Image 2026-05-11 at 10.01.02 AM.jpeg"),
    description:
      "A sleek living hall TV unit with grey fluted panels, low cabinetry, side display shelves, and a clean neutral palette.",
  },
  {
    id: 17,
    title: "Chevron Wardrobe Bedroom",
    category: "Bedroom Designs",
    image: image("WhatsApp Image 2026-05-11 at 10.01.47 AM.jpeg"),
    description:
      "A bedroom planned with chevron-pattern wardrobe shutters, bedside comfort, window seating, and crisp ceiling lighting.",
  },
  {
    id: 18,
    title: "Blush Breakfast Counter Kitchen",
    category: "Kitchen Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.55.31 AM (1).jpeg"),
    description:
      "A blush-toned kitchen with marble breakfast counter, tall stools, upper glass shutters, and bright task zones.",
  },
  {
    id: 19,
    title: "Blush L-Shaped Modular Kitchen",
    category: "Kitchen Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.55.31 AM (2).jpeg"),
    description:
      "A compact L-shaped modular kitchen using blush cabinetry, black framed overheads, marble backsplash, and practical corner storage.",
  },
  {
    id: 20,
    title: "Lavender Wardrobe Bedroom",
    category: "Bedroom Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.55.31 AM.jpeg"),
    description:
      "A lavender bedroom with wide wardrobe storage, matching bed upholstery, daylight windows, and balanced wall art.",
  },
  {
    id: 21,
    title: "Mint Wardrobe Bedroom",
    category: "Bedroom Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.55.32 AM (1).jpeg"),
    description:
      "A fresh mint bedroom with full-height wardrobes, coordinated bed base, soft ceiling glow, and compact side storage.",
  },
  {
    id: 22,
    title: "Blush Kitchen With Glass Partition",
    category: "Kitchen Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.55.32 AM.jpeg"),
    description:
      "A warm kitchen layout with a marble island counter, high stools, glass partition detail, and glass-fronted overhead cabinetry.",
  },
  {
    id: 23,
    title: "Dressing Vanity With Display Storage",
    category: "Bedroom Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.55.47 AM.jpeg"),
    description:
      "A dressing vanity wall with illuminated round mirror, drawer storage, tall display shelves, and a clean white finish.",
  },
  {
    id: 24,
    title: "Compact Grey Utility Kitchen",
    category: "Kitchen Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.56.09 AM (1).jpeg"),
    description:
      "A compact grey utility kitchen with black overhead cabinets, tall storage, marble backsplash, and under-cabinet lighting.",
  },
  {
    id: 25,
    title: "U-Shaped Grey Kitchen",
    category: "Kitchen Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.56.09 AM.jpeg"),
    description:
      "A U-shaped grey kitchen with continuous counters, dark overhead shutters, window focus, and streamlined drawer storage.",
  },
  {
    id: 26,
    title: "Patterned Headboard Bedroom",
    category: "Bedroom Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.57.13 AM (1).jpeg"),
    description:
      "A bedroom with a patterned headboard wall, high horizontal windows, glass wardrobe shutters, and soft grey textures.",
  },
  {
    id: 27,
    title: "Smoked Glass Wardrobe Bedroom",
    category: "Bedroom Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.57.13 AM.jpeg"),
    description:
      "A bedroom perspective with smoked glass wardrobe shutters, overhead storage, bedside glow, and a calm neutral palette.",
  },
  {
    id: 28,
    title: "Long Grey Modular Kitchen",
    category: "Kitchen Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.57.14 AM (1).jpeg"),
    description:
      "A long grey modular kitchen wall with base units, black overheads, marble backsplash, and a strong horizontal window line.",
  },
  {
    id: 29,
    title: "Grey Kitchen With Refrigerator Bay",
    category: "Kitchen Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.57.14 AM (2).jpeg"),
    description:
      "A grey kitchen view with refrigerator placement, black upper shutters, marble cladding, and full-height storage.",
  },
  {
    id: 30,
    title: "Built-In Appliance Pantry Wall",
    category: "Kitchen Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.57.14 AM (3).jpeg"),
    description:
      "A kitchen pantry wall planned around a refrigerator, built-in appliance column, basket drawers, and matte grey cabinetry.",
  },
  {
    id: 31,
    title: "Wood Panel Wardrobe Bedroom",
    category: "Bedroom Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.57.14 AM (4).jpeg"),
    description:
      "A bedroom with warm wood wall paneling, full-height wardrobes, soft curtains, and a relaxed neutral bed composition.",
  },
  {
    id: 32,
    title: "Wood Headboard Feature Bedroom",
    category: "Bedroom Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.57.14 AM (5).jpeg"),
    description:
      "A premium bedroom view with a textured central headboard, vertical wood accents, wardrobe storage, and layered lighting.",
  },
  {
    id: 33,
    title: "Twin Study Workstation",
    category: "Workspace Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.57.14 AM (6).jpeg"),
    description:
      "A compact two-seat workstation with overhead storage, central display shelves, task chairs, and a balanced window layout.",
  },
  {
    id: 34,
    title: "Marble TV Unit With Black Display",
    category: "Living Hall Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.57.14 AM (7).jpeg"),
    description:
      "A living hall TV unit with marble texture, grey fluted paneling, black open display shelving, and floating base storage.",
  },
  {
    id: 35,
    title: "Wash Basin Vanity Unit",
    category: "Living Hall Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.57.14 AM.jpeg"),
    description:
      "A compact wash basin vanity with marble backdrop, round mirror, concealed storage, and a simple decorative ledge.",
  },
  {
    id: 36,
    title: "Netflix TV Feature Wall",
    category: "Living Hall Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.57.48 AM.jpeg"),
    description:
      "A modern TV feature wall with marble framing, dark vertical accent panel, floating shelves, and low console storage.",
  },
  {
    id: 37,
    title: "Mint Wardrobe Bedroom With Study",
    category: "Bedroom Designs",
    image: image("WhatsApp Image 2026-05-11 at 9.58.38 AM.jpeg"),
    description:
      "A mint bedroom with integrated wardrobe handles, window-side study desk, overhead cabinets, and soft recessed lighting.",
  },
];
