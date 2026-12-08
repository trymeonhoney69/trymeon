/* ============================================================
   PRODUCT DATA
   ------------------------------------------------------------
   This is the ONLY file you need to touch to add or change
   products. Each object below is one product. Prices are in
   NPR (Nepali Rupees) — formatPrice() below adds the "Rs." and
   thousands separator automatically, so just enter plain numbers.

   HOW TO ADD A PRODUCT:
   1. Copy one of the objects below and paste it into the array.
   2. Give it a new unique "id" (no spaces, e.g. "wool-coat-02").
   3. Fill in name, price, category, sizes, description.
   4. Set "image" to the path of your product photo, e.g.
      "images/wool-coat.jpg" (put the photo file in /images).
      If you leave "image" blank, a placeholder swatch is shown
      automatically so the site still looks finished.
   Orders are placed as Cash on Delivery — see js/config.js to
   set the WhatsApp number / email that orders get sent to.
   ============================================================ */

const PRODUCTS = [
  {
    id: "raw-edge-jacket",
    name: "Raw-Edge Jacket",
    price: 4200,
    category: "Outerwear",
    swatchColor: "#c9c2ac",
    colorways: [
      { name: "Raw Canvas", hex: "#c9c2ac" },
      { name: "Ink Black", hex: "#2b2b28" },
      { name: "Olive", hex: "#8a7f68" },
    ],
    image: "",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "An unlined jacket cut from a single bolt of raw canvas, left deliberately unfinished at the hem. Each one frays a little differently.",
    details: {
      Fabric: "12oz raw cotton canvas",
      Fit: "Boxy, true to size",
      Made: "Designed in-house",
      Care: "Cold wash, hang dry",
    },
  },
  {
    id: "seam-line-trouser",
    name: "Seam-Line Trouser",
    price: 2800,
    category: "Bottoms",
    swatchColor: "#a9a48f",
    colorways: [
      { name: "Stone", hex: "#a9a48f" },
      { name: "Black", hex: "#111111" },
    ],
    image: "",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Straight-leg trousers with the construction seams left visible on the outside, chalk-marked before stitching by hand.",
    details: {
      Fabric: "Mid-weight cotton twill",
      Fit: "Straight leg, mid rise",
      Made: "Designed in-house",
      Care: "Machine wash cold",
    },
  },
  {
    id: "pinned-wrap-top",
    name: "Pinned Wrap Top",
    price: 1900,
    category: "Tops",
    swatchColor: "#bfae8e",
    colorways: [
      { name: "Sand", hex: "#bfae8e" },
      { name: "Red", hex: "#d2231c" },
      { name: "Black", hex: "#111111" },
    ],
    image: "",
    sizes: ["XS", "S", "M", "L"],
    description:
      "A wrap top that closes with an exposed pin instead of a button, referencing the fitting-room stage of pattern-making.",
    details: {
      Fabric: "Cotton poplin",
      Fit: "Relaxed, wraps to fit",
      Made: "Designed in-house",
      Care: "Hand wash cold",
    },
  },
  {
    id: "everyday-tote",
    name: "Everyday Tote",
    price: 1200,
    category: "Accessories",
    swatchColor: "#9a9481",
    colorways: [{ name: "Natural", hex: "#9a9481" }],
    image: "",
    sizes: ["One Size"],
    description:
      "A simple canvas tote built for daily use — big enough for a laptop, small enough not to get in the way.",
    details: {
      Fabric: "Cotton canvas",
      Fit: "One size",
      Made: "Designed in-house",
      Care: "Spot clean",
    },
  },
];

/* -------- placeholder swatch (used when no image is set) -------- */
function swatchSVG(color, label) {
  return `
    <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="${color}"/>
      <g opacity="0.35" stroke="#1c1e18" stroke-width="1.5" stroke-dasharray="6 6">
        <line x1="16" y1="16" x2="284" y2="16"/>
        <line x1="16" y1="384" x2="284" y2="384"/>
        <line x1="16" y1="16" x2="16" y2="384"/>
        <line x1="284" y1="16" x2="284" y2="384"/>
        <line x1="16" y1="16" x2="284" y2="384"/>
      </g>
      <text x="150" y="376" text-anchor="middle" font-family="monospace" font-size="11"
            fill="#1c1e18" opacity="0.55" letter-spacing="1">${label}</text>
    </svg>`;
}

/* -------- helpers used by shop.html / product.html -------- */
function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function formatPrice(n) {
  return "Rs. " + n.toLocaleString("en-IN");
}
