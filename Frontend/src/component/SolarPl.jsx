import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  Minus,
  Sun,
  Battery,
  Zap,
  Calculator,
  Check,
  Trash2,
} from "lucide-react";
import Footer from "./Footer";

const DEFAULT_APPLIANCES = [
  {
    id: "lights",
    name: "Lights",
    watts: 10,
    defaultWatts: 10,
    quantity: 8,
    hours: 6,
    backup: true,
    peak: true,
  },
  {
    id: "fans",
    name: "Fans",
    watts: 80,
    defaultWatts: 80,
    quantity: 6,
    hours: 8,
    backup: true,
    peak: true,
  },
  {
    id: "ac",
    name: "Air Conditioner",
    watts: 1300,
    defaultWatts: 1300,
    quantity: 2,
    hours: 5,
    backup: false,
    peak: true,
  },
  {
    id: "refrigerator",
    name: "Refrigerator",
    watts: 150,
    defaultWatts: 150,
    quantity: 1,
    hours: 10,
    backup: true,
    peak: true,
  },
  {
    id: "tv",
    name: "TV",
    watts: 100,
    defaultWatts: 100,
    quantity: 1,
    hours: 5,
    backup: false,
    peak: false,
  },
  {
    id: "washing",
    name: "Washing Machine",
    watts: 500,
    defaultWatts: 500,
    quantity: 1,
    hours: 1,
    backup: false,
    peak: false,
  },
];

const SYSTEMS = [
  { name: "On-Grid", text: "Solar connected directly to the utility grid." },
  { name: "Hybrid", text: "Solar with grid and battery backup support." },
  { name: "Off-Grid", text: "Solar designed for independent operation." },
];

const INVERTER_SIZES = [1, 1.5, 2, 3, 5, 6, 8, 10, 12, 15, 20, 25, 30];

const BATTERIES = {
  LiFePO4: {
    name: "LiFePO₄",
    moduleKwh: 5.12,
    pricePerKwh: 55000,
    lowPricePerKwh: 45000,
    highPricePerKwh: 65000,
    usableDoD: 0.8,
    efficiency: 0.9,
    configuration: "51.2V • 100Ah • 16S LFP",
    text: "Long cycle life and modern backup technology.",
  },
  LeadAcid: {
    name: "Lead-Acid / Tubular",
    moduleKwh: 9.6,
    pricePerKwh: 24000,
    lowPricePerKwh: 18000,
    highPricePerKwh: 30000,
    usableDoD: 0.5,
    efficiency: 0.85,
    configuration: "4 × 12V 200Ah batteries",
    text: "Traditional battery option with lower upfront cost.",
  },
};

const PLANNER_DRAFT_KEY = "solarPlannerDraft";

function readPlannerDraft() {
  if (typeof window === "undefined") return null;
  try {
    const saved = JSON.parse(localStorage.getItem(PLANNER_DRAFT_KEY) || "null");
    if (!saved || typeof saved !== "object") return null;

    const systemType = SYSTEMS.some((item) => item.name === saved.systemType)
      ? saved.systemType
      : "Hybrid";

    const validAppliance = (item) =>
      item &&
      typeof item === "object" &&
      typeof item.id === "string" &&
      typeof item.name === "string" &&
      Number.isFinite(Number(item.watts)) &&
      Number(item.watts) >= 1 &&
      Number(item.watts) <= 50000 &&
      Number.isInteger(Number(item.quantity)) &&
      Number(item.quantity) >= 1 &&
      Number(item.quantity) <= 100 &&
      Number.isFinite(Number(item.hours)) &&
      Number(item.hours) >= 0.5 &&
      Number(item.hours) <= 24;

    return {
      step: saved.step === 2 ? 2 : 1,
      systemType,
      backupMode:
        systemType === "On-Grid"
          ? "No"
          : systemType === "Off-Grid"
            ? "Yes"
            : saved.backupMode === "No"
              ? "No"
              : "Yes",
      backupHours: [2, 4, 6, 8].includes(Number(saved.backupHours))
        ? Number(saved.backupHours)
        : 4,
      batteryType: BATTERIES[saved.batteryType] ? saved.batteryType : "LiFePO4",
      appliances:
        Array.isArray(saved.appliances) &&
        saved.appliances.length > 0 &&
        saved.appliances.every(validAppliance)
          ? saved.appliances
          : DEFAULT_APPLIANCES,
      extraAppliances:
        Array.isArray(saved.extraAppliances) &&
        saved.extraAppliances.every(validAppliance)
          ? saved.extraAppliances
          : [],
    };
  } catch {
    return null;
  }
}

function createInputSignature(values) {
  const normalizeAppliance = (item) => ({
    id: item.id,
    name: String(item.name ?? "").trim(),
    watts: Number(item.watts),
    quantity: Number(item.quantity),
    hours: Number(item.hours),
    backup: Boolean(item.backup),
    peak: Boolean(item.peak),
  });

  return JSON.stringify({
    systemType: values.systemType,
    backupMode: values.backupMode,
    backupHours: Number(values.backupHours),
    batteryType: values.batteryType,
    appliances: values.appliances.map(normalizeAppliance),
    extraAppliances: values.extraAppliances.map(normalizeAppliance),
  });
}

