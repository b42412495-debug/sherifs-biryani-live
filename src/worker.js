const SESSION_TTL_SEC = 12 * 60 * 60;
const DONE_TTL_MS = 10 * 60 * 1000;
const MAX_JSON_BYTES = 65536;

const DEFAULT_CONFIG = {
  restaurantName: "Shariff's Biryani / Meridian Cafe",
  lat: 12.6815,
  lng: 77.469,
  radiusMeters: 150,
  geofenceEnabled: true,
  geofenceDefaultActivated: true,
  mapsUrl: "https://maps.app.goo.gl/N5HTbVsyDXgn3hRh6",
  tableCount: 10,
  tableNames: {},
};

const DEFAULT_MENU = [
  { id: "biryani-rice", category: "Biryanis", name: "Biryani Rice", desc: "Fragrant saffron dum rice", price: 80, tag: "Biryanis" },
  { id: "chicken-biryani", category: "Biryanis", name: "Chicken Biryani", desc: "Tender chicken pieces cooked on dum with aromatic rice", price: 129, tag: "Bestseller" },
  { id: "mutton-biryani", category: "Biryanis", name: "Mutton Biryani", desc: "Tender mutton layered with saffron rice", price: 280, tag: "Chef's Pick" },
  { id: "rumali-roti", category: "Indian Breads", name: "Rumali Roti", desc: "Soft thin hand-tossed rumali roti", price: 20, tag: "Indian Breads" },
  { id: "kerala-paratha", category: "Indian Breads", name: "Kerala Paratha", desc: "Flaky layered Malabar paratha", price: 30, tag: "Indian Breads" },
  { id: "butter-chicken", category: "Gravies", name: "Butter Chicken", desc: "Rich creamy tomato butter gravy", price: 180, tag: "Gravies" },
  { id: "hyderabadi-chicken", category: "Gravies", name: "Hyderabadi Chicken", desc: "Spicy Hyderabadi style chicken gravy", price: 180, tag: "Gravies" },
  { id: "classic-shawarma", category: "Shawarma", name: "Classic Shawarma", desc: "Juicy grilled chicken roll with garlic mayo", price: 100, tag: "Shawarma" },
  { id: "special-shawarma", category: "Shawarma", name: "Special Shawarma (Peri Peri / Tandoori)", desc: "Peri Peri or Tandoori spiced shawarma", price: 120, tag: "Shawarma" },
  { id: "espresso", category: "Coffee & Tea", name: "Espresso", desc: "Strong single-shot espresso", price: 70, tag: "Coffee" },
  { id: "cappuccino", category: "Coffee & Tea", name: "Cappuccino", desc: "Rich espresso with steamed milk foam", price: 109, tag: "Coffee" },
  { id: "filter-coffee", category: "Coffee & Tea", name: "Filter Coffee", desc: "Traditional South Indian filter coffee", price: 30, tag: "Coffee" },
  { id: "hot-chocolate", category: "Coffee & Tea", name: "Hot Chocolate", desc: "Warm velvety cocoa", price: 80, tag: "Coffee" },
  { id: "cold-coffee-classic", category: "Coffee & Tea", name: "Cold Coffee Classic", desc: "Chilled blended iced coffee", price: 90, tag: "Coffee" },
  { id: "masala-chai", category: "Coffee & Tea", name: "Masala Chai", desc: "Spiced Indian milk tea", price: 20, tag: "Tea" },
  { id: "green-lemon-tea", category: "Coffee & Tea", name: "Green Tea / Lemon Tea", desc: "Refreshing brewed green or lemon tea", price: 30, tag: "Tea" },
  { id: "hot-mocha", category: "Coffee & Tea", name: "Hot Mocha", desc: "Chocolate-infused hot coffee", price: 30, tag: "Coffee" },
  { id: "cold-coffee-shake", category: "Shakes", name: "Cold Coffee Shake", desc: "Creamy cold coffee shake", price: 60, tag: "Shakes" },
  { id: "chocolate-shake", category: "Shakes", name: "Chocolate Shake", desc: "Thick chocolate milkshake", price: 70, tag: "Shakes" },
  { id: "oreo-shake", category: "Shakes", name: "Oreo Shake", desc: "Crushed Oreo cookies & cream shake", price: 70, tag: "Shakes" },
  { id: "peanut-butter-shake", category: "Shakes", name: "Peanut Butter Shake", desc: "Rich creamy peanut butter shake", price: 70, tag: "Shakes" },
  { id: "butterscotch-shake", category: "Shakes", name: "Butterscotch Shake", desc: "Sweet caramelized butterscotch shake", price: 70, tag: "Shakes" },
  { id: "strawberry-shake", category: "Shakes", name: "Strawberry Shake", desc: "Fresh strawberry milkshake", price: 60, tag: "Shakes" },
  { id: "banana-shake", category: "Shakes", name: "Banana Shake", desc: "Fresh blended banana shake", price: 65, tag: "Shakes" },
  { id: "kitkat-shake", category: "Shakes", name: "Kit Kat Shake", desc: "Crunchy Kit Kat chocolate shake", price: 70, tag: "Shakes" },
  { id: "virgin-mojito", category: "Mocktails & Juices", name: "Virgin Mojito", desc: "Mint, lime & sparkling fizz", price: 89, tag: "Mocktails" },
  { id: "blue-lagoon", category: "Mocktails & Juices", name: "Blue Lagoon", desc: "Chilled citrus blue curacao cooler", price: 89, tag: "Mocktails" },
  { id: "strawberry-cooler", category: "Mocktails & Juices", name: "Strawberry Cooler", desc: "Refreshing strawberry fizz", price: 89, tag: "Mocktails" },
  { id: "green-apple-fizz", category: "Mocktails & Juices", name: "Green Apple Fizz", desc: "Crisp green apple sparkler", price: 89, tag: "Mocktails" },
  { id: "mint-cooler", category: "Mocktails & Juices", name: "Mint Cooler", desc: "Garden mint & lemon refresher", price: 89, tag: "Mocktails" },
  { id: "watermelon-cooler", category: "Mocktails & Juices", name: "Watermelon Cooler", desc: "Chilled watermelon refresher", price: 89, tag: "Mocktails" },
  { id: "cranberry", category: "Mocktails & Juices", name: "Cranberry", desc: "Chilled cranberry cooler", price: 89, tag: "Mocktails" },
  { id: "lemon-soda", category: "Mocktails & Juices", name: "Lemon Soda", desc: "Fresh lime sparkling soda", price: 50, tag: "Juices" },
  { id: "mousambi", category: "Mocktails & Juices", name: "Mousambi Juice", desc: "Fresh sweet lime juice", price: 50, tag: "Juices" },
  { id: "classic-veg-sandwich", category: "Sandwiches & Wraps", name: "Classic Veg Sandwich", desc: "Fresh veggies & herb spread", price: 70, tag: "Sandwiches" },
  { id: "bombay-grilled-sandwich", category: "Sandwiches & Wraps", name: "Bombay Grilled Sandwich", desc: "Crispy spiced Bombay-style toastie", price: 80, tag: "Sandwiches" },
  { id: "paneer-tikka-sandwich", category: "Sandwiches & Wraps", name: "Paneer Tikka Sandwich", desc: "Grilled smoky paneer tikka filling", price: 90, tag: "Sandwiches" },
  { id: "club-sandwich", category: "Sandwiches & Wraps", name: "Club Sandwich", desc: "Triple-layered toasted club sandwich", price: 90, tag: "Sandwiches" },
  { id: "corn-cheese-sandwich", category: "Sandwiches & Wraps", name: "Corn and Cheese Sandwich", desc: "Sweet corn & melted cheese", price: 70, tag: "Sandwiches" },
  { id: "chicken-tikka-roll", category: "Sandwiches & Wraps", name: "Chicken Tikka Roll", desc: "Spiced chicken tikka wrapped warm", price: 80, tag: "Wraps" },
  { id: "chicken-wrap", category: "Sandwiches & Wraps", name: "Chicken Wrap", desc: "Grilled chicken & crisp veggies wrap", price: 80, tag: "Wraps" },
  { id: "egg-mayo-sandwich", category: "Sandwiches & Wraps", name: "Egg Mayo Sandwich", desc: "Creamy egg salad sandwich", price: 60, tag: "Sandwiches" },
  { id: "peri-peri-fries", category: "Snacks", name: "Peri Peri Fries", desc: "Crispy fries tossed in peri peri spice", price: 69, tag: "Snacks" },
  { id: "fries", category: "Snacks", name: "Fries", desc: "Classic golden salted french fries", price: 59, tag: "Snacks" },
  { id: "loaded-fries", category: "Snacks", name: "Loaded Fries", desc: "Cheese & sauce loaded fries", price: 90, tag: "Snacks" },
  { id: "loaded-nachos", category: "Snacks", name: "Loaded Nachos", desc: "Crispy nachos with cheese & salsa", price: 90, tag: "Snacks" },
  { id: "chicken-popcorn", category: "Snacks", name: "Chicken Popcorn", desc: "Bite-sized crispy chicken popcorn", price: 110, tag: "Snacks" },
  { id: "loaded-chicken-popcorn", category: "Snacks", name: "Loaded Chicken Popcorn", desc: "Saucy cheese-loaded chicken popcorn", price: 130, tag: "Snacks" },
  { id: "veg-spring-roll", category: "Snacks", name: "Veg Spring Roll", desc: "Crispy golden vegetable spring rolls", price: 60, tag: "Snacks" },
  { id: "nuggets", category: "Snacks", name: "Nuggets", desc: "Crispy golden nuggets", price: 60, tag: "Snacks" },
  { id: "margherita-pizza", category: "Pizza & Burgers", name: "Margherita Pizza", desc: "Classic mozzarella & tomato basil", price: 110, tag: "Pizza" },
  { id: "farmhouse-pizza", category: "Pizza & Burgers", name: "Farmhouse Pizza", desc: "Loaded fresh farm veggies & cheese", price: 139, tag: "Pizza" },
  { id: "chicken-tikka-pizza", category: "Pizza & Burgers", name: "Chicken Tikka Pizza", desc: "Smoky chicken tikka & mozzarella", price: 179, tag: "Pizza" },
  { id: "veggie-deluxe-pizza", category: "Pizza & Burgers", name: "Veggie Deluxe Pizza", desc: "Assorted bell peppers, olives & corn", price: 139, tag: "Pizza" },
  { id: "classic-burger", category: "Pizza & Burgers", name: "Classic Burger", desc: "Crispy patty, lettuce & house sauce", price: 109, tag: "Burger" },
  { id: "cheese-burger", category: "Pizza & Burgers", name: "Cheese Burger", desc: "Melted cheddar burger", price: 119, tag: "Burger" },
  { id: "zinger-burger", category: "Pizza & Burgers", name: "Zinger Burger", desc: "Crunchy spiced zinger fillet burger", price: 139, tag: "Burger" },
  { id: "brownie-ice-cream", category: "Desserts", name: "Brownie with Ice Cream", desc: "Warm chocolate brownie with vanilla scoop", price: 109, tag: "Desserts" },
  { id: "chocolate-lava-cake", category: "Desserts", name: "Chocolate Lava Cake", desc: "Warm molten chocolate center cake", price: 129, tag: "Desserts" },
  { id: "vanilla-ice-cream", category: "Desserts", name: "Vanilla Ice Cream", desc: "Creamy classic vanilla scoop", price: 70, tag: "Desserts" },
  { id: "chocolate-ice-cream", category: "Desserts", name: "Chocolate Ice Cream", desc: "Rich Belgian chocolate scoop", price: 70, tag: "Desserts" },
  { id: "strawberry-delight", category: "Desserts", name: "Strawberry Delight", desc: "Sweet strawberry dessert cup", price: 110, tag: "Desserts" },
  { id: "white-sauce-pasta", category: "Pasta", name: "White Sauce Pasta", desc: "Creamy garlic parmesan penne", price: 109, tag: "Pasta" },
  { id: "red-sauce-pasta", category: "Pasta", name: "Red Sauce Pasta", desc: "Tangy herb tomato basil pasta", price: 109, tag: "Pasta" },
  { id: "alfredo-pasta", category: "Pasta", name: "Alfredo Pasta", desc: "Rich buttery Alfredo cream pasta", price: 159, tag: "Pasta" },
  { id: "pesto-pasta", category: "Pasta", name: "Pesto Pasta", desc: "Fresh basil pesto & pine-nut style pasta", price: 129, tag: "Pasta" },
  { id: "spicy-arrabbiata-pasta", category: "Pasta", name: "Spicy Arrabbiata Pasta", desc: "Fiery chili-garlic tomato pasta", price: 159, tag: "Pasta" },
];

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

