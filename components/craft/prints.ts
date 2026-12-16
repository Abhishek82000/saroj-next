const CATEGORY = "https://saroj-textile-store.b-cdn.net/category/";
const PRODUCTS = "https://saroj-textile-store.b-cdn.net/products/";
const MEDIA = "https://saroj-textile-store.b-cdn.net/media/";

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
  { id: "ikat", name: "Multicolour Ikat", src: PRODUCTS + "33341786596450.webp", alt: "Multicolour ikat print cotton fabric" },
  { id: "indigo", name: "Indigo Floral Buti", src: PRODUCTS + "43211790927274.webp", alt: "Indigo floral buti print cotton fabric" },
  { id: "mustard", name: "Mustard Motif", src: PRODUCTS + "89191794644151.webp", alt: "Mustard motif print cotton fabric" },
  { id: "madder", name: "Red Circles", src: PRODUCTS + "86581794648269.webp", alt: "Red circles print cotton fabric" },
  { id: "grey", name: "Grey Floral", src: PRODUCTS + "1961778056237.webp", alt: "Grey floral print cotton fabric" },
  { id: "lemon", name: "Lemon Slice", src: PRODUCTS + "95871789818973.webp", alt: "Lemon slice print cotton fabric" },
  { id: "melon", name: "Watermelon Check", src: PRODUCTS + "78091789818905.webp", alt: "Watermelon check print cotton fabric" },
];

/** A design-reference photograph of a finished piece (not a fabric): shown framed, with a "Design reference" tag. */
export interface RefPhoto { id: string; src: string; alt: string; w: number; h: number }

const portrait = (id: string, file: string, alt: string): RefPhoto => ({ id, src: MEDIA + file, alt, w: 1792, h: 2400 });
const landscape = (id: string, file: string, alt: string): RefPhoto => ({ id, src: MEDIA + file, alt, w: 2400, h: 1792 });

/** Reference photographs for each handmade page. The fabrics above stay the "cloth" on the drawn pieces. */
export const REF_PHOTOS = {
  jewellery: [
    portrait("jb-1", "1796001300529-oqzlyvcp.webp", "Pink gingham fabric-covered jewellery box with a lift-out tray, beside a floral zip case"),
    portrait("jb-2", "1796001260419-mfyfkbiz.webp", "Floral print jewellery box with necklace hooks and a pull-out drawer, beside a pink gingham travel case"),
    portrait("jb-3", "1796001206772-6z8ectsw.webp", "Kalamkari print two-tier jewellery box and a pink gingham ring box on the workshop table"),
  ],
  wallHangings: [
    portrait("wh-1", "1796002091815-uvscfx0r.webp", "Handmade fabric wall hanging in a traditional print"),
    portrait("wh-2", "1796002066898-u9wtedcs.webp", "Handmade print fabric wall hanging on a home wall"),
    portrait("wh-3", "1796002114203-ordsjxar.webp", "Handcrafted fabric wall decor piece"),
    portrait("wh-4", "1796002046102-2kxeaoxb.webp", "Colourful handmade wall hanging made with print fabric"),
    portrait("wh-5", "1796002039088-j0sqjktj.webp", "Handmade fabric wall hanging styled in a room"),
  ],
  trays: [
    portrait("tr-1", "1796001989471-lmnhjcqu.webp", "Handmade fabric-covered decorative tray"),
    portrait("tr-2", "1796001930644-iagbslzr.webp", "Fabric-covered cardboard trays in traditional prints"),
    portrait("tr-3", "1796001946397-qgbistb9.webp", "Pink gingham, floral and block-print fabric-covered decorative trays"),
    portrait("tr-4", "1796001914483-pznnejwh.webp", "Handmade decorative tray covered in print fabric"),
  ],
  deskOrganisers: [
    portrait("do-1", "1796001890665-cql2me52.webp", "Handmade fabric-covered desk organiser with stationery"),
    portrait("do-2", "1796001869614-thn7oflm.webp", "Fabric-covered desk organiser with a drawer, beside a scalloped pen holder"),
  ],
  tissueBoxes: [
    landscape("tb-1", "1796001810584-20psdrrv.webp", "Handmade fabric-covered tissue box"),
    landscape("tb-2", "1796001739354-p1mhax3b.webp", "Fabric-covered tissue boxes in pink floral, indigo and block prints"),
    landscape("tb-3", "1796001780091-a26do9n4.webp", "Handmade tissue box covered in traditional print fabric"),
    landscape("tb-4", "1796001761696-vptjdm4l.webp", "Print fabric tissue boxes for living rooms and offices"),
  ],
} satisfies Record<string, RefPhoto[]>;

export const print = (id: string) => PRINTS.find((p) => p.id === id) ?? PRINTS[0];

/** `style` for an element wrapped in one of the fabrics. */
export const fab = (src: string, pos = "center"): React.CSSProperties => ({
  backgroundImage: `url(${src})`,
  backgroundSize: "cover",
  backgroundPosition: pos,
});
