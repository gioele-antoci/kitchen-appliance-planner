// Kitchen Appliance Planner — Greater Montreal (QC) Catalog (CAD)
// Supports multiple appliances per tier with explicit within-tier difference highlights.

window.APPLIANCE_CATALOG = [
  {
    id: "cooking",
    name: "Cooking Surface",
    subtitle: "36″ Induction Cooktop & Rangetop · No Range Side Cracks",
    status: "ready",
    description:
      "Curated for a bright farmhouse kitchen with light quartz or quartzite countertops. Every option eliminates the vertical floor-level side cracks of a freestanding range.",
    comparisonRows: [
      { key: "installType", label: "Installation Type" },
      { key: "crackProfile", label: "Side Cracks / Seam" },
      { key: "controls", label: "Controls" },
      { key: "surface", label: "Glass / Surface Finish" },
      { key: "zones", label: "Zones & Power" },
      { key: "lightStoneFit", label: "Look on Light Quartz/Quartzite" },
      { key: "canadaAvailability", label: "Greater Montreal Dealers (QC)" }
    ],
    tiers: [
      {
        tier: 1,
        tierLabel: "Tier 1 · Essential",
        tierSummary: "Drop-in matte glass induction — continuous stone on all four sides.",
        options: [
          {
            id: "samsung-cc70f36s2daa",
            badge: "Best Value Matte",
            diffHighlight: "Lowest-cost 36″ matte glass drop-in; continuous stone surround with zero floor gaps.",
            brand: "Samsung",
            model: "36″ Anti-Scratch Matte Glass Induction Cooktop",
            sku: "CC70F36S2DAA",
            image: "images/samsung-cc70f36s2daa.jpg",
            priceCAD: 1699,
            priceNote: "Est. CAD MSRP (~$1,299 for 30″ variant)",
            installType: "Drop-In (Continuous stone all around)",
            crackProfile: "Zero floor cracks · Thin 3–4 mm glass lip over stone",
            controls: "Digital Touch Sliders (15 levels + Boost) · SmartThings Wi-Fi",
            surface: "Anti-Scratch Matte Black Glass (low glare, hides smudges)",
            zones: "5 elements · Sync Burners · 4.3 kW Power Boost",
            lightStoneFit:
              "Soft matte glass avoids the harsh mirror glare of standard glossy cooktops on bright stone.",
            canadaAvailability:
              "Corbeil Électroménagers (MTL / Laval / Brossard), Tanguay, JC Perreault, Canadian Appliance Source (MTL / Laval)",
            pros: [
              "True matte glass cuts reflections on light quartz/quartzite",
              "Continuous countertop on all 4 sides — no side gaps",
              "Strong value with 5 burners and Sync griddle zone"
            ],
            cons: [
              "Touch controls only (no physical knobs)",
              "Sits slightly proud of the stone (not flush-mounted)",
              "36″ SKU can be harder to catch in stock than the 30″"
            ],
            url: "https://www.samsung.com/us/home-appliances/cooktops/induction/36-inch-induction-cooktop-with-5-burners-and-anti-scratch-glass-cc70f36s2daa/"
          }
        ]
      },
      {
        tier: 2,
        tierLabel: "Tier 2 · Mid-Luxury",
        tierSummary: "Pro-style physical front knobs with pot-and-pan drawers underneath.",
        options: [
          {
            id: "bertazzoni-prof365irtxt",
            badge: "Classic Farmhouse Knobs",
            diffHighlight: "Real heavy metal front knobs for classic stove presence without floor-level side cracks.",
            brand: "Bertazzoni",
            model: "36″ Professional Series Induction Rangetop",
            sku: "PROF365IRTXT / PRO36RT5ICAT",
            image: "images/bertazzoni-prof365irtxt.jpg",
            priceCAD: 6399,
            priceNote: "Stainless ($6,399 CAD) · Carbonio Matte (~$8,499 CAD)",
            installType: "Built-In Rangetop (Front cutout, pot drawers below)",
            crackProfile: "Zero floor cracks · Neat silicone-sealed side seam on stone",
            controls: "Heavy Front-Mounted Metal Knobs + Digital Surface Readout",
            surface: "Ceramic Glass Top with Stainless or Matte Carbonio Fascia",
            zones: "5 induction zones · Right-side Bridge · 3.7 kW Boost",
            lightStoneFit:
              "Substantial Italian pro-style knobs anchor a farmhouse kitchen against creamy quartzite and a custom wood hood.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Corbeil Électroménagers (MTL / Laval / Brossard)",
            pros: [
              "Real tactile metal knobs for authentic farmhouse stove presence",
              "Eliminates floor-to-counter range side gaps",
              "Deep pot-and-pan drawers fit directly underneath"
            ],
            cons: [
              "Metal rim still meets stone along the side/back notch",
              "Higher price jump—especially for the Carbonio matte finish",
              "Requires separate wall oven(s)"
            ],
            url: "https://ca.bertazzoni.com/more/rangetops-cooktops/pro36rt5icat"
          }
        ]
      },
      {
        tier: 3,
        tierLabel: "Tier 3 · Architectural",
        tierSummary: "True flush-mount zero-crack glass: choose between magnetic dial matte glass or full-surface pan tracking.",
        options: [
          {
            id: "gaggenau-ci292602m",
            badge: "Matte + Magnetic Dial",
            diffHighlight: "Non-reflective matte black glass + removable magnetic Twist-Pad dial (~$3.5k less than Miele).",
            brand: "Gaggenau",
            model: "200 Series 36″ Matte Black Flex Induction Cooktop",
            sku: "CI292602M",
            image: "images/gaggenau-ci292602m.webp",
            priceCAD: 7699,
            priceNote: "Approx. CAD (Montreal luxury dealer quote)",
            installType: "True Flush-Mount (Milled level into stone)",
            crackProfile: "Zero cracks · 100% level with stone + hairline silicone seal",
            controls: "Removable Magnetic Twist-Pad Knob (tactile dial, wipes flat)",
            surface: "Non-Reflective Architectural Matte Black Glass",
            zones: "Flex Induction rectangular zones · Frying & Cooking Sensors",
            lightStoneFit:
              "Disappears flush into honed quartzite or light quartz—wipe crumbs straight across with zero lip or glare.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Germain Larivière (Laval / Brossard DIX30), Almar Appliance (Decarie, MTL)",
            pros: [
              "Flush-mount installation = literally zero lip and zero cracks",
              "Magnetic Twist-Pad gives real dial control yet lifts off for cleaning",
              "Ultra-refined non-reflective matte finish"
            ],
            cons: [
              "Requires stone fabricator to mill a precision flush-mount ledge",
              "Fixed flex-zone layout (unlike Miele's full-surface grid)",
              "Requires separate wall oven(s)"
            ],
            url: "https://www.gaggenau.com/us/products/list/CI292602M"
          },
          {
            id: "miele-km7747fl",
            badge: "Full-Surface + White LEDs",
            diffHighlight: "True full-surface cooking (place up to 6 pans anywhere freely) + ultra-hard DiamondFinish glass & white LEDs.",
            brand: "Miele",
            model: "36″ Full-Surface Induction Cooktop (DiamondFinish)",
            sku: "KM 7747 FL",
            image: "images/miele-km7747fl.png",
            priceCAD: 11249,
            priceNote: "Promo CAD ($12,499 regular on miele.ca)",
            installType: "True Flush-Mount or Proud-Mount",
            crackProfile: "Zero cracks when flush-mounted · Hairline silicone perimeter",
            controls: "SmartSelect White numerical sliders (follow each pan automatically)",
            surface: "DiamondFinish wear-resistant glass-ceramic (2× scratch resistance)",
            zones: "Full-Surface Induction — up to 6 pots/pans anywhere · Con@ctivity hood sync",
            lightStoneFit:
              "Minimalist dark glass with crisp white LEDs (no red glow) looks museum-clean set flush into light quartzite.",
            canadaAvailability:
              "Miele Experience Centre (Montreal), JC Perreault, Germain Larivière, Corbeil",
            pros: [
              "No fixed burners — slide pans anywhere and heat follows automatically",
              "DiamondFinish resists cast-iron scratches far better than standard glass",
              "Crisp white LEDs look much warmer/cleaner than red displays"
            ],
            cons: [
              "Highest price point (~$3,550 more than Gaggenau)",
              "Touch sliders only (no physical magnetic knob)",
              "Requires separate wall oven(s)"
            ],
            url: "https://www.miele.ca/en/c/cooktops-2473.htm?mat=13008710&name=KM_7747_FL_Diamond"
          }
        ]
      }
    ]
  },
  {
    id: "refrigerator",
    name: "Refrigerator",
    subtitle: "Farmhouse Counter-Depth, Split Twin Columns & Disappearing Panel-Ready",
    status: "ready",
    description:
      "Compare every Greater Montreal (QC) option we researched across 3 budget tiers—from farmhouse white/brass and split twin pairs to 100% disappearing panel-ready units.",
    comparisonRows: [
      { key: "styleType", label: "Style & Front Finish" },
      { key: "layout", label: "Width & Door Layout" },
      { key: "freshness", label: "Cooling & Freshness" },
      { key: "flexDrawer", label: "Flex / Convertible Zone" },
      { key: "waterIce", label: "Water & Ice" },
      { key: "farmhouseFit", label: "Farmhouse Kitchen Fit" },
      { key: "canadaAvailability", label: "Greater Montreal Dealers (QC)" }
    ],
    tiers: [
      {
        tier: 1,
        tierLabel: "Tier 1 · Farmhouse Value",
        tierSummary: "Under $4,000 CAD — compare clean white glass, a 60″ white+brass split pair, or dual-compressor stainless.",
        options: [
          {
            id: "samsung-bespoke-rf23bb8600",
            badge: "Lowest Cost White Glass",
            diffHighlight: "Lowest price ($2,699) · Clean white glass front + hidden Beverage Center pitcher & convertible FlexZone.",
            brand: "Samsung Bespoke",
            model: "36″ Counter-Depth 4-Door Flex — White Glass",
            sku: "RF23BB8600",
            image: "images/samsung-rf23bb8600.jpg",
            priceCAD: 2699,
            priceNote: "Promo CAD ($2,195–$2,699 · $3,199 reg; panels sometimes separate)",
            styleType: "Counter-Depth · Clean White Glass (No Exterior Dispenser)",
            layout: "36″ Width · 4-Door French Door + FlexZone Drawer/Quadrant",
            freshness: "Twin Cooling Plus™ dual evaporators",
            flexDrawer: "Convertible FlexZone™ (switches between fridge, chill, soft-freeze, or freezer)",
            waterIce: "Hidden Beverage Center™ (autofill pitcher + water dispenser inside door) + dual ice",
            farmhouseFit:
              "Clean white glass blends quietly into bright white shaker cabinets with zero front cutout.",
            canadaAvailability:
              "Corbeil Électroménagers (MTL / Laval / Brossard), Tanguay, Canadian Appliance Source (MTL / Laval)",
            pros: [
              "Saves $10k+ vs panel-ready while keeping a clean white dispenser-free front",
              "Hidden Beverage Center pitcher + dual ice types (cubed & Ice Bites)",
              "True convertible FlexZone compartment"
            ],
            cons: [
              "Glossy white glass leans slightly modern-farmhouse rather than matte/wood",
              "Counter-depth doors still sit proud of 24″ cabinets (not flush)",
              "Not a split all-fridge / all-freezer column pair"
            ],
            url: "https://www.samsung.com/ca/"
          },
          {
            id: "forno-maderno-60",
            badge: "Split 60″ White + Brass",
            diffHighlight: "ONLY split 60″ all-fridge/all-freezer twin pair in White + Antique Brass (Montreal brand) — trade-off: no plumbed water/ice.",
            brand: "Forno",
            model: "Maderno 60″ Split Convertible Twin Pair (White + Antique Brass)",
            sku: "FFFFD1722-60SG-WHT",
            image: "images/forno-maderno-60-wht.jpg",
            priceCAD: 3599,
            priceNote: "Sale CAD ($3,399–$3,599 · $5,099–$6,199 MSRP; includes 60″ trim kit)",
            styleType: "Built-In Look Twin Pair · White Doors + Antique Brass Handles",
            layout: "60″ Total Width · Two 28″ Convertible Columns + Decorative Upper Grille",
            freshness: "Dual independent systems (each 28″ unit has its own compressor)",
            flexDrawer: "Both 28″ columns independently convert between All-Fridge or All-Freezer",
            waterIce: "None (no plumbed water dispenser or automatic ice maker)",
            farmhouseFit:
              "Unbeatable farmhouse centerpiece for the price—crisp white doors + warm antique brass handles.",
            canadaAvailability:
              "BonPrix Électroménagers (MTL), Home Depot Canada, The Brick, Home Outlet Direct Canada (Forno HQ in Montreal)",
            pros: [
              "True split fridge/freezer look in White + Antique Brass for ~$3,599 CAD",
              "Includes 60″ built-in louvered trim kit + dual independent convertible columns",
              "Montreal-headquartered brand"
            ],
            cons: [
              "No internal water dispenser or plumbed ice maker",
              "Requires 60″ of wall width and ~29.7″ depth (deeper than true 24″ flush)",
              "VCM coated white finish (not custom cabinet wood)"
            ],
            url: "https://forno.ca"
          },
          {
            id: "bosch-800-b36cl80ens",
            badge: "Dual Compressors < $4k",
            diffHighlight: "Best food preservation under $4k · True Dual Compressors & Evaporators + internal water/ice + Refreshment drawer (stainless).",
            brand: "Bosch 800 Series",
            model: "36″ Counter-Depth 4-Door French Door Refrigerator",
            sku: "B36CL80ENS",
            image: "images/bosch-b36cl80ens.webp",
            priceCAD: 3999,
            priceNote: "JC Perreault $3,999–$4,449 · Corbeil promos as low as $3,540 CAD",
            styleType: "Counter-Depth · Fingerprint-Resistant Stainless (Clean Front)",
            layout: "36″ Width · 4-Door French Door + Middle VitaFreshPro™ Drawer",
            freshness: "True Dual Compressors & Dual Evaporators + FarmFresh System®",
            flexDrawer: "VitaFreshPro™ middle drawer (custom temp/humidity presets for meat, fish, deli, produce)",
            waterIce: "Internal UltraClarityPro® filtered water dispenser + internal ice maker",
            farmhouseFit:
              "Zero exterior dispenser clutter; recessed handles keep a clean built-in look inside wood cabinetry.",
            canadaAvailability:
              "Corbeil Électroménagers (MTL / Laval / Brossard), JC Perreault, Tanguay",
            pros: [
              "True dual compressors & evaporators at ~1/4 the cost of panel-ready",
              "Internal water + ice + dedicated middle VitaFreshPro drawer",
              "Widely stocked & easy to service across Greater Montreal"
            ],
            cons: [
              "Stainless steel exterior (not white/brass or panel-ready)",
              "Recessed pocket handles (cannot swap to brass pulls)",
              "Standard 36″ width rather than split twin columns"
            ],
            url: "https://www.bosch-home.ca"
          }
        ]
      },
      {
        tier: 2,
        tierLabel: "Tier 2 · Statement & Entry Panel-Ready",
        tierSummary: "$6,799 – $8,219 CAD — choose iconic Matte White + Brass, massive 64″ split stainless columns, or entry 36″ disappearing panel-ready.",
        options: [
          {
            id: "cafe-cwe23sp4mw2",
            badge: "Iconic Farmhouse Look",
            diffHighlight: "Matte White + Brushed Brass pro handles with internal water & ice — zero wood panels needed.",
            brand: "Café",
            model: "36″ Counter-Depth French Door — Matte White + Brushed Brass",
            sku: "CWE23SP4MW2",
            image: "images/cafe-cwe23sp4mw2.jpg",
            priceCAD: 6799,
            priceNote: "Sale CAD ($6,699–$6,899 · ~$8,199 list; Brushed Brass handles)",
            styleType: "Counter-Depth · Matte White + Brushed Brass Hardware",
            layout: "36″ Width · 3-Door French Door + Bottom Freezer Drawer",
            freshness: "TwinChill™ dual evaporators keep fridge & freezer climates separate",
            flexDrawer: "Full-width interior temperature-controlled deli/chill drawer",
            waterIce: "Internal filtered water dispenser + internal factory ice maker",
            farmhouseFit:
              "Purpose-built for modern farmhouse kitchens—soft matte white + warm brushed brass pulls.",
            canadaAvailability:
              "Corbeil Électroménagers, JC Perreault, Home Depot Canada, Best Buy Canada, Tanguay",
            pros: [
              "True Matte White finish + Brushed Brass handles nail the farmhouse look",
              "Clean exterior with internal water dispenser + ice maker",
              "Dual evaporators at half the price of luxury panel-ready"
            ],
            cons: [
              "3-door layout (no separate exterior flex middle drawer)",
              "Counter-depth doors still project slightly past 24″ cabinets",
              "Not a split all-fridge / all-freezer column pair"
            ],
            url: "https://www.cafeappliances.ca"
          },
          {
            id: "frigidaire-pro-64-pair",
            badge: "64″ Split Twin Pair + Water/Ice",
            diffHighlight: "Massive 37.6 cu. ft. split All-Fridge + All-Freezer with internal water & ice (adds plumbed water/ice that Forno lacks).",
            brand: "Frigidaire Professional",
            model: "64″ Split All-Fridge + All-Freezer Twin Columns",
            sku: "FPRU19F8WF + FPFU19F8WF",
            image: "images/frigidaire-pro-twin-pair.jpg",
            priceCAD: 7398,
            priceNote: "$3,699 each at JC Perreault (Built-in trim kit sold separately; Electrolux sibling ~$8,680)",
            styleType: "Built-In Look Twin Columns · Smudge-Proof Stainless Steel",
            layout: "64″–66″ Total · 32″ All-Fridge + 32″ All-Freezer (separate full-height doors)",
            freshness: "Dual independent compressors (two separate dedicated appliances) + CrispSeal® crispers",
            flexDrawer: "Dedicated full-width chill/deli drawer inside 19 cu. ft. fridge column",
            waterIce: "Internal filtered water dispenser (fridge) + internal ice maker (freezer)",
            farmhouseFit:
              "Classic 'pro-kitchen' built-in look when framed with the trim kit inside tall shaker cabinetry.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Corbeil Électroménagers, Tanguay",
            pros: [
              "Enormous 37.6 cu. ft. split capacity — zero bending for the freezer",
              "Includes internal water dispenser AND plumbed ice maker",
              "Two totally independent compressors for ~$7.4k CAD"
            ],
            cons: [
              "Stainless steel front (not white/brass or wood panel-ready)",
              "Needs 64″–66″ of wall width + separate built-in trim kit",
              "No convertible freezer-to-fridge mode"
            ],
            url: "https://www.frigidaire.ca"
          },
          {
            id: "elica-er36srb19ipr",
            badge: "Entry Disappearing 36″",
            diffHighlight: "Lowest-cost 100% disappearing 36″ panel-ready fridge in Quebec WITH internal water dispenser & ice maker.",
            brand: "Elica",
            model: "36″ Built-In Panel-Ready Bottom Mount Refrigerator",
            sku: "ER36SRB19IPR",
            image: "images/elica-er36srb19ipr.png",
            priceCAD: 8219,
            priceNote: "$8,219 CAD at JC Perreault · Custom cabinet panels & handles extra",
            styleType: "100% Disappearing · Flush Panel-Ready (Custom Wood Doors)",
            layout: "36″ Width · Single Upper Door + Bottom Freezer Drawer",
            freshness: "Dual-zone temperature control + multi-airflow cooling",
            flexDrawer: "Temperature-controlled crisper & chilled storage drawers",
            waterIce: "Internal filtered water dispenser + automatic internal ice maker",
            farmhouseFit:
              "Completely vanishes behind your own farmhouse shaker wood doors and brass pulls.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Tanguay (Laval / Brossard)",
            pros: [
              "True flush disappearing 36″ panel-ready under $8.5k CAD",
              "Includes internal water dispenser + internal ice maker",
              "Zero-clearance articulated hinges sit completely flush at 24″ depth"
            ],
            cons: [
              "Custom cabinet panels & handles add to total cost",
              "Single-unit 36″ (not split twin columns)",
              "Not dual-compressor like Sub-Zero or Thermador"
            ],
            url: "https://www.elica.com"
          }
        ]
      },
      {
        tier: 3,
        tierLabel: "Tier 3 · Luxury Disappearing Panel-Ready",
        tierSummary: "$12,999 – $20,219 CAD — all 100% flush behind your farmhouse shaker doors; choose between 36″ French Door, Sub-Zero freshness, 4-Door Flex, or 48″ Separate Columns.",
        options: [
          {
            id: "bosch-benchmark-b36it100np",
            badge: "36″ Flush French Door",
            diffHighlight: "Most accessible luxury-tier 36″ disappearing French Door ($12,999) with stainless back wall & internal water/ice.",
            brand: "Bosch Benchmark",
            model: "36″ Built-In Panel-Ready French Door Refrigerator",
            sku: "B36IT100NP",
            image: "images/bosch-b36it100np.webp",
            priceCAD: 12999,
            priceNote: "Promo CAD (~$18,599 list) · Custom cabinet panels & handles extra",
            styleType: "100% Disappearing · Flush 24″ Panel-Ready",
            layout: "36″ Width · French Door Upper + Bottom Freezer Drawer",
            freshness: "MultiAirFlow™ precise cooling + VitaFresh® Pro humidity & temp control",
            flexDrawer: "VitaFresh® Pro drawers (tailored produce / meat / deli settings)",
            waterIce: "Internal UltraClarityPro® water dispenser + internal ice maker",
            farmhouseFit:
              "SoftClose® flat hinges sit completely flush inside 24″ farmhouse shaker cabinetry.",
            canadaAvailability:
              "Corbeil Électroménagers (MTL / Laval / Brossard), JC Perreault, Germain Larivière, Tanguay",
            pros: [
              "$5k–$7k less than Sub-Zero/Thermador for true luxury flush integration",
              "Stainless steel back wall & 20.1 cu. ft. interior",
              "Strong Greater Montreal service & parts network"
            ],
            cons: [
              "Custom wood panels & handles purchased separately",
              "No exterior convertible freezer/fridge middle drawer",
              "Single-unit 36″ width"
            ],
            url: "https://www.bosch-home.ca"
          },
          {
            id: "subzero-det3650ciid",
            badge: "Best Freshness · Fewest Seams",
            diffHighlight: "Gold-standard Dual Compressors + NASA ethylene air purification + single tall upper panel (armoire look).",
            brand: "Sub-Zero",
            model: "36″ Designer Series Over-and-Under (Panel-Ready)",
            sku: "DET3650CIID",
            image: "images/subzero-det3650ciid.jpg",
            priceCAD: 17929,
            priceNote: "Approx. CAD (Montreal dealer quote) · Custom panels & handles extra",
            styleType: "100% Disappearing · Flush 1/8″ Reveal Panel-Ready",
            layout: "36″ Width · Single Tall Upper Door + 2 Bottom Freezer Drawers",
            freshness: "Split Dual Compressors & Evaporators + NASA Air Purification (scrubs ethylene)",
            flexDrawer: "High-humidity magnetically sealed crisper & deli drawers",
            waterIce: "Internal filtered water dispenser + internal automatic ice maker",
            farmhouseFit:
              "Single tall upper panel creates the fewest vertical cabinet seams for a true farmhouse armoire look.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Germain Larivière (Laval / Brossard DIX30), Almar Appliance (Decarie, MTL)",
            pros: [
              "Unmatched produce preservation (dual compressors + NASA air scrubber)",
              "Built for a 20-year lifespan with 1/8″ flush cabinet reveals",
              "Single tall upper panel = cleanest custom cabinetry facade"
            ],
            cons: [
              "High luxury price + custom cabinet panels extra",
              "No convertible middle freezer/fridge drawer",
              "Single 36″ door needs slightly more swing clearance"
            ],
            url: "https://www.subzero-wolf.com/sub-zero/full-size-refrigeration/designer-refrigeration"
          },
          {
            id: "thermador-t36it100np",
            badge: "36″ 4-Door + ThermaFlex™",
            diffHighlight: "Dedicated ThermaFlex™ middle drawer (switches 0°F freezer to 39°F pastry) + Dual Compressors + Diamond Ice.",
            brand: "Thermador",
            model: "Freedom® 36″ Panel-Ready 4-Door French Door",
            sku: "T36IT100NP",
            image: "images/thermador-t36it100np.webp",
            priceCAD: 20129,
            priceNote: "MSRP CAD · Eligible for Thermador 'One-Two-Free' kitchen package promos",
            styleType: "100% Disappearing · Flush Panel-Ready 4-Door",
            layout: "36″ Width · French Door + Exterior ThermaFlex™ Drawer + Bottom Freezer",
            freshness: "Dual Compressors & Dual Evaporators + ThermaFresh® Pro + ethylene absorber",
            flexDrawer: "True ThermaFlex™ middle drawer (Freezer 0°F, Soft-Freeze 10°F, Meat 30°F, Deli/Drink 34°F, Fridge 37°F, Pastry 39°F)",
            waterIce: "Internal UltraClarityPro® water dispenser + Diamond Ice Maker",
            farmhouseFit:
              "Hides completely behind shaker wood doors & drawers while keeping a dedicated snack/beverage/soft-freeze drawer.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Germain Larivière (Laval / Brossard DIX30), Tanguay",
            pros: [
              "Most versatile convertible drawer (6 exact modes from 0°F to 39°F)",
              "Dual compressors + ethylene absorber + built-in interior cameras",
              "One-Two-Free promos in QC can include a free dishwasher or hood"
            ],
            cons: [
              "$20k+ MSRP plus custom cabinet panels & handles",
              "4 panel pieces create more horizontal/vertical reveals than Sub-Zero",
              "36″ width rather than 48″ separate columns"
            ],
            url: "https://www.thermador.ca"
          },
          {
            id: "fp-columns-48",
            badge: "48″ Disappearing Columns",
            diffHighlight: "True 48″ disappearing SEPARATE columns (30″ + 18″) with Variable Temp Zones in BOTH columns & full stainless interiors.",
            brand: "Fisher & Paykel",
            model: "30″ Fridge Column + 18″ Freezer Column (48″ Pair)",
            sku: "RS3084SRK1 + RS1884FRJK1",
            image: "images/fp-rs3084srk1-columns.jpg",
            priceCAD: 20219,
            priceNote: "Combined pair ($11,399 + $8,820 CAD) · Custom panels & joiner kit extra",
            styleType: "100% Disappearing · Flush Separate Panel-Ready Columns",
            layout: "48″ Total · Full-Height 30″ Fridge + 18″ Freezer Columns (paired or split)",
            freshness: "Dual Independent ActiveSmart™ Columns (separate compressors, zero odor transfer)",
            flexDrawer: "Variable Temperature Zones in BOTH columns (Pantry/Fridge/Chill & Soft-Freeze/Freeze/Deep Freeze)",
            waterIce: "Internal chilled water dispenser (30″ fridge) + internal ice maker (18″ freezer)",
            farmhouseFit:
              "Disappears as two floor-to-ceiling farmhouse pantry doors—can sit side-by-side or across the kitchen.",
            canadaAvailability:
              "Corbeil Électroménagers (MTL / Laval / Brossard), JC Perreault, Germain Larivière",
            pros: [
              "True separate disappearing columns with eye-level freezer access",
              "Variable Temperature Zones in BOTH the fridge and freezer columns",
              "Full stainless steel interiors & flexible placement"
            ],
            cons: [
              "Requires 48″ of cabinet width",
              "Highest combined investment + custom wood panels & joiner kit",
              "Separate tall panels require precise cabinet installation"
            ],
            url: "https://www.fisherpaykel.com/ca/cooling/refrigeration/integrated-refrigeration/"
          }
        ]
      }
    ]
  },
  {
    id: "wall-oven",
    name: "Wall Oven",
    subtitle: "30″ Single or Double Built-In Wall Oven",
    status: "upcoming",
    description:
      "Required when pairing with a cooktop or rangetop. We will compare 3 Quebec tiers in matte white/brass, stainless, and flush-integrated European styling.",
    tiers: []
  },
  {
    id: "hood",
    name: "Range Hood / Insert",
    subtitle: "36″–42″ Custom Wood or Plaster Mantel Insert",
    status: "upcoming",
    description:
      "The farmhouse visual anchor above an induction surface. We will compare quiet, high-CFM concealed hood inserts suitable for Quebec make-up air codes.",
    tiers: []
  },
  {
    id: "dishwasher",
    name: "Dishwasher",
    subtitle: "24″ Panel-Ready or Ultra-Quiet Integrated",
    status: "upcoming",
    description:
      "Panel-ready dishwashers blend seamlessly into farmhouse shaker cabinetry with matching brass pulls.",
    tiers: []
  },
  {
    id: "microwave",
    name: "Microwave / Speed Oven",
    subtitle: "Built-In Drawer or Combi Steam/Speed Oven",
    status: "upcoming",
    description:
      "Hidden island microwave drawers or built-in speed ovens to keep light quartz/quartzite countertops completely clear.",
    tiers: []
  }
];
