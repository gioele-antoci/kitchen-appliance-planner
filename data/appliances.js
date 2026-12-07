// Kitchen Appliance Planner — Greater Montreal (QC) Catalog (CAD)
// Supports multiple appliances per tier with explicit within-tier difference highlights.

window.APPLIANCE_CATALOG = [
  {
    id: "cooking",
    name: "Cooking",
    subtitle: "36″ Induction · Cooktops / Rangetops vs. Full 36″ Ranges",
    status: "ready",
    description:
      "Use the filter below to compare zero-crack drop-in Cooktops & Rangetops against all-in-one 36″ Induction Ranges (physical metal knobs, Dual Convection & Air Fry) for Greater Montreal (QC).",
    subtypes: [
      { id: "all", label: "All Cooking" },
      { id: "cooktop", label: "Cooktops & Rangetops" },
      { id: "range", label: "36″ Induction Ranges" }
    ],
    comparisonRows: [
      { key: "installType", label: "Format & Installation" },
      { key: "crackProfile", label: "Side Cracks / Seam" },
      { key: "controls", label: "Controls (Knobs vs. Touch)" },
      { key: "surface", label: "Finish & Induction Top" },
      { key: "zones", label: "Zones, Oven & Features" },
      { key: "lightStoneFit", label: "Look on Light Quartz/Quartzite" },
      { key: "canadaAvailability", label: "Greater Montreal Dealers (QC)" }
    ],
    tiers: [
      {
        tier: 1,
        tierLabel: "Tier 1 · Essential",
        tierSummary: "High-value 36″ matte glass drop-in cooktop ($1,699) or White + Antique Brass French-Door 36″ induction range ($3,299).",
        options: [
          {
            id: "samsung-cc70f36s2daa",
            subtype: "cooktop",
            badge: "Cooktop · Best Value Matte",
            diffHighlight: "Lowest-cost 36″ matte glass drop-in; continuous stone surround with zero floor gaps (requires separate wall oven).",
            brand: "Samsung",
            model: "36″ Anti-Scratch Matte Glass Induction Cooktop",
            sku: "CC70F36S2DAA",
            image: "images/samsung-cc70f36s2daa.jpg",
            priceCAD: 1699,
            priceNote: "Est. CAD MSRP (~$1,299 for 30″ variant · Cooktop only)",
            installType: "Drop-In Cooktop (Continuous stone all around · Needs Wall Oven)",
            crackProfile: "Zero floor cracks · Thin 3–4 mm glass lip over stone",
            controls: "Digital Touch Sliders (15 levels + Boost) · SmartThings Wi-Fi",
            surface: "Anti-Scratch Matte Black Glass (low glare, hides smudges)",
            zones: "5 elements · Sync Burners · 4.3 kW Power Boost (No oven)",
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
              "Requires separate wall oven(s)"
            ],
            url: "https://www.samsung.com/us/home-appliances/cooktops/induction/36-inch-induction-cooktop-with-5-burners-and-anti-scratch-glass-cc70f36s2daa/"
          },
          {
            id: "forno-torino-36-wht",
            subtype: "range",
            badge: "36″ Range · White + Brass · French Door",
            diffHighlight: "Unbeatable value 36″ White + Antique Brass French-Door Induction Range ($3,299 CAD) with physical brass knobs, Air Fry & 5.36 cu. ft. oven!",
            brand: "Forno",
            model: "Torino 36″ French-Door Induction Range (White + Antique Brass)",
            sku: "FFSIN0950-36WHT",
            image: "images/forno-torino-36-wht.jpg",
            priceCAD: 3299,
            priceNote: "Sale CAD at Home Depot CA & Home Outlet Direct ($5,099 reg · Includes 36″ oven)",
            installType: "Freestanding 36″ Range (Cooktop + 5.36 cu. ft. French-Door Oven)",
            crackProfile: "Freestanding range side gaps (can add stove-gap trim strips)",
            controls: "7 Physical Antique Brass Knobs + Digital Clock/Timer",
            surface: "Matte/Smudge-Resistant White + Antique Brass Trim · 5-Zone Induction",
            zones: "5 induction zones (10,900W) · 5.36 cu. ft. True Convection + Air Fry + Sous Vide",
            lightStoneFit:
              "Pure modern-farmhouse dream on light quartz/quartzite—white enamel, antique brass knobs, and twin French doors.",
            canadaAvailability:
              "Home Depot Canada (MTL / Laval / Brossard), Home Outlet Direct Canada, Best Buy CA (Forno HQ in Montreal)",
            pros: [
              "Replaces BOTH cooktop and wall oven for $3,299 CAD",
              "White + Antique Brass, French Doors, physical knobs, AND built-in Air Fry",
              "Montreal-headquartered brand; matches Forno White+Brass split fridge"
            ],
            cons: [
              "Freestanding range has vertical side gaps beside cabinetry",
              "No pyrolytic self-clean cycle",
              "Entry-tier brand compared to Italian Bertazzoni or Fisher & Paykel"
            ],
            url: "https://forno.ca"
          }
        ]
      },
      {
        tier: 2,
        tierLabel: "Tier 2 · Mid-Luxury Pro Farmhouse",
        tierSummary: "$6,399 – $8,729 CAD — compare the Bertazzoni 36″ Induction Rangetop (no floor gaps) against the full 36″ Bertazzoni Master Induction Range.",
        options: [
          {
            id: "bertazzoni-prof365irtxt",
            subtype: "cooktop",
            badge: "Rangetop · Classic Metal Knobs",
            diffHighlight: "Real heavy metal front knobs without floor-level side cracks; pot-and-pan drawers fit right underneath.",
            brand: "Bertazzoni",
            model: "36″ Professional Series Induction Rangetop",
            sku: "PROF365IRTXT / PRO36RT5ICAT",
            image: "images/bertazzoni-prof365irtxt.jpg",
            priceCAD: 6399,
            priceNote: "Stainless ($6,399 CAD) · Carbonio Matte (~$8,499 CAD · Rangetop only)",
            installType: "Built-In Rangetop (Front cutout, pot drawers below · Needs Wall Oven)",
            crackProfile: "Zero floor cracks · Neat silicone-sealed side seam on stone",
            controls: "Heavy Front-Mounted Metal Knobs + Digital Surface Readout",
            surface: "Ceramic Glass Top with Stainless or Matte Carbonio Fascia",
            zones: "5 induction zones · Right-side Bridge · 3.7 kW Boost (No oven)",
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
          },
          {
            id: "bertazzoni-mas365inmxv",
            subtype: "range",
            badge: "36″ Range · Analog Gauge · Your Pick",
            diffHighlight: "The 36″ Stainless Bertazzoni Range you linked ($8,729 CAD) — iconic analog temp gauge, heavy metal knobs & massive 5.9 cu. ft. dual-convection oven.",
            brand: "Bertazzoni",
            model: "Master Series 36″ Stainless Steel Induction Range",
            sku: "MAS365INMXV",
            image: "images/bertazzoni-mas365inmxv.jpg",
            priceCAD: 8729,
            priceNote: "$8,729 CAD at JC Perreault & Corbeil · All-in-one (replaces separate wall oven)",
            installType: "Freestanding 36″ All-in-One Range (Cooktop + 5.9 cu. ft. Oven)",
            crackProfile: "Freestanding range side gaps (can add stainless gap trim strips)",
            controls: "Heavy Physical Metal Knobs + Signature Round Analog Temp Gauge",
            surface: "Pro Stainless Steel Body + 5-Zone Ceramic Glass Induction Top",
            zones: "5 induction zones (Bridge + Boost) · 5.9 cu. ft. Dual-Convection Oven",
            lightStoneFit:
              "Classic Italian country-pro centerpiece with analog gauge & heavy knobs—looks timeless against light quartzite.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Corbeil Électroménagers (MTL / Laval / Brossard)",
            pros: [
              "Replaces BOTH cooktop and wall oven for $8,729 CAD (saves $4k–$10k vs separates)",
              "Iconic farmhouse/heritage analog temp gauge + real metal knobs",
              "Huge 5.9 cu. ft. dual-convection oven fits big holiday roasts & sheet pans"
            ],
            cons: [
              "Freestanding range has vertical side cracks beside cabinets/counters",
              "Master Series lacks self-clean & Air Fry (see Tier 3 Pro PRO365ICFEPXT for those)",
              "No built-in microwave/speed oven (pair with an island/pantry drawer)"
            ],
            url: "https://ca.bertazzoni.com"
          }
        ]
      },
      {
        tier: 3,
        tierLabel: "Tier 3 · Architectural & Luxury Ranges",
        tierSummary: "$7,699 – $14,849 CAD — zero-crack flush cooktops (Gaggenau / Miele) or flagship 36″ luxury induction ranges (Fisher & Paykel, Fulgor Milano, Bertazzoni Pro).",
        options: [
          {
            id: "gaggenau-ci292602m",
            subtype: "cooktop",
            badge: "Cooktop · Matte + Magnetic Dial",
            diffHighlight: "Non-reflective matte black glass + removable magnetic Twist-Pad dial; true zero-crack flush mount (~$3.5k less than Miele).",
            brand: "Gaggenau",
            model: "200 Series 36″ Matte Black Flex Induction Cooktop",
            sku: "CI292602M",
            image: "images/gaggenau-ci292602m.webp",
            priceCAD: 7699,
            priceNote: "Approx. CAD (Montreal luxury dealer quote · Cooktop only)",
            installType: "True Flush-Mount Cooktop (Milled level into stone · Needs Wall Oven)",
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
            subtype: "cooktop",
            badge: "Cooktop · Full-Surface + White LEDs",
            diffHighlight: "True full-surface cooking (place up to 6 pans anywhere freely) + ultra-hard DiamondFinish glass & white LEDs (cooktop only).",
            brand: "Miele",
            model: "36″ Full-Surface Induction Cooktop (DiamondFinish)",
            sku: "KM 7747 FL",
            image: "images/miele-km7747fl.png",
            priceCAD: 11249,
            priceNote: "Promo CAD ($12,499 regular on miele.ca · Cooktop only)",
            installType: "True Flush-Mount or Proud-Mount Cooktop (Needs Wall Oven)",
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
              "Highest cooktop-only price point (~$3,550 more than Gaggenau)",
              "Touch sliders only (no physical magnetic knob)",
              "Requires separate wall oven(s)"
            ],
            url: "https://www.miele.ca/en/c/cooktops-2473.htm?mat=13008710&name=KM_7747_FL_Diamond"
          },
          {
            id: "fp-or36sci6w1",
            subtype: "range",
            badge: "36″ Range · Classic White Enamel",
            diffHighlight: "Heritage Classic White enamel with chromed cast-zinc knobs, 2 SmartZones & Pyrolytic Self-Cleaning ($12,599 CAD).",
            brand: "Fisher & Paykel",
            model: "Series 9 36″ Classic Induction Range (White)",
            sku: "OR36SCI6W1",
            image: "images/fp-or36sci6w1.png",
            priceCAD: 12599,
            priceNote: "$12,599 CAD at JC Perreault & Tanguay · Includes warming drawer & self-clean",
            installType: "Freestanding 36″ Heritage Range (Cooktop + 4.9 cu. ft. Oven + Warming Drawer)",
            crackProfile: "Freestanding range side gaps (can add gap trim strips)",
            controls: "Heavy Chromed Cast-Zinc Physical Dials + Vintage Analog Clock",
            surface: "Classic White Enamel Body + 5-Zone Induction Glass Top",
            zones: "5 induction zones with 2 SmartZones (Bridge) · 4.9 cu. ft. AeroTech™ Convection + Pyrolytic Self-Clean",
            lightStoneFit:
              "Crisp classic white enamel blends seamlessly with white/cream shaker cabinetry and light quartzite.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Tanguay (LaSalle / Laval / Brossard), Corbeil",
            pros: [
              "Authentic English-country / classic white farmhouse styling with analog clock",
              "Pyrolytic self-cleaning + telescopic full-extension racks + warming drawer",
              "Dual SmartZone bridging for griddles and roasting pans"
            ],
            cons: [
              "No dedicated Air Fry mode",
              "Chromed hardware (not brass) and freestanding side gaps",
              "Smaller 4.9 cu. ft. oven than Bertazzoni (5.7–5.9 cu. ft.)"
            ],
            url: "https://www.fisherpaykel.com/ca/"
          },
          {
            id: "fulgor-f6pir365s1",
            subtype: "range",
            badge: "36″ Range · Italian Pro + Self-Clean",
            diffHighlight: "Italian Sofia Pro stainless range with heavy metal knobs, Dual Convection & Pyrolytic Self-Clean (~$11,900 promo / $13,220 reg).",
            brand: "Fulgor Milano",
            model: "Sofia 36″ Professional Induction Range",
            sku: "F6PIR365S1",
            image: "images/fulgor-f6pir365s1.jpg",
            priceCAD: 13220,
            priceNote: "$13,220 CAD reg · Corbeil promos ~$11,900 CAD (Optional Brass/Matte Black trim kits)",
            installType: "Freestanding 36″ Pro Range (Cooktop + 5.7 cu. ft. Self-Clean Oven)",
            crackProfile: "Freestanding range side gaps (can add stainless gap trim strips)",
            controls: "Heavy Commercial Metal Knobs + Digital Center Control",
            surface: "Pro Stainless Steel (optional Brushed Brass handle/knob kit) + 5-Zone Induction",
            zones: "5 induction zones (Bridge + Boost) · 5.7 cu. ft. Dual-Convection + Pyrolytic Self-Clean + Meat Probe",
            lightStoneFit:
              "Sculpted Italian stainless with optional brass accent kits pairs beautifully with honed light stone.",
            canadaAvailability:
              "Corbeil Électroménagers (MTL / Laval / Brossard), JC Perreault, Germain Larivière",
            pros: [
              "Adds Pyrolytic Self-Clean + telescopic racks + meat probe over Bertazzoni Master",
              "Heavy commercial metal knobs with optional brushed brass trim kit",
              "Frequently eligible for Corbeil 'Save the Tax' promo (~$1,320 off)"
            ],
            cons: [
              "No round analog temp gauge (uses crisp digital display)",
              "Freestanding range side gaps",
              "No dedicated Air Fry basket included"
            ],
            url: "https://fulgormilano-appliances.ca"
          },
          {
            id: "bertazzoni-pro365icfepxt",
            subtype: "range",
            badge: "36″ Range · Pro Air-Fry + Griddle",
            diffHighlight: "Flagship upgrade to the Bertazzoni Master: adds Built-In Air Fry, Pyrolytic Self-Clean, Cast-Iron Griddle & Carbonio/Stainless finishes ($14,849 CAD).",
            brand: "Bertazzoni",
            model: "Professional Series 36″ Induction Range (Air Fry + Self-Clean)",
            sku: "PRO365ICFEPXT",
            image: "images/bertazzoni-pro365icfepxt.jpg",
            priceCAD: 14849,
            priceNote: "$14,849 CAD at JC Perreault & Corbeil (Available in Stainless Steel or Matte Carbonio)",
            installType: "Freestanding 36″ Pro Range (Cooktop + 5.7 cu. ft. Air-Fry Self-Clean Oven)",
            crackProfile: "Freestanding range side gaps (can add stainless gap trim strips)",
            controls: "Heavy Physical Metal Knobs + Precision Analog/Digital Temp Gauge",
            surface: "Pro Stainless Steel or Matte Carbonio · 5-Zone Induction + Cast-Iron Griddle",
            zones: "5 induction zones (Right Bridge + 3.7 kW Boost) · 5.7 cu. ft. Dual Convection + Air Fry + Self-Clean",
            lightStoneFit:
              "The ultimate Bertazzoni showpiece—combines the Master's analog gauge & metal knobs with full Pro Air-Fry & self-clean.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Corbeil Électroménagers (MTL / Laval / Brossard)",
            pros: [
              "Checks EVERY 36″ range wish: physical knobs, analog gauge, Dual Convection, Air Fry & Self-Clean",
              "Includes cast-iron induction griddle for the right-side bridge zone",
              "Available in classic Stainless Steel or Matte Carbonio"
            ],
            cons: [
              "$6,120 more than the Master Series MAS365INMXV",
              "Freestanding range has vertical side gaps",
              "No built-in microwave/speed oven"
            ],
            url: "https://ca.bertazzoni.com"
          }
        ]
      }
    ]
  },
  {
    id: "refrigerator",
    name: "Refrigerator",
    subtitle: "Counter-Depth French Door, Split Twin Columns & Disappearing Panel-Ready",
    status: "ready",
    description:
      "Filter by format below to compare Counter-Depth French Door fridges across all 3 tiers, Split Twin Columns, or 100% Disappearing Panel-Ready units in Greater Montreal (QC).",
    subtypes: [
      { id: "all", label: "All Fridges" },
      { id: "quad-door", label: "4-Door Quad-Door" },
      { id: "french-door", label: "Counter-Depth French Door" },
      { id: "split", label: "Split Twin / Columns" },
      { id: "panel-ready", label: "Disappearing Panel-Ready" }
    ],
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
        tierSummary: "$2,099 – $3,999 CAD — true 4-Door Quad-Doors (LG & Samsung White Glass), Counter-Depth French Doors, and a 60″ White + Brass split twin pair.",
        options: [
          {
            id: "lg-lf24c8200s",
            subtype: "quad-door",
            badge: "4-Door Quad · Your Link",
            diffHighlight: "The exact LG 36″ Counter-Depth 4-Door Quad-Door you linked ($2,099 CAD) — 2 swinging fridge doors + 2 swinging freezer doors with clean dispenser-free front.",
            brand: "LG",
            model: "36″ Counter-Depth 4-Door Quad-Door Refrigerator",
            sku: "LF24C8200S",
            image: "images/lg-lf24c8200s.jpg",
            priceCAD: 2099,
            priceNote: "$2,099 CAD at JC Perreault · $2,140 at Corbeil (includes 6-yr QC legal warranty)",
            styleType: "Counter-Depth 4-Door Quad · Clean PrintProof™ Stainless (No Exterior Dispenser)",
            layout: "36″ Width · 2 Swinging Fridge Doors Top + 2 Swinging Freezer Doors Bottom (6 pull-out freezer trays)",
            freshness: "Multi-Air Flow™ + DoorCooling+™ + Big Fresh Zone crispers",
            flexDrawer: "Organized 6-drawer dual-side bottom freezer (no convertible fridge/freezer switch)",
            waterIce: "Clean exterior (no through-the-door dispenser) · Internal ice tray / optional ice setup",
            farmhouseFit:
              "Flat, handle-less clean stainless doors with zero water-dispenser cutout frame neatly inside wood cabinetry.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Corbeil Électroménagers (MTL / Laval / Brossard), Tanguay, Canadian Appliance Source",
            pros: [
              "Lowest price across the entire fridge lineup ($2,099 CAD in Montreal)",
              "True 4-door quad layout — French doors on BOTH fridge and freezer (zero deep freezer basket digging)",
              "Clean front with zero exterior dispenser clutter + 23.8 cu. ft. capacity"
            ],
            cons: [
              "No convertible FlexZone quadrant (both bottom doors stay freezer)",
              "No built-in internal plumbed water dispenser",
              "Stainless steel finish (not matte white/brass or panel-ready)"
            ],
            url: "https://www.canadianappliance.ca/product/LG_LF24C8200S_French_Door_Refrigerator_LG_LF24C8200S.html"
          },
          {
            id: "samsung-rf23db960012aa",
            subtype: "quad-door",
            badge: "4-Door Quad · White Glass + FlexZone",
            diffHighlight: "True 4-Door Quad-Door in White Glass ($3,299 CAD) — adds hidden Beverage Center™ pitcher, Dual Ice, AND a convertible bottom-right FlexZone™ door.",
            brand: "Samsung Bespoke",
            model: "36″ Counter-Depth 4-Door Flex Quad-Door — White Glass",
            sku: "RF23DB960012AA",
            image: "images/samsung-rf23db960012aa.jpg",
            priceCAD: 3299,
            priceNote: "Promo CAD ($3,299–$3,700 · White Glass panels included)",
            styleType: "Counter-Depth 4-Door Quad · Clean White Glass (No Exterior Dispenser)",
            layout: "36″ Width · 2 Swinging Fridge Doors Top + 2 Swinging Bottom Doors (Left Freezer / Right FlexZone)",
            freshness: "Triple & Twin Cooling independent evaporators + Metal Cooling panel",
            flexDrawer: "Bottom-right swinging door is a full FlexZone™ (switches between Freeze, Soft-Freeze, Meat/Fish, Fruit/Veg, or Beverage)",
            waterIce: "Hidden Beverage Center™ (autofill pitcher + water dispenser inside door) + Dual Ice Maker",
            farmhouseFit:
              "Crisp white glass 4-door symmetry blends effortlessly into bright white shaker cabinets with zero front cutout.",
            canadaAvailability:
              "Corbeil Électroménagers (MTL / Laval / Brossard), Tanguay, Appliance Canada, Canadian Appliance Source",
            pros: [
              "True 4-door quad layout (French doors top & bottom) in clean White Glass",
              "Bottom-right swinging door converts between freezer, soft-freeze, or extra fridge space",
              "Hidden Beverage Center™ autofill water pitcher + dual ice (cubed & Ice Bites)"
            ],
            cons: [
              "Glossy white glass leans modern-farmhouse rather than matte/wood",
              "$1,200 more than the LG LF24C8200S",
              "Counter-depth doors still project slightly past 24″ cabinets"
            ],
            url: "https://www.samsung.com/ca/"
          },
          {
            id: "samsung-bespoke-rf23bb8600",
            subtype: "french-door",
            badge: "Counter-Depth · White Glass",
            diffHighlight: "Lowest price ($2,699) · Clean white glass Counter-Depth French Door + hidden Beverage Center pitcher & convertible FlexZone.",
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
            subtype: "split",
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
            subtype: "french-door",
            badge: "Counter-Depth · Dual Compressors",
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
        tierSummary: "$4,420 – $8,219 CAD — Counter-Depth French Doors (Bertazzoni Heritage/Pro or Café Matte White + Brass), 64″ split columns, or entry 36″ panel-ready.",
        options: [
          {
            id: "bertazzoni-ref36fdfixnv",
            subtype: "french-door",
            badge: "Counter-Depth · Matches Bertazzoni",
            diffHighlight: "22.5 cu. ft. Italian 4-Door Counter-Depth French Door ($4,420 CAD at Corbeil) with customizable Heritage, Master, or Pro handle kits.",
            brand: "Bertazzoni",
            model: "36″ Counter-Depth 4-Door French Door Refrigerator",
            sku: "REF36FDFIXNV",
            image: "images/bertazzoni-ref36fdfixnv.jpg",
            priceCAD: 4420,
            priceNote: "$4,420 CAD promo at Corbeil ($4,840 reg · Master / Heritage / Pro handle kit sold separately)",
            styleType: "Counter-Depth · Pro Stainless + Heritage/Master/Pro Handles",
            layout: "36″ Width · French Door Upper + 2 Independent Bottom Freezer Drawers",
            freshness: "Dual Air-Cooling System (independent fridge & freezer cooling, no odor transfer)",
            flexDrawer: "Full-width internal Fresco temperature-controlled drawer + twin freezer drawers",
            waterIce: "Internal filtered water dispenser + internal automatic ice maker",
            farmhouseFit:
              "Pairs directly with the Bertazzoni 36″ Induction Range or Rangetop—especially with sculpted Heritage handles.",
            canadaAvailability:
              "Corbeil Électroménagers (MTL / Laval / Brossard), JC Perreault",
            pros: [
              "Exact brand & handle match for the Bertazzoni 36″ Stainless Induction Range",
              "Huge 22.5 cu. ft. capacity with two separate freezer drawers & internal water/ice",
              "Strong value at $4,420 CAD promo in Quebec"
            ],
            cons: [
              "Handle kit (Heritage, Master, or Professional) purchased separately",
              "Stainless steel finish (not matte white or wood panel-ready)",
              "Counter-depth doors still sit slightly proud of 24″ cabinets"
            ],
            url: "https://ca.bertazzoni.com"
          },
          {
            id: "fp-rf203qduvx1",
            subtype: "quad-door",
            badge: "4-Door Quad · Variable Temp Zone",
            diffHighlight: "Mid-luxury 4-Door Quad-Door ($5,414 CAD) with Fisher & Paykel ActiveSmart™ freshness & bottom-right Variable Temperature Zone.",
            brand: "Fisher & Paykel",
            model: "Series 7 36″ Counter-Depth Quad-Door Refrigerator",
            sku: "RF203QDUVX1",
            image: "images/fp-rf203qduvx1.png",
            priceCAD: 5414,
            priceNote: "$5,414 CAD at JC Perreault & Corbeil (Brushed Stainless · Black Glass RF203QDUVB1 also available)",
            styleType: "Counter-Depth 4-Door Quad · Brushed Stainless Steel + Slimline Door Water",
            layout: "36″ Width · 2 Swinging Fridge Doors Top + 2 Swinging Bottom Doors (Left Freezer / Right Variable Temp)",
            freshness: "ActiveSmart™ Foodcare (adapts airflow, temp & humidity to daily use)",
            flexDrawer: "Bottom-right swinging door is a Variable Temperature Zone (Fridge, Chill, Soft-Freeze, or Freezer)",
            waterIce: "Slimline external filtered water dispenser + internal automatic ice maker",
            farmhouseFit:
              "Clean architectural brushed stainless with slim vertical handles pairs smoothly with Bertazzoni or stainless pro ranges.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Corbeil Électroménagers (MTL / Laval / Brossard), Tanguay",
            pros: [
              "True 4-door quad layout with bottom-right Variable Temperature Zone",
              "Refined Fisher & Paykel fit-and-finish, quiet operation & ActiveSmart™ freshness",
              "Stocked across Greater Montreal at JC Perreault & Corbeil"
            ],
            cons: [
              "Has a visible slimline water dispenser on the upper-right door",
              "19.0 cu. ft. capacity is more compact than LG (23.8) or Café (27.4)",
              "Stainless steel finish (not matte white/brass or wood panel-ready)"
            ],
            url: "https://www.fisherpaykel.com/ca/"
          },
          {
            id: "cafe-cwe23sp4mw2",
            subtype: "french-door",
            badge: "Counter-Depth · Matte White + Brass",
            diffHighlight: "Iconic Matte White + Brushed Brass Counter-Depth French Door with internal water & ice — zero wood panels needed.",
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
            subtype: "split",
            badge: "Split 64″ Pair + Water/Ice",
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
            subtype: "panel-ready",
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
        tierLabel: "Tier 3 · Luxury Built-In, Quad-Door & Disappearing",
        tierSummary: "$7,999 – $20,219 CAD — flagship Café 4-Door Quad-Door, Sub-Zero Counter-Depth French Door, 100% disappearing 36″ panel-ready units, or 48″ separate columns.",
        options: [
          {
            id: "cafe-cqe28dm5ns5",
            subtype: "quad-door",
            badge: "4-Door Quad · Convertible Zone + LED Wall",
            diffHighlight: "Luxury 4-Door Quad-Door ($7,999 CAD) — 27.4 cu. ft., full backlit LED interior wall, Dual-Dispense AutoFill & convertible bottom-right quadrant.",
            brand: "Café",
            model: "36″ 4-Door Quad-Door Refrigerator — Platinum Glass",
            sku: "CQE28DM5NS5",
            image: "images/cafe-cqe28dm5ns5.jpg",
            priceCAD: 7999,
            priceNote: "$7,500–$8,050 CAD at RONA & Canadian Appliance Source (Standard-depth 27.4 cu. ft. high capacity)",
            styleType: "4-Door Quad · Seamless Platinum Glass with Recessed Handles",
            layout: "36″ Width · 2 Swinging Fridge Doors Top + 2 Swinging Bottom Doors (Convertible Right Quadrant)",
            freshness: "Triple Evaporator cooling system + humidity-controlled crispers",
            flexDrawer: "Bottom-right swinging door converts between Freezer, Soft-Freeze, Wine, or Extra Fridge",
            waterIce: "Hands-free AutoFill water dispenser + Dual-Dispense AutoFill Pitcher + internal ice",
            farmhouseFit:
              "Soft reflective Platinum Glass with crisp backlit LED interior wall looks upscale alongside light quartz/quartzite.",
            canadaAvailability:
              "RONA (Greater MTL), Canadian Appliance Source (MTL / Laval), Corbeil, JC Perreault",
            pros: [
              "True 4-door quad layout with convertible bottom-right compartment (Freezer / Wine / Fridge)",
              "Triple evaporators + stunning full-backwall LED lighting + hands-free AutoFill water",
              "Massive 27.4 cu. ft. capacity (largest quad-door in lineup)"
            ],
            cons: [
              "Standard depth (deeper than true 24″ counter-depth — check aisle clearance)",
              "Visible exterior water dispenser on upper-left door",
              "Platinum Glass finish (not offered in Matte White + Brass quad-door)"
            ],
            url: "https://www.cafeappliances.ca"
          },
          {
            id: "bosch-benchmark-b36it100np",
            subtype: "panel-ready",
            badge: "Panel-Ready · 36″ Flush French Door",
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
              "$5k–$7k less than Sub-Zero Designer/Thermador for true luxury flush integration",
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
            id: "subzero-cl3650ufdid",
            subtype: "french-door",
            badge: "Counter-Depth · Sub-Zero Classic",
            diffHighlight: "Flagship 36″ Built-In Counter-Depth French Door in Stainless Steel (~$14,400 CAD) — Dual Compressors, NASA air purification & iconic louvered grille.",
            brand: "Sub-Zero",
            model: "Classic 36″ Stainless Steel French Door Refrigerator",
            sku: "CL3650UFDID/S",
            image: "images/subzero-cl3650ufdid.png",
            priceCAD: 14400,
            priceNote: "Est. CAD ($13,350–$14,400+ dealer quote at JC Perreault · No custom wood panels needed)",
            styleType: "Built-In Counter-Depth · Iconic Stainless Steel + Louvered Top Grille",
            layout: "36″ Width · French Door Upper + Bottom Freezer Drawer (24″ Built-In Depth)",
            freshness: "Split Dual Compressors & Evaporators + NASA Ethylene Air Purification",
            flexDrawer: "Magnetically sealed high-humidity crisper & deli drawers",
            waterIce: "Internal filtered water dispenser + internal automatic ice maker",
            farmhouseFit:
              "Timeless country-estate pro stainless centerpiece—pairs naturally with a 36″ Bertazzoni stainless range & no custom panel cost.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Germain Larivière (Laval / Brossard DIX30), Almar Appliance (Decarie, MTL)",
            pros: [
              "Saves ~$3,500+ plus wood panel costs vs Sub-Zero Designer panel-ready",
              "Gold-standard Dual Compressors + NASA air scrubber + 20-yr built lifespan",
              "True built-in 24″ depth with iconic stainless louvered grille & French doors"
            ],
            cons: [
              "Visible stainless steel (doesn't disappear behind cabinetry)",
              "Dealer-quote MAP pricing in Montreal",
              "No convertible soft-freeze/beverage middle drawer"
            ],
            url: "https://www.subzero-wolf.com/sub-zero/full-size-refrigeration/builtin-refrigerators"
          },
          {
            id: "subzero-det3650ciid",
            subtype: "panel-ready",
            badge: "Panel-Ready · Fewest Seams",
            diffHighlight: "Disappearing Dual Compressors + NASA ethylene air purification + single tall upper panel (cleanest armoire look).",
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
            subtype: "panel-ready",
            badge: "Panel-Ready · 4-Door ThermaFlex™",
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
            subtype: "split",
            badge: "Split 48″ Disappearing Columns",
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
    name: "Wall Oven + Speed",
    subtitle: "30″ Built-In Wall Oven + Microwave / Speed Oven Combo",
    status: "ready",
    description:
      "Designed to handle both your main oven and microwave/speed oven in one tall 30″ cabinet—eliminating the need for a separate countertop or drawer microwave. Compares farmhouse White + Brass French-Door stacks, physical knobs, Air Fry, and Steam-Assist across Greater Montreal (QC).",
    comparisonRows: [
      { key: "finishDoor", label: "Finish & Door Style" },
      { key: "controls", label: "Controls (Knobs vs. Touch)" },
      { key: "upperUnit", label: "Upper Speed / Microwave" },
      { key: "cookingModes", label: "Convection, Air Fry & Steam" },
      { key: "capacity", label: "Main Oven Capacity" },
      { key: "farmhouseFit", label: "Farmhouse Kitchen Fit" },
      { key: "canadaAvailability", label: "Greater Montreal Dealers (QC)" }
    ],
    tiers: [
      {
        tier: 1,
        tierLabel: "Tier 1 · Farmhouse Value",
        tierSummary: "$4,899 – $5,999 CAD — choose a White + Antique Brass French-Door knob stack (Montreal brand) or a German single-chassis stainless combo.",
        options: [
          {
            id: "forno-asti-stack",
            badge: "White + Brass · French Door · Knobs",
            diffHighlight: "Hits White + Antique Brass, French Doors, physical brass knobs, Air Fry & stacked microwave/convection for ~$4,899 CAD combined.",
            brand: "Forno",
            model: "Asti 30″ French-Door Oven + Oliena 30″ Microwave/Convection Stack",
            sku: "FBOEL1333-30WHT + FMWDR3093-30WHT",
            image: "images/forno-asti-fboel1333-wht.jpg",
            priceCAD: 4899,
            priceNote: "Combined est. CAD (~$3,800 oven + ~$1,099 built-in microwave/convection)",
            finishDoor: "White + Antique Brass · One-Handed French Doors",
            controls: "Mechanical Antique Brass Knobs + Compact Digital Display",
            upperUnit: "Oliena 30″ 1.6 cu. ft. Microwave (1,000W) + 1,700W True Convection",
            cookingModes: "True Convection + Air Fry + Sous Vide (no plumbed steam)",
            capacity: "3.68 cu. ft. main oven cavity",
            farmhouseFit:
              "Matches the Forno White + Antique Brass split fridge perfectly—pure country-farmhouse focal point.",
            canadaAvailability:
              "Home Depot Canada, Canadian Appliance Source (MTL / Laval), Leon's, The Brick (Forno HQ in Montreal)",
            pros: [
              "Only sub-$5k option with French Doors, White + Antique Brass, AND physical knobs",
              "Includes Air Fry, True Convection, and stacked microwave/convection oven",
              "Montreal-headquartered brand with strong value"
            ],
            cons: [
              "Smaller 3.68 cu. ft. main cavity than Café (5.0) or Bosch (4.6)",
              "Two separate stacked units (requires standard shelf framing in cabinet)",
              "No Steam-Assist baking mode"
            ],
            url: "https://forno.ca"
          },
          {
            id: "bosch-hbl8753uc",
            badge: "Single-Chassis German Combo",
            diffHighlight: "One bolted-together 30″ chassis, bigger 4.6 cu. ft. oven, and top-tier Quebec service network (stainless drop-down door).",
            brand: "Bosch 800 Series",
            model: "30″ Built-In Wall Oven + Speed Oven Combo",
            sku: "HBL8753UC",
            image: "images/bosch-hbl8753uc.webp",
            priceCAD: 5999,
            priceNote: "Corbeil ~$5,900 · JC Perreault ~$6,049 CAD (Black Stainless HBL8743UC ~$6,299)",
            finishDoor: "Stainless Steel (or Black Stainless) · QuietClose® Drop-Down Door",
            controls: "Glass Touch Controls (no physical knobs)",
            upperUnit: "2-in-1 SpeedChef® Microwave + Convection Speed Oven",
            cookingModes: "Genuine European Convection + Self-Clean + Telescopic Rack (no steam)",
            capacity: "4.6 cu. ft. main oven cavity",
            farmhouseFit:
              "Clean, understated stainless steel that pairs effortlessly with Bosch 800 fridges and custom wood hoods.",
            canadaAvailability:
              "Corbeil Électroménagers (MTL / Laval / Brossard), JC Perreault, Tanguay",
            pros: [
              "Single factory-integrated combo unit (cleanest cabinet cutout)",
              "Larger 4.6 cu. ft. oven with smooth QuietClose® door & telescopic rack",
              "Proven reliability & easy local servicing across Greater Montreal"
            ],
            cons: [
              "Drop-down door (not French-door side-swing)",
              "Touchscreen only, stainless exterior (not Matte White + Brass)",
              "No built-in Steam-Assist"
            ],
            url: "https://www.bosch-home.ca"
          }
        ]
      },
      {
        tier: 2,
        tierLabel: "Tier 2 · Iconic Modern Farmhouse",
        tierSummary: "$9,598 CAD — full-size 5.0 cu. ft. Matte White + Brushed Brass French-Door oven stacked with Café's 5-in-1 Advantium® Speed Oven.",
        options: [
          {
            id: "cafe-french-door-advantium",
            badge: "Matte White + Brass · 5-in-1 Speed",
            diffHighlight: "Full 5.0 cu. ft. Matte White + Brushed Brass French-Door oven + No-Preheat Air Fry + legendary Advantium® 5-in-1 Speed Oven.",
            brand: "Café",
            model: "30″ French-Door Wall Oven + 30″ Advantium® Speed Oven Stack",
            sku: "CTS90FP4NW2 + CSB913P4NW2",
            image: "images/cafe-cts90fp4nw2.jpg",
            priceCAD: 9598,
            priceNote: "Combined sale CAD ($5,399 oven + $4,199 Advantium · bundle promos often save $400–$800)",
            finishDoor: "Matte White + Brushed Brass/Bronze · One-Handed French Doors",
            controls: "7″ Full-Color Touchscreen + SmartHQ Wi-Fi (no physical knobs)",
            upperUnit: "Advantium® 5-in-1 Speed Oven (Microwave + Convection + Toaster + Warmer + Speed-Cook)",
            cookingModes: "True European Direct-Air Convection + No-Preheat Air Fry + Precision Cooking + Self-Clean",
            capacity: "5.0 cu. ft. main oven cavity (largest in lineup) + roller rack",
            farmhouseFit:
              "The quintessential modern farmhouse centerpiece—pairs seamlessly with Café Matte White + Brass fridge & light quartzite.",
            canadaAvailability:
              "Germain Larivière (Laval / Brossard), Canadian Appliance Source (MTL / Laval), Home Depot Canada, Leon's",
            pros: [
              "Huge 5.0 cu. ft. French-Door oven with one-handed simultaneous door opening",
              "Advantium® 5-in-1 upper oven cooks 2–4× faster and replaces toaster + microwave",
              "Matte White + Brushed Brass finish with No-Preheat Air Fry & heavy glide rack"
            ],
            cons: [
              "Touchscreen interface (no mechanical knobs)",
              "No plumbed Steam-Assist baking mode",
              "Nearly 2× the price of the Forno white/brass stack"
            ],
            url: "https://www.cafeappliances.ca"
          }
        ]
      },
      {
        tier: 3,
        tierLabel: "Tier 3 · Luxury Steam & Pro Knobs",
        tierSummary: "$11,959 – $15,529 CAD — step up to true Steam-Assist baking (Bertazzoni) or a heavy pro-knob Triple Combo with warming drawer (Thermador).",
        options: [
          {
            id: "bertazzoni-fpro30covtx",
            badge: "True Steam-Assist + Air Fry",
            diffHighlight: "Adds true Steam-Assist baking (crusty sourdough & juicy roasts) + Air Fry + Speed Oven in Stainless or Matte Carbonio.",
            brand: "Bertazzoni",
            model: "30″ Professional Speed Oven + Steam-Assist Convection Combo",
            sku: "FPRO30COVTX / FPRO30COVTC",
            image: "images/bertazzoni-fpro30covtx.jpg",
            priceCAD: 11959,
            priceNote: "$11,959 CAD at JC Perreault (Stainless or Matte Carbonio Graphite)",
            finishDoor: "Stainless Steel or Matte Carbonio Graphite · Drop-Down Doors",
            controls: "8.8″ Full-Touch TFT Display + Bertazzoni Assistant + Wi-Fi",
            upperUnit: "1.6 cu. ft. Built-In Microwave / Convection Speed Oven",
            cookingModes: "True Steam-Assist Convection + Air Fry + Self-Clean + Telescopic Racks",
            capacity: "4.8 cu. ft. main oven cavity",
            farmhouseFit:
              "Italian architectural styling—matches the Bertazzoni induction rangetop in Stainless or Matte Carbonio.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Corbeil Électroménagers (MTL / Laval / Brossard)",
            pros: [
              "True Steam-Assist mode for bakery-crust bread and moist roasts",
              "Includes Air Fry, Speed Oven, and generous 4.8 cu. ft. cavity",
              "Available in matte dark Carbonio finish to match matte induction glass"
            ],
            cons: [
              "Drop-down doors and touch controls (no French door or knobs)",
              "Often special-order lead time in Quebec",
              "Not offered in Matte White + Brass"
            ],
            url: "https://ca.bertazzoni.com"
          },
          {
            id: "thermador-podmcw31w",
            badge: "Pro Metal Knobs · Triple Combo",
            diffHighlight: "Heavy commercial physical metal knobs + Speed Oven + Convection Oven with Rotisserie + Warming Drawer (One-Two-Free promo eligible).",
            brand: "Thermador",
            model: "30″ Professional Series Triple Combination Wall Oven",
            sku: "PODMCW31W",
            image: "images/thermador-podmcw31w.webp",
            priceCAD: 15529,
            priceNote: "MSRP CAD · Eligible for Thermador 'One-Two-Free' Quebec package promos",
            finishDoor: "Commercial-Style Stainless Steel · SoftClose® Drop-Down Doors",
            controls: "Heavy Physical Metal Pro Knobs + Crisp Gray LCD Displays",
            upperUnit: "Speed/Microwave Convection Oven (top) + Warming Drawer (bottom)",
            cookingModes: "True Convection + Built-In Rotisserie + Fast 2-Hr Self-Clean + Full-Extension Racks",
            capacity: "4.5 cu. ft. main oven + 1.6 cu. ft. speed oven + warming drawer",
            farmhouseFit:
              "Chunky commercial-pro metal knobs & handles bring classic country-chef presence to tall shaker cabinetry.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Germain Larivière (Laval / Brossard DIX30), Corbeil, Tanguay",
            pros: [
              "Substantial physical metal knobs on both the speed oven and main oven",
              "3-in-1 tower: Speed/Microwave + Full Convection w/ Rotisserie + Warming Drawer",
              "Qualifies for Thermador package rebates (free dishwasher/hood with fridge)"
            ],
            cons: [
              "Highest price point ($15.5k MSRP)",
              "Stainless steel drop-down doors (no White + Brass or French door)",
              "No dedicated steam-assist mode (Masterpiece steam combo is separate)"
            ],
            url: "https://www.thermador.ca"
          }
        ]
      }
    ]
  },
  {
    id: "hood",
    name: "Range Hood / Insert",
    subtitle: "36″ Concealed Mantel Insert · 600 CFM w/ QC Code Ready",
    status: "ready",
    description:
      "Concealed 34″–36″ stainless steel power-pack inserts designed to disappear inside your custom sage wood farmhouse mantel hood above the 36″ induction range. Focused on dishwasher-safe stainless baffle filters, quiet operation, and 600–650 CFM blowers with built-in Code Ready / ACT™ CFM-reducers for Quebec make-up air rules.",
    comparisonRows: [
      { key: "airflowCode", label: "Airflow & QC Make-Up Air" },
      { key: "noiseLevel", label: "Quietness (Sones)" },
      { key: "filters", label: "Grease Filters" },
      { key: "controlsLights", label: "Controls & LED Lighting" },
      { key: "cabinetFit", label: "36″ Wood Mantel Cutout Fit" },
      { key: "canadaAvailability", label: "Greater Montreal Dealers (QC)" }
    ],
    tiers: [
      {
        tier: 1,
        tierLabel: "Tier 1 · Value Inserts",
        tierSummary: "$699 – $999 CAD — Montreal-brand Forno 450 CFM entry or Quebec-engineered BEST (Broan-Venmar) 650 CFM w/ Code Ready™ & SmartSense®.",
        options: [
          {
            id: "forno-frhre5346-36",
            badge: "Budget Entry · Baffle Filters",
            diffHighlight: "Lowest-cost 36″ concealed insert ($699 CAD) with dishwasher-safe stainless steel baffle filters from Montreal-based Forno.",
            brand: "Forno",
            model: "Frassanito 36″ Built-In Range Hood Insert",
            sku: "FRHRE5346-36",
            image: "images/forno-frhre5346-36.jpg",
            priceCAD: 699,
            priceNote: "~$549 – $699 CAD on sale (MSRP $999 CAD · Home Depot CA / Forno QC)",
            airflowCode: "450 CFM (3-speed) · No software CFM-reducer (moderate draw for induction)",
            noiseLevel: "~1.5 – 6.0 sones (quiet on Speed 1, noticeable on Speed 3)",
            filters: "Dishwasher-safe commercial stainless steel baffle filters",
            controlsLights: "Mechanical push-button controls + 3 surface LED lights",
            cabinetFit:
              "36″ nominal insert drops cleanly into a custom 36″ sage wood mantel hood (check exact liner framing).",
            canadaAvailability:
              "Home Depot Canada, Canadian Appliance Source (MTL / Laval), Home Outlet Direct (Forno HQ in Montreal)",
            pros: [
              "Unbeatable sub-$700 CAD price with real dishwasher-safe stainless baffle filters",
              "Simple, reliable mechanical push-button switches with zero complex touchboards",
              "450 CFM is plenty for everyday induction cooking & simmering"
            ],
            cons: [
              "No built-in Code Ready CFM-limiter (450 CFM may still need make-up air check in tight homes)",
              "Louder at max speed than BEST or Zephyr inserts",
              "No auto heat-sensing or remote control"
            ],
            url: "https://forno.ca"
          },
          {
            id: "best-hbn1366ss",
            badge: "QC Value Pick · Code Ready™",
            diffHighlight: "650 Max CFM w/ built-in Code Ready™ (limits to 300/400 CFM for QC code), SmartSense® auto heat sensor & < 1 sone quiet low speed — for $999 CAD.",
            brand: "BEST (Broan-Venmar)",
            model: "HBN1 Series 36″ Built-In Power Pack Insert",
            sku: "HBN1366SS",
            image: "images/best-hbn1366ss.png",
            priceCAD: 999,
            priceNote: "~$999 CAD at Corbeil & Quebec dealers (Broan-Venmar HQ in Drummondville, QC)",
            airflowCode: "650 Max CFM w/ Code Ready™ Technology (installer can cap at 300 or 400 CFM for QC code)",
            noiseLevel: "< 1.0 sone on low speed (whisper-quiet everyday simmering)",
            filters: "Dishwasher-safe hybrid stainless steel baffle filters w/ quick-release latches",
            controlsLights: "4-speed electronic touch + SmartSense® auto heat-detection + Wi-Fi/voice + warm dimmable LEDs",
            cabinetFit:
              "36″ custom liner insert w/ EZ1 one-person mounting brackets — protects the underside of your wood mantel.",
            canadaAvailability:
              "Corbeil Électroménagers (MTL / Laval / Brossard), JC Perreault, Signature Bachand, Tanguay",
            pros: [
              "Code Ready™ lets your installer cap CFM at 300 or 400 CFM if Quebec code requires it",
              "SmartSense® automatically ramps fan speed up when searing on induction",
              "Broan-Venmar is engineered in Drummondville, QC — parts & service are effortless locally"
            ],
            cons: [
              "Hybrid baffle filters have fine mesh backing behind the steel bars (slightly more rinsing than solid pro baffles)",
              "Exposed underside control buttons (though hidden up inside the mantel)",
              "Slightly louder at full 650 CFM boost than HBN65 or Vent-A-Hood"
            ],
            url: "https://bestrangehoods.com"
          }
        ]
      },
      {
        tier: 2,
        tierLabel: "Tier 2 · Balanced Sweet Spot",
        tierSummary: "$1,399 – $1,779 CAD — BEST HBN65 (< 0.3 sones perimeter aspiration) vs. Zephyr Monsoon I (pro solid baffles + ACT™ 600/390/290 CFM).",
        options: [
          {
            id: "best-hbn65366ss",
            badge: "Ultra-Quiet < 0.3 Sones",
            diffHighlight: "Virtually silent (< 0.3 sones on low!) with sleek stainless perimeter aspiration panel, 650 CFM + Code Ready™ & SmartSense® — stocked at JC Perreault.",
            brand: "BEST (Broan-Venmar)",
            model: "HBN65 Series 36″ Ultra-Quiet Built-In Insert",
            sku: "HBN65366SS",
            image: "images/best-hbn65366ss.png",
            priceCAD: 1399,
            priceNote: "~$1,399 CAD at JC Perreault (Laval / Greater MTL)",
            airflowCode: "650 Max CFM w/ Code Ready™ Technology (programmable to 300 or 400 CFM for QC make-up air)",
            noiseLevel: "< 0.3 sones on low speed (virtually inaudible in open kitchen/dinette)",
            filters: "Perimeter aspiration stainless panel hiding dishwasher-safe grease filters behind a clean flat surface",
            controlsLights: "Capacitive touch slider + SmartSense® auto heat sensor + dual strip LEDs + Wi-Fi",
            cabinetFit:
              "Flush 36″ stainless liner conceals completely inside a custom sage wood or plaster mantel hood.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Corbeil Électroménagers, Germain Larivière",
            pros: [
              "Remarkably quiet (< 0.3 sones on low) — ideal for open-concept kitchen & dinette conversations",
              "Flat stainless perimeter panel wipes clean in seconds and hides grease filters completely",
              "650 CFM + Code Ready™ + SmartSense® auto-speed from Quebec's Broan-Venmar"
            ],
            cons: [
              "Perimeter aspiration uses a hinged stainless panel over filters rather than visible pro baffles",
              "Touch slider requires reaching under the hood (no handheld remote included)",
              "Requires 8″ round ducting for best quietness at 650 CFM"
            ],
            url: "https://bestrangehoods.com"
          },
          {
            id: "zephyr-ak9234bs",
            badge: "★ Top Pick · Pro Baffles + ACT™",
            diffHighlight: "Purpose-built 34-3/8″ insert for 36″ custom wood hoods with solid stainless pro baffles, 600 CFM + ACT™ (390/290 CFM), 6 speeds & wireless remote.",
            brand: "Zephyr",
            model: "Monsoon I 36″ (34″ Cutout) Built-In Hood Insert",
            sku: "AK9234BS",
            image: "images/zephyr-ak9234bs.jpg",
            priceCAD: 1779,
            priceNote: "$1,779 CAD sale at Branchaud QC (MSRP $1,979 CAD · JC Perreault / Germain Larivière)",
            airflowCode: "600 CFM w/ ACT™ Airflow Control Technology (software limits to 390 or 290 CFM for QC code)",
            noiseLevel: "1.2 sones on Speed 1 · 6.0 sones on Speed 6 (smooth 6-speed electronic ramp)",
            filters: "3 heavy-duty dishwasher-safe pro stainless steel baffle filters (zero mesh)",
            controlsLights: "6-speed electronic touch + included wireless remote + dual-level warm LumiLight LEDs",
            cabinetFit:
              "34-3/8″ width is engineered specifically to drop inside a 36″ custom wood mantel hood with 3/4″ side framing.",
            canadaAvailability:
              "Branchaud (QC), JC Perreault (Laval / Greater MTL), Germain Larivière (Laval / Brossard DIX30), Appliance Canada",
            pros: [
              "True solid commercial-style stainless baffle filters (zero mesh, pop straight into dishwasher)",
              "ACT™ lets you cap airflow at 390 or 290 CFM for Quebec code without buying an external damper",
              "Exact 34-3/8″ chassis fits 36″ custom sage wood hoods cleanly + includes wireless remote"
            ],
            cons: [
              "Higher price ($1,779 CAD) than BEST HBN65 ($1,399 CAD)",
              "No automatic heat sensor (uses 6-speed manual or wireless remote)",
              "1.2 sones on low is quiet, though BEST HBN65 (< 0.3 sones) is slightly quieter at idle"
            ],
            url: "https://zephyronline.com"
          }
        ]
      },
      {
        tier: 3,
        tierLabel: "Tier 3 · Luxury Ventilation",
        tierSummary: "$2,399 – $2,599 CAD — Bosch 800 (Hob-to-Hood induction sync + suite rebates) vs. Vent-A-Hood Magic Lung® (quietest centrifugal luxury capture).",
        options: [
          {
            id: "bosch-hui86553uc",
            badge: "Hob-to-Hood Sync · Bosch Suite",
            diffHighlight: "Pairs wirelessly via Home Connect® with Bosch 800/Benchmark induction (auto-starts fan & lights when you cook) + qualifies for Bosch QC bundle rebates.",
            brand: "Bosch 800 Series",
            model: "36″ Custom Built-In Range Hood Insert",
            sku: "HUI86553UC",
            image: "images/bosch-hui86553uc.webp",
            priceCAD: 2399,
            priceNote: "~$2,399 CAD promo across QC (MSRP $3,449 CAD · eligible for Bosch suite rebates)",
            airflowCode: "600 CFM 4-speed blower (optional recirculation or external make-up air kit available)",
            noiseLevel: "Quiet 4-speed balanced internal blower (approx. 1.5 sones on low)",
            filters: "Dishwasher-safe stainless steel baffle filters w/ clean-filter reminder LED",
            controlsLights: "Touch controls + Home Connect® Hob-to-Hood sync + dual dimmable LEDs",
            cabinetFit:
              "36″ recessed custom cabinet insert designed for seamless integration inside a farmhouse wood mantel.",
            canadaAvailability:
              "Tanguay, Corbeil Électroménagers (MTL / Laval / Brossard), Meubles Domon, Best Buy Canada",
            pros: [
              "Home Connect® Hob-to-Hood sync auto-adjusts ventilation when paired with Bosch induction",
              "Qualifies for Bosch Quebec 'Buy More, Save More' rebates alongside Bosch 800 dishwasher/wall oven",
              "Dishwasher-safe stainless baffle filters with automatic filter-cleaning indicator"
            ],
            cons: [
              "No built-in software CFM-reducer (unlike Zephyr ACT™ or BEST Code Ready™)",
              "Expensive standalone ($2,399 promo / $3,449 MSRP) if not bundling Bosch appliances",
              "Hob-to-Hood sync only works with compatible Bosch/Thermador cooktops"
            ],
            url: "https://www.bosch-home.ca"
          },
          {
            id: "ventahood-bh234sld",
            badge: "Magic Lung® · Quietest Luxury",
            diffHighlight: "Patented 600 CFM Dual Magic Lung® centrifugal blower captures like a ~900 CFM baffled hood at whisper-quiet volume — zero filters to clog or catch fire.",
            brand: "Vent-A-Hood",
            model: "BH234SLD 34″ Magic Lung® Liner Insert (for 36″ Hood)",
            sku: "BH234SLD",
            image: "images/ventahood-bh234sld.jpg",
            priceCAD: 2599,
            priceNote: "~$2,199 – $2,599 CAD at Germain Larivière & luxury QC dealers (includes 600 CFM dual blower)",
            airflowCode: "600 CFM Dual Magic Lung® (captures grease like ~900 CFM baffled hood while staying at 600 CFM)",
            noiseLevel: "Industry-benchmark quietness (~4.4 sones even at full 600 CFM; whisper-quiet on low)",
            filters: "Filterless centrifugal Magic Lung® housing (liquefies grease into a snap-out dishwasher-safe tray)",
            controlsLights: "Discreet under-hood rotary/slide controls + warm recessed LED lighting + SensaSource® heat sensor",
            cabinetFit:
              "34-3/8″ heavy-gauge welded stainless liner engineered to fit seamlessly inside a 36″ custom wood/plaster mantel.",
            canadaAvailability:
              "Germain Larivière (Laval / Brossard DIX30), Appliance Canada, Trail Appliances",
            pros: [
              "Magic Lung® centrifugal blower pulls ~50% more effectively per CFM — 600 CFM performs like 900 CFM",
              "Dramatically quieter at high speed than traditional baffled blowers",
              "Zero grease-trap fire risk; snap-out blower housing & tray wash right in the dishwasher"
            ],
            cons: [
              "Highest price tier (~$2,599 CAD) and often special-order lead time in Quebec",
              "Requires dedicated 8″ ducting and slightly taller mantel interior clearance (12″+ height)",
              "No software CFM-reducer below 600 CFM (single-blower 300 CFM B100 version is a separate SKU)"
            ],
            url: "https://ventahood.com"
          }
        ]
      }
    ]
  },
  {
    id: "dishwasher",
    name: "Dishwasher",
    subtitle: "24″ Panel-Ready · Zero Visible Controls · Deep 3rd Rack",
    status: "ready",
    description:
      "Fully integrated 24″ standard-door panel-ready dishwashers that disappear completely behind your sage shaker cabinet front and antique brass pull. Curated around superior plastic drying (CrystalDry™ / StarDry™ / AutoOpen), deep 3rd racks for utensils & mugs, and whisper-quiet open-concept operation across Greater Montreal (QC).",
    comparisonRows: [
      { key: "dryingTech", label: "Plastic Drying Tech" },
      { key: "thirdRack", label: "3rd Rack Design" },
      { key: "noiseLevel", label: "Sound Level (dBA)" },
      { key: "controlsIndicator", label: "Hidden Controls & Floor Light" },
      { key: "farmhouseFit", label: "Sage Cabinet Integration" },
      { key: "canadaAvailability", label: "Greater Montreal Dealers (QC)" }
    ],
    tiers: [
      {
        tier: 1,
        tierLabel: "Tier 1 · Value Panel-Ready",
        tierSummary: "$1,249 – $1,799 CAD — choose Bosch's entry panel-ready reliability or step up to KitchenAid's ultra-quiet 39 dBA & deepest FreeFlex™ 3rd rack.",
        options: [
          {
            id: "bosch-shv53cm3n",
            badge: "Best Value · Entry German",
            diffHighlight: "Lowest-cost reliable panel-ready entry ($1,249 CAD) with full stainless tub, 3rd rack, and AquaStop leak protection.",
            brand: "Bosch 300 Series",
            model: "24″ Custom Panel-Ready Top-Control Dishwasher",
            sku: "SHV53CM3N",
            image: "images/bosch-shv53cm3n.webp",
            priceCAD: 1249,
            priceNote: "~$1,099 – $1,249 CAD across QC dealers (custom sage panel supplied by cabinetmaker)",
            dryingTech: "PureDry™ condensation drying (sanitize heat, no zeolite or auto-open)",
            thirdRack: "Standard 3rd Rack for flatware, spatulas & utensils",
            noiseLevel: "46 dBA (quiet conversation level)",
            controlsIndicator: "Zero visible front controls · Red InfoLight® beam on herringbone floor",
            farmhouseFit:
              "Flush custom shaker panel + brass pull hides the dishwasher completely beside your apron farmhouse sink.",
            canadaAvailability:
              "JC Perreault (Laval / MTL), Corbeil Électroménagers, Tanguay, Home Depot Canada, Éconoplus",
            pros: [
              "Unbeatable sub-$1,300 CAD price for a true panel-ready Bosch",
              "Full stainless-steel tub + 24/7 AquaStop® leak protection over hardwood floors",
              "Zero visible controls with red floor InfoLight® so you know when it's running"
            ],
            cons: [
              "PureDry™ leaves some moisture on plastic containers (no CrystalDry™ or AutoOpen)",
              "Shallow flatware 3rd rack (won't fit mugs or small bowls)",
              "46 dBA is slightly louder than the 39–42 dBA models above it"
            ],
            url: "https://www.bosch-home.ca"
          },
          {
            id: "kitchenaid-kdtf924ppa",
            badge: "39 dBA · Deepest 3rd Rack",
            diffHighlight: "Whisper-quiet 39 dBA + KitchenAid's FreeFlex™ deep angled 3rd rack (fits 6″ mugs & bowls with dedicated wash jets) + Auto-Open drying.",
            brand: "KitchenAid",
            model: "24″ Panel-Ready 39 dBA Dishwasher w/ FreeFlex™ 3rd Rack",
            sku: "KDTF924PPA",
            image: "images/kitchenaid-kdtf924ppa.jpg",
            priceCAD: 1799,
            priceNote: "$1,799.99 CAD at JC Perreault & Home Depot CA (often drops on bundle promos)",
            dryingTech: "ProDry™ heating element + Automatic Door-Open drying for plastics",
            thirdRack: "FreeFlex™ Deep Angled 3rd Rack w/ rotating wash jets (fits 6″ glasses, mugs & bowls)",
            noiseLevel: "39 dBA (virtually silent in open kitchen/dinette)",
            controlsIndicator: "Zero visible front controls · Flush top-edge touch bar + subtle status LED",
            farmhouseFit:
              "True flush cabinet-depth install hides behind your sage shaker door; 39 dBA keeps the open dinette peaceful.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Corbeil Électroménagers, Home Depot Canada, Dufresne",
            pros: [
              "Deepest 3rd rack in its class — holds coffee mugs, ramekins & 6″ glasses with its own spray jets",
              "Whisper-quiet 39 dBA rating (quieter than Bosch 800)",
              "Auto-open door + heated ProDry™ dries plastics far better than Bosch 300"
            ],
            cons: [
              "Auto-open vents warm steam under the countertop (ensure countertop underside is sealed)",
              "Slightly shorter long-term parts/longevity track record than Miele or Bosch 800",
              "No zeolite mineral drying (relies on heater + door pop)"
            ],
            url: "https://www.kitchenaid.ca"
          }
        ]
      },
      {
        tier: 2,
        tierLabel: "Tier 2 · Balanced Sweet Spot",
        tierSummary: "$2,199 – $2,499 CAD — Bosch 800's mineral CrystalDry™ (best closed-door plastic drying) vs. Miele's 20-year German chassis.",
        options: [
          {
            id: "bosch-shv78cm3n",
            badge: "★ Top Pick · CrystalDry™ Plastics",
            diffHighlight: "Patented Zeolite CrystalDry™ dries plastics bone-dry WITHOUT popping the door open (protects your sage cabinetry & quartz edge).",
            brand: "Bosch 800 Series",
            model: "24″ Panel-Ready Dishwasher w/ CrystalDry™ & PowerControl™",
            sku: "SHV78CM3N",
            image: "images/bosch-shv78cm3n.webp",
            priceCAD: 2199,
            priceNote: "$2,199 CAD at JC Perreault (MSRP $2,495 CAD · strong Quebec bundle rebates)",
            dryingTech: "CrystalDry™ (zeolite mineral converts moisture into 176°F dry heat — 60% better on plastics)",
            thirdRack: "Flexible 3rd Rack w/ fold-down side wings for bowls, ramekins & bulky utensils",
            noiseLevel: "42 dBA (whisper-quiet)",
            controlsIndicator: "Zero visible front controls · Crisp red InfoLight® floor beam + Home Connect Wi-Fi",
            farmhouseFit:
              "Zero-steam closed-door CrystalDry™ protects painted sage shaker doors from moisture while blending 100% flush.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Corbeil Électroménagers, Tanguay, Home Depot Canada",
            pros: [
              "Gold-standard closed-door plastic drying via CrystalDry™ (zero steam vented onto painted cabinets)",
              "PowerControl™ lower spray arm targets baked-on pans in specific quadrants",
              "Flexible 3rd rack with expandable wings + rock-solid Quebec Bosch service network"
            ],
            cons: [
              "Third rack is slightly shallower than KitchenAid FreeFlex™ for tall coffee mugs",
              "InfoLight® shows only a red dot (no projected countdown timer like Benchmark/Thermador)",
              "Custom sage cabinet panel & brass pull sold separately by cabinetmaker"
            ],
            url: "https://www.bosch-home.ca"
          },
          {
            id: "miele-g5056scvi",
            badge: "20-Year German Build Entry",
            diffHighlight: "Miele's entry panel-ready chassis tested for 20 years of daily use + 58-minute QuickIntenseWash cycle.",
            brand: "Miele",
            model: "G 5056 SCVi Active 24″ Fully Integrated Panel-Ready",
            sku: "G 5056 SCVi",
            image: "images/miele-g5056scvi.png",
            priceCAD: 2499,
            priceNote: "$2,499 CAD MSRP (often ~$2,249 CAD during Miele 10% off Quebec events)",
            dryingTech: "CleanAir™ condensation drying (no AutoOpen fan on 5000 Active series)",
            thirdRack: "Miele Original 3D Cutlery Tray (dedicated slots keep silverware spotless)",
            noiseLevel: "44 dBA",
            controlsIndicator: "Zero visible front controls · Top-edge push controls w/ amber time display",
            farmhouseFit:
              "ComfortClose door stays open at any angle with your custom sage shaker panel attached.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Germain Larivière (Laval / Brossard DIX30), Miele Experience Centre Montreal",
            pros: [
              "Engineered & tested for a 20-year lifespan (10,000 operating hours)",
              "58-minute QuickIntenseWash delivers a full clean-and-dry in under an hour",
              "ComfortClose hinges balance heavy custom shaker wood panels effortlessly"
            ],
            cons: [
              "Lacks AutoOpen drying (plastics won't dry as well as Bosch 800 CrystalDry™ or Miele G 7266)",
              "No Wi-Fi or AutoDos on the 5000 Active series",
              "44 dBA is slightly louder than Bosch 800 (42) or KitchenAid (39)"
            ],
            url: "https://www.miele.ca"
          }
        ]
      },
      {
        tier: 3,
        tierLabel: "Tier 3 · Luxury Integrated",
        tierSummary: "$2,999 – $3,299 CAD — Thermador Sapphire (Zeolite StarDry™ + water softener), Monogram (39 dBA + built-in hard-food disposer), or Miele G 7266 (39 dBA + 3D MultiFlex).",
        options: [
          {
            id: "thermador-dwhd770wpr",
            badge: "StarDry™ Zeolite + Water Softener",
            diffHighlight: "Zeolite mineral plastic drying + built-in water softener + projected floor countdown timer + eligible for Thermador 'One-Two-Free' promo.",
            brand: "Thermador",
            model: "Sapphire® 24″ Panel-Ready Dishwasher w/ StarDry™",
            sku: "DWHD770WPR",
            image: "images/thermador-dwhd770wpr.webp",
            priceCAD: 2999,
            priceNote: "~$2,999 CAD MSRP (or FREE/heavily discounted in Thermador One-Two-Free QC kitchen bundle)",
            dryingTech: "StarDry™ w/ Zeolite mineral heat (bone-dry plastics w/ closed door, zero cabinet steam)",
            thirdRack: "Chef's Tool Drawer® 3rd Rack (deep customizable trays for large utensils & ramekins)",
            noiseLevel: "42 dBA (whisper-quiet)",
            controlsIndicator: "Zero visible front controls · Time Remaining projected onto herringbone floor + Sapphire Glow® interior lights",
            farmhouseFit:
              "Disappears completely into sage cabinetry, projects crisp time-remaining onto your herringbone oak floor, and lights up sapphire/white inside when opened.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Germain Larivière (Laval / Brossard DIX30), Tanguay",
            pros: [
              "Zeolite StarDry™ dries plastics completely with zero steam vented onto painted sage doors",
              "Built-in water softener eliminates cloudy film on glassware",
              "Floor time-remaining projection + interior lighting + eligible for Thermador package promos"
            ],
            cons: [
              "Higher standalone price (~$3k) unless bundled with Thermador range/fridge/ovens",
              "42 dBA is quiet, though Miele G 7266 & KitchenAid hit 39 dBA",
              "Custom sage cabinet panel & handle sold separately"
            ],
            url: "https://www.thermador.ca"
          },
          {
            id: "monogram-zdt985sinii",
            badge: "39 dBA · Built-In Food Disposer",
            diffHighlight: "Only true panel-ready dishwasher with a built-in Piranha™ hard-food disposer (3,600 RPM stainless chopper) + 39 dBA + 90+ jets + Max Dry.",
            brand: "Monogram",
            model: "24″ Fully Integrated Panel-Ready Dishwasher w/ Hard Food Disposer",
            sku: "ZDT985SINII",
            image: "images/monogram-zdt985sinii.jpg",
            priceCAD: 3199,
            priceNote: "~$3,199 CAD MSRP (ZDT925SINII without Max Dry ~$2,999 CAD · Monogram QC bundle promos)",
            dryingTech: "Max Dry™ heated fan-assisted drying system (dries plastics & glassware thoroughly)",
            thirdRack: "Full-width 3rd Rack w/ removable caddy + 90+ wash jets (incl. bottle & silverware jets)",
            noiseLevel: "39 dBA (whisper-quiet even with internal food disposer)",
            controlsIndicator: "Zero visible front controls · Hidden top-edge touch controls + floor status LED + LED interior lights",
            farmhouseFit:
              "Disappears completely behind a custom sage shaker door & brass pull while eliminating frequent manual filter rinsing.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Corbeil Électroménagers, Germain Larivière, Canadian Appliance Source",
            pros: [
              "Built-in Piranha™ hard-food disposer pulverizes leftover plate scraps (rare in panel-ready units)",
              "Whisper-quiet 39 dBA rating + 90+ targeted jets including bottle-wash and silverware jets",
              "Max Dry™ fan-assisted drying handles plastics cleanly without cracking the door open"
            ],
            cons: [
              "Chopper blade adds a moving wear part compared to passive mesh filters on Bosch/Miele",
              "3rd rack is less customizable for tall mugs/stemware than Miele 3D MultiFlex or KitchenAid FreeFlex",
              "Premium ~$3,199 CAD price point (best value if bundled in a Monogram/GE suite)"
            ],
            url: "https://www.monogram.ca"
          },
          {
            id: "miele-g7266scvi",
            badge: "39 dBA · AutoOpen + 3D MultiFlex",
            diffHighlight: "Whisper-quiet 39 dBA, 3D MultiFlex sliding/drop-down 3rd tray (fits espresso cups & tall wine stems), fan-assisted AutoOpen drying & 20-year build.",
            brand: "Miele",
            model: "G 7266 SCVi 24″ Fully Integrated Panel-Ready",
            sku: "G 7266 SCVi",
            image: "images/miele-g7266scvi.png",
            priceCAD: 3299,
            priceNote: "$3,299 CAD MSRP (frequently ~$2,969 CAD during Miele Quebec 10% off events)",
            dryingTech: "SensorDry + AutoOpen Drying w/ cool-air fan (dries plastics cleanly & protects cabinetry)",
            thirdRack: "3D MultiFlex Tray (left/right sections slide & lower to fit espresso cups, bowls & tall stemware)",
            noiseLevel: "39 dBA (library-quiet for open-concept living)",
            controlsIndicator: "Zero visible front controls · DirectSelect top-edge display + Miele@home Wi-Fi",
            farmhouseFit:
              "Flagship German precision hidden behind your sage shaker door — cool-air fan buffers steam when AutoOpen cracks the door.",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Germain Larivière (Laval / Brossard DIX30), Miele Experience Centre Montreal",
            pros: [
              "Best-in-class 3D MultiFlex 3rd tray adapts to espresso cups, bowls & tall wine glasses",
              "AutoOpen + cool-air fan + SensorDry delivers spotless, dry plastics every cycle",
              "39 dBA ultra-quiet + 20-year German longevity (often eligible for 10-yr warranty promos in QC)"
            ],
            cons: [
              "Highest price point ($3,299 CAD MSRP; ~$2,969 on promo)",
              "No AutoDos PowerDisk on G 7266 (requires stepping up to G 7166/G 7566)",
              "Strict MAP pricing — discounts mainly happen during Miele national promo windows"
            ],
            url: "https://www.miele.ca"
          }
        ]
      }
    ]
  },
  {
    id: "washer",
    name: "Washer",
    subtitle: "27″ Side-by-Side · Auto-Dispense · Steam · French-Door Swing",
    status: "ready",
    description:
      "Full-size 27″ front-load washers for the adjacent laundry room — focused on auto detergent dispensing, steam sanitize, low vibration next to the kitchen, and French-door opening compatibility (note: most front-load washers hinge on the LEFT; only Electrolux & GE Profile offer true reversible washer doors if your washer must sit on the right).",
    comparisonRows: [
      { key: "frenchDoor", label: "French-Door Swing & Hinge" },
      { key: "autoDispense", label: "Auto Detergent Dispenser" },
      { key: "steamWash", label: "Steam & Wash Tech" },
      { key: "capacitySpin", label: "Capacity & Vibration" },
      { key: "odorCare", label: "Freshness / Gasket Care" },
      { key: "canadaAvailability", label: "Greater Montreal Dealers (QC)" }
    ],
    tiers: [
      {
        tier: 1,
        tierLabel: "Tier 1 · Value 27″ Washers",
        tierSummary: "$1,245 – $1,249 CAD — LG's rock-solid TurboWash™ 360 (left-hinge) vs. Electrolux's reversible-door washer w/ SmartBoost® & Perfect Steam™.",
        options: [
          {
            id: "lg-wm5500hwa",
            badge: "Reliable · TurboWash™ 360",
            diffHighlight: "Consumer-favorite LG DirectDrive reliability with 30-minute TurboWash™ 360 and Allergiene™ Steam ($1,245 CAD).",
            brand: "LG",
            model: "5.2 cu. ft. Smart Front-Load Washer w/ TurboWash™ 360",
            sku: "WM5500HWA",
            image: "images/lg-wm5500hwa.jpg",
            priceCAD: 1245,
            priceNote: "~$1,245 CAD across QC retailers (pairs cleanly w/ LG DLEX5500W or DLHC5502V dryer)",
            frenchDoor: "Fixed LEFT hinge — place washer on the LEFT + dryer on RIGHT (reversed) for French-door swing",
            autoDispense: "Manual dispenser drawer (step up to WM6500HWA for ezDispense® auto-dosing)",
            steamWash: "Allergiene™ Steam Sanitize + TurboWash™ 360° (5 jets, 30-min cycle) + AI DD fabric sensing",
            capacitySpin: "5.2 cu. ft. IEC · Quiet Inverter DirectDrive motor (10-yr motor warranty)",
            odorCare: "Tub Clean cycle + magnetic door prop (no active vent fan)",
            canadaAvailability:
              "Corbeil Électroménagers, Tanguay, RONA, Best Buy Canada, Home Depot Canada",
            pros: [
              "Industry-leading LG front-load reliability & smooth, low-vibration DirectDrive spin",
              "TurboWash™ 360° cleans full loads in under 30 minutes + Allergiene™ Steam",
              "Pairs directly with LG's ventless Dual-Inverter HeatPump™ dryer (DLHC5502V)"
            ],
            cons: [
              "No auto detergent dispenser on the 5500 (available on WM6500HWA)",
              "Washer door is NOT reversible (must be installed on the left for French-door opening)",
              "No active gasket-drying vent fan"
            ],
            url: "https://www.lg.com/ca_en"
          },
          {
            id: "electrolux-elfw7637aw",
            badge: "Reversible Washer Door · Steam",
            diffHighlight: "True REVERSIBLE washer door (opens French-door from EITHER left or right side!) + SmartBoost® premix & Perfect Steam™ ($1,249 CAD at JC Perreault).",
            brand: "Electrolux",
            model: "600 Series 5.2 cu. ft. Front-Load Washer w/ SmartBoost®",
            sku: "ELFW7637AW",
            image: "images/electrolux-elfw7637aw.jpg",
            priceCAD: 1249,
            priceNote: "$1,249 CAD White ($1,299 Titanium ELFW7637AT) at JC Perreault & Tanguay",
            frenchDoor: "REVERSIBLE washer door! Opens French-door style regardless of left/right laundry plumbing",
            autoDispense: "Adaptive Dispenser™ (accepts pods, liquid, or powder — manual per load, no bulk tank)",
            steamWash: "Perfect Steam™ (rises from bottom) + SmartBoost® detergent premixing + Optic Whites™",
            capacitySpin: "5.2 cu. ft. IEC · LuxCare® Plus + Perfect Balance® anti-vibration system",
            odorCare: "Clean Washer cycle + antimicrobial gasket treatment",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Tanguay, Corbeil Électroménagers, Germain Larivière",
            pros: [
              "One of the ONLY washers with a fully reversible door — guarantees French-door opening on either side",
              "SmartBoost® premixes detergent & water before entering the drum for standout stain removal",
              "Perfect Steam™ rises from the bottom of the drum to lift stains & sanitize"
            ],
            cons: [
              "No bulk auto-detergent reservoir (must add liquid/pod each load)",
              "Slightly smaller 5.2 cu. ft. drum than GE Profile (6.1) or LG 6500 (5.8)",
              "Matching Electrolux dryer is vented electric only (no 27″ heat pump option)"
            ],
            url: "https://www.electrolux.ca"
          }
        ]
      },
      {
        tier: 2,
        tierLabel: "Tier 2 · Balanced Sweet Spot",
        tierSummary: "$1,299 – $1,449 CAD — GE Profile's reversible door + SmartDispense™ + UltraFresh™ anti-odor vs. LG's 5.8 cu. ft. ezDispense® mega-capacity.",
        options: [
          {
            id: "ge-pfw870spvrs",
            badge: "★ Top Pick · Reversible + Auto-Dose",
            diffHighlight: "Hits EVERY box: Reversible washer door (true French-door on either side!), 32-load SmartDispense™, UltraFresh™ anti-mold vent, AND Steam ($1,299 promo).",
            brand: "GE Profile",
            model: "6.1 cu. ft. UltraFresh™ Vent+ Smart Washer w/ SmartDispense™",
            sku: "PFW870SPVRS",
            image: "images/ge-pfw870spvrs.jpg",
            priceCAD: 1299,
            priceNote: "~$1,299 CAD promo at Corbeil QC (MSRP $2,249 · Sapphire Blue or Carbon Graphite)",
            frenchDoor: "REVERSIBLE washer door! Guaranteed French-door swing whether plumbed on left or right",
            autoDispense: "SmartDispense™ 50 oz bulk reservoir (automatically doses up to ~32 loads)",
            steamWash: "PowerSteam™ + Sanitize w/ Oxi + 1-Step Wash + Dry (for tiny overnight loads)",
            capacitySpin: "6.1 cu. ft. IEC · Dynamic Balancing Technology (quiet spin next to kitchen)",
            odorCare: "UltraFresh™ Vent System+ w/ OdorBlock™ & Microban® (actively dries drum & gasket so zero musty smell)",
            canadaAvailability:
              "Corbeil Électroménagers (MTL / Laval / Brossard), Tanguay, Home Depot Canada, Leon's",
            pros: [
              "Checks every single requirement: Reversible door + 32-load SmartDispense™ + Steam + quiet spin",
              "UltraFresh™ Vent System+ dries the door gasket automatically — lets you keep the door closed with zero mold/odor",
              "Massive 6.1 cu. ft. IEC capacity handles king comforters effortlessly"
            ],
            cons: [
              "Deep 34″ chassis — double-check laundry room clearance before ordering",
              "Matching GE Profile 27″ dryer (PFD87ESPVRS) is vented electric (no standalone GE 27″ heat pump dryer)",
              "Sapphire Blue / dark finishes show lint slightly more than white"
            ],
            url: "https://www.geappliances.ca"
          },
          {
            id: "lg-wm6500hwa",
            badge: "5.8 cu. ft. · ezDispense® Auto-Dose",
            diffHighlight: "LG's mega-capacity 5.8 cu. ft. washer adding ezDispense® (31-load auto detergent + softener) to LG's top-rated DirectDrive reliability ($1,449 CAD).",
            brand: "LG",
            model: "5.8 cu. ft. Mega-Capacity Washer w/ ezDispense® & TurboWash™ 360",
            sku: "WM6500HWA",
            image: "images/lg-wm6500hwa.jpg",
            priceCAD: 1449,
            priceNote: "~$1,449 CAD across QC dealers (White WM6500HWA or Black Steel WM6500HBA)",
            frenchDoor: "Fixed LEFT hinge — place washer on LEFT + LG DLHC5502V heat-pump dryer on RIGHT (reversed) for French-door swing",
            autoDispense: "ezDispense® dual reservoir (auto-doses detergent + softener for up to 31 loads)",
            steamWash: "Allergiene™ Steam + TurboWash™ 360° (30-min full wash) + AI Digital Dial",
            capacitySpin: "5.8 cu. ft. IEC · TrueBalance™ anti-vibration + DirectDrive motor",
            odorCare: "Tub Clean cycle + ThinQ maintenance reminders",
            canadaAvailability:
              "Tanguay, Corbeil Électroménagers, JC Perreault, Best Buy Canada, Home Depot Canada",
            pros: [
              "Best match if pairing with LG's 27″ Ventless Dual-Inverter HeatPump™ dryer (DLHC5502V)",
              "ezDispense® automatically doses both detergent and fabric softener (up to 31 loads)",
              "Huge 5.8 cu. ft. drum + top-tier LG reliability & quiet DirectDrive spin"
            ],
            cons: [
              "Washer door is NOT reversible — must sit on the LEFT side for French-door opening",
              "No active gasket-drying fan like GE Profile's UltraFresh™",
              "Digital dial hides secondary cycles inside a scroll menu"
            ],
            url: "https://www.lg.com/ca_en"
          }
        ]
      },
      {
        tier: 3,
        tierLabel: "Tier 3 · Flagship 27″ Washers",
        tierSummary: "$1,549 – $1,699 CAD — GE Profile 950 Flagship (reversible door + Adaptive SmartDispense™) vs. Whirlpool Load & Go™ XL (40-load auto-dispense + matches HybridCare™ dryer).",
        options: [
          {
            id: "ge-pfw950sptds",
            badge: "Flagship · Reversible + Adaptive Dose",
            diffHighlight: "GE Profile's flagship Carbon Graphite washer with Reversible Door, Adaptive SmartDispense™ (scans detergent barcode!), UltraFresh™ Vent+ & PowerSteam™.",
            brand: "GE Profile",
            model: "950 Series 6.1 cu. ft. Flagship UltraFresh™ Smart Washer",
            sku: "PFW950SPTDS",
            image: "images/ge-pfw950sptds.jpg",
            priceCAD: 1549,
            priceNote: "~$1,549 CAD at Costco CA & major Canadian dealers (Carbon Graphite)",
            frenchDoor: "REVERSIBLE washer door! True French-door opening from either left or right side",
            autoDispense: "Adaptive SmartDispense™ (50 oz / 32 loads — scans detergent bottle barcode via app for exact dosing)",
            steamWash: "PowerSteam™ + Sanitize w/ Oxi + Allergen cycle + 1-Step Wash + Dry",
            capacitySpin: "6.1 cu. ft. IEC · Dynamic Balancing Technology + quietest GE spin profile",
            odorCare: "UltraFresh™ Vent System+ w/ OdorBlock™ sensor & Microban® antimicrobial gasket",
            canadaAvailability:
              "Costco Canada, Corbeil Électroménagers, Tanguay, Home Depot Canada",
            pros: [
              "Reversible washer door + Adaptive SmartDispense™ + UltraFresh™ Vent+ (all flagship features in one)",
              "Sensor-driven UltraFresh™ Vent+ actively detects moisture and dries the tub automatically",
              "Whisper-quiet Dynamic Balancing spin ideal for a main-floor laundry room next to the kitchen"
            ],
            cons: [
              "Deep 34″ footprint — verify East-wall laundry door swing clearance",
              "Carbon Graphite finish only (no plain white)",
              "No matching GE 27″ standalone heat-pump dryer (vented matching dryer only)"
            ],
            url: "https://www.geappliances.ca"
          },
          {
            id: "whirlpool-wfw8620hc",
            badge: "Load & Go™ XL (40 Loads) · Hybrid Pair",
            diffHighlight: "Exact visual match for Whirlpool's HybridCare™ Steam dryer (YWHD862CHC) with Load & Go™ XL 40-load bulk dispenser, Steam Clean & FanFresh® ($1,699 CAD).",
            brand: "Whirlpool",
            model: "5.8 cu. ft. Front-Load Washer w/ Load & Go™ XL & Steam",
            sku: "WFW8620HC",
            image: "images/whirlpool-wfw8620hc.jpg",
            priceCAD: 1699,
            priceNote: "~$1,649 – $1,799 CAD Chrome Shadow (White WFW8620HW ~$1,399 · QC pair rebates available)",
            frenchDoor: "Fixed LEFT hinge — place on LEFT + Whirlpool HybridCare™ dryer on RIGHT (reversed) for French-door swing",
            autoDispense: "Load & Go™ XL Plus bulk drawer (holds detergent + softener for up to 40 loads!)",
            steamWash: "Steam Clean + Sanitize + Cold Wash + FanFresh® (tumbles & fans clothes fresh up to 12 hrs)",
            capacitySpin: "5.8 cu. ft. IEC · Closet-depth friendly + intuitive 'What / How to Wash' touch panel",
            odorCare: "FanFresh® built-in fan + Clean Washer w/ affresh® cycle",
            canadaAvailability:
              "Tanguay, Corbeil Électroménagers, The Brick, Best Buy Canada, Home Depot CA (QC parts supported)",
            pros: [
              "Largest bulk auto-dispenser in the lineup (Load & Go™ XL holds up to 40 loads)",
              "Exact matching pair for Whirlpool's true HybridCare™ ventless heat-pump/resistive dryer",
              "FanFresh® keeps clothes fresh for up to 12 hours if you forget to move a load"
            ],
            cons: [
              "Washer door is NOT reversible (must sit on the left for French-door opening)",
              "Higher price in Chrome Shadow than White (WFW8620HW)",
              "Touch bar interface has no physical dial"
            ],
            url: "https://www.whirlpool.ca"
          }
        ]
      }
    ]
  },
  {
    id: "dryer",
    name: "Dryer",
    subtitle: "27″ Ventless Hybrid / Heat-Pump & Vented Electric · Reversible Door",
    status: "ready",
    description:
      "Full-size 27″ electric dryers with REVERSIBLE doors (hinge on the right to open French-door style with your washer!). Compares Ventless Hybrid / Heat-Pump models (zero negative pressure with your wood stove & zero -20°C winter air loss in an 1830 house) side-by-side with fast Vented Electric models.",
    subtypes: [
      { id: "all", label: "All Dryers" },
      { id: "heat-pump", label: "Ventless Hybrid / Heat-Pump" },
      { id: "vented", label: "Vented Electric" }
    ],
    comparisonRows: [
      { key: "dryingSystem", label: "Heat-Pump / Hybrid vs. Vented" },
      { key: "woodStoveFit", label: "1830 House & Wood Stove Impact" },
      { key: "frenchDoor", label: "French-Door Swing (Reversible)" },
      { key: "steamCare", label: "Steam Refresh & Sensor Dry" },
      { key: "capacityMaint", label: "Capacity & Condenser Care" },
      { key: "canadaAvailability", label: "Greater Montreal Dealers (QC)" }
    ],
    tiers: [
      {
        tier: 1,
        tierLabel: "Tier 1 · Value Vented Electric",
        tierSummary: "$1,149 – $1,199 CAD — fastest 40-minute vented electric drying with Steam Refresh & reversible doors (requires 4″ exterior vent).",
        options: [
          {
            id: "lg-dlex5500w",
            subtype: "vented",
            badge: "Vented · TurboSteam™",
            diffHighlight: "Fast 40-min vented electric dryer with LG TurboSteam™ (10-min wrinkle refresh) & FlowSense™ duct-clog indicator ($1,149 CAD).",
            brand: "LG",
            model: "7.4 cu. ft. Smart Electric Dryer w/ TurboSteam™",
            sku: "DLEX5500W",
            image: "images/lg-dlex5500w.jpg",
            priceCAD: 1149,
            priceNote: "~$1,149 CAD across QC dealers (matches LG WM5500HWA / WM6500HWA washers)",
            dryingSystem: "Standard Vented Electric (resistive heater — fastest 35–45 min dry times)",
            woodStoveFit: "Exhausts ~150 CFM outdoors (avoid running simultaneously with a dying wood-stove fire)",
            frenchDoor: "REVERSIBLE door — hinge on RIGHT to open French-door style beside LG washer",
            steamCare: "TurboSteam™ (10-min wrinkle/odor refresh) + Steam Sanitary™ + AI Sensor Dry",
            capacityMaint: "7.4 cu. ft. aluminized steel drum · Easy front lint screen + FlowSense™ vent alert",
            canadaAvailability:
              "Corbeil Électroménagers, Tanguay, Best Buy Canada, Home Depot Canada, RONA",
            pros: [
              "Fastest dry times (35–45 min) and lowest upfront cost ($1,149 CAD)",
              "TurboSteam™ refreshes wrinkled shirts in 10 minutes + reversible door for French-door layout",
              "FlowSense™ warns you if the exterior exhaust duct starts clogging with lint"
            ],
            cons: [
              "Vents ~150 CFM of heated indoor air outside in Quebec winters",
              "Creates mild negative pressure (keep in mind with the wood stove 2 rooms over)",
              "Higher heat is slightly harder on delicate fabrics than heat-pump drying"
            ],
            url: "https://www.lg.com/ca_en"
          },
          {
            id: "electrolux-elfe7637aw",
            subtype: "vented",
            badge: "Vented · 8.0 cu. ft. + Steam",
            diffHighlight: "Massive 8.0 cu. ft. drum with Perfect Steam™ & Balanced Dry™ — pairs with Electrolux's reversible-door washer ($1,199 CAD).",
            brand: "Electrolux",
            model: "600 Series 8.0 cu. ft. Electric Dryer w/ Perfect Steam™",
            sku: "ELFE7637AW",
            image: "images/electrolux-elfe7637aw.jpg",
            priceCAD: 1199,
            priceNote: "$1,199 CAD White ($1,249 Titanium ELFE7637AT) at JC Perreault & Tanguay",
            dryingSystem: "Standard Vented Electric w/ Balanced Dry™ (eliminates extreme temperature spikes)",
            woodStoveFit: "Exhausts ~150 CFM outdoors (requires 4″ exterior vent; monitor wood-stove draft)",
            frenchDoor: "REVERSIBLE door — pairs with Electrolux ELFW7637AW for French-door swing on EITHER side",
            steamCare: "Perfect Steam™ + 10-min Instant Refresh + Predictive Dry™ (accurate countdown)",
            capacityMaint: "8.0 cu. ft. (largest drum in lineup) · Dual-stage LuxCare® lint shield",
            canadaAvailability:
              "JC Perreault (Laval / Greater MTL), Tanguay, Corbeil Électroménagers, Germain Larivière",
            pros: [
              "Huge 8.0 cu. ft. drum dries bulky king duvets evenly without tangling",
              "Balanced Dry™ keeps temps steady so clothes don't over-bake",
              "Pairs with Electrolux's reversible washer for true French-door opening in any layout"
            ],
            cons: [
              "Vented electric only (pulls warm winter air out of the 1830 house)",
              "Requires 4″ rigid exhaust duct through exterior wall",
              "No ventless heat-pump version in 27″ Electrolux"
            ],
            url: "https://www.electrolux.ca"
          }
        ]
      },
      {
        tier: 2,
        tierLabel: "Tier 2 · Balanced Sweet Spot",
        tierSummary: "$1,449 – $1,599 CAD — GE Profile's vented PowerSteam™ match vs. LG's 7.8 cu. ft. Ventless Dual-Inverter HeatPump™ (best for 1830 house + wood stove!).",
        options: [
          {
            id: "ge-pfd87espvrs",
            subtype: "vented",
            badge: "Vented · Washer Link + Steam",
            diffHighlight: "Matches GE Profile PFW870SPVRS washer with Washer Link (auto-sets dry cycle), PowerSteam™ & reversible door ($1,449 CAD).",
            brand: "GE Profile",
            model: "7.8 cu. ft. Smart Electric Dryer w/ PowerSteam™ & Washer Link",
            sku: "PFD87ESPVRS",
            image: "images/ge-pfd87espvrs.jpg",
            priceCAD: 1449,
            priceNote: "~$1,449 CAD at Corbeil, Leon's & Tanguay (Sapphire Blue or Carbon Graphite)",
            dryingSystem: "Standard Vented Electric (fast 40-min cycles w/ Sensor Dry)",
            woodStoveFit: "Exhausts ~150 CFM outdoors (requires 4″ exterior vent)",
            frenchDoor: "REVERSIBLE door — pairs with GE Profile's reversible washer for French-door opening on EITHER side",
            steamCare: "PowerSteam™ + Sanitize + Quick Dry + Washer Link (syncs cycle wirelessly from washer)",
            capacityMaint: "7.8 cu. ft. stainless steel drum · Damp Alert + Wrinkle Care",
            canadaAvailability:
              "Corbeil Électroménagers (MTL / Laval / Brossard), Tanguay, Leon's, Home Depot CA",
            pros: [
              "Exact visual & wireless Washer Link match for the top-pick GE Profile PFW870SPVRS washer",
              "Both washer AND dryer have reversible doors (French-door swing from either side)",
              "Stainless steel drum + PowerSteam™ + fast vented dry times"
            ],
            cons: [
              "Vented electric (exhausts warm indoor air outdoors in winter)",
              "Deep 34″ body (same as matching GE washer)",
              "Higher price than LG/Electrolux vented dryers"
            ],
            url: "https://www.geappliances.ca"
          },
          {
            id: "lg-dlhc5502v",
            subtype: "heat-pump",
            badge: "★ Top Pick · Ventless Heat-Pump",
            diffHighlight: "Full-size 7.8 cu. ft. Ventless Dual-Inverter HeatPump™ — ZERO wood-stove negative pressure, ZERO exterior vent, and Auto-Cleaning Condenser ($1,599 CAD).",
            brand: "LG",
            model: "7.8 cu. ft. Dual-Inverter HeatPump™ Ventless Dryer",
            sku: "DLHC5502V",
            image: "images/lg-dlhc5502v.jpg",
            priceCAD: 1599,
            priceNote: "~$1,499 – $1,599 CAD across QC dealers (Graphite Steel DLHC5502V or Black Steel DLHC6702B)",
            dryingSystem: "Ventless Dual-Inverter HeatPump™ (variable-speed compressor ramps up for Speed or down for Eco)",
            woodStoveFit: "IDEAL for 1830 house + wood stove: 0 CFM exhausted outside = zero negative pressure & zero winter heat loss!",
            frenchDoor: "REVERSIBLE door — hinge on RIGHT to open French-door style beside LG WM5500/WM6500 washer",
            steamCare: "AI Sensor Dry + Dual-Inverter gentle low-temp fabric care (no plumbed steam line needed)",
            capacityMaint: "7.8 cu. ft. drum · Auto-Cleaning Condenser (flushes lint off coils automatically!) + drains into washer standpipe",
            canadaAvailability:
              "Corbeil Électroménagers, Best Buy Canada, RONA, Éconoplus, Canadian Appliance Source",
            pros: [
              "Zero exterior vent & zero negative pressure — 100% safe to run alongside your wood stove in Quebec winter",
              "Auto-Cleaning Condenser eliminates the #1 maintenance chore of heat-pump dryers",
              "Full 7.8 cu. ft. North American capacity + Dual Inverter Speed mode cuts dry time vs. basic heat pumps"
            ],
            cons: [
              "Still ~15–25 minutes slower per load than a vented resistive dryer (~60–80 min vs. 40–45 min)",
              "No steam refresh nozzle (unlike vented DLEX5500W)",
              "Uses 240V outlet (standard dryer plug) and drains water into washer standpipe"
            ],
            url: "https://www.lg.com/ca_en"
          }
        ]
      },
      {
        tier: 3,
        tierLabel: "Tier 3 · True Hybrid (Heat-Pump + Resistive)",
        tierSummary: "$1,799 – $1,999 CAD — Whirlpool's true HybridCare™ dryers combining Heat-Pump efficiency with an Electric Resistive booster (Eco / Balanced / Speed) and ZERO exterior venting.",
        options: [
          {
            id: "whirlpool-ywhd560chw",
            subtype: "heat-pump",
            badge: "True HybridCare™ · Eco / Balanced / Speed",
            diffHighlight: "True HybridCare™ Heat Pump + Electric Resistive Dryer — toggle between Eco (pure heat pump), Balanced, or Speed (resistive boost) with ZERO exterior vent ($1,799 CAD).",
            brand: "Whirlpool",
            model: "7.4 cu. ft. HybridCare™ Ventless Heat Pump / Resistive Dryer (White)",
            sku: "YWHD560CHW",
            image: "images/whirlpool-ywhd560chw.jpg",
            priceCAD: 1799,
            priceNote: "~$1,699 – $1,799 CAD at Tanguay, Corbeil & Leon's (White)",
            dryingSystem: "True HybridCare™ (Heat Pump + Electric Resistive Element with selectable Eco / Balanced / Speed modes)",
            woodStoveFit: "IDEAL for 1830 house + wood stove: 100% ventless closed loop — zero negative pressure & zero winter air loss",
            frenchDoor: "REVERSIBLE door — hinge on RIGHT for French-door opening beside washer",
            steamCare: "Advanced Moisture Sensing + Wrinkle Shield™ Plus (150-min intermittent tumble)",
            capacityMaint: "7.4 cu. ft. drum · Dual-filter lint screen + drains directly into washer standpipe",
            canadaAvailability:
              "Tanguay, Corbeil Électroménagers, Leon's, Whirlpool Canada (QC Section 39 parts supported)",
            pros: [
              "True user-selectable Hybrid: pick Eco (max efficiency) or Speed (kicks in resistive heater when in a hurry)",
              "100% ventless — zero wood-stove backdraft risk and zero -20°C winter drafts",
              "Full 7.4 cu. ft. North American drum + widely serviceable Whirlpool parts across Quebec"
            ],
            cons: [
              "No steam refresh nozzle on the 560 series (step up to YWHD862CHC for Steam Refresh)",
              "Requires brushing/rinsing the secondary lower condenser filter every ~25–30 loads",
              "Slightly slower in Eco mode than a vented dryer (use Speed mode for ~50-min loads)"
            ],
            url: "https://www.whirlpool.ca"
          },
          {
            id: "whirlpool-ywhd862chc",
            subtype: "heat-pump",
            badge: "True HybridCare™ + Steam Refresh",
            diffHighlight: "Upgraded Whirlpool HybridCare™ in Chrome Shadow adding Steam Refresh + Sanitize to true Heat-Pump / Resistive Eco-Balanced-Speed drying ($1,999 CAD).",
            brand: "Whirlpool",
            model: "7.4 cu. ft. HybridCare™ Steam Ventless Dryer (Chrome Shadow)",
            sku: "YWHD862CHC",
            image: "images/whirlpool-whd862chc.jpg",
            priceCAD: 1999,
            priceNote: "~$1,899 – $2,099 CAD at Tanguay, Corbeil & Canadian Appliance Source (special-order Chrome Shadow)",
            dryingSystem: "True HybridCare™ (Heat Pump + Electric Resistive Element w/ Eco / Balanced / Speed modes)",
            woodStoveFit: "IDEAL for 1830 house + wood stove: 100% ventless closed loop — zero negative pressure & zero winter heat loss",
            frenchDoor: "REVERSIBLE door — hinge on RIGHT for French-door opening beside Whirlpool WFW8620HC washer",
            steamCare: "Steam Refresh + Sanitize cycle + Advanced Moisture Sensing + Wrinkle Shield™ Plus",
            capacityMaint: "7.4 cu. ft. stainless drum · Dual-layer lint filter + drains directly into washer standpipe",
            canadaAvailability:
              "Tanguay, Corbeil Électroménagers, Canadian Appliance Source (QC Section 39 parts supported)",
            pros: [
              "Only non-Samsung 27″ true Heat-Pump + Resistive Hybrid dryer WITH Steam Refresh in Canada",
              "Eco / Balanced / Speed modes let you choose fastest drying (~50 min) or lowest kWh",
              "Exact Chrome Shadow match for Whirlpool WFW8620HC Load & Go™ XL washer"
            ],
            cons: [
              "Highest price (~$1,999 CAD) and often special-order lead time in Quebec",
              "Requires periodic 2-min manual cleaning of the lower condenser filter (no auto-flush like LG DLHC5502V)",
              "Requires a cold-water Y-splitter line from the washer for the Steam Refresh nozzle"
            ],
            url: "https://www.whirlpool.ca"
          }
        ]
      }
    ]
  }
];
