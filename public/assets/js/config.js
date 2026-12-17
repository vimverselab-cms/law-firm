/* ==========================================================================
   Rahman & Associates — theme configuration
   This is the ONLY file an owner needs to edit for brand, contact, fees and
   storage keys. Every page reads these values through CONFIG; nothing is
   hardcoded in the HTML or in the other scripts.
   ========================================================================== */

const CONFIG = {
  /* ---------- Brand ---------- */
  firmName: "Rahman & Associates",
  firmShort: "R&A",
  firmTagline: "Advocates & Legal Consultants",
  firmSince: 1998,
  refPrefix: "LG",

  /* ---------- WhatsApp ----------
     International format, digits only (no +, spaces or dashes).            */
  whatsappNumber: "8801817807594",
  whatsappDisplay: "+880 1817 807594",

  /* ---------- Fees (৳) ----------
     Shown on the consultation page and written into the WhatsApp message.   */
  currency: "৳",
  consultFees: { chamber: 2000, phone: 1500, video: 1500 },
  consultFeeNote: "Fees are payable at the chamber or by bKash before the appointment. The firm confirms the final fee on WhatsApp.",

  /* ---------- Contact (owner-editable placeholders) ---------- */
  contact: {
    phone: "+880 2 988 4521",
    phoneHref: "+88029884521",
    email: "chambers@rahmanassociates.com.bd",
    emailHref: "mailto:chambers@rahmanassociates.com.bd",
    careersEmail: "careers@rahmanassociates.com.bd",
    hours: "Saturday to Thursday, 10:00 – 19:00",
    address: "House 42 (3rd floor), Road 11, Block C, Gulshan-1, Dhaka 1212"
  },

  /* ---------- Offices shown on the landing page ---------- */
  offices: [
    {
      id: "gulshan",
      name: "Gulshan Chamber",
      address: "House 42 (3rd floor), Road 11, Block C, Gulshan-1, Dhaka 1212",
      hours: "Sat – Thu · 10:00 – 19:00",
      phone: "+880 2 988 4521",
      mapQuery: "Road 11, Block C, Gulshan-1, Dhaka 1212"
    },
    {
      id: "motijheel",
      name: "Motijheel Chamber",
      address: "Suite 704, Baitul Hossain Tower, 8 Dilkusha C/A, Dhaka 1000",
      hours: "Sun – Thu · 11:00 – 18:00",
      phone: "+880 2 956 1180",
      mapQuery: "Baitul Hossain Tower, 8 Dilkusha C/A, Dhaka 1000"
    }
  ],

  /* ---------- Disclaimer ---------- */
  disclaimer:
    "Information on this website is general and is not legal advice. A lawyer-client relationship starts only after a confirmed consultation.",

  /* ---------- localStorage keys (versioned) ---------- */
  storageKeys: {
    client: "lg.client.v1",
    history: "lg.history.v1",
    theme: "lg.theme.v1",
    bubble: "lg.bubble.v1"
  },

  /* ---------- Social profiles (placeholders) ---------- */
  socials: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    tiktok: "https://tiktok.com/"
  }
};

/* --------------------------------------------------------------------------
   Helpers shared by every page. Safe to call before the DOM is ready.
   -------------------------------------------------------------------------- */

/* Bangladeshi money grouping: 125000 -> ৳1,25,000 */
CONFIG.money = function (amount) {
  var n = Number(amount);
  if (!isFinite(n) || n < 0) return CONFIG.currency + "0";
  var whole = String(Math.round(n));
  var grouped;
  if (whole.length <= 3) {
    grouped = whole;
  } else {
    var last3 = whole.slice(-3);
    var rest = whole.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    grouped = rest + "," + last3;
  }
  return CONFIG.currency + grouped;
};

/* WhatsApp deep link. Text is encoded here so callers pass plain text. */
CONFIG.whatsapp = function (text) {
  return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(text || "");
};

/* Short human message used by the floating bubble and footer CTA. */
CONFIG.whatsappHello = function () {
  return CONFIG.whatsapp(
    "Hello " + CONFIG.firmName + ", I would like to speak to a lawyer about a legal matter."
  );
};

/* Reference ID: prefix + YYMMDD + 4 random characters, e.g. LG-261114-K7Q2 */
CONFIG.newRef = function () {
  var d = new Date();
  var yy = String(d.getFullYear()).slice(-2);
  var mm = String(d.getMonth() + 1).padStart(2, "0");
  var dd = String(d.getDate()).padStart(2, "0");
  var alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  var tail = "";
  for (var i = 0; i < 4; i++) tail += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
  return CONFIG.refPrefix + "-" + yy + mm + dd + "-" + tail;
};

/* Mode label + fee, resolved from config so prices never drift. */
CONFIG.modeLabel = function (mode) {
  return { chamber: "Chamber", phone: "Phone", video: "Video" }[mode] || "Chamber";
};
CONFIG.modeFee = function (mode) {
  var fees = CONFIG.consultFees || {};
  return Number(fees[mode] || fees.chamber || 0);
};

/* Expose to every page script and to inline event handlers. */
window.CONFIG = CONFIG;
