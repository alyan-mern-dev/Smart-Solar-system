import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  Sun,
  Zap,
  Battery,
  Calculator,
  Clock,
  Plug,
  Gauge,
  TrendingUp,
  Check,
  Info,
  Home,
  Grid3x3,
  BatteryCharging,
  ArrowRight,
  Search,
  Tag,
  BookOpen,
  Package,
  FileText,
  AlertCircle,
  Lightbulb,
  Layers,
  Cpu,
  PanelTop,
  Sparkles,
  Globe,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import Footer from "./Footer";
import Nave from "./Nave";

// =========================================================
// ANIMATION VARIANTS
// =========================================================

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardHover = {
  rest: { y: 0, boxShadow: "0 0 0 rgba(0,0,0,0)" },
  hover: {
    y: -4,
    boxShadow: "0 12px 30px rgba(141, 182, 90, 0.15)",
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

const MotionSection = ({ children, className = "" }) => (
  <motion.section
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
    className={className}
  >
    {children}
  </motion.section>
);

const MotionCard = ({ children, className = "" }) => (
  <motion.div
    variants={staggerItem}
    initial="rest"
    whileHover="hover"
    animate="rest"
    className={className}
  >
    <motion.div variants={cardHover} className="h-full">
      {children}
    </motion.div>
  </motion.div>
);

function AIBadge({ icon: Icon = Sparkles, children, dark = false }) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 backdrop-blur-sm md:gap-2 md:px-3.5 ${
        dark
          ? "border-[#8DB65A]/40 bg-[#8DB65A]/10"
          : "border-[#6F963F]/40 bg-[#6F963F]/10"
      }`}
    >
      <Icon
        size={10}
        className={dark ? "text-[#8DB65A]" : "text-[#4F7130]"}
        strokeWidth={2.5}
        aria-hidden="true"
      />
      <span
        className={`text-[10px] font-bold tracking-[1.5px] md:tracking-[1.8px] ${
          dark ? "text-[#8DB65A]" : "text-[#4F7130]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function SolarGuide() {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    document.title =
      lang === "en"
        ? "Solar Guide | Smart Solar Solutions"
        : "سولر گائیڈ | سمارٹ سولر سلوشنز";
  }, [lang]);

  // =========================================================
  // TRANSLATIONS
  // =========================================================

  const t = {
    en: {
      backToPlanner: "BACK TO PLANNER",
      guideLabel: "SOLAR GUIDE",
      heroTitle: "Solar Planning, Simply Explained.",
      heroText:
        "Everything in the solar planner — Watts, kWh, Peak Load, Backup Load, Inverter, Battery, PV — explained in plain language with worked examples that match the planner exactly.",
      trustItems: ["Real Examples", "Plain Language", "Planner-Aligned"],

      quickCards: [
        { label: "WATT (W)", title: "Power", text: "How much electricity an appliance draws at one time." },
        { label: "HOURS / DAY", title: "Running time", text: "How many hours an appliance runs per day." },
        { label: "kWh", title: "Energy", text: "Watt × Qty × Hours ÷ 1000 = kWh." },
        { label: "PEAK LOAD", title: "Max simultaneous load", text: "Total of appliances marked as peak, running together." },
      ],

      section01Label: "01 — APPLIANCES",
      section01Title: "What Are Appliances?",
      section01Text:
        "An \"appliance\" is anything that runs on electricity — bulb, fan, AC, fridge, TV, washing machine, cooler, motor, computer, and much more. In the solar planner, we ask you which appliances are in your home, their quantity, their power, and how many hours they run per day — so we can calculate your total daily energy.",
      section01Info:
        "Every appliance has its own wattage. Two appliances do not have the same wattage. That is why we need data for each appliance separately — so an accurate solar plan can be made.",

      wattageLabel: "HOW TO CHECK WATTAGE",
      wattageTitle: "How To Find Your Appliance's Wattage?",
      wattageIntro:
        "You do not need to guess. Every appliance has its wattage written somewhere on it. Here are the most common places to look:",

      wattagePlaces: [
        { icon: Tag, title: "On the label / sticker", text: "Most appliances have a small sticker on the back or bottom with wattage (W) or voltage (V) and current (A) written on it." },
        { icon: Package, title: "On the packaging box", text: "The original box or manual that came with the appliance usually lists the wattage in the specifications section." },
        { icon: FileText, title: "In the user manual", text: "The user manual or specification sheet lists 'Power Consumption' or 'Rated Power' — that is the wattage." },
        { icon: Search, title: "Online search", text: "Search your appliance model number on Google. The manufacturer's page or product listing will show the wattage." },
        { icon: BookOpen, title: "Manufacturer's website", text: "Go to the brand's official website, find your model, and check the 'Specifications' section for wattage." },
        { icon: Calculator, title: "Calculate from Amps × Volts", text: "If only Amps (A) and Volts (V) are written, multiply them: Watts = Amps × Volts. Example: 0.5A × 220V = 110W." },
      ],

      wattageTip:
        "Tip: If you cannot find the exact wattage, use the typical range for that appliance type. Small differences are fine for planning purposes.",

      section02Label: "02 — WATT, HOURS & kWh",
      section02Title: "What Does \"10W Typical Power\" Mean?",
      section02Text1: "When you see",
      section02Text2: "\"10W typical power\"",
      section02Text3:
        "next to an appliance in the planner, it means that appliance normally uses 10 watts of electricity. \"Typical\" means \"on average\" — because some appliances (like fridges or ACs) change their wattage over time, but this is the average value.",

      wattCardLabel: "WATT (W)",
      wattCardTitle: "Power",
      wattCardText: "How much electricity is used at one time.",

      hoursCardLabel: "HOURS / DAY",
      hoursCardTitle: "Time",
      hoursCardText: "How long the appliance runs per day.",

      kwhCardLabel: "kWh",
      kwhCardTitle: "Energy",
      kwhCardText: "Power × Time = Energy",

      formulaLabel: "FORMULA",
      formulaText: "Watt × Quantity × Hours ÷ 1000 = kWh",
      formulaNote:
        "This formula applies to every appliance. With it, you can find out how much energy one appliance uses per day.",

      exampleTitle: "Example: 8 LED Bulbs",
      exampleRows: [
        { label: "Power (per bulb)", value: "10 W" },
        { label: "Quantity (bulbs)", value: "8" },
        { label: "Hours per day", value: "6 hrs" },
      ],
      exampleTotalLabel: "Total Daily Energy",
      exampleTotalValue: "10 × 8 × 6 ÷ 1000 = 0.48 kWh",
      exampleNote1: "This means your 8 bulbs together use",
      exampleNote2: "0.48 kWh",
      exampleNote3: "per day. The planner runs this same calculation for every appliance to produce your total daily energy.",

      section03Label: "03 — PEAK LOAD",
      section03Title: "What Is Peak Load?",
      section03Text1: "Peak Load is when",
      section03Text2: "the maximum number of your appliances are running at the same time",
      section03Text3: ". This matters because your inverter must handle that maximum load. If peak load is higher than your inverter's capacity, the inverter will trip or get damaged.",
      peakInfo: "In the planner, each appliance has a \"Peak Load\" toggle. Only appliances with this toggle ON count toward peak load. Example: at night the AC, fans, lights, and fridge may all be ON at once — that is peak load.",
      peakExampleTitle: "Example: One Home's Peak Load",
      peakRows: [
        { label: "2 × AC (1300W each)", value: "2.6 kW" },
        { label: "6 × Fans (80W each)", value: "0.48 kW" },
        { label: "8 × Lights (10W each)", value: "0.08 kW" },
        { label: "1 × Refrigerator (150W)", value: "0.15 kW" },
      ],
      peakTotalLabel: "Total Peak Load",
      peakTotalValue: "3.31 kW",
      peakNote1: "Planner formula:",
      peakNote2: "Inverter size = Peak Load × 1.2, then rounded up to the next standard size",
      peakNote3: "(1, 1.5, 2, 3, 5, 6, 8, 10, 12, 15, 20, 25, 30 kW). For 3.31 kW peak, the inverter becomes 5 kW.",

      section04Label: "04 — BACKUP LOAD",
      section04Title: "What Is Backup Load?",
      section04Text1: "Backup Load is what you want to run during an outage. In the planner, only appliances with the \"Add To Backup\" toggle ON count toward backup load. This is different from peak load. Most people keep lights, fans, and fridge in backup — but leave the AC out because it drains the battery very quickly.",
      section04Info: "Backup load is always smaller than peak load. If you include the AC in backup, the battery becomes very large and very expensive. If you select On-Grid system type, backup is automatically disabled and backup load becomes 0.",

      pvWhatLabel: "05 — Photovoltaic",
      pvWhatTitle: "What is PV?",
      pvWhatSubtitle: "Photovoltaic — Light to Bijli",
      pvWhatIntro: "PV stands for Photovoltaic. The word comes from Greek: Photo means light, and Voltaic means electricity. So PV literally means \"light to electricity.\" It is the technology inside every solar panel that converts sunlight directly into electricity — with no moving parts, no fuel, and no noise.",
      pvWhatSimple: "In simple words: PV = Solar Panel is a technical name.",
      pvWhatHierarchyTitle: "Hierarchy of PV — From Cell to System",
      pvHierarchy: [
        { icon: Cpu, term: "PV Cell", size: "1 – 2 W", text: "The smallest unit — a tiny silicon wafer that produces electricity from light. About the size of your palm." },
        { icon: PanelTop, term: "PV Module / Panel", size: "300 – 600 W", text: "A group of 60–72 PV cells sealed together in a frame. This is what you see mounted on rooftops." },
        { icon: Layers, term: "PV Array", size: "1 kWp – 100 kWp+", text: "Multiple PV modules wired together to form a larger array. A typical home uses 10–20 panels in one array." },
        { icon: Home, term: "PV System", size: "Full system", text: "The complete setup — PV array + inverter + battery + wiring + mounting structure + protections." },
      ],
      pvHowItWorksTitle: "How PV Works — Step By Step",
      pvSteps: [
        { step: "01", title: "Sunlight hits the panel", text: "Photons (light particles) strike the PV cells on the panel's surface." },
        { step: "02", title: "Electrons get excited", text: "The silicon inside the cell absorbs the light energy and releases electrons." },
        { step: "03", title: "DC electricity is produced", text: "The moving electrons create Direct Current (DC) — the same type of current batteries store." },
        { step: "04", title: "Inverter converts DC → AC", text: "The inverter turns DC into Alternating Current (AC) — the type your home appliances use." },
        { step: "05", title: "Power flows to your home", text: "AC electricity powers your appliances, charges the battery, or is exported to the grid." },
      ],
      pvTermsTitle: "Where You See \"PV\" In The Planner",
      pvTermsRows: [
        { term: "Solar PV (kWp)", meaning: "Total maximum capacity of your panels" },
        { term: "Required PV", meaning: "Calculated PV needed from daily energy" },
        { term: "Actual PV", meaning: "PV after rounding up to whole panels" },
        { term: "Recommended Solar PV", meaning: "The PV value shown on the result page" },
        { term: "PV Multiplier", meaning: "Used for Economy / Recommended / Higher options" },
      ],
      pvBenefitsTitle: "Why PV Is Used Everywhere",
      pvBenefits: [
        "No fuel needed — only sunlight",
        "No moving parts — very low maintenance",
        "Completely silent operation",
        "Zero pollution while running",
        "25–30 year lifespan",
        "One-time cost, then free electricity",
      ],
      pvNote: "Important: PV ≠ Solar System. PV is the panel technology. The Solar System includes PV plus inverter, battery, wiring, structure, and protections.",

      section05Label: "06 — SOLAR PV SIZE",
      section05Title: "How Is Solar PV Size Calculated?",
      section05Text1: "The planner uses fixed internal assumptions for Pakistan:",
      section05Text2: "5 peak sun hours",
      section05Text3: "and a",
      section05Text4: "75% performance ratio",
      section05Text5: "and 550W panels.",
      pvFormulaLabel: "PLANNER FORMULA",
      pvFormulaText: "Required PV = Daily Energy ÷ (5 × 0.75)",
      pvFormulaNote: "Then: Panels = ceil(Required PV × 1000 ÷ 550). Example: 10 kWh daily → 10 ÷ 3.75 = 2.67 kWp → ceil(2670 ÷ 550) = 5 panels → actual PV = 2.75 kWp.",

      kwpLabel: "WHAT IS kWp?",
      kwpTitle: "kWp vs kW — What's The Difference?",
      kwpText: "kWp (Kilowatt-peak) is the maximum capacity a solar panel can produce under perfect test conditions — full sun, 25°C, clear sky. In real life you get 70–80% of that because of weather, dust, and heat. That is exactly why the planner applies a 75% performance ratio.",
      kwpCompare: [
        { term: "kWp", meaning: "Solar panel's maximum rated capacity", example: "5 kWp system = panels can produce up to 5 kW at peak" },
        { term: "kW", meaning: "Actual power being produced or consumed right now", example: "5 kW inverter = handles up to 5 kW of real load" },
      ],
      kwpTableTitle: "Common kWp Configurations (550W Panels)",
      kwpTableRows: [
        { panels: "1 panel", kwp: "0.55 kWp" },
        { panels: "5 panels", kwp: "2.75 kWp" },
        { panels: "10 panels", kwp: "5.5 kWp" },
        { panels: "20 panels", kwp: "11 kWp" },
      ],

      section07Label: "07 — INVERTER & BATTERY",
      section07Title: "How To Choose Inverter And Battery?",
      inverterLabel: "INVERTER (kW)",
      inverterFormula: "Peak Load × 1.2",
      inverterText: "The planner takes your peak load, multiplies by 1.2 for headroom, then rounds up to the next standard inverter size (1, 1.5, 2, 3, 5, 6, 8, 10, 12, 15, 20, 25, 30 kW).",
      batteryLabel: "BATTERY (kWh)",
      batteryFormula: "Backup Load × Backup Hours ÷ (DoD × Efficiency)",
      batteryText: "Battery is sized from backup load and backup hours. LiFePO₄ uses 80% DoD and 90% efficiency. Lead-Acid uses 50% DoD and 85% efficiency — which is why Lead-Acid needs a bigger nameplate for the same usable energy.",
      batteryCompareTitle: "Planner's Battery Options",
      batteryCompare: [
        { name: "LiFePO₄", specs: "5.12 kWh per module • 51.2V • 100Ah • 16S LFP", dod: "80% DoD", eff: "90% efficiency", price: "PKR 46,000 / kWh", note: "Long cycle life, modern backup technology." },
        { name: "Lead-Acid / Tubular", specs: "9.6 kWh per module • 4 × 12V 200Ah batteries", dod: "50% DoD", eff: "85% efficiency", price: "PKR 28,000 / kWh", note: "Traditional option, lower upfront cost." },
      ],
      batteryUnitsNote: "Battery modules are rounded up. Example: if raw battery need is 6 kWh, LiFePO₄ becomes 2 modules × 5.12 = 10.24 kWh (not 6 kWh).",

      section08Label: "08 — SYSTEM TYPES",
      section08Title: "On-Grid vs Hybrid vs Off-Grid",
      section08Text: "The planner lets you pick one of three system types. Each one behaves differently for backup and battery.",
      systemTypes: [
        { name: "On-Grid", text: "Solar connected directly to the utility grid.", behavior: "No battery. No backup. Backup section is automatically disabled in the planner." },
        { name: "Hybrid", text: "Solar with grid and battery backup support.", behavior: "Battery optional. You can choose No Backup or I Need Backup. Most common choice." },
        { name: "Off-Grid", text: "Solar designed for independent operation.", behavior: "Backup is required. No grid connection. Larger battery usually needed." },
      ],

      section09Label: "09 — FULL GLOSSARY",
      section09Title: "All Terms In One Place.",
      section09Text: "Every term used in the planner — explained simply.",

      ctaLabel: "READY TO START?",
      ctaTitle: "Now You Understand Everything.",
      ctaText: "Now that you know what watt, kWh, peak load, backup, kWp, and PV mean, you can build your solar plan with confidence.",
      ctaButton: "Go To Solar Planner",
    },

    ur: {
      backToPlanner: "پلانر پر واپس جائیں",
      guideLabel: "سولر گائیڈ",
      heroTitle: "سولر پلاننگ، آسان زبان میں۔",
      heroText: "سولر پلانر کی ہر چیز — واٹ، کلو واٹ آور، پیک لوڈ، بیک اپ لوڈ، انورٹر، بیٹری، PV — آسان زبان میں مثالوں کے ساتھ، بالکل پلانر کے مطابق۔",
      trustItems: ["اصلی مثالیں", "آسان زبان", "پلانر کے مطابق"],

      quickCards: [
        { label: "واٹ (W)", title: "طاقت", text: "ایک آلہ ایک وقت میں کتنی بجلی لیتا ہے۔" },
        { label: "گھنٹے / دن", title: "چلنے کا وقت", text: "آلہ روزانہ کتنے گھنٹے چلتا ہے۔" },
        { label: "kWh", title: "توانائی", text: "واٹ × تعداد × گھنٹے ÷ 1000 = kWh۔" },
        { label: "پیک لوڈ", title: "زیادہ سے زیادہ بیک وقت لوڈ", text: "پیک کے طور پر نشان زد تمام آلات کا مجموعہ۔" },
      ],

      section01Label: "01 — آلات",
      section01Title: "آلات (Appliances) کیا ہیں؟",
      section01Text: "\"آلہ\" ہر وہ چیز ہے جو بجلی پر چلتی ہے — بلب، پنکھا، اے سی، فریج، ٹی وی، واشنگ مشین، کولر، موٹر، کمپیوٹر اور بہت کچھ۔ سولر پلانر میں ہم آپ سے پوچھتے ہیں کہ آپ کے گھر میں کون سے آلات ہیں، ان کی تعداد کتنی ہے، ان کی طاقت کتنی ہے، اور وہ روزانہ کتنے گھنٹے چلتے ہیں — تاکہ ہم آپ کی کل روزانہ توانائی معلوم کر سکیں۔",
      section01Info: "ہر آلے کی اپنی واٹیج ہوتی ہے۔ دو آلات کی واٹیج ایک جیسی نہیں ہوتی۔ اسی لیے ہمیں ہر آلے کا الگ ڈیٹا چاہیے ہوتا ہے — تاکہ درست سولر پلان بن سکے۔",

      wattageLabel: "واٹیج کیسے چیک کریں",
      wattageTitle: "اپنے آلے کی واٹیج کیسے معلوم کریں؟",
      wattageIntro: "آپ کو اندازہ لگانے کی ضرورت نہیں۔ ہر آلے پر اس کی واٹیج کہیں لکھی ہوتی ہے۔ یہ سب سے عام جگہیں ہیں جہاں آپ دیکھ سکتے ہیں:",
      wattagePlaces: [
        { icon: Tag, title: "لیبل / اسٹیکر پر", text: "زیادہ تر آلات کے پیچھے یا نیچے ایک چھوٹا اسٹیکر ہوتا ہے جس پر واٹ (W) یا وولٹ (V) اور کرنٹ (A) لکھا ہوتا ہے۔" },
        { icon: Package, title: "پیکنگ باکس پر", text: "آلے کے ساتھ آنے والے اصل باکس یا مینوئل میں عام طور پر واٹیج specifications والے حصے میں لکھی ہوتی ہے۔" },
        { icon: FileText, title: "یوزر مینوئل میں", text: "یوزر مینوئل یا specification شیٹ میں \"Power Consumption\" یا \"Rated Power\" لکھا ہوتا ہے — وہی واٹیج ہے۔" },
        { icon: Search, title: "آن لائن سرچ", text: "گوگل پر اپنے آلے کا ماڈل نمبر سرچ کریں۔ مینوفیکچرر کا صفحہ یا پروڈکٹ لسٹنگ واٹیج دکھائے گی۔" },
        { icon: BookOpen, title: "کمپنی کی ویب سائٹ", text: "برانڈ کی آفیشل ویب سائٹ پر جائیں، اپنا ماڈل تلاش کریں، اور \"Specifications\" میں واٹیج دیکھیں۔" },
        { icon: Calculator, title: "Amps × Volts سے حساب", text: "اگر صرف Amps (A) اور Volts (V) لکھا ہو تو انہیں ضرب دیں: Watts = Amps × Volts۔ مثال: 0.5A × 220V = 110W۔" },
      ],
      wattageTip: "ٹپ: اگر آپ کو صحیح واٹیج نہ ملے تو اس آلے کی عام رینج استعمال کریں۔ پلاننگ کے لیے چھوٹا فرق ٹھیک ہے۔",

      section02Label: "02 — واٹ، گھنٹے اور kWh",
      section02Title: "\"10W Typical Power\" کا مطلب کیا ہے؟",
      section02Text1: "جب آپ پلانر میں کسی آلے کے ساتھ",
      section02Text2: "\"10W typical power\"",
      section02Text3: "دیکھتے ہیں، تو اس کا مطلب ہے کہ وہ آلہ عام طور پر 10 واٹ بجلی استعمال کرتا ہے۔ \"Typical\" کا مطلب \"اوسطاً\" ہے — کیونکہ کچھ آلات (جیسے فریج یا اے سی) کی واٹیج وقت کے ساتھ بدلتی رہتی ہے، لیکن اوسط یہی ہوتی ہے۔",
      wattCardLabel: "واٹ (W)", wattCardTitle: "طاقت", wattCardText: "ایک وقت میں کتنی بجلی استعمال ہوتی ہے۔",
      hoursCardLabel: "گھنٹے / دن", hoursCardTitle: "وقت", hoursCardText: "آلہ روزانہ کتنے گھنٹے چلتا ہے۔",
      kwhCardLabel: "kWh", kwhCardTitle: "توانائی", kwhCardText: "طاقت × وقت = توانائی",
      formulaLabel: "فارمولا", formulaText: "واٹ × تعداد × گھنٹے ÷ 1000 = kWh", formulaNote: "یہ فارمولا ہر آلے پر لاگو ہوتا ہے۔ اس سے آپ معلوم کر سکتے ہیں کہ ایک آلہ روزانہ کتنی توانائی استعمال کرتا ہے۔",
      exampleTitle: "مثال: 8 ایل ای ڈی بلب",
      exampleRows: [
        { label: "طاقت (فی بلب)", value: "10 W" },
        { label: "تعداد (بلب)", value: "8" },
        { label: "روزانہ گھنٹے", value: "6 گھنٹے" },
      ],
      exampleTotalLabel: "کل روزانہ توانائی", exampleTotalValue: "10 × 8 × 6 ÷ 1000 = 0.48 kWh",
      exampleNote1: "اس کا مطلب ہے کہ آپ کے 8 بلب مل کر روزانہ", exampleNote2: "0.48 kWh", exampleNote3: "توانائی استعمال کرتے ہیں۔ پلانر یہی حساب ہر آلے کے لیے لگا کر کل روزانہ توانائی نکالتا ہے۔",

      section03Label: "03 — پیک لوڈ",
      section03Title: "پیک لوڈ کیا ہوتا ہے؟",
      section03Text1: "پیک لوڈ وہ ہے جب", section03Text2: "آپ کے زیادہ سے زیادہ آلات ایک ہی وقت میں چل رہے ہوں",
      section03Text3: "۔ یہ اس لیے ضروری ہے کیونکہ آپ کے انورٹر کو اس زیادہ سے زیادہ لوڈ کو سنبھالنا ہوتا ہے۔ اگر پیک لوڈ انورٹر کی صلاحیت سے زیادہ ہو، تو انورٹر ٹرپ ہو جائے گا یا خراب ہو جائے گا۔",
      peakInfo: "پلانر میں ہر آلے کا \"Peak Load\" ٹوگل ہوتا ہے۔ صرف وہی آلات پیک لوڈ میں گنے جاتے ہیں جن کا ٹوگل آن ہو۔ مثال: رات کو اے سی، پنکھے، لائٹس اور فریج ایک وقت میں چل رہے ہیں — یہ پیک لوڈ ہے۔",
      peakExampleTitle: "مثال: ایک گھر کا پیک لوڈ",
      peakRows: [
        { label: "2 × اے سی (1300W فی کمرہ)", value: "2.6 kW" },
        { label: "6 × پنکھے (80W فی پنکھا)", value: "0.48 kW" },
        { label: "8 × لائٹس (10W فی لائٹ)", value: "0.08 kW" },
        { label: "1 × فریج (150W)", value: "0.15 kW" },
      ],
      peakTotalLabel: "کل پیک لوڈ", peakTotalValue: "3.31 kW",
      peakNote1: "پلانر کا فارمولا:", peakNote2: "انورٹر سائز = پیک لوڈ × 1.2، پھر اگلے اسٹینڈرڈ سائز تک راؤنڈ اپ",
      peakNote3: "(1، 1.5، 2، 3، 5، 6، 8، 10، 12، 15، 20، 25، 30 kW)۔ 3.31 kW پیک کے لیے انورٹر 5 kW بن جاتا ہے۔",

      section04Label: "04 — بیک اپ لوڈ",
      section04Title: "بیک اپ لوڈ کیا ہوتا ہے؟",
      section04Text1: "بیک اپ لوڈ وہ ہے جو آپ بجلی جانے کے وقت چلانا چاہتے ہیں۔ پلانر میں صرف وہی آلات بیک اپ لوڈ میں گنے جاتے ہیں جن کا \"Add To Backup\" ٹوگل آن ہو۔ یہ پیک لوڈ سے مختلف ہوتا ہے۔ عام طور پر لوگ لائٹس، پنکھے اور فریج بیک اپ میں رکھتے ہیں — لیکن اے سی نہیں، کیونکہ وہ بیٹری بہت جلدی ختم کر دیتا ہے۔",
      section04Info: "بیک اپ لوڈ ہمیشہ پیک لوڈ سے کم ہوتا ہے۔ اگر آپ اے سی کو بیک اپ میں رکھیں تو بیٹری بہت بڑی اور بہت مہنگی ہو جائے گی۔ اگر آپ On-Grid سسٹم منتخب کریں تو بیک اپ خودکار طور پر بند ہو جاتا ہے اور بیک اپ لوڈ 0 ہو جاتا ہے۔",

      pvWhatLabel: "05 — PV کیا ہے؟", pvWhatTitle: "PV کیا ہوتا ہے؟", pvWhatSubtitle: "فوٹو وولٹائیک — روشنی سے بجلی",
      pvWhatIntro: "PV کا مطلب ہے Photovoltaic۔ یہ لفظ یونانی سے آیا ہے: Photo کا مطلب روشنی، اور Voltaic کا مطلب بجلی۔ تو PV کا لفظی مطلب ہے \"روشنی سے بجلی\"۔ یہی وہ ٹیکنالوجی ہے جو ہر سولر پینل کے اندر ہوتی ہے — جو سورج کی روشنی کو براہِ راست بجلی میں بدلتی ہے، بغیر کسی حرکت پذیر پرزے، بغیر ایندھن، اور بغیر آواز کے۔",
      pvWhatSimple: "آسان الفاظ میں: PV = سولر پینل کا ٹیکنیکل نام۔",
      pvWhatHierarchyTitle: "PV کی ترتیب — سیل سے سسٹم تک",
      pvHierarchy: [
        { icon: Cpu, term: "PV Cell", size: "1 – 2 W", text: "سب سے چھوٹی اکائی — ایک چھوٹا سلکان ٹکڑا جو روشنی سے بجلی بناتا ہے۔ آپ کی ہتھیلی کے سائز کا۔" },
        { icon: PanelTop, term: "PV Module / Panel", size: "300 – 600 W", text: "60–72 PV سیلز کا ایک گروپ جو فریم میں بند ہوتا ہے۔ یہی چھتوں پر لگا نظر آتا ہے۔" },
        { icon: Layers, term: "PV Array", size: "1 kWp – 100 kWp+", text: "کئی PV ماڈیولز جو مل کر ایک بڑا array بناتے ہیں۔ عام گھر 10–20 پینل استعمال کرتا ہے۔" },
        { icon: Home, term: "PV System", size: "مکمل سسٹم", text: "مکمل سیٹ اپ — PV array + انورٹر + بیٹری + وائرنگ + اسٹرکچر + حفاظتی پرزے۔" },
      ],
      pvHowItWorksTitle: "PV کیسے کام کرتا ہے — قدم بہ قدم",
      pvSteps: [
        { step: "01", title: "سورج کی روشنی پینل پر پڑتی ہے", text: "فوٹون (روشنی کے ذرات) پینل کی سطح پر PV سیلز سے ٹکراتے ہیں۔" },
        { step: "02", title: "الیکٹران حرکت میں آتے ہیں", text: "سیل کے اندر سلکان روشنی کی توانائی جذب کر کے الیکٹران آزاد کرتا ہے۔" },
        { step: "03", title: "DC بجلی بنتی ہے", text: "حرکت کرنے والے الیکٹران DC (ڈائریکٹ کرنٹ) بناتے ہیں — جیسی بیٹریاں محفوظ کرتی ہیں۔" },
        { step: "04", title: "انورٹر DC کو AC میں بدلتا ہے", text: "انورٹر DC کو AC (الٹرنیٹنگ کرنٹ) میں بدلتا ہے — جو گھریلو آلات استعمال کرتے ہیں۔" },
        { step: "05", title: "بجلی گھر تک پہنچتی ہے", text: "AC بجلی آپ کے آلات چلاتی ہے، بیٹری چارج کرتی ہے، یا گرڈ کو بھیجی جاتی ہے۔" },
      ],
      pvTermsTitle: "پلانر میں \"PV\" کہاں دیکھتے ہیں",
      pvTermsRows: [
        { term: "Solar PV (kWp)", meaning: "آپ کے پینلز کی زیادہ سے زیادہ کل صلاحیت" },
        { term: "Required PV", meaning: "روزانہ توانائی سے حساب شدہ مطلوبہ PV" },
        { term: "Actual PV", meaning: "پورے پینلز تک راؤنڈ اپ کے بعد اصل PV" },
        { term: "Recommended Solar PV", meaning: "نتیجے کے صفحے پر دکھائی گئی PV ویلیو" },
        { term: "PV Multiplier", meaning: "Economy / Recommended / Higher آپشنز کے لیے" },
      ],
      pvBenefitsTitle: "PV ہر جگہ کیوں استعمال ہوتا ہے",
      pvBenefits: ["کوئی ایندھن نہیں — صرف سورج کی روشنی", "کوئی حرکت پذیر پرزہ نہیں — بہت کم دیکھ بھال", "مکمل خاموش آپریشن", "چلنے کے دوران صفر آلودگی", "25–30 سال کی عمر", "ایک بار لاگت، پھر مفت بجلی"],
      pvNote: "اہم: PV ≠ سولر سسٹم۔ PV پینل کی ٹیکنالوجی ہے۔ سولر سسٹم میں PV کے ساتھ انورٹر، بیٹری، وائرنگ، اسٹرکچر اور حفاظتی پرزے بھی شامل ہیں۔",

      section05Label: "06 — سولر PV سائز", section05Title: "سولر PV سائز کیسے نکالی جاتی ہے؟",
      section05Text1: "پلانر پاکستان کے لیے مقررہ اندرونی مفروضات استعمال کرتا ہے:", section05Text2: "5 peak sun hours", section05Text3: "اور", section05Text4: "75% performance ratio", section05Text5: "اور 550W پینلز۔",
      pvFormulaLabel: "پلانر فارمولا", pvFormulaText: "مطلوبہ PV = روزانہ توانائی ÷ (5 × 0.75)",
      pvFormulaNote: "پھر: Panels = ceil(مطلوبہ PV × 1000 ÷ 550)۔ مثال: 10 kWh روزانہ → 10 ÷ 3.75 = 2.67 kWp → ceil(2670 ÷ 550) = 5 پینلز → اصل PV = 2.75 kWp۔",
      kwpLabel: "kWp کیا ہے؟", kwpTitle: "kWp اور kW میں کیا فرق ہے؟",
      kwpText: "kWp (کلو واٹ پیک) سولر پینل کی زیادہ سے زیادہ صلاحیت ہے — مکمل دھوپ، 25°C، صاف آسمان میں۔ حقیقت میں آپ کو 70–80% ملتا ہے موسم، دھول اور گرمی کی وجہ سے۔ اسی لیے پلانر 75% performance ratio لگاتا ہے۔",
      kwpCompare: [
        { term: "kWp", meaning: "سولر پینل کی زیادہ سے زیادہ ریٹیڈ صلاحیت", example: "5 kWp سسٹم = پینل زیادہ سے زیادہ 5 kW بنا سکتے ہیں" },
        { term: "kW", meaning: "ابھی اصل میں جو طاقت بن رہی ہے یا استعمال ہو رہی ہے", example: "5 kW انورٹر = زیادہ سے زیادہ 5 kW اصل لوڈ سنبھالتا ہے" },
      ],
      kwpTableTitle: "عام kWp کنفیگریشنز (550W پینلز)",
      kwpTableRows: [
        { panels: "1 پینل", kwp: "0.55 kWp" },
        { panels: "5 پینلز", kwp: "2.75 kWp" },
        { panels: "10 پینلز", kwp: "5.5 kWp" },
        { panels: "20 پینلز", kwp: "11 kWp" },
      ],

      section07Label: "07 — انورٹر اور بیٹری", section07Title: "انورٹر اور بیٹری کیسے منتخب کریں؟",
      inverterLabel: "انورٹر (kW)", inverterFormula: "پیک لوڈ × 1.2",
      inverterText: "پلانر آپ کا پیک لوڈ لیتا ہے، 1.2 سے ضرب دیتا ہے (ہیڈ روم کے لیے)، پھر اگلے اسٹینڈرڈ سائز تک راؤنڈ اپ کرتا ہے (1، 1.5، 2، 3، 5، 6، 8، 10، 12، 15، 20، 25، 30 kW)۔",
      batteryLabel: "بیٹری (kWh)", batteryFormula: "بیک اپ لوڈ × بیک اپ گھنٹے ÷ (DoD × Efficiency)",
      batteryText: "بیٹری بیک اپ لوڈ اور بیک اپ گھنٹوں سے ناپی جاتی ہے۔ LiFePO₄ میں 80% DoD اور 90% efficiency استعمال ہوتی ہے۔ Lead-Acid میں 50% DoD اور 85% efficiency — اسی لیے ایک جیسی usable توانائی کے لیے Lead-Acid کا nameplate بڑا ہوتا ہے۔",
      batteryCompareTitle: "پلانر کے بیٹری آپشنز",
      batteryCompare: [
        { name: "LiFePO₄", specs: "5.12 kWh فی ماڈیول • 51.2V • 100Ah • 16S LFP", dod: "80% DoD", eff: "90% efficiency", price: "PKR 46,000 / kWh", note: "طویل سائیکل لائف، جدید بیک اپ ٹیکنالوجی۔" },
        { name: "Lead-Acid / Tubular", specs: "9.6 kWh فی ماڈیول • 4 × 12V 200Ah بیٹریاں", dod: "50% DoD", eff: "85% efficiency", price: "PKR 28,000 / kWh", note: "روایتی آپشن، کم ابتدائی لاگت۔" },
      ],
      batteryUnitsNote: "بیٹری ماڈیولز راؤنڈ اپ ہوتے ہیں۔ مثال: اگر raw بیٹری کی ضرورت 6 kWh ہو تو LiFePO₄ 2 ماڈیول × 5.12 = 10.24 kWh بن جاتی ہے (6 kWh نہیں)۔",

      section08Label: "08 — سسٹم ٹائپس", section08Title: "On-Grid بمقابلہ Hybrid بمقابلہ Off-Grid",
      section08Text: "پلانر آپ کو تین سسٹم ٹائپس میں سے ایک چننے دیتا ہے۔ ہر ایک کا بیک اپ اور بیٹری کے ساتھ رویہ مختلف ہے۔",
      systemTypes: [
        { name: "On-Grid", text: "سولر براہِ راست یوٹیلیٹی گرڈ سے جڑا ہوا۔", behavior: "کوئی بیٹری نہیں۔ کوئی بیک اپ نہیں۔ پلانر میں بیک اپ سیکشن خودکار طور پر بند ہو جاتا ہے۔" },
        { name: "Hybrid", text: "سولر، گرڈ اور بیٹری بیک اپ سپورٹ کے ساتھ۔", behavior: "بیٹری اختیاری۔ آپ No Backup یا I Need Backup چن سکتے ہیں۔ سب سے عام انتخاب۔" },
        { name: "Off-Grid", text: "سولر جو خود مختار آپریشن کے لیے ڈیزائن کیا گیا ہو۔", behavior: "بیک اپ لازمی ہے۔ کوئی گرڈ کنکشن نہیں۔ عام طور پر بڑی بیٹری درکار ہوتی ہے۔" },
      ],

      section09Label: "09 — مکمل فرہنگ", section09Title: "تمام اصطلاحات ایک جگہ۔", section09Text: "پلانر میں استعمال ہونے والی ہر اصطلاح — آسان انداز میں۔",

      ctaLabel: "شروع کرنے کے لیے تیار؟", ctaTitle: "اب آپ سب سمجھ گئے۔",
      ctaText: "اب جب آپ کو واٹ، kWh، پیک لوڈ، بیک اپ، kWp اور PV کا مطلب پتہ ہے، تو آپ اپنا سولر پلان اعتماد سے بنا سکتے ہیں۔",
      ctaButton: "سولر پلانر پر جائیں",
    },
  };

  const L = t[lang];

  const glossary = {
    en: [
      { icon: Plug, term: "Watt (W)", short: "Unit of power", detail: "Watt tells how much electricity an appliance draws at one time. Example: a 10W bulb uses 10 watts. 1000 watts = 1 kilowatt (kW)." },
      { icon: Clock, term: "Hours / Day (hrs)", short: "Daily running time", detail: "How many hours an appliance runs per day. In the planner this is the third input for each appliance." },
      { icon: Calculator, term: "kWh (Kilowatt-hour)", short: "Unit of energy", detail: "1 kWh = 1000 watts running for 1 hour. Your electricity bill unit is also this." },
      { icon: TrendingUp, term: "Daily Energy", short: "Your daily consumption", detail: "Planner formula: Σ (Watt × Quantity × Hours ÷ 1000) for every appliance = Daily Energy in kWh." },
      { icon: Gauge, term: "Peak Load", short: "Max simultaneous load", detail: "The sum of all appliances whose Peak toggle is ON. The planner uses this to size the inverter." },
      { icon: Battery, term: "Backup Load", short: "Load that runs during outage", detail: "The sum of all appliances whose Backup toggle is ON. If system is On-Grid or No Backup, this becomes 0." },
      { icon: Sun, term: "PV (Photovoltaic)", short: "Light-to-electricity technology", detail: "PV is the technology that converts sunlight directly into electricity. It is what every solar panel uses. PV Cell → PV Module → PV Array → PV System." },
      { icon: Sun, term: "Solar PV (kWp)", short: "Solar panel capacity", detail: "Planner: Required PV = Daily Energy ÷ (5 × 0.75). Then Panels = ceil(PV × 1000 ÷ 550). Actual PV = Panels × 550 ÷ 1000." },
      { icon: Zap, term: "Inverter (kW)", short: "Converts DC to AC", detail: "Planner: Inverter Size = Peak Load × 1.2, rounded up to next standard size (1, 1.5, 2, 3, 5, 6, 8, 10, 12, 15, 20, 25, 30 kW)." },
      { icon: BatteryCharging, term: "Battery (kWh)", short: "Stores electricity", detail: "Planner: Raw kWh = Backup Load × Backup Hours ÷ (DoD × Efficiency). Then round up to whole modules." },
      { icon: Home, term: "Backup Hours", short: "How long during outage", detail: "You choose 2, 4, 6, or 8 hours in the planner. This directly increases battery size." },
      { icon: Grid3x3, term: "On-Grid System", short: "Grid-connected solar", detail: "No battery. No backup. Planner automatically disables the backup section and sets backup load to 0." },
      { icon: Grid3x3, term: "Hybrid System", short: "Grid + Battery", detail: "Works with grid and battery. You can choose No Backup or I Need Backup. Most popular option." },
      { icon: Grid3x3, term: "Off-Grid System", short: "Without grid", detail: "Completely separate from the grid. Backup is required. Usually needs a larger battery." },
      { icon: AlertCircle, term: "DoD (Depth of Discharge)", short: "How much battery you can use", detail: "LiFePO₄ uses 80% DoD (safe to use 80% of capacity). Lead-Acid uses only 50% DoD. Higher DoD means more usable energy from the same nameplate." },
      { icon: AlertCircle, term: "Performance Ratio", short: "Real output vs rated", detail: "Planner assumes 75%. Real-world solar output is 70–80% of kWp because of heat, dust, and weather." },
    ],
    ur: [
      { icon: Plug, term: "واٹ (W)", short: "طاقت کی اکائی", detail: "واٹ بتاتا ہے کہ کوئی آلہ ایک وقت میں کتنی بجلی لیتا ہے۔ مثال: 10W کا بلب 10 واٹ لیتا ہے۔ 1000 واٹ = 1 کلو واٹ (kW)۔" },
      { icon: Clock, term: "گھنٹے / دن (hrs)", short: "روزانہ چلنے کا وقت", detail: "آلہ دن میں کتنے گھنٹے چلتا ہے۔ پلانر میں یہ ہر آلے کا تیسرا ان پٹ ہے۔" },
      { icon: Calculator, term: "kWh (کلو واٹ آور)", short: "توانائی کی اکائی", detail: "1 kWh = 1000 واٹ ایک گھنٹے تک۔ آپ کے بجلی کے بل کی یونٹ بھی یہی ہے۔" },
      { icon: TrendingUp, term: "روزانہ توانائی", short: "آپ کی روزانہ کھپت", detail: "پلانر فارمولا: Σ (واٹ × تعداد × گھنٹے ÷ 1000) ہر آلے کے لیے = روزانہ توانائی kWh میں۔" },
      { icon: Gauge, term: "پیک لوڈ", short: "زیادہ سے زیادہ بیک وقت لوڈ", detail: "تمام آلات کا مجموعہ جن کا Peak ٹوگل آن ہو۔ پلانر اس سے انورٹر سائز کرتا ہے۔" },
      { icon: Battery, term: "بیک اپ لوڈ", short: "آؤٹیج میں چلنے والا لوڈ", detail: "تمام آلات کا مجموعہ جن کا Backup ٹوگل آن ہو۔ اگر سسٹم On-Grid یا No Backup ہو تو یہ 0 ہو جاتا ہے۔" },
      { icon: Sun, term: "PV (فوٹو وولٹائیک)", short: "روشنی سے بجلی بنانے والی ٹیکنالوجی", detail: "PV وہ ٹیکنالوجی ہے جو سورج کی روشنی کو براہِ راست بجلی میں بدلتی ہے۔ ہر سولر پینل یہی استعمال کرتا ہے۔ PV Cell → PV Module → PV Array → PV System۔" },
      { icon: Sun, term: "سولر PV (kWp)", short: "سولر پینلز کی صلاحیت", detail: "پلانر: مطلوبہ PV = روزانہ توانائی ÷ (5 × 0.75)۔ پھر Panels = ceil(PV × 1000 ÷ 550)۔ اصل PV = Panels × 550 ÷ 1000۔" },
      { icon: Zap, term: "انورٹر (kW)", short: "DC کو AC میں بدلتا ہے", detail: "پلانر: انورٹر سائز = پیک لوڈ × 1.2، پھر اگلے اسٹینڈرڈ سائز تک راؤنڈ اپ (1، 1.5، 2، 3، 5، 6، 8، 10، 12، 15، 20، 25، 30 kW)۔" },
      { icon: BatteryCharging, term: "بیٹری (kWh)", short: "بجلی محفوظ کرتی ہے", detail: "پلانر: Raw kWh = بیک اپ لوڈ × بیک اپ گھنٹے ÷ (DoD × Efficiency)۔ پھر پورے ماڈیولز تک راؤنڈ اپ۔" },
      { icon: Home, term: "بیک اپ گھنٹے", short: "آؤٹیج میں کتنی دیر", detail: "پلانر میں آپ 2، 4، 6 یا 8 گھنٹے چنتے ہیں۔ اس سے بیٹری سائز براہِ راست بڑھتی ہے۔" },
      { icon: Grid3x3, term: "On-Grid سسٹم", short: "گرڈ سے جڑا سولر", detail: "کوئی بیٹری نہیں۔ کوئی بیک اپ نہیں۔ پلانر خودکار طور پر بیک اپ سیکشن بند کرتا ہے اور بیک اپ لوڈ 0 کر دیتا ہے۔" },
      { icon: Grid3x3, term: "Hybrid سسٹم", short: "گرڈ + بیٹری", detail: "گرڈ اور بیٹری دونوں کے ساتھ چلتا ہے۔ آپ No Backup یا I Need Backup چن سکتے ہیں۔ سب سے مقبول۔" },
      { icon: Grid3x3, term: "Off-Grid سسٹم", short: "گرڈ کے بغیر", detail: "گرڈ سے بالکل الگ۔ بیک اپ لازمی ہے۔ عام طور پر بڑی بیٹری درکار ہوتی ہے۔" },
      { icon: AlertCircle, term: "DoD (ڈیپتھ آف ڈسچارج)", short: "بیٹری کتنی استعمال ہو سکتی ہے", detail: "LiFePO₄ میں 80% DoD (صلاحیت کا 80% استعمال محفوظ ہے)۔ Lead-Acid میں صرف 50% DoD۔ زیادہ DoD کا مطلب ایک ہی nameplate سے زیادہ usable توانائی۔" },
      { icon: AlertCircle, term: "Performance Ratio", short: "اصل آؤٹ پٹ بمقابلہ ریٹیڈ", detail: "پلانر 75% فرض کرتا ہے۔ حقیقی سولر آؤٹ پٹ kWp کا 70–80% ہوتا ہے گرمی، دھول اور موسم کی وجہ سے۔" },
    ],
  };

  const G = glossary[lang];

  return (
    <div>
      <Nave lightPage={true} />
      <main
        className="min-h-screen bg-[#F7F8F4] text-[#101620]"
        dir={lang === "ur" ? "rtl" : "ltr"}
      >
        {/* =====================================================
            HERO
        ===================================================== */}
        <section className="relative overflow-hidden px-5 pb-10 pt-20 md:px-10 md:pt-24">
          <div className="pointer-events-none absolute inset-0">
            <motion.div
              animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/12 blur-3xl"
            />
            <motion.div
              animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#8DB65A]/12 blur-3xl"
            />
          </div>

          <div className="relative mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center justify-between gap-4"
            >
              <Link
                to="/plan"
                className="group inline-flex items-center gap-2 text-[10px] font-bold tracking-[1.2px] text-[#4F7130] transition hover:text-[#3A5620] md:text-xs md:tracking-[1.5px]"
              >
                <ArrowLeft
                  size={13}
                  strokeWidth={3}
                  className="rtl:rotate-180 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5 md:h-[14px] md:w-[14px]"
                  aria-hidden="true"
                />
                {L.backToPlanner}
              </Link>

              <div className="flex items-center gap-1 rounded-full border-2 border-[#101620]/15 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold tracking-[1px] transition-all duration-300 ${
                    lang === "en"
                      ? "bg-[#8DB65A] text-[#020912] shadow-sm"
                      : "text-[#101620]/60 hover:text-[#101620]"
                  }`}
                >
                  <Globe size={11} strokeWidth={2.5} aria-hidden="true" />
                  ENGLISH
                </button>

                <button
                  type="button"
                  onClick={() => setLang("ur")}
                  className={`min-h-[44px] rounded-full px-4 py-2.5 text-xs font-bold tracking-[1px] transition-all duration-300 ${
                    lang === "ur"
                      ? "bg-[#8DB65A] text-[#020912] shadow-sm"
                      : "text-[#101620]/60 hover:text-[#101620]"
                  }`}
                >
                  اردو
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6"
            >
              <AIBadge icon={BookOpen}>{L.guideLabel}</AIBadge>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={lang}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="mt-5 max-w-4xl font-serif text-3xl leading-[1.1] tracking-[-1.5px] md:text-7xl md:leading-[0.98] md:tracking-[-2px]">
                  {L.heroTitle}
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-6 text-[#101620]/80 md:mt-6 md:text-lg md:leading-7">
                  {L.heroText}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8 md:gap-6">
                  {L.trustItems.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <span className="flex size-4 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#4F7130] md:size-5">
                        <Check size={10} strokeWidth={3} className="md:h-[11px] md:w-[11px]" aria-hidden="true" />
                      </span>
                      <p className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#101620]/65 md:text-xs md:tracking-[1.5px]">
                        {item}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* QUICK CARDS */}
        <MotionSection className="px-5 pb-16 md:px-10">
          <div className="mx-auto max-w-7xl">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4"
            >
              {L.quickCards.map((card, i) => {
                const icons = [Plug, Clock, TrendingUp, Gauge];
                const Icon = icons[i];
                return (
                  <MotionCard
                    key={card.label}
                    className="rounded-2xl border-2 border-[#101620]/10 bg-white p-5 md:rounded-3xl md:p-6"
                  >
                    <span className="flex size-10 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#4F7130] md:size-11">
                      <Icon size={18} strokeWidth={2.5} className="md:h-5 md:w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-3 text-[10px] font-bold tracking-[1.5px] text-[#4F7130] md:mt-4">
                      {card.label}
                    </p>
                    <p className="mt-2 text-base font-bold text-[#101620] md:text-lg">
                      {card.title}
                    </p>
                    <p className="mt-2 text-xs font-medium leading-5 text-[#101620]/75 md:text-sm md:leading-6">
                      {card.text}
                    </p>
                  </MotionCard>
                );
              })}
            </motion.div>
          </div>
        </MotionSection>

        {/* SECTION 01 — APPLIANCES */}
        <MotionSection className="px-5 pb-16 md:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#101620]/10 bg-white p-5 md:rounded-4xl md:p-10">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-[#8DB65A] to-transparent" />
              <AIBadge icon={Sparkles}>{L.section01Label}</AIBadge>
              <h2 className="mt-4 font-serif text-2xl leading-[1.15] md:mt-5 md:text-5xl md:leading-tight">
                {L.section01Title}
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-[#101620]/80 md:mt-5 md:text-base md:leading-7">
                {L.section01Text}
              </p>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mt-6 rounded-xl border-2 border-[#8DB65A]/40 bg-linear-to-br from-[#6F963F]/10 to-white p-4 md:mt-8 md:rounded-2xl md:p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#8DB65A]/30 text-[#4F7130] md:size-7">
                    <Info size={13} strokeWidth={3} className="md:h-[15px] md:w-[15px]" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-medium leading-5 text-[#101620]/85 md:text-sm md:leading-6">
                    {L.section01Info}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </MotionSection>

        {/* WATTAGE CHECK */}
        <MotionSection className="px-5 pb-16 md:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#101620]/10 bg-white p-5 md:rounded-4xl md:p-10">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-[#8DB65A] to-transparent" />
              <AIBadge icon={Search}>{L.wattageLabel}</AIBadge>
              <h2 className="mt-4 font-serif text-2xl leading-[1.15] md:mt-5 md:text-5xl md:leading-tight">
                {L.wattageTitle}
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-[#101620]/80 md:mt-5 md:text-base md:leading-7">
                {L.wattageIntro}
              </p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-6 grid grid-cols-1 gap-3 md:mt-8 md:grid-cols-2 md:gap-4"
              >
                {L.wattagePlaces.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <MotionCard
                      key={item.title}
                      className="rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-4 md:rounded-3xl md:p-5"
                    >
                      <div className="flex items-start gap-3 md:gap-4">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#4F7130] md:size-11">
                          <Icon size={18} strokeWidth={2.5} className="md:h-5 md:w-5" aria-hidden="true" />
                        </span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-[#101620] md:text-base">
                              {item.title}
                            </p>
                            <span className="text-[10px] font-bold tracking-[1.2px] text-[#4F7130] md:tracking-[1.5px]">
                              0{i + 1}
                            </span>
                          </div>
                          <p className="mt-2 text-xs font-medium leading-5 text-[#101620]/80 md:text-sm md:leading-6">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    </MotionCard>
                  );
                })}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mt-6 rounded-xl border-2 border-[#8DB65A]/40 bg-linear-to-br from-[#6F963F]/10 to-white p-4 md:mt-8 md:rounded-2xl md:p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#8DB65A]/30 text-[#4F7130] md:size-7">
                    <Lightbulb size={13} strokeWidth={3} className="md:h-[15px] md:w-[15px]" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-medium leading-5 text-[#101620]/85 md:text-sm md:leading-6">
                    {L.wattageTip}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </MotionSection>

        {/* SECTION 02 — WATT, HOURS & kWh */}
        <MotionSection className="px-5 pb-16 md:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#101620]/10 bg-white p-5 md:rounded-4xl md:p-10">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-[#8DB65A] to-transparent" />
              <AIBadge icon={Calculator}>{L.section02Label}</AIBadge>
              <h2 className="mt-4 font-serif text-2xl leading-[1.15] md:mt-5 md:text-5xl md:leading-tight">
                {L.section02Title}
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-[#101620]/80 md:mt-5 md:text-base md:leading-7">
                {L.section02Text1}{" "}
                <strong className="font-bold text-[#4F7130]">
                  {L.section02Text2}
                </strong>{" "}
                {L.section02Text3}
              </p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-6 grid grid-cols-1 gap-3 md:mt-8 md:grid-cols-3 md:gap-4"
              >
                {[
                  { icon: Plug, label: L.wattCardLabel, title: L.wattCardTitle, text: L.wattCardText },
                  { icon: Clock, label: L.hoursCardLabel, title: L.hoursCardTitle, text: L.hoursCardText },
                  { icon: TrendingUp, label: L.kwhCardLabel, title: L.kwhCardTitle, text: L.kwhCardText, highlight: true },
                ].map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <MotionCard
                      key={c.label}
                      className={
                        c.highlight
                          ? "rounded-2xl border-2 border-[#8DB65A]/40 bg-linear-to-br from-[#6F963F]/15 to-white p-5 md:rounded-3xl md:p-6"
                          : "rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-5 md:rounded-3xl md:p-6"
                      }
                    >
                      <span
                        className={
                          c.highlight
                            ? "flex size-10 items-center justify-center rounded-xl bg-[#8DB65A] text-white shadow-md shadow-[#8DB65A]/30 md:size-11"
                            : "flex size-10 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#4F7130] md:size-11"
                        }
                      >
                        <Icon size={18} strokeWidth={2.5} className="md:h-5 md:w-5" aria-hidden="true" />
                      </span>
                      <p className="mt-3 text-[10px] font-bold tracking-[1.5px] text-[#4F7130] md:mt-4">
                        {c.label}
                      </p>
                      <p className="mt-2 text-sm font-bold text-[#101620] md:text-base">
                        {c.title}
                      </p>
                      <p className="mt-2 text-xs font-medium leading-5 text-[#101620]/75 md:text-sm md:leading-6">
                        {c.text}
                      </p>
                    </MotionCard>
                  );
                })}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative mt-6 overflow-hidden rounded-xl bg-[#071225] p-5 text-[#F7F8F4] md:mt-8 md:rounded-2xl md:p-8"
              >
                <div className="pointer-events-none absolute -right-20 -top-20 size-40 rounded-full bg-[#8DB65A]/20 blur-3xl" />
                <div className="relative">
                  <AIBadge icon={Calculator} dark>{L.formulaLabel}</AIBadge>
                  <p className="mt-3 font-serif text-xl leading-tight md:mt-4 md:text-3xl">
                    {L.formulaText}
                  </p>
                  <p className="mt-3 max-w-2xl text-xs font-medium leading-5 text-white/80 md:mt-4 md:text-sm md:leading-6">
                    {L.formulaNote}
                  </p>
                </div>
              </motion.div>

              <h3 className="mt-8 font-serif text-xl md:mt-10 md:text-3xl">{L.exampleTitle}</h3>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-4 rounded-xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-4 md:mt-5 md:rounded-2xl md:p-6"
              >
                <div className="flex flex-col gap-2.5 md:gap-3">
                  {L.exampleRows.map((row) => (
                    <div key={row.label} className="flex items-center justify-between border-b border-[#101620]/15 pb-2.5 md:pb-3">
                      <span className="text-xs font-medium text-[#101620]/80 md:text-sm">{row.label}</span>
                      <span className="text-sm font-bold text-[#101620] md:text-base">{row.value}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs font-bold text-[#4F7130] md:text-sm">{L.exampleTotalLabel}</span>
                    <span className="text-base font-bold text-[#4F7130] md:text-lg">{L.exampleTotalValue}</span>
                  </div>
                </div>
              </motion.div>

              <p className="mt-3 text-xs font-medium leading-5 text-[#101620]/80 md:mt-4 md:text-sm md:leading-6">
                {L.exampleNote1}{" "}
                <strong className="font-bold text-[#101620]">{L.exampleNote2}</strong>{" "}
                {L.exampleNote3}
              </p>
            </div>
          </div>
        </MotionSection>

        {/* SECTION 03 — PEAK LOAD */}
        <MotionSection className="px-5 pb-16 md:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#101620]/10 bg-white p-5 md:rounded-4xl md:p-10">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-[#8DB65A] to-transparent" />
              <AIBadge icon={Zap}>{L.section03Label}</AIBadge>
              <h2 className="mt-4 font-serif text-2xl leading-[1.15] md:mt-5 md:text-5xl md:leading-tight">{L.section03Title}</h2>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-[#101620]/80 md:mt-5 md:text-base md:leading-7">
                {L.section03Text1}{" "}
                <strong className="font-bold text-[#101620]">{L.section03Text2}</strong>
                {L.section03Text3}
              </p>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mt-6 rounded-xl border-2 border-[#8DB65A]/40 bg-linear-to-br from-[#6F963F]/10 to-white p-4 md:mt-8 md:rounded-2xl md:p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#8DB65A]/30 text-[#4F7130] md:size-7">
                    <Info size={13} strokeWidth={3} className="md:h-[15px] md:w-[15px]" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-medium leading-5 text-[#101620]/85 md:text-sm md:leading-6">{L.peakInfo}</p>
                </div>
              </motion.div>

              <h3 className="mt-8 font-serif text-xl md:mt-10 md:text-3xl">{L.peakExampleTitle}</h3>

              <div className="mt-4 rounded-xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-4 md:mt-5 md:rounded-2xl md:p-6">
                <div className="flex flex-col gap-2.5 md:gap-3">
                  {L.peakRows.map((row) => (
                    <div key={row.label} className="flex items-center justify-between border-b border-[#101620]/15 pb-2.5 md:pb-3">
                      <span className="text-xs font-medium text-[#101620]/80 md:text-sm">{row.label}</span>
                      <span className="text-sm font-bold text-[#101620] md:text-base">{row.value}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs font-bold text-[#4F7130] md:text-sm">{L.peakTotalLabel}</span>
                    <span className="text-base font-bold text-[#4F7130] md:text-lg">{L.peakTotalValue}</span>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs font-medium leading-5 text-[#101620]/80 md:mt-4 md:text-sm md:leading-6">
                <strong className="font-bold text-[#101620]">{L.peakNote1}</strong>{" "}
                {L.peakNote2} {L.peakNote3}
              </p>
            </div>
          </div>
        </MotionSection>

        {/* SECTION 04 — BACKUP LOAD */}
        <MotionSection className="px-5 pb-16 md:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#101620]/10 bg-white p-5 md:rounded-4xl md:p-10">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-[#8DB65A] to-transparent" />
              <AIBadge icon={Battery}>{L.section04Label}</AIBadge>
              <h2 className="mt-4 font-serif text-2xl leading-[1.15] md:mt-5 md:text-5xl md:leading-tight">{L.section04Title}</h2>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-[#101620]/80 md:mt-5 md:text-base md:leading-7">{L.section04Text1}</p>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mt-6 rounded-xl border-2 border-[#8DB65A]/40 bg-linear-to-br from-[#6F963F]/10 to-white p-4 md:mt-8 md:rounded-2xl md:p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#8DB65A]/30 text-[#4F7130] md:size-7">
                    <Info size={13} strokeWidth={3} className="md:h-[15px] md:w-[15px]" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-medium leading-5 text-[#101620]/85 md:text-sm md:leading-6">{L.section04Info}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </MotionSection>

        {/* SECTION 05A — WHAT IS PV? */}
        <MotionSection className="px-5 pb-16 md:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#101620]/10 bg-white p-5 md:rounded-4xl md:p-10">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-[#8DB65A] to-transparent" />
              <AIBadge icon={Sun}>{L.pvWhatLabel}</AIBadge>
              <h2 className="mt-4 font-serif text-2xl leading-[1.15] md:mt-5 md:text-5xl md:leading-tight">{L.pvWhatTitle}</h2>
              <p className="mt-2 text-sm font-bold text-[#4F7130] md:text-lg">{L.pvWhatSubtitle}</p>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-[#101620]/80 md:mt-5 md:text-base md:leading-7">{L.pvWhatIntro}</p>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mt-5 rounded-2xl border-2 border-[#8DB65A]/40 bg-linear-to-br from-[#6F963F]/15 to-white p-4 md:mt-6 md:rounded-3xl md:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-[#8DB65A] text-white shadow-md shadow-[#8DB65A]/30 md:size-10">
                    <Sparkles size={16} strokeWidth={2.5} className="md:h-[18px] md:w-[18px]" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-bold text-[#101620] md:text-lg">{L.pvWhatSimple}</p>
                </div>
              </motion.div>

              <h3 className="mt-8 font-serif text-xl md:mt-10 md:text-3xl">{L.pvWhatHierarchyTitle}</h3>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="mt-5 grid grid-cols-1 gap-3 md:mt-6 md:grid-cols-2 md:gap-4"
              >
                {L.pvHierarchy.map((item) => {
                  const Icon = item.icon;
                  return (
                    <MotionCard
                      key={item.term}
                      className="rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-4 md:rounded-3xl md:p-5"
                    >
                      <div className="flex items-start gap-3 md:gap-4">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#4F7130] md:size-11">
                          <Icon size={18} strokeWidth={2.5} className="md:h-5 md:w-5" aria-hidden="true" />
                        </span>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <p className="text-sm font-bold text-[#101620] md:text-base">{item.term}</p>
                            <p className="text-[10px] font-bold tracking-[1.2px] text-[#4F7130]">{item.size}</p>
                          </div>
                          <p className="mt-2 text-xs font-medium leading-5 text-[#101620]/80 md:text-sm md:leading-6">{item.text}</p>
                        </div>
                      </div>
                    </MotionCard>
                  );
                })}
              </motion.div>

              <h3 className="mt-8 font-serif text-xl md:mt-10 md:text-3xl">{L.pvHowItWorksTitle}</h3>

              <div className="mt-5 flex flex-col gap-2.5 md:mt-6 md:gap-3">
                {L.pvSteps.map((step, i) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: lang === "ur" ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="flex items-start gap-3 rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-4 md:gap-4 md:rounded-3xl md:p-5"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#8DB65A] text-sm font-bold text-white shadow-md shadow-[#8DB65A]/30 md:size-11 md:text-base">
                      {step.step}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-[#101620] md:text-base">{step.title}</p>
                      <p className="mt-1 text-xs font-medium leading-5 text-[#101620]/80 md:text-sm md:leading-6">{step.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <h3 className="mt-8 font-serif text-xl md:mt-10 md:text-3xl">{L.pvTermsTitle}</h3>

              <div className="mt-4 rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-4 md:mt-5 md:rounded-3xl md:p-5">
                <div className="flex flex-col gap-2">
                  {L.pvTermsRows.map((row) => (
                    <div key={row.term} className="flex flex-col gap-1 border-b border-[#101620]/15 py-2.5 last:border-b-0 md:py-3 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-xs font-bold text-[#101620] md:text-sm">{row.term}</span>
                      <span className="text-xs font-medium text-[#101620]/80 md:text-sm">{row.meaning}</span>
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="mt-8 font-serif text-xl md:mt-10 md:text-3xl">{L.pvBenefitsTitle}</h3>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:mt-6 md:gap-3"
              >
                {L.pvBenefits.map((benefit) => (
                  <motion.div
                    key={benefit}
                    variants={staggerItem}
                    className="flex items-center gap-3 rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-3.5 md:rounded-3xl md:p-4"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#8DB65A]/25 text-[#4F7130] md:size-7">
                      <Check size={13} strokeWidth={3} className="md:h-[15px] md:w-[15px]" aria-hidden="true" />
                    </span>
                    <p className="text-xs font-medium leading-5 text-[#101620]/85 md:text-sm md:leading-6">{benefit}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative mt-6 overflow-hidden rounded-xl bg-[#071225] p-4 text-[#F7F8F4] md:mt-8 md:rounded-2xl md:p-5"
              >
                <div className="pointer-events-none absolute -right-20 -top-20 size-40 rounded-full bg-[#8DB65A]/20 blur-3xl" />
                <div className="relative flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#8DB65A]/30 text-[#8DB65A] md:size-7">
                    <AlertCircle size={13} strokeWidth={3} className="md:h-[15px] md:w-[15px]" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-medium leading-5 text-white/85 md:text-sm md:leading-6">{L.pvNote}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </MotionSection>

        {/* SECTION 06 — PV SIZE + kWp */}
        <MotionSection className="px-5 pb-16 md:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#101620]/10 bg-white p-5 md:rounded-4xl md:p-10">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-[#8DB65A] to-transparent" />
              <AIBadge icon={TrendingUp}>{L.section05Label}</AIBadge>
              <h2 className="mt-4 font-serif text-2xl leading-[1.15] md:mt-5 md:text-5xl md:leading-tight">{L.section05Title}</h2>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-[#101620]/80 md:mt-5 md:text-base md:leading-7">
                {L.section05Text1}{" "}
                <strong className="font-bold text-[#101620]">{L.section05Text2}</strong>{" "}
                {L.section05Text3}{" "}
                <strong className="font-bold text-[#101620]">{L.section05Text4}</strong>{" "}
                {L.section05Text5}
              </p>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative mt-6 overflow-hidden rounded-xl bg-[#071225] p-5 text-[#F7F8F4] md:mt-8 md:rounded-2xl md:p-8"
              >
                <div className="pointer-events-none absolute -right-20 -top-20 size-40 rounded-full bg-[#8DB65A]/20 blur-3xl" />
                <div className="relative">
                  <AIBadge icon={Calculator} dark>{L.pvFormulaLabel}</AIBadge>
                  <p className="mt-3 font-serif text-lg leading-tight md:mt-4 md:text-2xl">{L.pvFormulaText}</p>
                  <p className="mt-3 text-xs font-medium leading-5 text-white/80 md:mt-4 md:text-sm md:leading-6">{L.pvFormulaNote}</p>
                </div>
              </motion.div>

              <div className="mt-10 border-t border-[#101620]/15 pt-8 md:mt-12 md:pt-9">
                <AIBadge icon={Sparkles}>{L.kwpLabel}</AIBadge>
                <h3 className="mt-4 font-serif text-2xl md:mt-5 md:text-4xl">{L.kwpTitle}</h3>
                <p className="mt-4 max-w-3xl text-sm leading-6 text-[#101620]/80 md:mt-5 md:text-base md:leading-7">{L.kwpText}</p>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  className="mt-5 grid grid-cols-1 gap-3 md:mt-6 md:grid-cols-2 md:gap-4"
                >
                  {L.kwpCompare.map((item) => (
                    <MotionCard key={item.term} className="rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-4 md:rounded-3xl md:p-5">
                      <p className="font-serif text-2xl font-bold text-[#4F7130] md:text-3xl">{item.term}</p>
                      <p className="mt-2 text-xs font-medium leading-5 text-[#101620]/80 md:text-sm md:leading-6">{item.meaning}</p>
                      <p className="mt-3 text-[10px] font-bold tracking-[1.2px] text-[#4F7130]">EXAMPLE</p>
                      <p className="mt-1 text-xs font-medium leading-5 text-[#101620]/80 md:text-sm md:leading-6">{item.example}</p>
                    </MotionCard>
                  ))}
                </motion.div>

                <h4 className="mt-6 font-serif text-lg md:mt-8 md:text-2xl">{L.kwpTableTitle}</h4>

                <div className="mt-3 rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-4 md:mt-4 md:rounded-3xl md:p-5">
                  <div className="flex flex-col gap-2">
                    {L.kwpTableRows.map((row) => (
                      <div key={row.panels} className="flex items-center justify-between border-b border-[#101620]/15 py-2.5 last:border-b-0 md:py-3">
                        <span className="text-xs font-medium text-[#101620]/80 md:text-sm">{row.panels}</span>
                        <span className="text-sm font-bold text-[#4F7130] md:text-base">{row.kwp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* SECTION 07 — INVERTER & BATTERY */}
        <MotionSection className="px-5 pb-16 md:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#101620]/10 bg-white p-5 md:rounded-4xl md:p-10">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-[#8DB65A] to-transparent" />
              <AIBadge icon={Zap}>{L.section07Label}</AIBadge>
              <h2 className="mt-4 font-serif text-2xl leading-[1.15] md:mt-5 md:text-5xl md:leading-tight">{L.section07Title}</h2>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-6 grid grid-cols-1 gap-3 md:mt-8 md:grid-cols-2 md:gap-4"
              >
                <MotionCard className="rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-5 md:rounded-3xl md:p-6">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#4F7130] md:size-11">
                    <Zap size={18} strokeWidth={2.5} className="md:h-5 md:w-5" aria-hidden="true" />
                  </span>
                  <p className="mt-3 text-[10px] font-bold tracking-[1.5px] text-[#4F7130] md:mt-4">{L.inverterLabel}</p>
                  <p className="mt-2 text-sm font-bold text-[#101620] md:text-base">{L.inverterFormula}</p>
                  <p className="mt-3 text-xs font-medium leading-5 text-[#101620]/75 md:text-sm md:leading-6">{L.inverterText}</p>
                </MotionCard>

                <MotionCard className="rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-5 md:rounded-3xl md:p-6">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#4F7130] md:size-11">
                    <Battery size={18} strokeWidth={2.5} className="md:h-5 md:w-5" aria-hidden="true" />
                  </span>
                  <p className="mt-3 text-[10px] font-bold tracking-[1.5px] text-[#4F7130] md:mt-4">{L.batteryLabel}</p>
                  <p className="mt-2 text-sm font-bold text-[#101620] md:text-base">{L.batteryFormula}</p>
                  <p className="mt-3 text-xs font-medium leading-5 text-[#101620]/75 md:text-sm md:leading-6">{L.batteryText}</p>
                </MotionCard>
              </motion.div>

              <h4 className="mt-8 font-serif text-xl md:mt-10 md:text-3xl">{L.batteryCompareTitle}</h4>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-4 grid grid-cols-1 gap-3 md:mt-5 md:grid-cols-2 md:gap-4"
              >
                {L.batteryCompare.map((b) => (
                  <MotionCard key={b.name} className="rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-5 md:rounded-3xl md:p-6">
                    <p className="text-sm font-bold text-[#101620] md:text-base">{b.name}</p>
                    <p className="mt-1 text-[10px] font-bold tracking-[1.2px] text-[#4F7130]">{b.specs}</p>

                    <div className="mt-4 flex flex-col gap-2">
                      <div className="flex items-center justify-between border-b border-[#101620]/15 pb-2">
                        <span className="text-xs font-medium text-[#101620]/80 md:text-sm">DoD</span>
                        <span className="text-xs font-bold text-[#101620] md:text-sm">{b.dod}</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-[#101620]/15 pb-2">
                        <span className="text-xs font-medium text-[#101620]/80 md:text-sm">Efficiency</span>
                        <span className="text-xs font-bold text-[#101620] md:text-sm">{b.eff}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-[#101620]/80 md:text-sm">Price</span>
                        <span className="text-xs font-bold text-[#4F7130] md:text-sm">{b.price}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-xs font-medium leading-5 text-[#101620]/80 md:text-sm md:leading-6">{b.note}</p>
                  </MotionCard>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mt-5 rounded-xl border-2 border-[#8DB65A]/40 bg-linear-to-br from-[#6F963F]/10 to-white p-4 md:mt-6 md:rounded-2xl md:p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#8DB65A]/30 text-[#4F7130] md:size-7">
                    <Info size={13} strokeWidth={3} className="md:h-[15px] md:w-[15px]" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-medium leading-5 text-[#101620]/85 md:text-sm md:leading-6">{L.batteryUnitsNote}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </MotionSection>

        {/* SECTION 08 — SYSTEM TYPES */}
        <MotionSection className="px-5 pb-16 md:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#101620]/10 bg-white p-5 md:rounded-4xl md:p-10">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-[#8DB65A] to-transparent" />
              <AIBadge icon={Grid3x3}>{L.section08Label}</AIBadge>
              <h2 className="mt-4 font-serif text-2xl leading-[1.15] md:mt-5 md:text-5xl md:leading-tight">{L.section08Title}</h2>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-[#101620]/80 md:mt-5 md:text-base md:leading-7">{L.section08Text}</p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="mt-6 grid grid-cols-1 gap-3 md:mt-8 md:grid-cols-3 md:gap-4"
              >
                {L.systemTypes.map((s) => (
                  <MotionCard key={s.name} className="rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-5 md:rounded-3xl md:p-6">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#4F7130] md:size-11">
                      <Grid3x3 size={18} strokeWidth={2.5} className="md:h-5 md:w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-3 text-base font-bold text-[#101620] md:mt-4 md:text-lg">{s.name}</p>
                    <p className="mt-2 text-xs font-medium leading-5 text-[#101620]/80 md:text-sm md:leading-6">{s.text}</p>
                    <div className="mt-3 rounded-xl border-2 border-[#8DB65A]/40 bg-[#8DB65A]/10 p-3">
                      <p className="text-[10px] font-bold tracking-[1.2px] text-[#4F7130]">PLANNER BEHAVIOUR</p>
                      <p className="mt-1 text-xs font-medium leading-5 text-[#101620]/80 md:text-sm md:leading-6">{s.behavior}</p>
                    </div>
                  </MotionCard>
                ))}
              </motion.div>
            </div>
          </div>
        </MotionSection>

        {/* SECTION 09 — GLOSSARY */}
        <MotionSection className="px-5 pb-16 md:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#101620]/10 bg-white p-5 md:rounded-4xl md:p-10">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-[#8DB65A] to-transparent" />
              <AIBadge icon={BookOpen}>{L.section09Label}</AIBadge>
              <h2 className="mt-4 font-serif text-2xl leading-[1.15] md:mt-5 md:text-5xl md:leading-tight">{L.section09Title}</h2>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-[#101620]/80 md:mt-5 md:text-base md:leading-7">{L.section09Text}</p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="mt-6 flex flex-col gap-2.5 md:mt-8 md:gap-3"
              >
                {G.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.term}
                      variants={staggerItem}
                      whileHover={{ x: lang === "ur" ? -4 : 4 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-4 transition-all duration-300 hover:border-[#8DB65A]/60 md:rounded-3xl md:p-5"
                    >
                      <div className="flex items-start gap-3 md:gap-4">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#4F7130] md:size-11">
                          <Icon size={18} strokeWidth={2.5} className="md:h-5 md:w-5" aria-hidden="true" />
                        </span>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-[#101620] md:text-base">{item.term}</p>
                          <p className="mt-1 text-[10px] font-bold tracking-[1.2px] text-[#4F7130] md:tracking-[1.3px]">{item.short}</p>
                          <p className="mt-2 text-xs font-medium leading-5 text-[#101620]/80 md:text-sm md:leading-6">{item.detail}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </MotionSection>

        {/* CTA — FINAL */}
        <MotionSection className="px-5 pb-24 md:px-10">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-2xl bg-[#071225] p-6 text-[#F7F8F4] md:rounded-4xl md:p-12"
            >
              <div className="pointer-events-none absolute inset-0">
                <motion.div
                  animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-[#8DB65A]/20 blur-3xl"
                />
                <motion.div
                  animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
                  transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                  className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#8DB65A]/20 blur-3xl"
                />
              </div>

              <div className="relative">
                <AIBadge icon={Sparkles} dark>{L.ctaLabel}</AIBadge>
                <h2 className="mt-4 max-w-2xl font-serif text-2xl leading-[1.15] md:mt-5 md:text-5xl md:leading-tight">{L.ctaTitle}</h2>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-white/85 md:mt-5 md:text-base md:leading-7">{L.ctaText}</p>

                <Link
                  to="/plan"
                  className="group mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#8DB65A] px-6 py-3.5 text-sm font-bold text-[#020912] shadow-lg shadow-[#8DB65A]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9FC96A] hover:shadow-xl hover:shadow-[#8DB65A]/40 md:mt-8 md:gap-3 md:px-8 md:py-4 md:text-base"
                >
                  {L.ctaButton}
                  <span className="flex size-6 items-center justify-center rounded-full bg-[#020912]/15 md:size-8">
                    <ArrowRight
                      size={13}
                      strokeWidth={3}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5 md:h-4 md:w-4"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        </MotionSection>

      </main>
    </div>
  );
}

export default SolarGuide;