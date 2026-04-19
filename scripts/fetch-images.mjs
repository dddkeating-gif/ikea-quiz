import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "products");
const DATA_DIR = path.join(ROOT, "data");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  Accept: "application/json",
};

const PRODUCTS = [
  { name: "BILLY", searchQuery: "billy bookcase", category: "Shelving", funFact: "BILLY bookcases are produced every 5 seconds — over 100 million have been sold worldwide since 1979." },
  { name: "KALLAX", searchQuery: "kallax shelf unit", category: "Shelving", funFact: "KALLAX replaced the beloved EXPEDIT in 2014, causing a wave of protests from vinyl record collectors." },
  { name: "POÄNG", searchQuery: "poang armchair", category: "Seating", funFact: "The POÄNG chair has been in production since 1976 and sells about 1.5 million units every year." },
  { name: "LACK", searchQuery: "lack side table", category: "Tables", funFact: "The LACK side table uses a hollow honeycomb core, making it incredibly light yet strong enough to stand on." },
  { name: "MALM", searchQuery: "malm dresser", category: "Bedroom", funFact: "MALM is named after a Swedish word meaning 'ore' — fitting for a piece designed in the mineral-rich Småland region." },
  { name: "EKTORP", searchQuery: "ektorp sofa", category: "Seating", funFact: "EKTORP is named after a manor house in Södermanland, Sweden, and was designed to have washable slipcovers." },
  { name: "KLIPPAN", searchQuery: "klippan loveseat", category: "Seating", funFact: "The KLIPPAN loveseat has been an IKEA staple since 1980 and is named after a town in southern Sweden." },
  { name: "FRAKTA", searchQuery: "frakta bag", category: "Accessories", funFact: "The iconic blue FRAKTA bag costs under $1, carries 55 lbs, and has inspired high-fashion imitations costing thousands." },
  { name: "STRANDMON", searchQuery: "strandmon wing chair", category: "Seating", funFact: "The STRANDMON wing chair is inspired by the classic IKEA MK chair from 1951, one of IKEA's earliest furniture designs." },
  { name: "HEMNES", searchQuery: "hemnes dresser", category: "Bedroom", funFact: "HEMNES is named after a village in Nordland, Norway, and is one of IKEA's most popular traditional-style series." },
  { name: "PAX", searchQuery: "pax wardrobe", category: "Storage", funFact: "PAX means 'peace' in Latin — IKEA wardrobes are named after peaceful words to invoke calm bedroom vibes." },
  { name: "BESTÅ", searchQuery: "besta tv unit", category: "Storage", funFact: "BESTÅ is one of IKEA's most modular systems with over 2,000 possible combinations of frames, doors, and shelves." },
  { name: "KIVIK", searchQuery: "kivik sofa", category: "Seating", funFact: "KIVIK is named after a small town in southern Sweden famous for its ancient Bronze Age tomb, Kivik King's Grave." },
  { name: "ANTILOP", searchQuery: "antilop high chair", category: "Children", funFact: "The ANTILOP high chair costs about $20 and is considered by pediatricians to be one of the best high chairs available." },
  { name: "TROFAST", searchQuery: "trofast storage", category: "Children", funFact: "TROFAST means 'faithful' in Swedish — it's designed to be a loyal companion growing with your child's storage needs." },
  { name: "RÅSKOG", searchQuery: "raskog cart", category: "Storage", funFact: "The RÅSKOG trolley went viral on social media as the ultimate hack for organizing everything from art supplies to bar carts." },
  { name: "DUKTIG", searchQuery: "duktig play kitchen", category: "Children", funFact: "DUKTIG means 'well-behaved' in Swedish, and the play kitchen has become the most-hacked IKEA product on Pinterest." },
  { name: "FRIHETEN", searchQuery: "friheten sofa bed", category: "Seating", funFact: "FRIHETEN means 'freedom' in Swedish — its sofa-to-bed conversion and hidden storage make it a small-apartment hero." },
  { name: "VITTSJÖ", searchQuery: "vittsjo shelf", category: "Shelving", funFact: "VITTSJÖ is named after a Swedish lake and its minimal steel-and-glass design has made it a favorite for modern interiors." },
  { name: "IVAR", searchQuery: "ivar shelving", category: "Shelving", funFact: "IVAR has been in production since 1968, making it one of the longest-running items in the entire IKEA catalogue." },
  { name: "MICKE", searchQuery: "micke desk", category: "Desks", funFact: "The MICKE series was created to maximize functionality in small spaces and can be customized with various add-on units." },
  { name: "ALEX", searchQuery: "alex drawer unit", category: "Storage", funFact: "ALEX drawer units are incredibly popular among beauty gurus and gamers for organizing makeup and desk setups respectively." },
  { name: "RENS", searchQuery: "rens sheepskin", category: "Textiles", funFact: "The RENS sheepskin rug is famously used by the set designers of Game of Thrones to make capes for the Night's Watch." },
  { name: "DETOLF", searchQuery: "detolf glass-door cabinet", category: "Storage", funFact: "The DETOLF glass-door cabinet is widely beloved by collectors worldwide to display everything from action figures to fine china." },
  { name: "RIBBA", searchQuery: "ribba frame", category: "Decoration", funFact: "RIBBA frames have been an IKEA staple for over two decades, known for their simple lines that don't distract from the artwork." },
  { name: "TARVA", searchQuery: "tarva bed frame", category: "Bedroom", funFact: "The TARVA series is made of untreated solid pine wood, making it a favorite blank canvas for DIY enthusiasts to paint and stain." },
  { name: "POKAL", searchQuery: "pokal glass", category: "Dining", funFact: "POKAL glasses are designed to withstand both hot and cold beverages, making them one of the most versatile items in IKEA's glassware." },
  { name: "SYMFONISK", searchQuery: "symfonisk speaker", category: "Electronics", funFact: "The SYMFONISK series was developed in collaboration with Sonos to beautifully merge high-quality sound into everyday furniture." },
  { name: "MARKUS", searchQuery: "markus office chair", category: "Office", funFact: "The MARKUS office chair has been approved for office use, meeting the highest standards for stability and durability since its introduction." },
  { name: "MAMMUT", searchQuery: "mammut children's chair", category: "Children", funFact: "Designed in 1993, the MAMMUT series was inspired by the shapes of cartoon furniture and remains a robust favorite for kids' rooms." },
  { name: "GLADOM", searchQuery: "gladom tray table", category: "Tables", funFact: "The GLADOM tray table features a removable tray top, making it super convenient for serving snacks and drinks." },
  { name: "LOHALS", searchQuery: "lohals rug", category: "Textiles", funFact: "The LOHALS rug is made entirely of jute, bringing a piece of nature indoors and being highly durable for high-traffic areas." },
  { name: "VAPPEBY", searchQuery: "vappeby speaker lamp", category: "Electronics", funFact: "The VAPPEBY bluetooth speaker lamp was designed for outdoor use and even includes a built-in Spotify Tap feature." },
  { name: "BEKANT", searchQuery: "bekant desk", category: "Office", funFact: "The BEKANT desk series has a sit/stand option to promote healthier work habits, and comes with a generous 10-year warranty." },
  { name: "FABRIKÖR", searchQuery: "fabrikor glass-door cabinet", category: "Storage", funFact: "Inspired by vintage medical cabinets, the FABRIKÖR adds an industrial touch to any space while keeping your valuables safe." },
  { name: "SINNERLIG", searchQuery: "sinnerlig pendant lamp", category: "Lighting", funFact: "Designed by Ilse Crawford, the SINNERLIG pendant lamp is handmade from bamboo and creates a warm, welcoming glow." },
  { name: "KURA", searchQuery: "kura reversible bed", category: "Children", funFact: "The KURA reversible bed can flip upside down to turn a low bed into a cool loft bed as the child grows older." },
  { name: "STOCKHOLM", searchQuery: "stockholm bowl", category: "Living Room", funFact: "The STOCKHOLM series represents IKEA's premium collection, focusing on high-quality materials like walnut, blown glass, and velvet." },
  { name: "NORDEN", searchQuery: "norden gateleg table", category: "Tables", funFact: "The NORDEN gateleg table features six practical drawers under its drop-leaves, making it the ultimate space-saving dining solution." },
  { name: "APTITLIG", searchQuery: "aptitlig chopping board", category: "Kitchen", funFact: "The APTITLIG chopping board is made of bamboo, an easy-care, durable natural material that is also gentle on your knives." },
];

