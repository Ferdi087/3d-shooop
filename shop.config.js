// ============================================================================
//  3d-shooop – ZENTRALE KONFIGURATION
// ============================================================================
//  Fast alles, was du auf der Seite siehst, wird hier eingestellt:
//  Produkte, Preise, Rabatte, Bilder, Links, Texte, FAQ, Impressum …
//
//  WICHTIG:
//   • Diese Datei ist öffentlich (GitHub Pages). Schreibe hier KEINE Passwörter,
//     API-Schlüssel, Einkaufspreise oder sonstige Geheimnisse hinein.
//   • Nach dem Speichern auf GitHub baut sich die Seite automatisch neu
//     (siehe ANLEITUNG.txt). Lokal: `node scripts/generate.mjs` und `npm run build`.
//   • Texte einfach in Anführungszeichen "…" lassen. Ein Anführungszeichen
//     im Text selbst bitte vermeiden oder so schreiben: \"
// ============================================================================

const config = {
  // --------------------------------------------------------------------------
  //  1) SHOP & WEBSITE
  // --------------------------------------------------------------------------
  shop: {
    name: "3d-shooop",
    // Hierhin führen alle "Zum eBay-Shop"-Buttons
    url: "https://www.ebay.de/usr/3d-shooop",
  },

  site: {
    // Die öffentliche Adresse deiner Seite OHNE Schrägstrich am Ende, z. B.
    //   "https://dein-name.github.io/3d-shooop"   oder eigene Domain "https://www.3d-shooop.de"
    // Wird für Suchmaschinen (Canonical, Sitemap, Social-Vorschau) gebraucht.
    // Solange das leer ist, werden diese Angaben weggelassen.
    url: "",
    language: "de",
    title: "3d-shooop – BrickLock Verbinder, kompatibel mit LEGO®",
    description:
      "BrickLock: 3D-gedruckter Verbinder für LEGO®-kompatible Steine. Bundles mit 10, 25, 50 oder 100 Stück und Mengenrabatt – Kauf über eBay.",
    keywords: [
      "BrickLock",
      "LEGO kompatibel",
      "Klemmbausteine Verbinder",
      "Steine verbinden",
      "3D-Druck Zubehör",
      "Brick Connector",
    ],
    // Vorschaubild für WhatsApp / Facebook / Google (Dateiname oder URL). Leer = erstes Produktbild.
    ogImage: "",
  },

  // --------------------------------------------------------------------------
  //  2) BILDER
  // --------------------------------------------------------------------------
  //  Bei Produkten gibst du nur den Dateinamen an, z. B. "bricklock-1.jpg".
  //  Der Dateiname wird hinter "base" gehängt. Zwei Möglichkeiten:
  //
  //  A) Bilder liegen im selben Repository im Ordner  public/images/
  //        base: "images/"
  //
  //  B) Bilder liegen in einem GitHub-Repository (auch einem anderen):
  //        base: "https://raw.githubusercontent.com/DEIN-NAME/DEIN-REPO/main/images/"
  //
  //  Jedes Bild darf auch eine komplette URL sein (https://…) – dann wird "base" ignoriert.
  //  Beliebige Bildformate (quer, hoch, quadratisch) sind okay – sie werden nie verzerrt oder abgeschnitten.
  images: {
    base: "images/",
  },

  theme: {
    // Einzige Akzentfarbe (Rabatt-Badges, Fokus, Häkchen)
    accent: "#d4351c",
  },

  currency: "EUR",

  // --------------------------------------------------------------------------
  //  3) BOTS & KI-AGENTEN
  // --------------------------------------------------------------------------
  //  KI-Crawler / Agenten werden auf eine schlanke, schnell lesbare Seite
  //  (agent.html) geleitet. Zusätzlich gibt es /llms.txt und /products.json.
  agentRedirect: {
    enabled: true,
    // Normale Suchmaschinen (Google, Bing …) bekommen IMMER die normale Seite,
    // damit es kein "Cloaking" gibt. Auf true setzen, um auch sie umzuleiten (nicht empfohlen).
    redirectSearchEngines: false,
    // true = auch Browser, die sich als automatisiert melden (Selenium, Puppeteer …) umleiten.
    detectAutomation: false,
    // Weitere Bot-Namen, die umgeleitet werden sollen (Teil des User-Agent-Textes)
    extraUserAgents: [],
  },

  // --------------------------------------------------------------------------
  //  4) TEXTE DER SEITE
  // --------------------------------------------------------------------------
  hero: {
    eyebrow: "Mit LEGO kompatibel",
    title: "Klemmbausteine Extras.",
    text: "Verbinder, die mit LEGO®-Steinen kompatibel sind. 3D-gedruckt, im Bundle ab 10 Stück – je mehr, desto günstiger.",
    primaryButton: { label: "Produkte ansehen", target: "#produkte" },
    secondaryButton: { label: "Zum eBay-Shop", url: "https://www.ebay.de/usr/3d-shooop" },
    facts: [
      { title: "3D-gedruckt", text: "Maßgenau für Standard-Steine" },
      { title: "Kompatibel", text: "Passend zu LEGO®-Steinen" },
      { title: "Bis zu 30 % Rabatt", text: "Staffelpreise im Bundle" },
      { title: "Kauf über eBay", text: "Bezahlung und Versand direkt bei eBay" },
    ],
  },

  productsSection: {
    eyebrow: "Sortiment",
    title: "Produkte",
    text: "Verschiedene Varianten für unterschiedliche Anforderungen. Wähle dein Bundle und kaufe direkt bei eBay.",
  },

  guide: {
    eyebrow: "Entscheidungshilfe",
    title: "Welche Version passt zu mir?",
    items: [
      {
        title: "BrickLock",
        text: "Etwas dicker und dadurch stabiler. Ideal für längere Konstruktionen, bei denen die Verbindung fest halten soll. Mit kleinem Loch, damit du ihn zur Not mit einer Schere oder einem Werkzeug wieder herausholen kannst.",
        productId: "bricklock",
      },
    ],
  },

  faq: {
    eyebrow: "Fragen & Antworten",
    title: "Häufige Fragen",
    items: [
      {
        q: "Was ist ein BrickLock?",
        a: "Ein kleiner 3D-gedruckter Verbinder, mit dem du zwei Standard-Steine an den Löchern auf der Unterseite miteinander verbinden kannst.",
      },
      {
        q: "Wie bekomme ich einen BrickLock wieder heraus?",
        a: "Beim BrickLock kannst du mit einer Schere oder einem ähnlichen, schmalen Werkzeug in das Loch greifen und den Verbinder herausziehen.",
      },
      {
        q: "Gibt es Mengenrabatt?",
        a: "Ja. Je größer das Bundle, desto niedriger der Preis pro Stück. Die Rabatte siehst du direkt bei jedem Bundle.",
      },
      {
        q: "Wie bezahle ich und wie wird geliefert?",
        a: "Der Kauf läuft über eBay. Mit Klick auf Kaufen wirst du zum Angebot weitergeleitet. Zahlungsarten und Versandkosten siehst du dort.",
      },
      {
        q: "Ist das ein Original-LEGO®-Produkt?",
        a: "Nein. Unsere Teile sind eigene Produkte, die mit LEGO®-Steinen kompatibel sind. Wir sind nicht mit der LEGO Gruppe verbunden.",
      },
    ],
  },

  // Beschriftungen von Buttons & kleinen Elementen
  texts: {
    navProducts: "Produkte",
    navGuide: "Auswahl",
    navFaq: "FAQ",
    buy: "Bei eBay kaufen",
    buyNote: "Du wirst zum Angebot bei eBay weitergeleitet. Versandkosten siehst du dort.",
    from: "ab",
    piecesSuffix: "Stück",
    perPiece: "pro Stück",
    selectBundle: "Bundle wählen",
    total: "Gesamt",
    youSave: "Du sparst",
    popular: "Beliebt",
    bestPrice: "Bester Preis",
    soldOut: "Aktuell nicht verfügbar",
    details: "Details",
    features: "Eigenschaften",
    toShop: "Alle Angebote bei eBay",
    imagePlaceholder: "Produktbild folgt",
    legalMenu: "Rechtliches",
    impressum: "Impressum",
    privacy: "Datenschutz",
    backToTop: "Nach oben",
    trademark:
      "LEGO® ist eine Marke der LEGO Gruppe, die diesen Shop weder sponsert noch autorisiert oder unterstützt. Alle Produkte sind eigene, kompatible Teile.",
    skip: "Zum Inhalt springen",
  },

  // --------------------------------------------------------------------------
  //  5) PRODUKTE
  // --------------------------------------------------------------------------
  //  Neues Produkt: einen kompletten { … }-Block kopieren, einfügen und anpassen.
  //  Produkt ausblenden: enabled: false
  //
  //  Preise:
  //    unitPrice = Verkaufspreis pro Stück OHNE Rabatt (€)
  //    bundles   = Liste der Mengen. discount = Rabatt in Prozent.
  //                Preis = Menge × unitPrice × (1 − Rabatt).
  //                Optional pro Bundle:  price: 3.99   (fester Preis)
  //                                      buyUrl: "…"   (eigener eBay-Link nur für dieses Bundle)
  //                                      badge: "Beliebt" (eigenes Label)
  //                                      soldOut: true
  //    buyUrl    = Hierhin wird nach Klick auf "Kaufen" weitergeleitet.
  products: [
    {
      id: "bricklock",
      enabled: true,
      sku: "BL-STD",
      name: "BrickLock",
      label: "Mit Entnahme-Loch",
      tagline: "Der stabile Verbinder für zwei Standard-Steine.",
      description: [
        "Der BrickLock verbindet zwei Standard-Steine an den Löchern auf der Unterseite – schnell, fest und ohne Kleber.",
        "Er hält besonders gut. Das eingebaute Loch sorgt dafür, dass du ihn mit einer Schere oder einem ähnlichen Werkzeug zur Not wieder herausholen kannst.",
      ],
      features: [
        "Verbindet zwei Standard-Steine an der Unterseite",
        "Dicker, dadurch besonders fester Halt",
        "Ideal für längere Konstruktionen",
        "Integriertes Loch zum Herausholen mit Schere oder Werkzeug",
        "3D-gedruckt, kompatibel mit LEGO®-Steinen",
      ],
      specs: [
        { label: "Kompatibilität", value: "LEGO®-kompatible Standard-Steine" },
        { label: "Herstellung", value: "3D-Druck" },
        { label: "Entnahme", value: "Mit Loch, per Schere oder Werkzeug" },
        { label: "Haltekraft", value: "Hoch" },
      ],
      images: ["bricklock-1.jpg", "bricklock-2.jpg", "bricklock-3.jpg"], // z. B. []
      unitPrice: 0.2,
      bundles: [
        { qty: 10, discount: 0 },
        { qty: 25, discount: 10 },
        { qty: 50, discount: 20, badge: "Beliebt" },
        { qty: 100, discount: 30 },
      ],
      defaultQty: 50,
      buyUrl: "https://www.ebay.de/usr/3d-shooop",
    },
    {
      id: "bricklock-plate",
      enabled: true,
      sku: "BLP-STD",
      name: "BrickLock Platte",
      label: "Für Platten, mit Entnahme-Loch",
      tagline: "Der stabile Verbinder für zwei Platten.",
      description: [
        "Der BrickLock Platte ist die kurze Version des BrickLock und passt genau in die Unterseite von LEGO®-kompatiblen Platten.",
        "Wie der normale BrickLock hält er fest und hat ein Loch, mit dem du ihn bei Bedarf wieder herausholen kannst.",
      ],
      features: [
        "Verbindet zwei Platten an der Unterseite",
        "Kurze Bauform, passend zur Plattenhöhe",
        "Fester Halt",
        "Integriertes Loch zum Herausholen mit Schere oder Werkzeug",
        "3D-gedruckt, kompatibel mit LEGO®-Steinen",
      ],
      specs: [
        { label: "Kompatibilität", value: "LEGO®-kompatible Platten" },
        { label: "Herstellung", value: "3D-Druck" },
        { label: "Entnahme", value: "Mit Loch, per Schere oder Werkzeug" },
        { label: "Haltekraft", value: "Hoch" },
      ],
      images: [],
      unitPrice: 0.2,
      bundles: [
        { qty: 10, discount: 0 },
        { qty: 25, discount: 10 },
        { qty: 50, discount: 20, badge: "Beliebt" },
        { qty: 100, discount: 30 },
      ],
      defaultQty: 50,
      buyUrl: "https://www.ebay.de/usr/3d-shooop",
    },
    {
      id: "studlink",
      enabled: true,
      sku: "SL-STD",
      name: "StudLink",
      label: "Noppe an Noppe",
      tagline: "Verbindet zwei umgedrehte Steine direkt Noppe an Noppe.",
      description: [
        "Der StudLink ist eine kleine Hülse, die über zwei Noppen gesteckt wird. So verbindest du zwei Steine, die mit der Oberseite aufeinander liegen, mit möglichst wenig Abstand.",
        "Die Standard-Variante ist so breit wie genau ein Stein und sitzt dadurch passgenau im Raster.",
      ],
      features: [
        "Verbindet zwei Steine Noppe an Noppe",
        "Minimaler Abstand zwischen den Steinen",
        "So breit wie genau ein Stein",
        "3D-gedruckt, kompatibel mit LEGO®-Steinen",
      ],
      specs: [
        { label: "Kompatibilität", value: "LEGO®-kompatible Steine" },
        { label: "Herstellung", value: "3D-Druck" },
        { label: "Länge", value: "ca. 3,4 mm" },
        { label: "Breite", value: "ca. 7,8 mm" },
      ],
      images: [],
      unitPrice: 0.2,
      bundles: [
        { qty: 10, discount: 0 },
        { qty: 25, discount: 10 },
        { qty: 50, discount: 20, badge: "Beliebt" },
        { qty: 100, discount: 30 },
      ],
      defaultQty: 50,
      buyUrl: "https://www.ebay.de/usr/3d-shooop",
    },
    {
      id: "studlink-xl",
      enabled: true,
      sku: "SLX-STD",
      name: "StudLink XL",
      label: "Mit 3 Platten Abstand",
      tagline: "Hält zwei umgedrehte Steine auf genau 3 Platten Abstand.",
      description: [
        "Der StudLink XL ist die lange Version des StudLink. Stecke ihn mit je einer Noppe an beide Enden, dann haben die beiden Steine genau den Abstand von 3 Platten (9,6 mm).",
        "Die Standard-Variante ist so breit wie genau ein Stein.",
      ],
      features: [
        "Abstand genau 3 Platten (9,6 mm)",
        "So breit wie genau ein Stein",
        "Für Abstandshalter, Gitter und Konstruktionen",
        "3D-gedruckt, kompatibel mit LEGO®-Steinen",
      ],
      specs: [
        { label: "Kompatibilität", value: "LEGO®-kompatible Steine" },
        { label: "Herstellung", value: "3D-Druck" },
        { label: "Länge", value: "9,6 mm (3 Platten)" },
        { label: "Breite", value: "ca. 7,8 mm" },
      ],
      images: [],
      unitPrice: 0.3,
      bundles: [
        { qty: 10, discount: 0 },
        { qty: 25, discount: 10 },
        { qty: 50, discount: 20, badge: "Beliebt" },
        { qty: 100, discount: 30 },
      ],
      defaultQty: 50,
      buyUrl: "https://www.ebay.de/usr/3d-shooop",
    },
  ],

  // --------------------------------------------------------------------------
  //  6) RECHTLICHES (Pflichtangaben in Deutschland – bitte selbst ausfüllen!)
  // --------------------------------------------------------------------------
  //  Impressum-Zeilen erscheinen unten auf der Seite. Eine Zeile pro Eintrag.
  //  Das sind öffentliche Pflichtangaben (kein Geheimnis), aber nutze nur das,
  //  was du auch veröffentlichen musst/willst. Keine Rechtsberatung!
  legal: {
    impressum: [
      "Angaben gemäß § 5 DDG",
      "Vorname Nachname",
      "Straße Hausnummer",
      "PLZ Ort",
      "E-Mail: deine-mail@example.com",
    ],
    privacy: [
      "Diese Website verwendet keine Cookies, kein Tracking und keine Analyse-Dienste.",
      "Gehostet wird die Seite bei GitHub Pages (GitHub Inc., USA). Beim Aufruf verarbeitet der Hosting-Anbieter technisch notwendige Daten wie die IP-Adresse in Server-Logfiles. Produktbilder können ebenfalls von GitHub-Servern geladen werden.",
      "Wenn du auf einen Kaufen-Button klickst, verlässt du diese Seite und gelangst zu eBay. Dort gelten die Datenschutzbestimmungen von eBay.",
      "Bei Fragen zum Datenschutz erreichst du uns über die Kontaktdaten im Impressum.",
    ],
  },
};

export default config;