function jsonResponse(status, payload, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

async function readJsonBody(request) {
  const lenHdr = Number(request.headers.get("Content-Length") || "0");
  if (lenHdr > MAX_JSON_BYTES) throw new Error("TOO_LARGE");
  const text = await request.text();
  if (text.length > MAX_JSON_BYTES) throw new Error("TOO_LARGE");
  return text ? JSON.parse(text) : {};
}

function getClientIp(request) {
  return (
    request.headers.get("CF-Connecting-IP") ||
    (request.headers.get("X-Forwarded-For") || "").split(",")[0].trim() ||
    "unknown"
  );
}

function toHex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqualStr(a, b) {
  const enc = new TextEncoder();
  const ba = enc.encode(String(a ?? ""));
  const bb = enc.encode(String(b ?? ""));
  if (ba.byteLength !== bb.byteLength) return false;
  return crypto.subtle.timingSafeEqual(ba, bb);
}

async function hashSecret(secretVal) {
  const saltBytes = crypto.getRandomValues(new Uint8Array(16));
  const salt = toHex(saltBytes);
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secretVal),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: new TextEncoder().encode(salt), iterations: 100000, hash: "SHA-256" },
    key,
    256
  );
  return `${salt}$${toHex(bits)}`;
}

async function verifySecret(secretVal, storedHash) {
  if (!storedHash || !storedHash.includes("$")) return false;
  const [salt, expected] = storedHash.split("$", 2);
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secretVal),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: new TextEncoder().encode(salt), iterations: 100000, hash: "SHA-256" },
    key,
    256
  );
  return timingSafeEqualStr(toHex(bits), expected);
}