function readSavedSolarPlan() {
  if (typeof window === "undefined") return null;
  try {
    const saved = JSON.parse(localStorage.getItem("solarPlan") || "null");
    return saved && typeof saved === "object" ? saved : null;
  } catch {
    return null;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const PRICING = {
  panelPerWatt: 32,
  panelLowPerWatt: 29,
  panelHighPerWatt: 40,
  installationPerKw: 45000,
  installationLowPerKw: 35000,
  installationHighPerKw: 60000,
  inverter: {
    1: 65000,
    1.5: 85000,
    2: 110000,
    3: 150000,
    5: 220000,
    8: 320000,
    10: 390000,
    15: 600000,
    20: 780000,
    25: 950000,
    30: 1150000,
  },
  inverterRange: {
    1: Array(45000, 85000),
    1.5: Array(60000, 110000),
    2: Array(75000, 145000),
    3: Array(100000, 200000),
    5: Array(110000, 280000),
    8: Array(155000, 400000),
    10: Array(180000, 450000),
    15: Array(300000, 700000),
    20: Array(450000, 950000),
    25: Array(600000, 1200000),
    30: Array(750000, 1450000),
  },
};

function formatNumber(value) {
  return Number(value || 0).toLocaleString(undefined, {
    maximumFractionDigits: 2,
  });
}

function interpolatePrice(size, priceTable) {
  const sizes = Object.keys(priceTable)
    .map(Number)
    .sort((a, b) => a - b);
  if (sizes.length === 0) return 0;

  if (sizes.length === 1 || size <= sizes[0]) {
    return Math.round(priceTable[sizes[0]]);
  }

  let lowerSize = sizes[0];
  let upperSize = sizes[1];

  if (size > sizes[sizes.length - 1]) {
    lowerSize = sizes[sizes.length - 2];
    upperSize = sizes[sizes.length - 1];
  } else {
    for (let i = 1; i < sizes.length; i++) {
      if (size <= sizes[i]) {
        lowerSize = sizes[i - 1];
        upperSize = sizes[i];
        break;
      }
    }
  }

  const lowerPrice = Number(priceTable[lowerSize]);
  const upperPrice = Number(priceTable[upperSize]);
  const progress = (size - lowerSize) / (upperSize - lowerSize);
  const estimatedPrice = lowerPrice + (upperPrice - lowerPrice) * progress;

  return Math.max(0, Math.round(estimatedPrice));
}

function getInverterPrice(size) {
  if (size < 1 || size > 30) return null;
  return interpolatePrice(size, PRICING.inverter);
}

function getInverterPriceRange(size) {
  if (size < 1 || size > 30) return null;

  const lowPrices = Object.fromEntries(
    Object.entries(PRICING.inverterRange).map(([kw, range]) => [kw, range[0]])
  );
  const highPrices = Object.fromEntries(
    Object.entries(PRICING.inverterRange).map(([kw, range]) => [kw, range[1]])
  );

  return [
    interpolatePrice(size, lowPrices),
    interpolatePrice(size, highPrices),
  ];
}


function getInverterSize(load) {
  const required = Math.max(1, load * 1.2);
  return INVERTER_SIZES.find((size) => size >= required) || Math.ceil(required);
}

function Choice({ active, children, onClick, disabled = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-full border-2 px-5 py-3 text-sm font-bold transition-all duration-300 ${
        active
          ? "border-[#8DB65A] bg-[#8DB65A] text-[#020912]"
          : "border-[#101620]/20 bg-[#F7F8F4] text-[#101620] hover:border-[#8DB65A]"
      } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
    >
      {children}
    </button>
  );
}

function ApplianceRow({
  item,
  extra = false,
  highlighted = false,
  backupEnabled = true,
  onUpdate,
  onIncrease,
  onDecrease,
  onBackup,
  onRemove,
}) {
  const dailyEnergy =
    (Number(item.watts || 0) *
      Number(item.quantity || 0) *
      Number(item.hours || 0)) /
    1000;

  return (
    <div
      id={`appliance-${item.id}`}
      className={`border-b py-6 transition-all duration-500 ${highlighted ? "rounded-2xl border-[#8DB65A] bg-[#8DB65A]/15 px-4 shadow-[0_0_0_4px_rgba(141,182,90,0.18)]" : "border-[#101620]/15"}`}
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            {extra ? (
              <>
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => onUpdate(item.id, "name", e.target.value)}
                  placeholder="Appliance name"
                  className="w-full max-w-[350px] border-b-2 border-[#101620]/25 bg-transparent py-2 text-lg font-bold text-[#101620] outline-none focus:border-[#8DB65A]"
                />
                <p className="mt-2 text-sm font-semibold text-[#6F963F]">
                  New appliance
                </p>
              </>
            ) : (
              <>
                <p className="text-lg font-bold text-[#101620]">{item.name}</p>
                <p className="mt-1 text-sm font-medium text-[#6F963F]">
                  Typical power: {item.defaultWatts ?? item.watts}W
                </p>
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="mr-1 text-xs font-bold tracking-[1px] text-[#101620]/70">
              QTY
            </span>
            <button
              type="button"
              onClick={() => onDecrease(item.id)}
              className="flex size-10 items-center justify-center rounded-full border-2 border-[#101620]/25 text-[#101620] transition hover:border-[#8DB65A] hover:bg-[#8DB65A]/15"
            >
              <Minus size={16} />
            </button>
            <span className="w-8 text-center text-base font-bold">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onIncrease(item.id)}
              className="flex size-10 items-center justify-center rounded-full border-2 border-[#101620]/25 text-[#101620] transition hover:border-[#8DB65A] hover:bg-[#8DB65A]/15"
            >
              <Plus size={16} />
            </button>
            {extra && (
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="ml-2 flex size-10 items-center justify-center rounded-full border-2 border-red-300 text-red-500 transition hover:bg-red-50"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1 rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] px-4 py-3">
            <p className="text-xs font-bold tracking-[1.3px] text-[#6F963F]">
              POWER
            </p>
            <div className="mt-1 flex items-center">
              <input
                type="number"
                min="1"
                max="50000"
                step="1"
                value={item.watts}
                onChange={(e) => onUpdate(item.id, "watts", e.target.value)}
                className="w-full bg-transparent text-base font-bold text-[#101620] outline-none"
              />
              <span className="text-sm font-bold text-[#6F963F]">W</span>
            </div>
          </div>
          <div className="flex-1 rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] px-4 py-3">
            <p className="text-xs font-bold tracking-[1.3px] text-[#6F963F]">
              HOURS / DAY
            </p>
            <div className="mt-1 flex items-center">
              <input
                type="number"
                min="0.5"
                max="24"
                step="0.5"
                value={item.hours}
                onChange={(e) => onUpdate(item.id, "hours", e.target.value)}
                className="w-full bg-transparent text-base font-bold text-[#101620] outline-none"
              />
              <span className="text-sm font-bold text-[#6F963F]">hrs</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onUpdate(item.id, "peak", !item.peak)}
            className={`rounded-2xl border-2 px-5 py-4 text-left transition-all ${item.peak ? "border-[#8DB65A] bg-[#8DB65A]/15" : "border-[#101620]/15 bg-[#F7F8F4]"}`}
          >
            <p className="text-xs font-bold tracking-[1.2px] text-[#6F963F]">
              PEAK LOAD
            </p>
            <p className="mt-1 text-sm font-bold">
              {item.peak ? "Included in peak load" : "Excluded from peak load"}
            </p>
          </button>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-[#101620]/75">Daily energy</p>
          <p className="text-base font-bold text-[#6F963F]">
            {formatNumber(dailyEnergy)} <span>kWh</span>
          </p>
        </div>
        {onBackup && backupEnabled && (
          <button
            type="button"
            onClick={() => onBackup(item.id)}
            className={`self-start rounded-full border-2 px-5 py-2.5 text-sm font-bold transition ${item.backup ? "border-[#8DB65A] bg-[#8DB65A]/15 text-[#4F7130]" : "border-[#101620]/15 bg-[#F7F8F4] text-[#101620]"}`}
          >
            {item.backup && (
              <Check size={14} className="mr-2 inline" strokeWidth={3} />
            )}
            {item.backup ? "Backup Load Selected" : "Add To Backup"}
          </button>
        )}
      </div>
    </div>
  );
}

function SolarPl() {
  const [initialDraft] = useState(() => readPlannerDraft());
  const [step, setStep] = useState(() => {
    const savedPlan = readSavedSolarPlan();
    if (
      initialDraft &&
      initialDraft.step === 2 &&
      savedPlan &&
      savedPlan.inputSignature === createInputSignature(initialDraft)
    ) {
      return 2;
    }
    return 1;
  });

  const [systemType, setSystemType] = useState(
    () => initialDraft?.systemType || "Hybrid",
  );
  const [backupMode, setBackupMode] = useState(
    () => initialDraft?.backupMode || "Yes",
  );
  const [backupHours, setBackupHours] = useState(
    () => initialDraft?.backupHours || 4,
  );
  const [batteryType, setBatteryType] = useState(
    () => initialDraft?.batteryType || "LiFePO4",
  );
  const [appliances, setAppliances] = useState(
    () => initialDraft?.appliances || DEFAULT_APPLIANCES,
  );
  const [extraAppliances, setExtraAppliances] = useState(
    () => initialDraft?.extraAppliances || [],
  );
  const [highlightedId, setHighlightedId] = useState(null);
  const applianceRefs = useRef({});

  const allAppliances = useMemo(
    () => [...appliances, ...extraAppliances],
    [appliances, extraAppliances],
  );

  const updateAppliance = (id, field, value) => {
    setAppliances((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  const updateExtraAppliance = (id, field, value) => {
    setExtraAppliances((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  const changeQuantity = (id, amount, extra = false) => {
    const setter = extra ? setExtraAppliances : setAppliances;
    setter((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.min(
                100,
                Math.max(1, Number(item.quantity || 1) + amount),
              ),
            }
          : item,
      ),
    );
  };

  const toggleBackup = (id) => {
    const isExtra = extraAppliances.some((item) => item.id === id);
    const setter = isExtra ? setExtraAppliances : setAppliances;
    setter((current) =>
      current.map((item) =>
        item.id === id ? { ...item, backup: !item.backup } : item,
      ),
    );
  };

  const addAppliance = () => {
    const id = `other-${Date.now()}`;
    const newAppliance = {
      id,
      name: "Other Appliance",
      watts: 500,
      quantity: 1,
      hours: 2,
      backup: false,
      peak: false,
    };
    setExtraAppliances((current) => [...current, newAppliance]);
    setHighlightedId(id);
    setTimeout(() => {
      applianceRefs.current[id]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      document
        .getElementById(`appliance-${id}`)
        ?.querySelector("input")
        ?.focus();
    }, 150);
    setTimeout(() => setHighlightedId(null), 2500);
  };

  const removeExtraAppliance = (id) => {
    setExtraAppliances((current) => current.filter((item) => item.id !== id));
  };

  const dailyEnergy = useMemo(() => {
    return allAppliances.reduce(
      (total, item) =>
        total +
        (Number(item.watts || 0) *
          Number(item.quantity || 0) *
          Number(item.hours || 0)) /
          1000,
      0,
    );
  }, [allAppliances]);

  const monthlyEnergy = dailyEnergy * 30;

  const peakLoad = useMemo(() => {
    return allAppliances.reduce((total, item) => {
      if (!item.peak) return total;
      return (
        total + (Number(item.watts || 0) * Number(item.quantity || 0)) / 1000
      );
    }, 0);
  }, [allAppliances]);

  const connectedLoad = useMemo(() => {
    return allAppliances.reduce(
      (total, item) =>
        total + (Number(item.watts || 0) * Number(item.quantity || 0)) / 1000,
      0,
    );
  }, [allAppliances]);

  const backupLoad = useMemo(() => {
    if (systemType === "On-Grid" || backupMode === "No") return 0;
    return allAppliances.reduce((total, item) => {
      if (!item.backup) return total;
      return (
        total + (Number(item.watts || 0) * Number(item.quantity || 0)) / 1000
      );
    }, 0);
  }, [allAppliances, backupMode, systemType]);

  const peakSunHours = 5;
  const performanceRatio = 0.75;
  const panelWatts = 550;

  const requiredPv =
    dailyEnergy > 0 ? dailyEnergy / (peakSunHours * performanceRatio) : 0;
  const panelCount =
    requiredPv > 0 ? Math.ceil((requiredPv * 1000) / panelWatts) : 0;
  const actualPv = (panelCount * panelWatts) / 1000;

  const inverterSize = getInverterSize(Math.max(peakLoad, actualPv / 1.2));
  const inverterType =
    systemType === "On-Grid"
      ? "Grid-Tie Inverter"
      : systemType === "Off-Grid"
        ? "Off-Grid Inverter"
        : "Hybrid Inverter";

  const batteryInfo = BATTERIES[batteryType];
  const offGridAutonomyDays = 1;

  const rawBatteryCapacity =
    systemType === "On-Grid" || (systemType === "Hybrid" && backupMode === "No")
      ? 0
      : systemType === "Off-Grid"
        ? (dailyEnergy * offGridAutonomyDays) /
          (batteryInfo.usableDoD * batteryInfo.efficiency)
        : (backupLoad * Number(backupHours)) /
          (batteryInfo.usableDoD * batteryInfo.efficiency);

  const batteryUnits =
    rawBatteryCapacity > 0
      ? Math.ceil(rawBatteryCapacity / batteryInfo.moduleKwh)
      : 0;
  const batterySize = batteryUnits * batteryInfo.moduleKwh;

  const batteryCost = batterySize * batteryInfo.pricePerKwh;
  const panelCost = panelCount * panelWatts * PRICING.panelPerWatt;
  const inverterPrice = getInverterPrice(inverterSize);
  const inverterPriceRange = getInverterPriceRange(inverterSize);
  const installationCost = actualPv * PRICING.installationPerKw;

  const hasInverterPrice =
    inverterPrice !== null && inverterPriceRange !== null;

  const totalCost = hasInverterPrice
    ? panelCost + inverterPrice + batteryCost + installationCost
    : null;

  const [inverterLowPrice, inverterHighPrice] = inverterPriceRange ?? [
    null,
    null,
  ];

  const minimumCost = hasInverterPrice
    ? Math.round(
        panelCount * panelWatts * PRICING.panelLowPerWatt +
          inverterLowPrice +
          batterySize * batteryInfo.lowPricePerKwh +
          actualPv * PRICING.installationLowPerKw,
      )
    : null;

  const maximumCost = hasInverterPrice
    ? Math.round(
        panelCount * panelWatts * PRICING.panelHighPerWatt +
          inverterHighPrice +
          batterySize * batteryInfo.highPricePerKwh +
          actualPv * PRICING.installationHighPerKw,
      )
    : null;

  const createCapacityOption = (label, multiplier) => {
    const targetPv = actualPv * multiplier;
    const panels = targetPv > 0 ? Math.ceil((targetPv * 1000) / panelWatts) : 0;
    const pv = (panels * panelWatts) / 1000;
    const optionInverter = getInverterSize(Math.max(peakLoad, pv / 1.2));
    const optionBattery = batterySize;
    const optionInverterPrice = getInverterPrice(optionInverter);

    const optionCost =
      optionInverterPrice === null
        ? null
        : panels * panelWatts * PRICING.panelPerWatt +
          optionInverterPrice +
          optionBattery * batteryInfo.pricePerKwh +
          pv * PRICING.installationPerKw;

    return {
      label,
      pv,
      panels,
      inverter: optionInverter,
      battery: optionBattery,
      cost: optionCost,
    };
  };

  const capacityOptions = [
    createCapacityOption("Economy", 0.8),
    createCapacityOption("Recommended", 1),
    createCapacityOption("Higher Capacity", 1.2),
  ];

  const applianceInputsValid =
    allAppliances.length > 0 &&
    allAppliances.every((item) => {
      const name = String(item.name || "").trim();
      const watts = Number(item.watts);
      const quantity = Number(item.quantity);
      const hours = Number(item.hours);
      return (
        name.length > 0 &&
        Number.isFinite(watts) &&
        watts >= 1 &&
        watts <= 50000 &&
        Number.isInteger(quantity) &&
        quantity >= 1 &&
        quantity <= 100 &&
        Number.isFinite(hours) &&
        hours >= 0.5 &&
        hours <= 24
      );
    });

  const validBackupHours =
    Number.isFinite(Number(backupHours)) &&
    Number(backupHours) >= 0.5 &&
    Number(backupHours) <= 24;

  const backupInputsValid =
    systemType === "On-Grid" ||
    (Boolean(BATTERIES[batteryType]) &&
      (systemType === "Off-Grid" ||
        backupMode === "No" ||
        (backupLoad > 0 && validBackupHours)));

  const isValid =
    applianceInputsValid &&
    dailyEnergy > 0 &&
    peakLoad > 0 &&
    Boolean(systemType) &&
    backupInputsValid;

  const inputSignature = useMemo(
    () =>
      createInputSignature({
        systemType,
        backupMode,
        backupHours,
        batteryType,
        appliances,
        extraAppliances,
      }),
    [
      systemType,
      backupMode,
      backupHours,
      batteryType,
      appliances,
      extraAppliances,
    ],
  );

  useEffect(() => {
    saveToStorage(PLANNER_DRAFT_KEY, {
      step,
      systemType,
      backupMode,
      backupHours,
      batteryType,
      appliances,
      extraAppliances,
    });
  }, [
    step,
    systemType,
    backupMode,
    backupHours,
    batteryType,
    appliances,
    extraAppliances,
  ]);

  useEffect(() => {
    const savedPlan = readSavedSolarPlan();
    if (savedPlan && savedPlan.inputSignature !== inputSignature) {
      try {
        localStorage.removeItem("solarPlan");
      } catch {}
      window.dispatchEvent(new Event("solarPlanUpdated"));
    }
  }, [inputSignature]);

  const selectSystem = (type) => {
    setSystemType(type);
    if (type === "On-Grid") setBackupMode("No");
    if (type === "Hybrid" || type === "Off-Grid") setBackupMode("Yes");
    if (type === "Off-Grid" && !backupHours) setBackupHours(4);
  };

  const handleCalculate = () => {
    if (!isValid) return;
    const planToSave = {
      inputSignature,
      systemType,
      backupMode,
      backupHours: systemType === "Off-Grid" ? null : Number(backupHours),
      batteryType,
      batteryName: batteryInfo.name,
      batteryKWh: batterySize,
      batteryUnits,
      batteryConfiguration: batteryInfo.configuration,
      practicalPV: actualPv,
      panelsNeeded: panelCount,
      panelWatts,
      inverterKW: inverterSize,
      inverterType,
      dailyEnergy,
      monthlyEnergy,
      peakLoad,
      connectedLoad,
      backupLoad: systemType === "Off-Grid" ? connectedLoad : backupLoad,
      batteryAutonomyDays:
        systemType === "Off-Grid" ? offGridAutonomyDays : null,
      appliances: allAppliances.map((item) => ({
        id: item.id,
        name: item.name,
        watts: Number(item.watts),
        quantity: Number(item.quantity),
        hours: Number(item.hours),
        backup: Boolean(item.backup),
        peak: Boolean(item.peak),
      })),
      totalCost: totalCost === null ? null : Math.round(totalCost),
      minimumCost: minimumCost === null ? null : Math.round(minimumCost),
      maximumCost: maximumCost === null ? null : Math.round(maximumCost),
      savedAt: new Date().toISOString(),
    };

    const resultSaved = saveToStorage("solarPlan", planToSave);

    if (!resultSaved) {
      alert(
        "Unable to save your solar plan. Please check your browser storage and try again.",
      );
      return;
    }

    window.dispatchEvent(new Event("solarPlanUpdated"));
    setStep(2);
  };

  const editPlan = () => {
    setStep(1);
    try {
      localStorage.removeItem("solarPlan");
    } catch {}
    window.dispatchEvent(new Event("solarPlanUpdated"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startOver = () => {
    setStep(1);
    setSystemType("Hybrid");
    setBackupMode("Yes");
    setBackupHours(4);
    setBatteryType("LiFePO4");
    setAppliances(DEFAULT_APPLIANCES);
    setExtraAppliances([]);
    setHighlightedId(null);
    try {
      localStorage.removeItem("solarPlan");
      localStorage.removeItem(PLANNER_DRAFT_KEY);
    } catch {}
    window.dispatchEvent(new Event("solarPlanUpdated"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    document.title =
      step === 1
        ? "Solar Planner | Smart Solar Solutions"
        : "Solar Plan | Smart Solar Solutions";
  }, [step]);

  useEffect(() => {
    if (step !== 2) return undefined;
    const scrollId = window.setTimeout(() => {
      document
        .getElementById("solar-result")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => window.clearTimeout(scrollId);
  }, [step]);

  return (
    <main className="min-h-screen bg-[#F7F8F4] text-[#101620]">
      {/* INTRO */}
      <section className="px-6 pb-10 pt-32 md:px-10">
        <div className="mx-auto max-w-[1280px]">
          <p className="text-xs font-bold tracking-[2px] text-[#6F963F]">
            SOLAR PLANNER
          </p>
          <h1 className="mt-5 max-w-[850px] font-serif text-5xl leading-[0.98] tracking-[-2px] md:text-7xl">
            Let's Plan Your Solar.
          </h1>
          <p className="mt-6 max-w-[650px] text-base leading-7 text-[#101620]/80 md:text-lg">
            Tell us what you use, what you want to keep running during an
            outage, and how you want your solar system configured. We'll create
            a personalized planning estimate.
          </p>
        </div>
      </section>

      {/* PROGRESS */}
      <section className="px-6 pb-10 md:px-10">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex items-center gap-4 border-y border-[#101620]/15 py-5">
            <div
              className={`flex items-center gap-2 text-xs font-bold tracking-[1.5px] ${step === 1 ? "text-[#6F963F]" : "text-[#101620]/50"}`}
            >
              <span
                className={`flex size-7 items-center justify-center rounded-full border ${step === 1 ? "border-[#8DB65A] bg-[#8DB65A] text-[#020912]" : "border-[#101620]/25 text-[#101620]/60"}`}
              >
                01
              </span>{" "}
              PLANNING INPUTS
            </div>
            <div className="h-px w-12 bg-[#101620]/20" />
            <div
              className={`flex items-center gap-2 text-xs font-bold tracking-[1.5px] ${step === 2 ? "text-[#6F963F]" : "text-[#101620]/50"}`}
            >
              <span
                className={`flex size-7 items-center justify-center rounded-full border ${step === 2 ? "border-[#8DB65A] bg-[#8DB65A] text-[#020912]" : "border-[#101620]/25 text-[#101620]/60"}`}
              >
                02
              </span>{" "}
              YOUR SOLAR PLAN
            </div>
          </div>
        </div>
      </section>

      {/* STEP 01 */}
      {step === 1 && (
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="px-6 pb-24 md:px-10"
        >
          <div className="mx-auto max-w-[1100px]">
            <div className="rounded-[28px] border border-[#101620]/15 bg-white p-6 md:p-10">
              <p className="text-xs font-bold tracking-[2px] text-[#6F963F]">
                STEP 01 — PLANNING INPUTS
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
                What Do You Use?
              </h2>
              <p className="mt-5 max-w-[700px] text-base leading-7 text-[#101620]/80">
                Add your appliances, typical power usage and operating hours.
                You can also choose which appliances should be supported during
                an outage.
              </p>

              <div className="mt-10">
                <div className="mb-5 flex flex-col gap-2 border-b border-[#101620]/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm font-bold tracking-[1.7px] text-[#6F963F]">
                      APPLIANCES
                    </p>
                    <p className="mt-1 text-sm text-[#101620]/80">
                      Quantity × watts × hours determine estimated energy use.
                    </p>
                  </div>
                  <p className="text-sm font-medium text-[#101620]/70">
                    550W panels used for planning
                  </p>
                </div>

                {appliances.map((item) => (
                  <div
                    key={item.id}
                    ref={(element) => {
                      applianceRefs.current[item.id] = element;
                    }}
                  >
                    <ApplianceRow
                      item={item}
                      backupEnabled={
                        systemType === "Hybrid" && backupMode === "Yes"
                      }
                      onUpdate={updateAppliance}
                      onIncrease={(id) => changeQuantity(id, 1)}
                      onDecrease={(id) => changeQuantity(id, -1)}
                      onBackup={toggleBackup}
                    />
                  </div>
                ))}

                {extraAppliances.map((item) => (
                  <div
                    key={item.id}
                    ref={(element) => {
                      applianceRefs.current[item.id] = element;
                    }}
                  >
                    <ApplianceRow
                      item={item}
                      extra
                      highlighted={highlightedId === item.id}
                      backupEnabled={systemType === "Hybrid" && backupMode === "Yes"}
                      onUpdate={updateExtraAppliance}
                      onIncrease={(id) => changeQuantity(id, 1, true)}
                      onDecrease={(id) => changeQuantity(id, -1, true)}
                      onRemove={removeExtraAppliance}
                      onBackup={toggleBackup}
                    />
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addAppliance}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-[#8DB65A] bg-[#8DB65A]/15 px-6 py-3 text-base font-bold text-[#5F8138] transition hover:bg-[#8DB65A]/25"
                >
                  <Plus size={18} /> Add Appliance
                </button>
              </div>

              {/* LIVE SUMMARY */}
              <div className="mt-10 flex flex-col gap-4 border-t border-[#101620]/15 pt-8 sm:flex-row">
                <div className="flex-1 rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#6F963F]">
                      <Sun size={18} />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-[1.4px] text-[#6F963F]">
                        DAILY ENERGY
                      </p>
                      <p className="mt-1 font-serif text-2xl font-bold">
                        {formatNumber(dailyEnergy)}{" "}
                        <span className="font-sans text-sm text-[#6F963F]">
                          kWh
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex-1 rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#6F963F]">
                      <Zap size={18} />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-[1.4px] text-[#6F963F]">
                        PEAK LOAD
                      </p>
                      <p className="mt-1 font-serif text-2xl font-bold">
                        {formatNumber(peakLoad)}{" "}
                        <span className="font-sans text-sm text-[#6F963F]">
                          kW
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex-1 rounded-2xl border-2 border-[#8DB65A]/40 bg-[#8DB65A]/15 p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#8DB65A]/25 text-[#6F963F]">
                      <Calculator size={18} />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-[1.4px] text-[#6F963F]">
                        MONTHLY ENERGY
                      </p>
                      <p className="mt-1 font-serif text-2xl font-bold">
                        {formatNumber(monthlyEnergy)}{" "}
                        <span className="font-sans text-sm text-[#6F963F]">
                          kWh
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* SYSTEM TYPE */}
              <div className="mt-12 border-t border-[#101620]/15 pt-10">
                <p className="text-xs font-bold tracking-[1.7px] text-[#6F963F]">
                  02 — SYSTEM TYPE
                </p>
                <h3 className="mt-3 font-serif text-3xl md:text-4xl">
                  How Do You Want Your System To Work?
                </h3>
                <p className="mt-4 max-w-[650px] text-base leading-7 text-[#101620]/80">
                  Choose the system approach that best matches your property and
                  energy requirements.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  {SYSTEMS.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => selectSystem(item.name)}
                      className={`flex-1 rounded-2xl border-2 p-5 text-left transition-all ${systemType === item.name ? "border-[#8DB65A] bg-[#8DB65A]/15" : "border-[#101620]/15 bg-[#F7F8F4] hover:border-[#8DB65A]/70"}`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-bold">{item.name}</p>
                        {systemType === item.name && (
                          <span className="flex size-6 items-center justify-center rounded-full bg-[#8DB65A] text-[#020912]">
                            <Check size={14} strokeWidth={3} />
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm font-medium leading-5 text-[#101620]/75">
                        {item.text}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* BACKUP */}
              {systemType !== "On-Grid" && (
                <div className="mt-12 border-t border-[#101620]/15 pt-10">
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#6F963F]">
                      <Battery size={19} />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-[1.7px] text-[#6F963F]">
                        03 — BACKUP & BATTERY
                      </p>
                      <h3 className="mt-3 font-serif text-3xl md:text-4xl">
                        How Much Backup Do You Need?
                      </h3>
                      <p className="mt-4 max-w-[650px] text-base leading-7 text-[#101620]/80">
                        {systemType === "Off-Grid"
                          ? "Off-grid sizing uses your full daily energy requirement and a one-day battery autonomy assumption. Choose a battery type below; the selected backup loads and backup hours do not determine off-grid battery capacity."
                          : "Select whether you need backup power, how long it should last, and which appliances should remain powered during an outage."}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <p className="mb-4 text-sm font-bold tracking-[1.5px] text-[#6F963F]">
                      BACKUP REQUIREMENT
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Choice
                        active={backupMode === "No"}
                        disabled={systemType === "Off-Grid"}
                        onClick={() => setBackupMode("No")}
                      >
                        No Backup
                      </Choice>

                      <Choice
                        active={backupMode === "Yes"}
                        onClick={() => setBackupMode("Yes")}
                      >
                        I Need Backup
                      </Choice>
                    </div>
                  </div>

                  {backupMode === "Yes" && (
                    <>
                      {systemType !== "Off-Grid" && (
                        <div className="mt-8">
                          <p className="mb-4 text-sm font-bold tracking-[1.5px] text-[#6F963F]">
                            BACKUP HOURS
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {[2, 4, 6, 8].map((hours) => (
                              <Choice
                                key={hours}
                                active={backupHours === hours}
                                onClick={() => setBackupHours(hours)}
                              >
                                {hours} Hours
                              </Choice>
                            ))}
                          </div>
                        </div>
                      )}

                      {systemType !== "Off-Grid" && (
                        <div className="mt-9">
                          <p className="mb-4 text-sm font-bold tracking-[1.5px] text-[#6F963F]">
                            WHAT SHOULD STAY ON DURING AN OUTAGE?
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {allAppliances.map((item) => (
                              <Choice
                                key={item.id}
                                active={item.backup}
                                onClick={() => toggleBackup(item.id)}
                              >
                                {item.backup && (
                                  <Check
                                    size={14}
                                    className="mr-2 inline"
                                    strokeWidth={3}
                                  />
                                )}
                                {item.name}
                              </Choice>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="mt-9">
                        <p className="mb-4 text-sm font-bold tracking-[1.5px] text-[#6F963F]">
                          BATTERY TYPE
                        </p>
                        <div className="flex flex-col gap-3 sm:flex-row">
                          {Object.entries(BATTERIES).map(([key, battery]) => (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setBatteryType(key)}
                              className={`flex-1 rounded-2xl border-2 p-5 text-left transition-all ${batteryType === key ? "border-[#8DB65A] bg-[#8DB65A]/15" : "border-[#101620]/15 bg-[#F7F8F4] hover:border-[#8DB65A]"}`}
                            >
                              <div className="flex items-center justify-between">
                                <p className="font-bold">{battery.name}</p>
                                {batteryType === key && (
                                  <span className="flex size-6 items-center justify-center rounded-full bg-[#8DB65A] text-[#020912]">
                                    <Check size={14} strokeWidth={3} />
                                  </span>
                                )}
                              </div>
                              <p className="mt-2 text-sm font-medium leading-5 text-[#101620]/75">
                                {battery.text}
                              </p>
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  <div className="mt-9 rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-5">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-bold tracking-[1.5px] text-[#6F963F]">
                          {systemType === "Off-Grid"
                            ? "TOTAL CONNECTED LOAD"
                            : "BACKUP LOAD"}
                        </p>
                        <p className="mt-2 font-serif text-3xl font-bold">
                          {formatNumber(
                            systemType === "Off-Grid"
                              ? connectedLoad
                              : backupLoad,
                          )}{" "}
                          <span className="font-sans text-sm text-[#6F963F]">
                            kW
                          </span>
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-bold tracking-[1.5px] text-[#6F963F]">
                          ESTIMATED BATTERY
                        </p>
                        <p className="mt-2 font-serif text-3xl font-bold text-[#6F963F]">
                          {backupMode === "No"
                            ? "0"
                            : formatNumber(batterySize)}{" "}
                          <span className="font-sans text-sm">kWh</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-bold tracking-[1.5px] text-[#6F963F]">
                          BACKUP TIME
                        </p>
                        <p className="mt-2 text-lg font-bold">
                          {backupMode === "No"
                            ? "No Backup"
                            : systemType === "Off-Grid"
                              ? `${offGridAutonomyDays} Day (assumption)`
                              : `${backupHours} Hours`}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* CALCULATE */}
              <div className="mt-12 border-t border-[#101620]/15 pt-8">
                {!isValid && (
                  <p className="mb-4 text-sm font-medium text-red-600">
                    {!applianceInputsValid
                      ? "Enter a valid appliance name, power (1–50,000 W), quantity (1–100), and daily usage (0.5–24 hours)."
                      : peakLoad <= 0
                        ? "Select at least one appliance for peak load."
                        : !backupInputsValid
                          ? systemType === "Off-Grid"
                            ? "Please select a valid battery type for your off-grid system."
                            : "For Hybrid backup, select at least one backup appliance and choose valid backup hours."
                          : "Please check your system settings and try again."}
                  </p>
                )}

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-bold tracking-[1.5px] text-[#6F963F]">
                      READY TO CALCULATE?
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#101620]/75">
                      Your solar plan will be calculated from the information
                      above.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCalculate}
                    disabled={!isValid}
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#8DB65A] px-7 py-4 text-base font-bold text-[#020912] transition-all duration-300 hover:bg-[#9FC96A] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Calculate My Solar Plan{" "}
                    <span className="flex size-8 items-center justify-center rounded-full bg-[#F7F8F4]">
                      <ArrowRight
                        size={16}
                        strokeWidth={3}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* STEP 02 - RESULT */}
      {step === 2 && (
        <section id="solar-result" className="px-6 pb-24 md:px-10">
          <div className="mx-auto max-w-[1100px]">
            <div className="rounded-[28px] border border-[#101620]/15 bg-white p-7 md:p-10">
              <p className="text-xs font-bold tracking-[2px] text-[#6F963F]">
                STEP 02 — PLANNING ESTIMATE
              </p>
              <h2 className="mt-4 max-w-[800px] font-serif text-4xl leading-tight md:text-6xl">
                Your Solar Plan Is Ready.
              </h2>
              <p className="mt-5 max-w-[680px] text-base leading-7 text-[#101620]/80">
                Based on your energy usage, peak load, system type and backup
                requirements, here is your recommended starting configuration.
              </p>

              {/* PV */}
              <div className="mt-10 rounded-[26px] bg-[#071225] p-7 text-[#F7F8F4] md:p-10">
                <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-bold tracking-[2px] text-[#8DB65A]">
                      RECOMMENDED SOLAR PV
                    </p>
                    <div className="mt-3 flex items-end gap-3">
                      <p className="font-serif text-6xl leading-none tracking-[-2px] md:text-7xl">
                        {formatNumber(actualPv)}
                      </p>
                      <p className="mb-1 text-xl font-medium text-white/70">
                        kWp
                      </p>
                    </div>
                  </div>
                  <div className="rounded-full border border-white/20 bg-white/10 px-5 py-3">
                    <p className="text-xs font-bold tracking-[1.5px] text-white/70">
                      PANEL ARRAY
                    </p>
                    <p className="mt-1 font-bold">
                      {panelCount} × {panelWatts}W
                    </p>
                  </div>
                </div>
              </div>

              {/* LOAD + INVERTER */}
              <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                <div className="flex-1 rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-6">
                  <p className="text-xs font-bold tracking-[1.5px] text-[#6F963F]">
                    PEAK LOAD
                  </p>
                  <p className="mt-2 font-serif text-3xl font-bold">
                    {formatNumber(peakLoad)}
                    <span className="ml-2 font-sans text-sm text-[#6F963F]">
                      kW
                    </span>
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#101620]/75">
                    Simultaneous loads marked as peak.
                  </p>
                </div>
                <div className="flex-1 rounded-2xl border-2 border-[#8DB65A]/40 bg-[#8DB65A]/15 p-6">
                  <p className="text-xs font-bold tracking-[1.5px] text-[#6F963F]">
                    INVERTER
                  </p>
                  <p className="mt-2 font-serif text-3xl font-bold">
                    {inverterSize}
                    <span className="ml-2 font-sans text-sm text-[#6F963F]">
                      kW
                    </span>
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#101620]/75">
                    {inverterType}
                  </p>
                </div>
              </div>

              {/* BATTERY */}
              <div className="mt-4 rounded-2xl border-2 border-[#101620]/10 bg-white p-6">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <span className="flex size-12 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#6F963F]">
                      <Battery size={20} />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-[1.5px] text-[#6F963F]">
                        BATTERY
                      </p>
                      <p className="mt-1 font-serif text-3xl font-bold">
                        {batterySize > 0
                          ? `${formatNumber(batterySize)} kWh`
                          : "No Battery"}
                      </p>
                    </div>
                  </div>
                  {batterySize > 0 && (
                    <div className="text-left sm:text-right">
                      <p className="font-bold">{batteryInfo.name}</p>
                      <p className="mt-1 text-sm font-medium text-[#101620]/75">
                        {batteryUnits} × {batteryInfo.configuration}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#6F963F]">
                        {systemType === "Off-Grid"
                          ? `${offGridAutonomyDays} day autonomy assumption`
                          : `Requested backup duration: ${backupHours} hours`}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* WHY THIS CONFIGURATION */}
              <div className="mt-10 border-t border-[#101620]/15 pt-9">
                <p className="text-xs font-bold tracking-[2px] text-[#6F963F]">
                  WHY THIS CONFIGURATION?
                </p>
                <div className="mt-6 flex flex-col gap-4">
                  <div className="flex gap-4">
                    <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#6F963F]">
                      <Check size={15} strokeWidth={3} />
                    </span>
                    <p className="text-sm font-medium leading-7 text-[#101620]/85">
                      Solar PV is estimated from your daily energy requirement
                      using 5 peak-sun hours and a 75% planning performance
                      ratio.
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#6F963F]">
                      <Check size={15} strokeWidth={3} />
                    </span>
                    <p className="text-sm font-medium leading-7 text-[#101620]/85">
                      The inverter estimate considers your simultaneous peak
                      load and planned PV array. Starting surge and
                      inverter-specific limits still need professional
                      verification.
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#6F963F]">
                      <Check size={15} strokeWidth={3} />
                    </span>
                    <p className="text-sm font-medium leading-7 text-[#101620]/85">
                      {systemType === "On-Grid"
                        ? "This on-grid configuration does not include battery backup. Solar PV is estimated from daily energy use, while final inverter sizing and grid compatibility require professional verification."
                        : systemType === "Off-Grid"
                          ? `Off-grid battery capacity is estimated from your full daily energy use, with ${offGridAutonomyDays} day of autonomy, adjusted for battery usable capacity and efficiency. This is a simplified planning assumption.`
                          : backupMode === "No"
                            ? "No battery backup is selected for this hybrid configuration. Battery capacity is therefore set to zero."
                            : "Hybrid battery capacity is estimated from your selected backup loads and requested backup duration, adjusted for battery usable capacity and efficiency."}
                    </p>
                  </div>
                </div>
              </div>

              {/* COST */}
              <div className="mt-10 border-t border-[#101620]/15 pt-9">
                <p className="text-xs font-bold tracking-[2px] text-[#6F963F]">
                  ESTIMATED SYSTEM COST
                </p>
                <h3 className="mt-3 font-serif text-3xl md:text-4xl">
                  Estimated Planning Range
                </h3>
                <p className="mt-3 max-w-[700px] text-sm font-medium leading-6 text-[#101620]/75">
                  This is an illustrative planning estimate using the rates
                  defined in this planner, not a live supplier quotation. It
                  includes panels, inverter, selected battery and an
                  installation allowance; unpriced balance-of-system items may
                  increase the final installed cost.
                </p>
                <div className="mt-7 flex flex-col gap-3">
                  <div className="flex items-center justify-between border-b border-[#101620]/15 py-4">
                    <span className="text-sm font-medium text-[#101620]/80">
                      Solar panels
                    </span>
                    <span className="font-bold">
                      PKR {Math.round(panelCost).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#101620]/15 py-4">
                    <span className="text-sm font-medium text-[#101620]/80">
                      {inverterType}
                    </span>
                    <span className="font-bold">
                      {inverterPrice === null
                        ? "Price unavailable"
                        : `PKR ${Math.round(inverterPrice).toLocaleString()}`}
                    </span>
                  </div>
                  {batterySize > 0 && (
                    <div className="flex items-center justify-between border-b border-[#101620]/15 py-4">
                      <span className="text-sm font-medium text-[#101620]/80">
                        {batteryInfo.name} battery
                      </span>
                      <span className="font-bold">
                        PKR {Math.round(batteryCost).toLocaleString()}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between border-b border-[#101620]/15 py-4">
                    <span className="text-sm font-medium text-[#101620]/80">
                      Installation allowance (estimate)
                    </span>
                    <span className="font-bold">
                      PKR {Math.round(installationCost).toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-3 rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-bold tracking-[1.5px] text-[#6F963F]">
                          CONFIGURATION COST
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#101620]/75">
                          Calculated component total
                        </p>
                      </div>
                      <p className="font-serif text-3xl font-bold">
                        {totalCost === null
                          ? "Price unavailable"
                          : `PKR ${Math.round(totalCost).toLocaleString()}`}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-2xl border-2 border-[#8DB65A]/40 bg-[#8DB65A]/15 p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-bold tracking-[1.5px] text-[#6F963F]">
                          ESTIMATED PLANNING RANGE
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#101620]/75">
                          Estimated component range before unpriced BOS/site
                          costs
                        </p>
                      </div>
                      <p className="font-serif text-3xl font-bold">
                        {minimumCost === null || maximumCost === null
                          ? "Price unavailable"
                          : `PKR ${minimumCost.toLocaleString()} – ${maximumCost.toLocaleString()}`}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 rounded-2xl border border-[#101620]/10 bg-white p-5">
                  <p className="text-xs font-bold tracking-[1.5px] text-[#6F963F]">
                    PRICING BASIS
                  </p>
                  <p className="mt-2 text-sm font-medium leading-6 text-[#101620]/75">
                    The values in the PRICING and BATTERIES constants are
                    indicative planning assumptions in PKR, not live or
                    independently verified supplier quotations. The subtotal
                    includes panels, inverter, selected battery and an
                    installation allowance only. Mounting structure, wiring,
                    DC/AC protection, earthing, transport, civil work, taxes and
                    other balance-of-system items may be excluded and can
                    increase the installed price. Confirm dated local quotes and
                    final equipment compatibility with a qualified installer.
                  </p>
                </div>
              </div>

              {/* CAPACITY OPTIONS */}
              <div className="mt-12 border-t border-[#101620]/15 pt-9">
                <p className="text-xs font-bold tracking-[2px] text-[#6F963F]">
                  CAPACITY OPTIONS
                </p>
                <h3 className="mt-3 font-serif text-3xl md:text-4xl">
                  Compare System Capacities.
                </h3>
                <p className="mt-3 max-w-[700px] text-sm font-medium leading-6 text-[#101620]/75">
                  {systemType === "Off-Grid"
                    ? "These options compare smaller and larger PV arrays while retaining the one-day battery autonomy estimate. Final inverter, battery and PV compatibility requires an installer assessment."
                    : "These options compare smaller and larger PV arrays, recalculating the inverter estimate for each option while retaining the battery estimate based on your selected backup requirements. Final equipment compatibility requires an installer assessment."}
                </p>
                <div className="mt-7 flex flex-col gap-4 md:flex-row">
                  {capacityOptions.map((option) => {
                    const recommended = option.label === "Recommended";
                    return (
                      <div
                        key={option.label}
                        className={`flex-1 rounded-2xl border-2 p-6 ${recommended ? "border-[#8DB65A] bg-[#8DB65A]/15" : "border-[#101620]/15 bg-[#F7F8F4]"}`}
                      >
                        {recommended && (
                          <p className="text-xs font-bold tracking-[1.5px] text-[#6F963F]">
                            RECOMMENDED
                          </p>
                        )}
                        <p
                          className={`font-serif text-3xl font-bold ${recommended ? "mt-2" : ""}`}
                        >
                          {option.label}
                        </p>
                        <div className="mt-6 flex flex-col gap-3">
                          <div className="flex items-center justify-between border-b border-[#101620]/15 pb-3">
                            <span className="text-sm text-[#101620]/80">
                              Solar PV
                            </span>
                            <span className="text-sm font-bold">
                              {formatNumber(option.pv)} kWp
                            </span>
                          </div>
                          <div className="flex items-center justify-between border-b border-[#101620]/15 pb-3">
                            <span className="text-sm text-[#101620]/80">
                              Panels
                            </span>
                            <span className="text-sm font-bold">
                              {option.panels} × {panelWatts}W
                            </span>
                          </div>
                          <div className="flex items-center justify-between border-b border-[#101620]/15 pb-3">
                            <span className="text-sm text-[#101620]/80">
                              Inverter
                            </span>
                            <span className="text-sm font-bold">
                              {option.inverter} kW
                            </span>
                          </div>
                          <div className="flex items-center justify-between border-b border-[#101620]/15 pb-3">
                            <span className="text-sm text-[#101620]/80">
                              Battery
                            </span>
                            <span className="text-right text-sm font-bold">
                              {option.battery > 0
                                ? `${formatNumber(option.battery)} kWh`
                                : "None"}
                            </span>
                          </div>
                          <div className="pt-1">
                            <p className="text-xs font-bold tracking-[1.3px] text-[#6F963F]">
                              ESTIMATED SUBTOTAL
                            </p>
                            <p className="mt-1 text-base font-bold text-[#6F963F]">
                              {option.cost === null
                                ? "Price unavailable"
                                : `PKR ${Math.round(option.cost).toLocaleString()}`}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SUMMARY */}
              <div className="mt-12 border-t border-[#101620]/15 pt-9">
                <p className="text-xs font-bold tracking-[2px] text-[#6F963F]">
                  YOUR PLAN SUMMARY
                </p>
                <div className="mt-6 flex flex-col">
                  {[
                    ["System Type", systemType],
                    [
                      "Daily Energy Requirement",
                      `${formatNumber(dailyEnergy)} kWh`,
                    ],
                    ["Solar PV", `${formatNumber(actualPv)} kWp`],
                    ["Panels", `${panelCount} × ${panelWatts}W`],
                    ["Inverter", `${inverterSize} kW ${inverterType}`],
                    ["Peak Load", `${formatNumber(peakLoad)} kW`],
                    [
                      "Battery",
                      batterySize > 0
                        ? `${formatNumber(batterySize)} kWh ${batteryInfo.name}`
                        : systemType === "On-Grid" || backupMode === "No"
                          ? "No Battery"
                          : "Battery sizing unavailable",
                    ],
                    ...(batterySize > 0
                      ? [
                          [
                            "Battery Configuration",
                            `${batteryUnits} × ${batteryInfo.configuration}`,
                          ],
                        ]
                      : []),
                    [
                      "Estimated Component Subtotal",
                      totalCost === null
                        ? "Price unavailable"
                        : `PKR ${Math.round(totalCost).toLocaleString()}`,
                    ],
                  ].map(([label, value], index, array) => (
                    <div
                      key={label}
                      className={`flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between ${index < array.length - 1 ? "border-b border-[#101620]/15" : ""}`}
                    >
                      <span className="text-sm font-medium text-[#101620]/80">
                        {label}
                      </span>
                      <span className="text-base font-bold">{value}</span>
                    </div>
                  ))}
                  <div className="flex flex-col gap-1 border-t border-[#101620]/15 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-sm font-medium text-[#101620]/80">
                      Estimated Component Range (before unpriced BOS/site costs)
                    </span>
                    <span className="text-base font-bold text-[#6F963F]">
                      {minimumCost === null || maximumCost === null
                        ? "Price unavailable"
                        : `PKR ${minimumCost.toLocaleString()} – ${maximumCost.toLocaleString()}`}
                    </span>
                  </div>
                </div>
              </div>

              {/* DISCLAIMER */}
              <div className="mt-8 rounded-2xl border-2 border-[#8DB65A]/40 bg-[#8DB65A]/10 p-5">
                <p className="text-xs font-bold tracking-[1.5px] text-[#6F963F]">
                  IMPORTANT PLANNING NOTE
                </p>
                <p className="mt-2 text-sm font-medium leading-6 text-[#101620]/80">
                  This planner provides an initial sizing and component-cost
                  estimate using simplified assumptions. For off-grid systems,
                  battery sizing assumes one day of autonomy and uses the full
                  estimated daily energy requirement; actual autonomy and
                  battery needs may differ. It does not model appliance starting
                  surges, hourly solar production, roof shading, wiring losses
                  in detail, grid rules or inverter-specific limits. Final solar
                  production, equipment selection, structural design, electrical
                  protection, battery configuration, balance-of-system items and
                  pricing must be verified for the actual property by a
                  qualified installer before a quotation or installation
                  proposal.
                </p>
              </div>

              {/* ACTIONS */}
              <div className="mt-10 flex flex-col gap-4 border-t border-[#101620]/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={editPlan}
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#101620]/20 bg-[#F7F8F4] px-6 py-4 text-base font-bold transition-all duration-300 hover:border-[#8DB65A] hover:bg-[#8DB65A]/10"
                  >
                    <ArrowLeft size={18} strokeWidth={3} /> Edit Plan
                  </button>
                  <button
                    type="button"
                    onClick={startOver}
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#101620]/20 bg-white px-6 py-4 text-base font-bold transition-all duration-300 hover:border-[#8DB65A] hover:bg-[#F7F8F4]"
                  >
                    Start Over
                  </button>
                </div>
                <Link
                  to="/contact"
                  state={{ solarPlan: readSavedSolarPlan() }}
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#8DB65A] px-8 py-4 text-base font-bold text-[#020912] transition-all duration-300 hover:bg-[#9FC96A]"
                >
                  Talk to Smart Solar
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#F7F8F4]">
                    <ArrowRight
                      size={16}
                      strokeWidth={3}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
      <Footer />
    </main>
  );
}

export default SolarPl;