function sanitizeName(name) {
  return name.toLowerCase().replace(/[åä]/g, "a").replace(/ö/g, "o");
}

async function searchIkeaAPI(query) {
  const url = `https://sik.search.blue.cdtapps.com/us/en/search-result-page?q=${encodeURIComponent(query)}&size=5&types=PRODUCT`;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) {
    console.log(`  API returned ${res.status} for "${query}"`);
    return null;
  }
  const data = await res.json();
  const items = data?.searchResultPage?.products?.main?.items || [];
  return items;
}

async function getImageUrlFromSearch(product) {
  // Try IKEA search API first
  const items = await searchIkeaAPI(product.searchQuery);
  if (items && items.length > 0) {
    // Find the first item that matches the product name
    const matching = items.find(
      (i) => i.product?.name?.toUpperCase() === product.name.toUpperCase()
    );
    const item = matching || items[0];
    const imageUrl = item?.product?.mainImageUrl;
    if (imageUrl) {
      // Replace _s5 with _s5 for high quality (or modify as needed)
      return imageUrl;
    }
  }
  return null;
}

async function downloadImage(imageUrl) {
  const res = await fetch(imageUrl, {
    headers: {
      "User-Agent": HEADERS["User-Agent"],
      Accept: "image/*,*/*",
      Referer: "https://www.ikea.com/",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function processAndSave(imageBuffer, outputPath) {
  await sharp(imageBuffer)
    .resize(800, 800, { fit: "contain", background: { r: 255, g: 255, b: 255 } })
    .flatten({ background: { r: 255, g: 255, b: 255 } })
    .jpeg({ quality: 85 })
    .toFile(outputPath);
}

async function processProduct(product) {
  const outputPath = path.join(OUT_DIR, `${sanitizeName(product.name)}.jpg`);

  if (fs.existsSync(outputPath)) {
    const stats = fs.statSync(outputPath);
    if (stats.size > 20000) {
      console.log(`⏭️  ${product.name} — already exists (${(stats.size / 1024).toFixed(0)}KB)`);
      return { ...product, imagePath: `/products/${path.basename(outputPath)}`, success: true };
    }
    fs.unlinkSync(outputPath);
  }

  try {
    // First try IKEA search API
    const imageUrl = await getImageUrlFromSearch(product);
    if (imageUrl) {
      console.log(`  📥 ${product.name}: ${imageUrl.substring(0, 80)}...`);
      const imageBuffer = await downloadImage(imageUrl);
      await processAndSave(imageBuffer, outputPath);
      console.log(`✅ ${product.name} — saved from IKEA API`);
      return { ...product, imagePath: `/products/${path.basename(outputPath)}`, success: true };
    }

    // Fallback: try direct IKEA image URL pattern
    const slug = product.searchQuery.replace(/\s+/g, "-").toLowerCase();
    const directUrl = `https://www.ikea.com/us/en/images/products/${slug}__s5.jpg`;
    try {
      console.log(`  📥 ${product.name}: trying direct URL...`);
      const imageBuffer = await downloadImage(directUrl);
      await processAndSave(imageBuffer, outputPath);
      console.log(`✅ ${product.name} — saved from direct URL`);
      return { ...product, imagePath: `/products/${path.basename(outputPath)}`, success: true };
    } catch {
      // ignore
    }

    console.log(`⚠️  ${product.name} — no image found`);
    return { ...product, imagePath: null, success: false };
  } catch (err) {
    console.log(`⚠️  ${product.name} — error: ${err.message}`);
    return { ...product, imagePath: null, success: false };
  }
}

async function main() {
  console.log("🏠 IKEA Product Image Fetcher (v3 - IKEA API)");
  console.log("=".repeat(50));

  const results = [];

  for (const product of PRODUCTS) {
    const result = await processProduct(product);
    results.push(result);
    await new Promise((r) => setTimeout(r, 500));
  }

  const successful = results.filter((r) => r.success);
  const failed = results.filter((r) => !r.success);

  console.log("\n" + "=".repeat(50));
  console.log(`✅ Successful: ${successful.length}`);
  if (failed.length > 0) {
    console.log(`⚠️  Failed: ${failed.length} — ${failed.map((f) => f.name).join(", ")}`);
    // For failed products, create professional placeholder images
    for (const product of failed) {
      const outputPath = path.join(OUT_DIR, `${sanitizeName(product.name)}.jpg`);
      const svg = `<svg width="800" height="800" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="800" fill="#F5F5F5"/>
        <rect x="150" y="150" width="500" height="500" rx="24" fill="#EEEEEE"/>
        <text x="400" y="370" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="bold" fill="#333333" text-anchor="middle">${product.name}</text>
        <text x="400" y="430" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#888888" text-anchor="middle">${product.category}</text>
        <text x="400" y="700" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#BBBBBB" text-anchor="middle">IKEA</text>
      </svg>`;
      await sharp(Buffer.from(svg)).jpeg({ quality: 85 }).toFile(outputPath);
      product.imagePath = `/products/${path.basename(outputPath)}`;
      product.success = true;
      console.log(`🎨 ${product.name} — created placeholder`);
    }
  }

  // Write products.ts
  const tsContent = `export interface IkeaProduct {
  name: string;
  category: string;
  imagePath: string;
  funFact: string;
}

export const products: IkeaProduct[] = [
${results
  .map(
    (p) => `  {
    name: ${JSON.stringify(p.name)},
    category: ${JSON.stringify(p.category)},
    imagePath: ${JSON.stringify(p.imagePath)},
    funFact: ${JSON.stringify(p.funFact)},
  }`
  )
  .join(",\n")}
];
`;

  fs.writeFileSync(path.join(DATA_DIR, "products.ts"), tsContent);
  console.log(`\n📝 Generated src/data/products.ts with ${results.length} products`);
}

main().catch(console.error);