async function ensureSchema(db) {
  await db
    .prepare("CREATE TABLE IF NOT EXISTS app_state (k TEXT PRIMARY KEY, v TEXT NOT NULL)")
    .run();
  await db
    .prepare("CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user TEXT NOT NULL, expires INTEGER NOT NULL)")
    .run();
  await db
    .prepare("CREATE TABLE IF NOT EXISTS login_failures (ip TEXT PRIMARY KEY, count INTEGER NOT NULL, locked_until INTEGER NOT NULL)")
    .run();
}

async function loadState(db) {
  await ensureSchema(db);
  const row = await db.prepare("SELECT v FROM app_state WHERE k = 'main'").first();
  if (!row) {
    const initial = {
      config: structuredClone(DEFAULT_CONFIG),
      menu: structuredClone(DEFAULT_MENU),
      orders: [],
      earnings: [],
      auth: {},
    };
    await db
      .prepare("INSERT INTO app_state (k, v) VALUES ('main', ?)")
      .bind(JSON.stringify(initial))
      .run();
    return initial;
  }
  const data = JSON.parse(row.v);
  if (!data.config) data.config = structuredClone(DEFAULT_CONFIG);
  if (!data.menu) data.menu = structuredClone(DEFAULT_MENU);
  if (!data.orders) data.orders = [];
  if (!data.earnings) data.earnings = [...data.orders];
  if (!data.auth) data.auth = {};
  let migrated = false;
  if (!data.config.geofenceDefaultActivated) {
    data.config.geofenceEnabled = true;
    data.config.geofenceDefaultActivated = true;
    migrated = true;
  }
  for (const m of data.menu) {
    if (m.category === "Biryani's") { m.category = "Biryanis"; migrated = true; }
    if (m.tag === "Biryani's") { m.tag = "Biryanis"; migrated = true; }
    if (m.id === "biryani-rice" && m.desc === "Fragrant saffron basmati dum rice") {
      m.desc = "Fragrant saffron dum rice";
      migrated = true;
    }
    if (m.id === "chicken-biryani" && (m.desc === "Authentic slow-cooked dum chicken biryani" || m.desc === "Tender chicken pieces cooked on dum with aromatic basmati rice")) {
      m.desc = "Tender chicken pieces cooked on dum with aromatic rice";
      migrated = true;
    }
    if (m.id === "hot-mocha" && m.tag === "Tea") {
      m.tag = "Coffee";
      migrated = true;
    }
  }
  const beforeLen = data.menu.length;
  data.menu = data.menu.filter((m) => m.id !== "chicken-family-pack" && m.id !== "mutton-family-pack");
  if (data.menu.length !== beforeLen) migrated = true;
  if (migrated) await saveState(db, data);
  return data;
}

