// ================================================================
//  WAGHA TOOLS — Master Config
//  Edit this file to update your store details everywhere at once.
// ================================================================

const CONF = {
  // ── Store identity ─────────────────────────────────────────
  storeName:    "Wagha Tools",
  tagline:      "Quality Tools for Every Trade",

  // ── Contact ────────────────────────────────────────────────
  phone:        "+92-311-9426559",          // ← YOUR PHONE
  email:        "annasamir117@gmail.com",           // ← YOUR EMAIL
  address:      "Bilal Ganj, Lahore, Pakistan",

  // ── WhatsApp (no + sign, country code first) ───────────────
  waNum:        "923119426559",             // ← e.g. 923001234567

  // ── Payments ───────────────────────────────────────────────
  jazzCashNum:  "0311-9426559",
  easypaisaNum: "03311-9426559",
  bankName:     "HBL / Meezan Bank",
  bankAccount:  "XXXX-XXXXXXXXX-XXX",
  bankTitle:    "Wagha Tools",

  // ── Social media (leave "" to hide) ───────────────────────
  facebook:     "",
  instagram:    "",

  // ── API URL ────────────────────────────────────────────────
  // Local dev:  "http://localhost:5000"
  // After deploy: "https://your-server.railway.app"
  apiUrl:       process.env.REACT_APP_API_URL || "",
};

export default CONF;
