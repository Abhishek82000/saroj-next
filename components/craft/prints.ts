const CATEGORY = "https://saroj-textile-store.b-cdn.net/category/";
const PRODUCTS = "https://saroj-textile-store.b-cdn.net/products/";

/** The house's own print fabrics (category photographs), used as the "cloth" wrapped round the CSS-built products. */
export const FABRIC = {
  ajrakh: CATEGORY + "17934477967332.webp",
  jaipur: CATEGORY + "17934407095820.webp",
  kalamkari: CATEGORY + "17934469044951.webp",
  garden: CATEGORY + "17934447436525.webp",
  jugal: CATEGORY + "17934453928552.webp",
  paisley: CATEGORY + "17934465371734.webp",
} as const;

export interface Print { id: string; name: string; src: string; /** Alt text: what the photo shows. */ alt: string }

/** Seven print fabrics from the shop floor (1200×1600 product photos), offered as the cloth a piece can be wrapped in. */
export const PRINTS: Print[] = [
  { id: "ikat", name: "Multicolour Ikat", src: PRODUCTS + "1796001260419-mfyfkbiz.webp", alt: "Multicolour ikat print cotton fabric" },
  { id: "indigo", name: "Indigo Floral Buti", src: PRODUCTS + "1796001869614-thn7oflm.webp", alt: "Indigo floral buti print cotton fabric" },
  { id: "mustard", name: "Mustard Motif", src: PRODUCTS + "1796001946397-qgbistb9.webp", alt: "Mustard motif print cotton fabric" },
  { id: "madder", name: "Red Circles", src: PRODUCTS + "86581794648269.webp", alt: "Red circles print cotton fabric" },
  { id: "grey", name: "Grey Floral", src: PRODUCTS + "1961778056237.webp", alt: "Grey floral print cotton fabric" },
  { id: "lemon", name: "Lemon Slice", src: PRODUCTS + "1796001739354-p1mhax3b.webp", alt: "Lemon slice print cotton fabric" },
  { id: "melon", name: "Watermelon Check", src: PRODUCTS + "78091789818905.webp", alt: "Watermelon check print cotton fabric" },
];

export const print = (id: string) => PRINTS.find((p) => p.id === id) ?? PRINTS[0];

/** `style` for an element wrapped in one of the fabrics. */
export const fab = (src: string, pos = "center"): React.CSSProperties => ({
  backgroundImage: `url(${src})`,
  backgroundSize: "cover",
  backgroundPosition: pos,
});
