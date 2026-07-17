// Unsplash stock photography (free to use under Unsplash License)
const unsplash = (id, w = 1600, q = 80) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const heroImages = [
  {
    id: 1,
    url: unsplash('photo-1554118811-1e0d58224f24'),
    title: 'Cozy Café Interior',
    caption: 'Warm lighting, comfy corners, endless conversations',
  },
  {
    id: 2,
    url: unsplash('photo-1626074353765-517a681e40be'),
    title: 'Signature Karahi',
    caption: 'Sizzling, aromatic, and made with love',
  },
  {
    id: 3,
    url: unsplash('photo-1601050690597-df0568f70950'),
    title: 'Fresh Baked Naan',
    caption: 'Straight from the tandoor, every single time',
  },
  {
    id: 4,
    url: unsplash('photo-1571934811356-5cc061b6821f'),
    title: 'Aromatic Chai',
    caption: 'A cup that brings every good chat to life',
  },
  {
    id: 5,
    url: unsplash('photo-1513104890138-7c749659a591'),
    title: 'Wood-fired Pizza',
    caption: 'Beautifully plated, perfectly baked',
  },
];

export const galleryImages = [
  unsplash('photo-1559925393-8be0ec4767c8', 800),
  unsplash('photo-1521017432531-fbd92d768814', 800),
  unsplash('photo-1466978913421-dad2ebd01d17', 800),
  unsplash('photo-1493857671505-72967e2e2760', 800),
  unsplash('photo-1481833761820-0509d3217039', 800),
  unsplash('photo-1517248135467-4c7edcad34c4', 800),
];

export const aboutImage = unsplash('photo-1521017432531-fbd92d768814', 1000);