async function saveState(db, data) {
  await db
    .prepare("INSERT OR REPLACE INTO app_state (k, v) VALUES ('main', ?)")
    .bind(JSON.stringify(data))
    .run();
}

function getOccupiedTables(data) {
  const occupied = {};
  for (const o of data.orders) {
    if (o.status === "placed" || o.status === "cooking" || o.status === "completed") {
      occupied[String(o.table)] = o.id;
    }
  }
  return occupied;
}

function syncToEarnings(data, order) {
  const idx = data.earnings.findIndex((e) => e.id === order.id);
  const copy = structuredClone(order);
  if (idx >= 0) data.earnings[idx] = copy;
  else data.earnings.push(copy);
}

function purgeExpiredDoneOrders(data) {
  const now = Date.now();
  const before = data.orders.length;
  data.orders = data.orders.filter((o) => {
    if (o.status === "done") {
      const doneAt = o.doneAt || o.updatedAt || now;
      return now - doneAt < DONE_TTL_MS;
    }
    return true;
  });
  return data.orders.length !== before;
}

function getShiftWindow(nowMs = Date.now()) {
  const IST_OFFSET_MS = 5.5 * 3600 * 1000;
  const ist = new Date(nowMs + IST_OFFSET_MS);
  const dayStartIstMs = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate());
  const baseDayIstMs = ist.getUTCHours() >= 15 ? dayStartIstMs : dayStartIstMs - 24 * 3600 * 1000;
  const shiftStartMs = baseDayIstMs + 15 * 3600 * 1000 - IST_OFFSET_MS;
  const shiftEndMs = baseDayIstMs + 29 * 3600 * 1000 - IST_OFFSET_MS;
  const dateLabel = new Date(baseDayIstMs).toISOString().slice(0, 10) + " (3:00 PM – 5:00 AM)";
  return { shiftStartMs, shiftEndMs, dateLabel };
}

function haversineMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function parseCookie(request, name) {
  const hdr = request.headers.get("Cookie") || "";
  for (const part of hdr.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return rest.join("=");
  }
  return null;
}

async function getSessionUser(request, db) {
  const token = parseCookie(request, "sb_mgr");
  if (!token) return null;
  await ensureSchema(db);
  const row = await db.prepare("SELECT user, expires FROM sessions WHERE token = ?").bind(token).first();
  if (!row || row.expires < Math.floor(Date.now() / 1000)) {
    await db.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
    return null;
  }
  return row.user;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method.toUpperCase();

    if (!path.startsWith("/api/")) {
      const resp = await env.ASSETS.fetch(request);
      const headers = new Headers(resp.headers);
      for (const [k, v] of Object.entries(SECURITY_HEADERS)) headers.set(k, v);
      if (path === "/" || path.endsWith(".html")) {
        headers.set("Cache-Control", "no-store");
      }
      return new Response(resp.body, { status: resp.status, headers });
    }

    if (!env.DB) {
      return jsonResponse(503, { error: "D1 database binding DB is not configured." });
    }

    // GET routes
    if (method === "GET") {
      if (path === "/api/manager/session") {
        const user = await getSessionUser(request, env.DB);
        const data = await loadState(env.DB);
        const needsSetup = !data.auth.passHash && !env.MANAGER_PASS;
        return jsonResponse(200, { authenticated: Boolean(user), user, needsSetup });
      }
      if (path === "/api/menu") {
        const data = await loadState(env.DB);
        return jsonResponse(200, {
          menu: data.menu,
          config: data.config,
          occupiedTables: Object.keys(getOccupiedTables(data)),
        });
      }
      if (path === "/api/config") {
        if (!(await getSessionUser(request, env.DB))) {
          return jsonResponse(401, { error: "UNAUTHORIZED", message: "Manager login required" });
        }
        const data = await loadState(env.DB);
        return jsonResponse(200, data.config);
      }
      if (path === "/api/orders") {
        if (!(await getSessionUser(request, env.DB))) {
          return jsonResponse(401, { error: "UNAUTHORIZED", message: "Manager login required" });
        }
        const data = await loadState(env.DB);
        if (purgeExpiredDoneOrders(data)) await saveState(env.DB, data);
        const orders = [...data.orders].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        return jsonResponse(200, { orders });
      }
      if (path === "/api/earnings") {
        if (!(await getSessionUser(request, env.DB))) {
          return jsonResponse(401, { error: "UNAUTHORIZED", message: "Manager login required" });
        }
        const data = await loadState(env.DB);
        for (const o of data.orders) syncToEarnings(data, o);
        const { shiftStartMs, shiftEndMs, dateLabel } = getShiftWindow(Date.now());
        const todayOrders = data.earnings
          .filter((o) => {
            const ts = o.createdAt || 0;
            return ts >= shiftStartMs && ts < shiftEndMs;
          })
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        const totalAmount = todayOrders.reduce((s, o) => s + (o.total || 0), 0);
        return jsonResponse(200, {
          date: dateLabel,
          totalAmount,
          orderCount: todayOrders.length,
          orders: todayOrders,
        });
      }
      if (path.startsWith("/api/orders/")) {
        const orderId = path.slice("/api/orders/".length).replace(/\/+$/, "");
        const data = await loadState(env.DB);
        const order = data.orders.find((o) => o.id === orderId);
        return order ? jsonResponse(200, order) : jsonResponse(404, { error: "Order not found" });
      }
      return jsonResponse(404, { error: "Not found" });
    }

    // Parse JSON for write methods
    let body = {};
    if (method === "POST" || method === "PATCH" || method === "PUT") {
      try {
        body = await readJsonBody(request);
      } catch (err) {
        if (err && err.message === "TOO_LARGE") {
          return jsonResponse(413, { error: "Request too large" });
        }
        return jsonResponse(400, { error: "Invalid JSON" });
      }
    }

    // POST routes
    if (method === "POST") {
      if (path === "/api/manager/setup") {
        const data = await loadState(env.DB);
        if (data.auth.passHash || env.MANAGER_PASS) {
          return jsonResponse(403, { error: "Manager account is already configured." });
        }
        const username = String(body.username || "sheriff").trim() || "sheriff";
        const password = String(body.password || "");
        const passkey = String(body.passkey || "").trim();
        if (password.length < 6) {
          return jsonResponse(400, { error: "Password must be at least 6 characters." });
        }
        if (passkey.length < 4) {
          return jsonResponse(400, { error: "Pass key must be at least 4 characters." });
        }
        data.auth.username = username;
        data.auth.passHash = await hashSecret(password);
        data.auth.passkeyHash = await hashSecret(passkey);
        await saveState(env.DB, data);
        return jsonResponse(200, { ok: true, message: "Manager account created! You can now sign in." });
      }

      if (path === "/api/manager/login") {
        const ip = getClientIp(request);
        const nowSec = Math.floor(Date.now() / 1000);
        await ensureSchema(env.DB);
        const rec = (await env.DB.prepare("SELECT count, locked_until FROM login_failures WHERE ip = ?").bind(ip).first()) || {
          count: 0,
          locked_until: 0,
        };
        if (rec.locked_until > nowSec) {
          return jsonResponse(429, { error: `Too many failed attempts. Try again in ${rec.locked_until - nowSec}s.` });
        }

        const user = String(body.username || "").trim();
        const pwd = String(body.password || "");
        const data = await loadState(env.DB);
        const expectedUser = data.auth.username || env.MANAGER_USER || "sheriff";
        const validUser = timingSafeEqualStr(user, expectedUser);

        let validPwd = false;
        if (data.auth.passHash) {
          validPwd = await verifySecret(pwd, data.auth.passHash);
        } else if (env.MANAGER_PASS) {
          validPwd = timingSafeEqualStr(pwd, env.MANAGER_PASS);
        } else {
          return jsonResponse(503, { error: "Manager password not configured on server." });
        }

        if (validUser && validPwd) {
          await env.DB.prepare("DELETE FROM login_failures WHERE ip = ?").bind(ip).run();
          const token = crypto.randomUUID() + "-" + toHex(crypto.getRandomValues(new Uint8Array(16)));
          await env.DB.prepare("INSERT INTO sessions (token, user, expires) VALUES (?, ?, ?)")
            .bind(token, user, nowSec + SESSION_TTL_SEC)
            .run();
          const secureFlag = url.protocol === "https:" ? "; Secure" : "";
          return jsonResponse(
            200,
            { authenticated: true, user },
            { "Set-Cookie": `sb_mgr=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_TTL_SEC}${secureFlag}` }
          );
        }

        const nextCount = rec.count + 1;
        const lockedUntil = nextCount >= 5 ? nowSec + 60 : 0;
        await env.DB.prepare("INSERT OR REPLACE INTO login_failures (ip, count, locked_until) VALUES (?, ?, ?)")
          .bind(ip, nextCount >= 5 ? 0 : nextCount, lockedUntil)
          .run();
        return jsonResponse(401, { error: "Invalid username or password." });
      }

      if (path === "/api/manager/logout") {
        const token = parseCookie(request, "sb_mgr");
        if (token) {
          await ensureSchema(env.DB);
          await env.DB.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
        }
        return jsonResponse(200, { authenticated: false }, { "Set-Cookie": "sb_mgr=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0" });
      }

      if (path === "/api/manager/change-password") {
        if (!(await getSessionUser(request, env.DB))) {
          return jsonResponse(401, { error: "UNAUTHORIZED", message: "Manager login required" });
        }
        const curPwd = String(body.currentPassword || "");
        const newPwd = String(body.newPassword || "");
        const newUser = String(body.newUsername || "").trim();
        const newPasskey = String(body.newPasskey || "").trim();

        const data = await loadState(env.DB);
        let ok = false;
        if (data.auth.passHash) ok = await verifySecret(curPwd, data.auth.passHash);
        else if (env.MANAGER_PASS) ok = timingSafeEqualStr(curPwd, env.MANAGER_PASS);
        if (!ok) return jsonResponse(401, { error: "Current password is incorrect." });

        if (newPwd) {
          if (newPwd.length < 6) return jsonResponse(400, { error: "New password must be at least 6 characters." });
          data.auth.passHash = await hashSecret(newPwd);
        }
        if (newUser) data.auth.username = newUser;
        else if (!data.auth.username) data.auth.username = env.MANAGER_USER || "sheriff";
        if (newPasskey) {
          if (newPasskey.length < 4) return jsonResponse(400, { error: "Pass key must be at least 4 characters." });
          data.auth.passkeyHash = await hashSecret(newPasskey);
        }
        await saveState(env.DB, data);
        return jsonResponse(200, { ok: true, username: data.auth.username });
      }

      if (path === "/api/manager/reset-password") {
        const ip = getClientIp(request);
        const nowSec = Math.floor(Date.now() / 1000);
        await ensureSchema(env.DB);
        const rec = (await env.DB.prepare("SELECT count, locked_until FROM login_failures WHERE ip = ?").bind(ip).first()) || {
          count: 0,
          locked_until: 0,
        };
        if (rec.locked_until > nowSec) {
          return jsonResponse(429, { error: `Too many attempts. Try again in ${rec.locked_until - nowSec}s.` });
        }

        const passkey = String(body.passkey || "").trim();
        const newPwd = String(body.newPassword || "");
        if (newPwd.length < 6) return jsonResponse(400, { error: "New password must be at least 6 characters." });

        const data = await loadState(env.DB);
        let ok = false;
        if (data.auth.passkeyHash) ok = await verifySecret(passkey, data.auth.passkeyHash);
        else if (env.MANAGER_PASSKEY) ok = timingSafeEqualStr(passkey, env.MANAGER_PASSKEY);
        else return jsonResponse(503, { error: "Manager pass key not configured on server." });

        if (!ok) {
          const nextCount = rec.count + 1;
          const lockedUntil = nextCount >= 5 ? nowSec + 60 : 0;
          await env.DB.prepare("INSERT OR REPLACE INTO login_failures (ip, count, locked_until) VALUES (?, ?, ?)")
            .bind(ip, nextCount >= 5 ? 0 : nextCount, lockedUntil)
            .run();
          return jsonResponse(403, { error: "Incorrect pass key." });
        }

        await env.DB.prepare("DELETE FROM login_failures WHERE ip = ?").bind(ip).run();
        data.auth.passHash = await hashSecret(newPwd);
        if (!data.auth.username) data.auth.username = env.MANAGER_USER || "sheriff";
        await saveState(env.DB, data);
        return jsonResponse(200, { ok: true, message: "Password updated! You can now sign in." });
      }

      if (path === "/api/orders") {
        const data = await loadState(env.DB);
        const cfg = data.config;
        if (cfg.geofenceEnabled) {
          const { lat, lng } = body;
          if (lat == null || lng == null) {
            return jsonResponse(403, { error: "OUTSIDE_RESTAURANT", message: "Visit Sheriffs biryani to order" });
          }
          const dist = haversineMeters(Number(lat), Number(lng), Number(cfg.lat), Number(cfg.lng));
          if (dist > Number(cfg.radiusMeters || 150)) {
            return jsonResponse(403, {
              error: "OUTSIDE_RESTAURANT",
              message: "Visit Sheriffs biryani to order",
              distanceMeters: Math.round(dist),
            });
          }
        }

        const items = Array.isArray(body.items) ? body.items : [];
        if (!items.length) return jsonResponse(400, { error: "Cart is empty" });

        const menuMap = new Map(data.menu.map((m) => [m.id, m]));
        const verifiedItems = [];
        let total = 0;
        for (const it of items) {
          const m = menuMap.get(it.id);
          const qty = Number(it.qty || 0);
          if (m && Number.isInteger(qty) && qty > 0) {
            if (m.inStock === false) return jsonResponse(400, { error: `${m.name} is currently out of stock.` });
            const sub = m.price * qty;
            total += sub;
            verifiedItems.push({ id: m.id, name: m.name, price: m.price, qty, subtotal: sub });
          }
        }
        if (!verifiedItems.length) return jsonResponse(400, { error: "No valid menu items" });

        const tableStr = String(body.table || "1");
        if (getOccupiedTables(data)[tableStr]) {
          return jsonResponse(409, {
            error: "TABLE_OCCUPIED",
            message: `Table ${tableStr} is currently occupied. Please choose another table or wait for the manager to free it.`,
          });
        }

        const now = Date.now();
        const order = {
          id: "SB-" + crypto.randomUUID().slice(0, 6).toUpperCase(),
          table: tableStr,
          customerName: String(body.customerName || "").trim() || "Guest",
          items: verifiedItems,
          total,
          status: "placed",
          rating: null,
          createdAt: now,
          updatedAt: now,
        };
        data.orders.push(order);
        syncToEarnings(data, order);
        await saveState(env.DB, data);
        return jsonResponse(201, order);
      }

      if (path === "/api/config") {
        if (!(await getSessionUser(request, env.DB))) {
          return jsonResponse(401, { error: "UNAUTHORIZED", message: "Manager login required" });
        }
        const data = await loadState(env.DB);
        for (const key of ["lat", "lng", "radiusMeters", "geofenceEnabled", "mapsUrl", "tableCount", "tableNames"]) {
          if (key in body) {
            if (key === "tableNames" && body[key] && typeof body[key] === "object") {
              const cleaned = {};
              for (const [tk, tv] of Object.entries(body[key])) {
                const val = String(tv || "").trim();
                if (val) cleaned[String(tk)] = val;
              }
              data.config.tableNames = cleaned;
            } else {
              data.config[key] = body[key];
            }
          }
        }
        await saveState(env.DB, data);
        return jsonResponse(200, data.config);
      }

      if (path === "/api/menu") {
        if (!(await getSessionUser(request, env.DB))) {
          return jsonResponse(401, { error: "UNAUTHORIZED", message: "Manager login required" });
        }
        const name = String(body.name || "").trim();
        const category = String(body.category || "").trim();
        const desc = String(body.desc || "").trim();
        const tag = String(body.tag || "").trim() || category;
        const rawPrice = Number(body.price);
        if (!name || !category || Number.isNaN(rawPrice) || rawPrice < 0) {
          return jsonResponse(400, { error: "Name, category, and non-negative price are required" });
        }
        const price = Number.isInteger(rawPrice) ? rawPrice : Math.round(rawPrice * 100) / 100;
        const data = await loadState(env.DB);
        const existingIds = new Set(data.menu.map((m) => m.id));
        const baseSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "item";
        let itemId = baseSlug;
        let suffix = 2;
        while (existingIds.has(itemId)) {
          itemId = `${baseSlug}-${suffix++}`;
        }
        const item = { id: itemId, category, name, desc, price, tag };
        data.menu.push(item);
        await saveState(env.DB, data);
        return jsonResponse(201, item);
      }

      return jsonResponse(404, { error: "Not found" });
    }

    // PATCH / PUT routes
    if (method === "PATCH" || method === "PUT") {
      if (path.startsWith("/api/orders/")) {
        const orderId = path.slice("/api/orders/".length).replace(/\/+$/, "");
        if ("status" in body && !(await getSessionUser(request, env.DB))) {
          return jsonResponse(401, { error: "UNAUTHORIZED", message: "Manager login required" });
        }
        const data = await loadState(env.DB);
        const order = data.orders.find((o) => o.id === orderId);
        if (!order) return jsonResponse(404, { error: "Order not found" });

        if ("status" in body && ["placed", "cooking", "completed", "done"].includes(body.status)) {
          order.status = body.status;
          if (body.status === "done" && !order.doneAt) order.doneAt = Date.now();
        }
        if ("rating" in body && order.rating == null) {
          const rv = Number(body.rating);
          if (!Number.isInteger(rv) || rv < 1 || rv > 5) return jsonResponse(400, { error: "Invalid rating" });
          order.rating = rv;
        }
        order.updatedAt = Date.now();
        syncToEarnings(data, order);
        await saveState(env.DB, data);
        return jsonResponse(200, order);
      }

      if (path.startsWith("/api/menu/")) {
        if (!(await getSessionUser(request, env.DB))) {
          return jsonResponse(401, { error: "UNAUTHORIZED", message: "Manager login required" });
        }
        const itemId = path.slice("/api/menu/".length).replace(/\/+$/, "");
        const data = await loadState(env.DB);
        const item = data.menu.find((m) => m.id === itemId);
        if (!item) return jsonResponse(404, { error: "Menu item not found" });

        if ("name" in body) {
          const nm = String(body.name || "").trim();
          if (!nm) return jsonResponse(400, { error: "Name cannot be empty" });
          item.name = nm;
        }
        if ("category" in body) {
          const cat = String(body.category || "").trim();
          if (!cat) return jsonResponse(400, { error: "Category cannot be empty" });
          item.category = cat;
        }
        if ("desc" in body) item.desc = String(body.desc || "").trim();
        if ("tag" in body) item.tag = String(body.tag || "").trim() || item.category;
        if ("inStock" in body) item.inStock = Boolean(body.inStock);
        if ("price" in body) {
          const rawPrice = Number(body.price);
          if (Number.isNaN(rawPrice) || rawPrice < 0) return jsonResponse(400, { error: "Invalid price" });
          item.price = Number.isInteger(rawPrice) ? rawPrice : Math.round(rawPrice * 100) / 100;
        }
        await saveState(env.DB, data);
        return jsonResponse(200, item);
      }
      return jsonResponse(404, { error: "Not found" });
    }

    // DELETE routes
    if (method === "DELETE" && path.startsWith("/api/menu/")) {
      if (!(await getSessionUser(request, env.DB))) {
        return jsonResponse(401, { error: "UNAUTHORIZED", message: "Manager login required" });
      }
      const itemId = path.slice("/api/menu/".length).replace(/\/+$/, "");
      const data = await loadState(env.DB);
      const before = data.menu.length;
      data.menu = data.menu.filter((m) => m.id !== itemId);
      if (data.menu.length === before) return jsonResponse(404, { error: "Menu item not found" });
      await saveState(env.DB, data);
      return jsonResponse(200, { ok: true, id: itemId });
    }

    return jsonResponse(404, { error: "Not found" });
  },
};
