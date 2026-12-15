// Keep the first three IDs mapped to the original positional bag format.
export const products = [
  {
    id: "BB-COURT",
    name: "Basketball",
    product: "All-court basketball",
    detail: "Size 7 · Indoor / outdoor",
    price: 38,
    clip: "basketball",
  },
  {
    id: "SC-MATCH",
    name: "Soccer",
    product: "Match soccer ball",
    detail: "Size 5 · Outdoor",
    price: 32,
    clip: "soccer",
  },
  {
    id: "ST-PLATE",
    name: "Strength",
    product: "Training plate pair",
    detail: "2 × 10 lb · Olympic fit",
    price: 54,
    clip: "strength",
  },
  {
    id: "BB-INDOOR",
    name: "Basketball",
    product: "Indoor basketball",
    detail: "Size 7 · Composite cover",
    price: 48,
    clip: "indoor-ball",
  },
  {
    id: "BB-PACK6",
    name: "Basketball",
    product: "Basketball six-pack",
    detail: "6 all-court balls · Size 7",
    price: 198,
    badge: "6 PACK",
    clip: "basketball",
  },
  {
    id: "SC-TRAIN",
    name: "Soccer",
    product: "Training soccer ball",
    detail: "Size 4 · Practice",
    price: 22,
    clip: "training-ball",
  },
  {
    id: "SC-CONES",
    name: "Soccer",
    product: "Training cones",
    detail: "20 markers · Carry rack",
    price: 28,
    clip: "cones",
  },
  {
    id: "ST-BANDS",
    name: "Strength",
    product: "Resistance bands",
    detail: "Activation set · Paired handles",
    price: 24,
    clip: "bands",
  },
  {
    id: "ST-MED",
    name: "Strength",
    product: "Medicine ball",
    detail: "Textured rubber · Partner drills",
    price: 34,
    clip: "medicine",
  },
];
export function readBag() {
  let stored;
  try {
    stored = JSON.parse(localStorage.getItem("fieldwork-bag"));
  } catch {}
  return Object.fromEntries(
    products.map(({ id }, i) => {
      const quantity = Array.isArray(stored) ? stored[i] : stored?.[id];
      return [
        id,
        Number.isSafeInteger(quantity)
          ? Math.max(0, Math.min(quantity, 99))
          : 0,
      ];
    }),
  );
}
