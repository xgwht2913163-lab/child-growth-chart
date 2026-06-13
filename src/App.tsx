/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import {
  Baby,
  Plus,
  Calendar,
  Activity,
  Trash2,
  TrendingUp,
  Scale,
  Ruler,
  Info,
  Heart,
  ChevronRight,
  Sparkles,
  RefreshCw,
  Database,
  CheckCircle,
  FileText,
  Printer
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";
import { motion, AnimatePresence } from "motion/react";

import { ChildProfile, Measurement } from "./types";
import {
  BOY_STANDARDS,
  GIRL_STANDARDS,
  getStandardForAge,
  evaluateValue,
  evaluateBmi,
  formatAgeInChinese
} from "./data/growthStandards";
import { getGeneralAdviceByAge, getTargetedAdvice } from "./data/advice";

// Key standard local storage identifiers
const STORAGE_PROFILES_KEY = "CHILD_GROWTH_PROFILES_NEW";
const STORAGE_MEASURE_KEY = "CHILD_GROWTH_MEASURE_NEW";

// Seed/mock data to make app instantly interactive and fully operational
const DEFAULT_PROFILES: ChildProfile[] = [
  {
    id: "child-dudu",
    name: "嘟嘟",
    gender: "boy",
    birthDate: "2024-04-15",
    notes: "活泼可爱，喜爱户外运动，吃饭胃口棒。"
  },
  {
    id: "child-mengmeng",
    name: "萌萌",
    gender: "girl",
    birthDate: "2022-08-10",
    notes: "喜欢画画和跳舞，稍微有点挑食。"
  }
];

const DEFAULT_MEASUREMENTS: Measurement[] = [
  // 嘟嘟 (Boy, Birthday 2024-04-15) - currently ~2.2 years / 26 months in June 2026
  {
    id: "m-b1",
    childId: "child-dudu",
    date: "2024-04-15",
    ageInMonths: 0,
    height: 50.2,
    weight: 3.4,
    bmi: Number((3.4 / (0.502 * 0.502)).toFixed(2))
  },
  {
    id: "m-b2",
    childId: "child-dudu",
    date: "2024-10-15",
    ageInMonths: 6.01,
    height: 67.8,
    weight: 8.0,
    bmi: Number((8.0 / (0.678 * 0.678)).toFixed(2))
  },
  {
    id: "m-b3",
    childId: "child-dudu",
    date: "2025-04-15",
    ageInMonths: 12.02,
    height: 76.1,
    weight: 9.7,
    bmi: Number((9.7 / (0.761 * 0.761)).toFixed(2))
  },
  {
    id: "m-b4",
    childId: "child-dudu",
    date: "2025-10-15",
    ageInMonths: 18.04,
    height: 82.5,
    weight: 11.2,
    bmi: Number((11.2 / (0.825 * 0.825)).toFixed(2))
  },
  {
    id: "m-b5",
    childId: "child-dudu",
    date: "2026-04-15",
    ageInMonths: 24.05,
    height: 87.8,
    weight: 12.3,
    bmi: Number((12.3 / (0.878 * 0.878)).toFixed(2)),
    notes: "两周岁体检"
  },

  // 萌萌 (Girl, Birthday 2022-08-10) - currently ~3.8 years / 46 months in June 2026
  {
    id: "m-g1",
    childId: "child-mengmeng",
    date: "2022-08-10",
    ageInMonths: 0,
    height: 49.3,
    weight: 3.1,
    bmi: Number((3.1 / (0.493 * 0.493)).toFixed(2))
  },
  {
    id: "m-g2",
    childId: "child-mengmeng",
    date: "2023-08-10",
    ageInMonths: 12.02,
    height: 74.5,
    weight: 9.1,
    bmi: Number((9.1 / (0.745 * 0.745)).toFixed(2))
  },
  {
    id: "m-g3",
    childId: "child-mengmeng",
    date: "2024-08-10",
    ageInMonths: 24.05,
    height: 86.4,
    weight: 11.6,
    bmi: Number((11.6 / (0.864 * 0.864)).toFixed(2)),
    notes: "体格均匀，表现很好"
  },
  {
    id: "m-g4",
    childId: "child-mengmeng",
    date: "2025-08-10",
    ageInMonths: 36.07,
    height: 95.5,
    weight: 14.1,
    bmi: Number((14.1 / (0.955 * 0.955)).toFixed(2)),
    notes: "三岁入园体检，身高居中偏上"
  },
  {
    id: "m-g5",
    childId: "child-mengmeng",
    date: "2026-05-15",
    ageInMonths: 45.31,
    height: 101.9,
    weight: 15.6,
    bmi: Number((15.6 / (1.019 * 1.019)).toFixed(2)),
    notes: "成长顺利"
  }
];

export default function App() {
  // Profiles state
  const [profiles, setProfiles] = useState<ChildProfile[]>(() => {
    const saved = localStorage.getItem(STORAGE_PROFILES_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_PROFILES;
  });

  // Selected active profile
  const [activeChildId, setActiveChildId] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_PROFILES_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.length > 0) return parsed[0].id;
    }
    return "child-dudu";
  });

  // Measurements state
  const [measurements, setMeasurements] = useState<Measurement[]>(() => {
    const saved = localStorage.getItem(STORAGE_MEASURE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_MEASUREMENTS;
  });

  // Form states - Add Child
  const [newChildName, setNewChildName] = useState("");
  const [newChildGender, setNewChildGender] = useState<"boy" | "girl">("boy");
  const [newChildDob, setNewChildDob] = useState("");
  const [newChildNotes, setNewChildNotes] = useState("");
  const [isAddingChild, setIsAddingChild] = useState(false);

  // Form states - Add Measurement
  const [measureDate, setMeasureDate] = useState(() => {
    // Default to current date context
    return "2026-06-13";
  });
  const [measureHeight, setMeasureHeight] = useState("");
  const [measureWeight, setMeasureWeight] = useState("");
  const [measureNotes, setMeasureNotes] = useState("");
  const [measureError, setMeasureError] = useState("");

  // Chart configuration state
  const [chartMetric, setChartMetric] = useState<"height" | "weight" | "bmi">("height");
  const [chartAgeRange, setChartAgeRange] = useState<"0-3" | "0-6" | "0-18">("0-6");

  // Prediction configuration state: 'default' (智能融合), 'channel' (等百分位信道), 'linear' (历史速度拟合)
  const [predictionModel, setPredictionModel] = useState<"default" | "channel" | "linear">("default");

  // Save states to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem(STORAGE_MEASURE_KEY, JSON.stringify(measurements));
  }, [measurements]);

  // Active child derived
  const activeChild = useMemo(() => {
    const child = profiles.find((p) => p.id === activeChildId);
    if (!child && profiles.length > 0) {
      return profiles[0];
    }
    return child || null;
  }, [profiles, activeChildId]);

  // Make sure active child's ID matches if states are initialized strangely
  useEffect(() => {
    if (activeChild && activeChild.id !== activeChildId) {
      setActiveChildId(activeChild.id);
    }
  }, [activeChild, activeChildId]);

  // Derived theme properties based on active child gender
  const uiTheme = useMemo(() => {
    const isGirl = activeChild?.gender === "girl";
    return {
      accent: isGirl ? "pink" : "teal",
      genderLabel: isGirl ? "女孩" : "男孩",
      genderColorClass: isGirl ? "text-rose-500 fill-rose-500" : "text-sky-500 fill-sky-500",
      primaryText: isGirl ? "text-rose-600" : "text-teal-600",
      primaryBg: isGirl ? "bg-rose-500" : "bg-teal-600",
      primaryBorder: isGirl ? "border-rose-300" : "border-teal-300",
      primaryBorderFocus: isGirl ? "focus:border-rose-500 focus:ring-rose-200" : "focus:border-teal-500 focus:ring-teal-200",
      primaryHover: isGirl ? "hover:bg-rose-600" : "hover:bg-teal-700",
      primaryLightBg: isGirl ? "bg-rose-50" : "bg-teal-50",
      pillBg: isGirl ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-cyan-50 border-cyan-200 text-cyan-700",
      bgGradient: isGirl ? "from-rose-50 to-pink-100/50" : "from-teal-50 to-sky-100/50",
      heroGradient: isGirl ? "from-pink-500 to-rose-600" : "from-teal-500 to-cyan-600",
      childColor: isGirl ? "#ec4899" : "#0d9488",
    };
  }, [activeChild]);

  // Measurements filtered and sorted chronological for the selected child
  const activeChildMeasurements = useMemo(() => {
    if (!activeChild) return [];
    return measurements
      .filter((m) => m.childId === activeChild.id)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [measurements, activeChild]);

  // Latest measurement
  const latestMeasurement = useMemo(() => {
    if (activeChildMeasurements.length === 0) return null;
    return activeChildMeasurements[activeChildMeasurements.length - 1];
  }, [activeChildMeasurements]);

  // Second to latest measurement (for velocity calculation)
  const previousMeasurement = useMemo(() => {
    if (activeChildMeasurements.length < 2) return null;
    return activeChildMeasurements[activeChildMeasurements.length - 2];
  }, [activeChildMeasurements]);

  // Reset or seed original demo data if requested
  const handleRestorePresets = () => {
    if (window.confirm("确定要恢复默认预设演示数据吗？这将覆盖您本地修改的内容。")) {
      setProfiles(DEFAULT_PROFILES);
      setMeasurements(DEFAULT_MEASUREMENTS);
      setActiveChildId("child-dudu");
      alert("演示数据恢复成功！您可以自由新增和修改。");
    }
  };

  // Add child click
  const handleAddChildSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChildName.trim() || !newChildDob) {
      alert("请完整填写姓名及出生日期。");
      return;
    }

    // Verify birthDate is valid
    const birthDateObj = new Date(newChildDob);
    if (isNaN(birthDateObj.getTime())) {
      alert("请输入有效的出生日期。");
      return;
    }

    const newChild: ChildProfile = {
      id: `child-${Date.now()}`,
      name: newChildName.trim(),
      gender: newChildGender,
      birthDate: newChildDob,
      notes: newChildNotes.trim() || undefined
    };

    setProfiles((prev) => [...prev, newChild]);
    setActiveChildId(newChild.id);
    
    // Reset inputs
    setNewChildName("");
    setNewChildGender("boy");
    setNewChildDob("");
    setNewChildNotes("");
    setIsAddingChild(false);
  };

  // Delete child profile
  const handleDeleteChild = (id: string, name: string) => {
    if (window.confirm(`确认要删除孩子“${name}”的所有数据吗？此操作不可撤销，且会同时删除该孩子的所有测量记录。`)) {
      setProfiles((prev) => prev.filter((p) => p.id !== id));
      setMeasurements((prev) => prev.filter((m) => m.childId !== id));
      if (activeChildId === id) {
        // Shift active kid
        const remaining = profiles.filter((p) => p.id !== id);
        if (remaining.length > 0) {
          setActiveChildId(remaining[0].id);
        } else {
          setActiveChildId("");
        }
      }
    }
  };

  // Add measurement click
  const handleAddMeasurementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMeasureError("");

    if (!activeChild) {
      setMeasureError("请先选择或创建一个儿童档案。");
      return;
    }

    const heightVal = parseFloat(measureHeight);
    const weightVal = parseFloat(measureWeight);

    if (isNaN(heightVal) || heightVal <= 20 || heightVal > 250) {
      setMeasureError("请输入合理的身高数值 (20cm - 250cm)。");
      return;
    }

    if (isNaN(weightVal) || weightVal <= 0.5 || weightVal > 200) {
      setMeasureError("请输入合理的体重数值 (0.5kg - 200kg)。");
      return;
    }

    if (!measureDate) {
      setMeasureError("请选择测量日期。");
      return;
    }

    const birthTime = new Date(activeChild.birthDate).getTime();
    const measureTime = new Date(measureDate).getTime();

    if (measureTime < birthTime) {
      setMeasureError(`测量日期 (${measureDate}) 不能早于孩子的生日 (${activeChild.birthDate})。`);
      return;
    }

    // Limit future measurements marginally
    const maxFutureLimit = new Date("2028-12-31").getTime();
    if (measureTime > maxFutureLimit) {
      setMeasureError("测量日期不宜设置在遥远的未来。");
      return;
    }

    // Calculate exact age in months at time of measurement
    const diffMs = measureTime - birthTime;
    const computedAgeInMonths = diffMs / (1000 * 60 * 60 * 24 * 30.4375);

    if (computedAgeInMonths > 218) {
      setMeasureError("抱歉，本系统标准成长曲线主要覆盖0-18周岁(216个月)以内的科学评价区间。已经超龄。");
      return;
    }

    // Calculate BMI
    const heightInMeters = heightVal / 100;
    const bmiVal = Number((weightVal / (heightInMeters * heightInMeters)).toFixed(2));

    const newMeasure: Measurement = {
      id: `m-${Date.now()}`,
      childId: activeChild.id,
      date: measureDate,
      height: heightVal,
      weight: weightVal,
      bmi: bmiVal,
      ageInMonths: computedAgeInMonths,
      notes: measureNotes.trim() || undefined
    };

    setMeasurements((prev) => [...prev, newMeasure]);
    setMeasureHeight("");
    setMeasureWeight("");
    setMeasureNotes("");
    setMeasureError("");
  };

  // Delete individual measurement record
  const handleDeleteMeasurement = (id: string, date: string) => {
    if (window.confirm(`确认删除该测量记录吗？（日期：${date}）`)) {
      setMeasurements((prev) => prev.filter((m) => m.id !== id));
    }
  };

  // Automated smart select for chart age limit based on active child's latest age
  useEffect(() => {
    if (latestMeasurement) {
      const age = latestMeasurement.ageInMonths;
      if (age <= 36) {
        setChartAgeRange("0-3");
      } else if (age <= 72) {
        setChartAgeRange("0-6");
      } else {
        setChartAgeRange("0-18");
      }
    }
  }, [activeChildId]); // Trigger once when active child switches

  // Growth prediction calculations for future 3 and 6 months
  const predictionResults = useMemo(() => {
    if (!activeChild || !latestMeasurement) return null;

    const m0 = latestMeasurement.ageInMonths;
    const gender = activeChild.gender;
    const h0 = latestMeasurement.height;
    const w0 = latestMeasurement.weight;

    const stdNow = getStandardForAge(gender, m0);
    const p50HNow = stdNow.height.p50;
    const p50WNow = stdNow.weight.p50;

    // Model 1: Channel ratio relative to WHO P50 (等百分位通道模型)
    const ratioH = h0 / p50HNow;
    const ratioW = w0 / p50WNow;

    const m3 = m0 + 3;
    const m6 = m0 + 6;

    const stdM3 = getStandardForAge(gender, m3);
    const stdM6 = getStandardForAge(gender, m6);

    // 1. Channel Model values
    const h3Channel = Number((stdM3.height.p50 * ratioH).toFixed(1));
    const h6Channel = Number((stdM6.height.p50 * ratioH).toFixed(1));
    const w3Channel = Number((stdM3.weight.p50 * ratioW).toFixed(2));
    const w6Channel = Number((stdM6.weight.p50 * ratioW).toFixed(2));

    // 2. Linear Regression Model values (if >= 2 points available)
    let h3Linear = h3Channel;
    let h6Linear = h6Channel;
    let w3Linear = w3Channel;
    let w6Linear = w6Channel;
    let hasLinearHistory = false;
    let slopeH = 0;
    let slopeW = 0;

    if (activeChildMeasurements.length >= 2) {
      hasLinearHistory = true;
      const pts = activeChildMeasurements;
      const n = pts.length;

      if (n === 2) {
        const p1 = pts[0];
        const p2 = pts[1];
        const dx = p2.ageInMonths - p1.ageInMonths;
        if (dx > 0.1) {
          slopeH = (p2.height - p1.height) / dx;
          slopeW = (p2.weight - p1.weight) / dx;
        }
      } else {
        // Linear regression formula
        let sumX = 0, sumYh = 0, sumYw = 0;
        let sumXX = 0, sumXYh = 0, sumXYw = 0;
        for (let i = 0; i < n; i++) {
          const x = pts[i].ageInMonths;
          const yh = pts[i].height;
          const yw = pts[i].weight;
          sumX += x;
          sumYh += yh;
          sumYw += yw;
          sumXX += x * x;
          sumXYh += x * yh;
          sumXYw += x * yw;
        }
        const denominator = (n * sumXX - sumX * sumX);
        if (Math.abs(denominator) > 0.1) {
          slopeH = (n * sumXYh - sumX * sumYh) / denominator;
          slopeW = (n * sumXYw - sumX * sumYw) / denominator;
        } else {
          const pFirst = pts[0];
          const pLast = pts[n - 1];
          const dxSub = pLast.ageInMonths - pFirst.ageInMonths;
          if (dxSub > 0.1) {
            slopeH = (pLast.height - pFirst.height) / dxSub;
            slopeW = (pLast.weight - pFirst.weight) / dxSub;
          }
        }
      }

      // Normal reference monthly velocity at this age
      const refVelH = (stdM6.height.p50 - p50HNow) / 6;
      const refVelW = (stdM6.weight.p50 - p50WNow) / 6;

      // Capping slope to avoid extreme outliers (e.g. data noise)
      const minHVelocity = 0;
      const maxHVelocity = Math.max(1.8, refVelH * 2.5);
      const cappedSlopeH = Math.max(minHVelocity, Math.min(slopeH, maxHVelocity));

      const minWVelocity = -0.05;
      const maxWVelocity = Math.max(1.2, refVelW * 2.5);
      const cappedSlopeW = Math.max(minWVelocity, Math.min(slopeW, maxWVelocity));

      h3Linear = Number((h0 + cappedSlopeH * 3).toFixed(1));
      h6Linear = Number((h0 + cappedSlopeH * 6).toFixed(1));
      w3Linear = Number((w0 + cappedSlopeW * 3).toFixed(2));
      w6Linear = Number((w0 + cappedSlopeW * 6).toFixed(2));

      // Prevent regression line from going below latest values
      if (h3Linear < h0) h3Linear = h0;
      if (h6Linear < h3Linear) h6Linear = h3Linear + 0.5;
    }

    // 3. Blended projection value
    let h3Default = h3Channel;
    let h6Default = h6Channel;
    let w3Default = w3Channel;
    let w6Default = w6Channel;

    if (hasLinearHistory) {
      const blendFactor = activeChildMeasurements.length >= 3 ? 0.6 : 0.4;
      h3Default = Number((blendFactor * h3Linear + (1 - blendFactor) * h3Channel).toFixed(1));
      h6Default = Number((blendFactor * h6Linear + (1 - blendFactor) * h6Channel).toFixed(1));
      w3Default = Number((blendFactor * w3Linear + (1 - blendFactor) * w3Channel).toFixed(2));
      w6Default = Number((blendFactor * w6Linear + (1 - blendFactor) * w6Channel).toFixed(2));
    }

    // Resolve predictions based on active model selection
    let predH3 = h3Default;
    let predH6 = h6Default;
    let predW3 = w3Default;
    let predW6 = w6Default;

    if (predictionModel === "channel") {
      predH3 = h3Channel;
      predH6 = h6Channel;
      predW3 = w3Channel;
      predW6 = w6Channel;
    } else if (predictionModel === "linear") {
      predH3 = h3Linear;
      predH6 = h6Linear;
      predW3 = w3Linear;
      predW6 = w6Linear;
    }

    const bmi3 = Number((predW3 / ((predH3 / 100) * (predH3 / 100))).toFixed(2));
    const bmi6 = Number((predW6 / ((predH6 / 100) * (predH6 / 100))).toFixed(2));

    // Evaluations
    const evalH3 = evaluateValue(predH3, stdM3.height);
    const evalH6 = evaluateValue(predH6, stdM6.height);
    const evalW3 = evaluateValue(predW3, stdM3.weight);
    const evalW6 = evaluateValue(predW6, stdM6.weight);
    const evalBmi3 = evaluateBmi(bmi3, stdM3.bmi);
    const evalBmi6 = evaluateBmi(bmi6, stdM6.bmi);

    return {
      m0,
      m3,
      m6,
      h0,
      w0,
      hasLinearHistory,
      formattedAge3: formatAgeInChinese(m3),
      formattedAge6: formatAgeInChinese(m6),
      h3: predH3,
      h6: predH6,
      w3: predW3,
      w6: predW6,
      bmi3,
      bmi6,
      evalH3,
      evalH6,
      evalW3,
      evalW6,
      evalBmi3,
      evalBmi6,
      channel: { h3: h3Channel, h6: h6Channel, w3: w3Channel, w6: w6Channel },
      linear: { h3: h3Linear, h6: h6Linear, w3: w3Linear, w6: w6Linear, slopeH, slopeW },
      blended: { h3: h3Default, h6: h6Default, w3: w3Default, w6: w6Default }
    };
  }, [activeChild, latestMeasurement, activeChildMeasurements, predictionModel]);

  // Prepare standard + child continuous dataset for Recharts rendering
  const chartData = useMemo(() => {
    if (!activeChild) return [];

    const standards = activeChild.gender === "boy" ? BOY_STANDARDS : GIRL_STANDARDS;

    // Filter standard steps within selected viewport age boundary
    let ageThreshold = 72; // default 0-6
    if (chartAgeRange === "0-3") ageThreshold = 36;
    else if (chartAgeRange === "0-18") ageThreshold = 216;

    // Map standard reference records
    const baseData = standards
      .filter((s) => s.month <= ageThreshold)
      .map((s) => {
        const stdKey =
          chartMetric === "height" ? s.height : chartMetric === "weight" ? s.weight : s.bmi;
        return {
          month: s.month,
          p3: stdKey.p3,
          p15: stdKey.p15,
          p50: stdKey.p50,
          p85: stdKey.p85,
          p97: stdKey.p97,
          childValue: undefined as number | undefined,
          predictedValue: undefined as number | undefined,
          isChildPoint: false,
          isPrediction: false,
          dateStr: ""
        };
      });

    // Map active child's points falling in this boundary
    const childPoints = activeChildMeasurements
      .filter((m) => m.ageInMonths <= ageThreshold)
      .map((m) => {
        const val = chartMetric === "height" ? m.height : chartMetric === "weight" ? m.weight : m.bmi;
        // Interpolate standard lines exactly at child's exact custom fractional age
        const interpolatedStd = getStandardForAge(activeChild.gender, m.ageInMonths);
        const stdKey =
          chartMetric === "height"
            ? interpolatedStd.height
            : chartMetric === "weight"
            ? interpolatedStd.weight
            : interpolatedStd.bmi;

        const isLastChildPoint = latestMeasurement && m.id === latestMeasurement.id;

        return {
          month: Number(m.ageInMonths.toFixed(2)),
          p3: stdKey.p3,
          p15: stdKey.p15,
          p50: stdKey.p50,
          p85: stdKey.p85,
          p97: stdKey.p97,
          childValue: val,
          // Let predictedValue connect exactly with the child's last actual recorded point
          predictedValue: isLastChildPoint ? val : undefined,
          isChildPoint: true,
          isPrediction: false,
          dateStr: m.date
        };
      });

    // Merge standard curves and child points
    const combined = [...baseData, ...childPoints];

    // Inject prediction trajectory points spanning into the future (+1..+6 months)
    if (predictionResults && latestMeasurement) {
      const m0 = latestMeasurement.ageInMonths;
      const { h3, h6, w3, w6 } = predictionResults;
      const h0 = latestMeasurement.height;
      const w0 = latestMeasurement.weight;

      // Add prediction steps monthly
      for (let i = 1; i <= 6; i++) {
        const monthDouble = Number((m0 + i).toFixed(2));
        
        // Only include if standard is defined for this future month
        const stdAtMonth = getStandardForAge(activeChild.gender, monthDouble);
        const stdKey =
          chartMetric === "height"
            ? stdAtMonth.height
            : chartMetric === "weight"
            ? stdAtMonth.weight
            : stdAtMonth.bmi;

        // Linear interpolation for smooth projected curved line segments
        const h_proj = i <= 3 ? h0 + (h3 - h0) * (i / 3) : h3 + (h6 - h3) * ((i - 3) / 3);
        const w_proj = i <= 3 ? w0 + (w3 - w0) * (i / 3) : w3 + (w6 - w3) * ((i - 3) / 3);
        const bmi_proj = Number((w_proj / ((h_proj / 100) * (h_proj / 100))).toFixed(2));

        const predVal =
          chartMetric === "height"
            ? Number(h_proj.toFixed(1))
            : chartMetric === "weight"
            ? Number(w_proj.toFixed(2))
            : bmi_proj;

        const originalDate = new Date(latestMeasurement.date);
        const futureDate = new Date(originalDate.getTime() + i * 30.4375 * 24 * 60 * 60 * 1000);
        const dateStr = `${futureDate.getFullYear()}-${String(futureDate.getMonth() + 1).padStart(2, '0')}-${String(futureDate.getDate()).padStart(2, '0')} (预测)`;

        combined.push({
          month: monthDouble,
          p3: stdKey.p3,
          p15: stdKey.p15,
          p50: stdKey.p50,
          p85: stdKey.p85,
          p97: stdKey.p97,
          childValue: undefined,
          predictedValue: predVal,
          isChildPoint: false,
          isPrediction: true,
          dateStr
        });
      }
    }

    combined.sort((a, b) => a.month - b.month);
    return combined;
  }, [activeChild, activeChildMeasurements, chartAgeRange, chartMetric, predictionResults, latestMeasurement]);

  // Compute evaluation status values for display
  const latestEvaluation = useMemo(() => {
    if (!activeChild || !latestMeasurement) return null;

    const stdAtAge = getStandardForAge(activeChild.gender, latestMeasurement.ageInMonths);
    const hEval = evaluateValue(latestMeasurement.height, stdAtAge.height);
    const wEval = evaluateValue(latestMeasurement.weight, stdAtAge.weight);
    const bEval = evaluateBmi(latestMeasurement.bmi, stdAtAge.bmi);

    return {
      ageInMonths: latestMeasurement.ageInMonths,
      formattedAge: formatAgeInChinese(latestMeasurement.ageInMonths),
      height: latestMeasurement.height,
      heightEval: hEval,
      weight: latestMeasurement.weight,
      weightEval: wEval,
      bmi: latestMeasurement.bmi,
      bmiEval: bEval
    };
  }, [activeChild, latestMeasurement]);

  // Growth Velocity (生长速度与年化增长率) Evaluation Logic
  const velocityEvaluation = useMemo(() => {
    if (!latestMeasurement || !previousMeasurement || !activeChild) return null;

    const tDelta = latestMeasurement.ageInMonths - previousMeasurement.ageInMonths;
    // Difference in milliseconds/days
    const d1 = new Date(previousMeasurement.date);
    const d2 = new Date(latestMeasurement.date);
    const intervalDays = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));

    if (intervalDays < 14) {
      return {
        isTooShort: true,
        days: intervalDays,
        text: `测距间隔近：前后两次录入间隔仅为 ${intervalDays} 天。为了获得准确、稳定的发育速度判断，医生通常建议至少间隔30天以上。`
      };
    }

    const heightDiff = latestMeasurement.height - previousMeasurement.height;
    const weightDiff = latestMeasurement.weight - previousMeasurement.weight;

    // Convert to target scales
    const monthsDiff = tDelta;
    const yearsDiff = intervalDays / 365.25;

    // Annualized growth rate
    const heightVeloctyCmPerYear = Number((heightDiff / yearsDiff).toFixed(1));
    const weightVelocityKgPerYear = Number((weightDiff / yearsDiff).toFixed(1));

    // Formulate descriptive feedback depending on age
    let heightHealthStatus = "正常";
    let speedVerdictText = "";

    const age = latestMeasurement.ageInMonths;

    if (age <= 12) {
      // Infant (Expected growth ~25cm first year)
      // Velocity mapped monthly
      const monthlyGain = heightDiff / monthsDiff;
      if (monthlyGain >= 1.5) {
        heightHealthStatus = "非常旺盛";
        speedVerdictText = `宝宝在襁褓婴儿阶段正以每月约 ${Number(monthlyGain.toFixed(1))} cm 的速度全速起跑，属于特别优等，营养保障充分。`;
      } else if (monthlyGain >= 1.0) {
        heightHealthStatus = "正常";
        speedVerdictText = `发育步调很强。月均增高 ${Number(monthlyGain.toFixed(1))} cm 契合世卫组织新生儿优质成长基准曲线。`;
      } else {
        heightHealthStatus = "偏慢";
        speedVerdictText = `月均增高 ${Number(monthlyGain.toFixed(1))} cm 相比标准有所回落。请排查断奶喂养频次，多进行抚触与晒太阳。`;
      }
    } else if (age <= 36) {
      // 1-3 Years old (expected is ~10-12 cm/year)
      if (heightVeloctyCmPerYear >= 9.0) {
        heightHealthStatus = "优秀";
        speedVerdictText = `两岁黄金期突飞猛进中！年化速度达 ${heightVeloctyCmPerYear} cm/年，远远高出生长基准，骨骼状态积极。`;
      } else if (heightVeloctyCmPerYear >= 7.0) {
        heightHealthStatus = "正常";
        speedVerdictText = `年化速率 ${heightVeloctyCmPerYear} cm/年，发育完全标准、饱满，继续保持规律日常饮食。`;
      } else {
        heightHealthStatus = "偏慢";
        speedVerdictText = `年化增长仅 ${heightVeloctyCmPerYear} cm/年，处于该年龄段底线。建议适当增加牛奶摄取，加大白天弹跳互动锻炼。`;
      }
    } else if (age <= 132) {
      // 3-11 Years old (expected is ~5-7 cm/year)
      if (heightVeloctyCmPerYear >= 6.0) {
        heightHealthStatus = "正常";
        speedVerdictText = `生长速度达 ${heightVeloctyCmPerYear} cm/年，身型推进节奏匀速、稳定，契合中国学龄前和学龄儿童健康体指。`;
      } else if (heightVeloctyCmPerYear >= 4.0) {
        heightHealthStatus = "可接受";
        speedVerdictText = `身高年增长率为 ${heightVeloctyCmPerYear} cm/年，处微弱勉强状态，建议密切跟踪，重视晚上9点半入睡。`;
      } else {
        heightHealthStatus = "缓慢";
        speedVerdictText = `年化长高低于 4 cm/年 （当前：${heightVeloctyCmPerYear} cm/年），有生长落后风险。建议咨询儿科测骨龄。`;
      }
    } else {
      // Puberty teenagers (11-18 years, expects growth 6-10cm)
      if (heightVeloctyCmPerYear >= 6.0) {
        heightHealthStatus = "正常 (爆发期)";
        speedVerdictText = `正经历惊人的青春期拔节抽高！年化拉伸速度达到 ${heightVeloctyCmPerYear} cm/年。`;
      } else {
        heightHealthStatus = "平稳";
        speedVerdictText = `年均增长速度为 ${heightVeloctyCmPerYear} cm/年，随着青春后期接近，生长板可能已接近闭合期，发育步伐转缓。`;
      }
    }

    return {
      isTooShort: false,
      intervalDays,
      heightDiff,
      weightDiff,
      heightVeloctyCmPerYear,
      weightVelocityKgPerYear,
      heightHealthStatus,
      speedVerdictText
    };
  }, [latestMeasurement, previousMeasurement, activeChild]);

  // Pull scientific parenting advice dynamically based on biological evaluations
  const scientificAdvice = useMemo(() => {
    if (!latestEvaluation) return { title: "一般成长指导", adviceList: [], targeted: [] };

    const generalObj = getGeneralAdviceByAge(latestEvaluation.ageInMonths);
    const targets = getTargetedAdvice(
      latestEvaluation.heightEval.levelText,
      latestEvaluation.weightEval.levelText,
      latestEvaluation.bmiEval.levelText
    );

    return {
      title: generalObj.title,
      adviceList: generalObj.adviceList,
      targeted: targets
    };
  }, [latestEvaluation]);

  // Custom tooltips logic for Recharts overlay
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const ageText = formatAgeInChinese(data.month);

      // Find value
      const childVal = payload.find((p: any) => p.dataKey === "childValue")?.value;
      const predictedVal = payload.find((p: any) => p.dataKey === "predictedValue")?.value;
      
      const metricLabel =
        chartMetric === "height" ? "身高" : chartMetric === "weight" ? "体重" : "BMI";
      const metricUnit = chartMetric === "height" ? "cm" : chartMetric === "weight" ? "kg" : "kg/m²";

      return (
        <div id="recharts-custom-tooltip" className="bg-white p-3 border border-slate-200 rounded-xl shadow-lg font-sans text-xs min-w-[190px] space-y-1">
          <div className="font-semibold text-slate-800 flex justify-between border-b pb-1 border-slate-100 mb-1">
            <span>{data.isPrediction ? "预计年龄: " : "等效月龄: "}{ageText}</span>
            {data.dateStr && (
              <span className="text-[10px] text-slate-400 font-normal">{data.dateStr}</span>
            )}
          </div>
          {childVal !== undefined && (
            <div className={`flex justify-between items-center px-1.5 py-1 rounded mb-1 font-bold ${activeChild?.gender === "girl" ? "bg-rose-50 text-rose-700" : "bg-teal-50 text-teal-700"}`}>
              <span>孩子实测:</span>
              <span>
                {childVal} {metricUnit}
              </span>
            </div>
          )}
          {predictedVal !== undefined && !data.isChildPoint && (
            <div className="flex justify-between items-center px-1.5 py-1 rounded mb-1 font-bold bg-amber-50 text-amber-700 border border-amber-150">
              <span>预估走向:</span>
              <span>
                {predictedVal} {metricUnit}
              </span>
            </div>
          )}
          <div className="space-y-0.5 text-slate-500 font-normal pt-1 border-t border-slate-50">
            <div className="flex justify-between">
              <span>P97 (最高/超重限):</span>
              <span className="font-medium text-slate-700">
                {data.p97} {metricUnit}
              </span>
            </div>
            <div className="flex justify-between">
              <span>P85 (中上/超限值):</span>
              <span className="font-medium text-slate-600">
                {data.p85} {metricUnit}
              </span>
            </div>
            <div className="flex justify-between text-green-600">
              <span className="font-medium">P50 (世卫中位线):</span>
              <span className="font-semibold">
                {data.p50} {metricUnit}
              </span>
            </div>
            <div className="flex justify-between">
              <span>P15 (中下/偏低线):</span>
              <span className="font-medium text-slate-600">
                {data.p15} {metricUnit}
              </span>
            </div>
            <div className="flex justify-between text-rose-500">
              <span>P3 (落后/预警线):</span>
              <span className="font-medium">
                {data.p3} {metricUnit}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 font-sans antialiased selection:bg-teal-100 pb-16">
      {/* Interactive Container - Hidden on print layout */}
      <div className="print:hidden">
        {/* Top Header Row with micro-shadow */}
        <header className="sticky top-0 z-10 bg-white border-b border-slate-100 shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center space-x-3.5">
            <div className={`p-2.5 rounded-2xl bg-gradient-to-tr ${uiTheme.heroGradient} text-white shadow-md shadow-emerald-200/40`}>
              <Baby id="header-baby-icon" className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 flex items-center flex-wrap gap-1.5">
                儿童生长曲线记录与评价系统
                <span className="hidden sm:inline px-2 py-0.5 text-[10px] bg-sky-50 text-sky-700 rounded-full font-medium border border-sky-200">
                  WHO 2006/2007 权威参考
                </span>
                <span className="px-2 py-0.5 text-[10px] bg-amber-50 text-amber-700 rounded-full font-medium border border-amber-200">
                  涛哥工作室出品
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                守护科学育儿，跟踪宝宝身高、体重与 BMI 轨迹，评定匀称度与生长速度
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleRestorePresets}
              title="一键恢复内置男女童演示数据"
              className="flex items-center space-x-1 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200/70 rounded-xl transition duration-150"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>载入演示数据</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Wrapper */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT 4-COLUMNS: Child Profile Selection & Side Configuration */}
          <section className="lg:col-span-4 space-y-6">
            
            {/* CARD 1: Profiles List */}
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-md font-bold text-slate-800 flex items-center gap-2">
                  <Database className="w-4 h-4 text-emerald-500" />
                  儿童档案列表
                </h2>
                {!isAddingChild && (
                  <button
                    onClick={() => setIsAddingChild(true)}
                    className="flex items-center space-x-1 px-2.5 py-1 text-xs border border-transparent bg-teal-50 text-teal-700 hover:bg-teal-100 rounded-lg transition duration-150 font-medium cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 font-bold" />
                    <span>添加儿童</span>
                  </button>
                )}
              </div>

              {/* Collapsible New Child Form */}
              {isAddingChild && (
                <form
                  onSubmit={handleAddChildSubmit}
                  className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3"
                >
                  <div className="flex justify-between items-center border-b pb-1.5 border-slate-200">
                    <span className="text-xs font-bold text-slate-700">新增档案</span>
                    <button
                      type="button"
                      onClick={() => setIsAddingChild(false)}
                      className="text-xs text-slate-400 hover:text-slate-600"
                    >
                      取消
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">姓名 / 小名 *</label>
                    <input
                      type="text"
                      required
                      placeholder="例如：糖糖"
                      value={newChildName}
                      onChange={(e) => setNewChildName(e.target.value)}
                      className="w-full text-xs px-3 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">性别 *</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setNewChildGender("boy")}
                        className={`py-1 px-3 text-xs rounded-lg border flex items-center justify-center space-x-1 transition cursor-pointer ${
                          newChildGender === "boy"
                            ? "bg-teal-50 border-teal-400 text-teal-800 font-bold"
                            : "bg-white border-slate-200 text-slate-500 hover:bg-slate-100"
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-cyan-400" />
                        <span>男童 (Boy)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewChildGender("girl")}
                        className={`py-1 px-3 text-xs rounded-lg border flex items-center justify-center space-x-1 transition cursor-pointer ${
                          newChildGender === "girl"
                            ? "bg-rose-50 border-rose-400 text-rose-800 font-bold"
                            : "bg-white border-slate-200 text-slate-500 hover:bg-slate-100"
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-rose-400" />
                        <span>女童 (Girl)</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">出生日期 *</label>
                    <input
                      type="date"
                      required
                      max="2027-12-31"
                      value={newChildDob}
                      onChange={(e) => setNewChildDob(e.target.value)}
                      className="w-full text-xs px-3 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:border-teal-500 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">寄语 / 备注说明</label>
                    <textarea
                      placeholder="体格备注、遗传身高预期等"
                      value={newChildNotes}
                      onChange={(e) => setNewChildNotes(e.target.value)}
                      rows={2}
                      className="w-full text-xs px-3 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:border-teal-500 bg-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-bold transition duration-150 cursor-pointer shadow-sm shadow-teal-100"
                  >
                    保存新儿童档案
                  </button>
                </form>
              )}

              {/* Profiles Mapping List */}
              {profiles.length === 0 ? (
                <div className="text-center py-6 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <p className="text-xs text-slate-400">目前还没有任何宝宝档案</p>
                  <button
                    onClick={() => setIsAddingChild(true)}
                    className="mt-2 text-xs font-semibold text-teal-600 hover:underline"
                  >
                    立刻新增一个
                  </button>
                </div>
              ) : (
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {profiles.map((p) => {
                    const isActive = p.id === activeChildId;
                    const isBoy = p.gender === "boy";
                    // Calculate quick age from DOB
                    const dobMs = new Date(p.birthDate).getTime();
                    const nowMs = new Date("2026-06-13").getTime(); // fixed context date
                    const currentMonths = (nowMs - dobMs) / (1000 * 60 * 60 * 24 * 30.4375);
                    const ageDesc = currentMonths > 0 ? formatAgeInChinese(currentMonths) : "刚出生";

                    return (
                      <div
                        key={p.id}
                        onClick={() => setActiveChildId(p.id)}
                        className={`group relative p-3 rounded-2xl border transition duration-200 cursor-pointer flex justify-between items-center ${
                          isActive
                            ? isBoy
                              ? "bg-teal-50/70 border-teal-200 ring-2 ring-teal-50"
                              : "bg-rose-50/70 border-rose-250 ring-2 ring-rose-50"
                            : "bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50/50"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-xl text-white shadow-sm flex items-center justify-center ${
                            isBoy ? "bg-teal-500" : "bg-rose-400"
                          }`}>
                            <Baby className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                              {p.name}
                              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${
                                isBoy ? "bg-teal-100 text-teal-800" : "bg-rose-100 text-rose-800"
                              }`}>
                                {isBoy ? "男宝" : "女宝"}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-400 space-y-0.5">
                              <p>生日：{p.birthDate}</p>
                              <p>测算年龄：{ageDesc}</p>
                            </div>
                          </div>
                        </div>

                        {/* Side Action Hover Button */}
                        <div className="flex items-center">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteChild(p.id, p.name);
                            }}
                            className="text-slate-300 hover:text-rose-600 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-slate-100 transition absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                            title="删除此人"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <ChevronRight className={`w-4 h-4 ml-2 transition duration-200 ${
                            isActive ? "opacity-100 translate-x-0.5" : "opacity-0"
                          }`} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* CARD 2: Inline Form to ADD NEW PHYSICAL VALUE */}
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-3.5">
              <div className="flex items-center space-x-2 border-b pb-2 sm:pb-3 border-slate-150">
                <Activity className={`w-5 h-5 ${uiTheme.primaryText}`} />
                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    登记身高体重数据
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    为孩子 <span className="font-bold text-slate-600">{activeChild?.name || "--"}</span> 录入一笔健康测量记录
                  </p>
                </div>
              </div>

              {activeChild ? (
                <form onSubmit={handleAddMeasurementSubmit} className="space-y-3">
                  {measureError && (
                    <div className="bg-rose-50 text-rose-700 text-xs p-2 rounded-xl border border-rose-100 font-medium">
                      ❌ {measureError}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1 flex items-center gap-1">
                        <Ruler className="w-3.5 h-3.5 text-slate-400" />
                        身高 (cm) *
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        placeholder="量尺身高 cm"
                        value={measureHeight}
                        onChange={(e) => setMeasureHeight(e.target.value)}
                        className={`w-full text-xs px-3 py-1.8 rounded-xl border border-slate-200 focus:outline-none ${uiTheme.primaryBorderFocus} bg-white`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1 flex items-center gap-1">
                        <Scale className="w-3.5 h-3.5 text-slate-400" />
                        体重 (kg) *
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        placeholder="体重千克 kg"
                        value={measureWeight}
                        onChange={(e) => setMeasureWeight(e.target.value)}
                        className={`w-full text-xs px-3 py-1.8 rounded-xl border border-slate-200 focus:outline-none ${uiTheme.primaryBorderFocus} bg-white`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        测量日期 *
                      </label>
                      <input
                        type="date"
                        required
                        max="2028-12-31"
                        value={measureDate}
                        onChange={(e) => setMeasureDate(e.target.value)}
                        className={`w-full text-xs px-3 py-1.8 rounded-xl border border-slate-200 focus:outline-none focus:bg-white ${uiTheme.primaryBorderFocus} bg-white`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                      测量备注文录 (选填)
                    </label>
                    <input
                      type="text"
                      placeholder="体检医院、宝宝饮食状况、生病等"
                      value={measureNotes}
                      onChange={(e) => setMeasureNotes(e.target.value)}
                      className={`w-full text-xs px-3 py-1.8 rounded-xl border border-slate-200 focus:outline-none ${uiTheme.primaryBorderFocus} bg-white`}
                    />
                  </div>

                  <button
                    type="submit"
                    className={`w-full py-2.5 text-white text-xs font-bold rounded-xl transition cursor-pointer shadow-md shadow-slate-100 ${uiTheme.primaryBg} ${uiTheme.primaryHover}`}
                  >
                    确认录入数据并自动核算
                  </button>

                  <div className="bg-amber-50/50 p-2.5 rounded-xl border border-amber-100 text-[10px] text-amber-800 flex items-start space-x-1.5 font-normal">
                    <Info className="w-3.5 h-3.5 shrink-0 text-amber-600 mt-0.5" />
                    <p>
                      系统会自动根据该测量日与宝宝生日精确换算出
                      <span className="font-semibold"> fractional age (分龄月份)</span>
                      进行WHO曲线高精定位。
                    </p>
                  </div>
                </form>
              ) : (
                <p className="text-xs text-slate-400 text-center py-4">请先在上方档案区选定孩子，方可录入身高体重。</p>
              )}
            </div>
          </section>

          {/* RIGHT 8-COLUMNS: Active Profile Stats, Curves Chart, and Detailed Growth Evaluation */}
          <section className="lg:col-span-8 space-y-6">
            
            {/* HEROPANEL: Profile Header Highlight Card */}
            {activeChild ? (
              <div className={`rounded-3xl p-5 sm:p-6 text-white bg-gradient-to-r relative overflow-hidden shadow-md flex justify-between items-center flex-wrap gap-4 ${
                activeChild.gender === "boy" ? "from-teal-600 to-cyan-500" : "from-rose-500 to-pink-500"
              }`}>
                {/* Visual Decorative Bubbles */}
                <span className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-white/10 blur-xl pointer-events-none" />
                <span className="absolute left-1/3 -bottom-16 w-32 h-32 rounded-full bg-white/5 blur-lg pointer-events-none" />

                <div className="flex items-center space-x-4 z-20">
                  <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl border border-white/20">
                    <Baby className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h2 id="active-child-name" className="text-xl sm:text-2xl font-black tracking-tight">{activeChild.name}</h2>
                      <span className="bg-white/20 backdrop-blur-md border border-white/20 text-white text-[11px] px-2 py-0.5 rounded-full font-bold">
                        {uiTheme.genderLabel}
                      </span>
                    </div>
                    <div className="text-white/85 text-xs mt-1.5 space-y-0.5">
                      <p>🎂 出生日期：<span className="font-semibold text-white">{activeChild.birthDate}</span></p>
                      <p>⏱️ 当前测量历史点数：<span className="font-bold text-white">{activeChildMeasurements.length}</span> 笔</p>
                    </div>
                  </div>
                </div>

                {/* Latest metrics brief pill summary */}
                <div className="flex space-x-3.5 z-20">
                  <div className="bg-white/15 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-white/10 text-center min-w-[75px]">
                    <span className="block text-[10px] text-white/70">最新身高</span>
                    <span className="text-md sm:text-lg font-black">{latestMeasurement?.height ?? "--"}</span>
                    <span className="text-[10px] block text-white/80">cm</span>
                  </div>
                  <div className="bg-white/15 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-white/10 text-center min-w-[75px]">
                    <span className="block text-[10px] text-white/70">最新体重</span>
                    <span className="text-md sm:text-lg font-black">{latestMeasurement?.weight ?? "--"}</span>
                    <span className="text-[10px] block text-white/80">kg</span>
                  </div>
                  <div className="bg-white/15 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-white/10 text-center min-w-[75px]">
                    <span className="block text-[10px] text-white/70">体质指数</span>
                    <span className="text-md sm:text-lg font-black">{latestMeasurement?.bmi ?? "--"}</span>
                    <span className="text-[10px] block text-white/80">BMI</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white p-8 rounded-3xl border border-slate-100 text-center text-slate-400">
                <Baby className="w-10 h-10 mx-auto text-slate-300 animate-bounce mb-3" />
                <h2 className="text-base font-bold text-slate-700">请选择或建立一位儿童档案</h2>
                <p className="text-xs pt-1">选择左侧的儿童或点击“添加儿童”建立档案开启动态跟踪。</p>
              </div>
            )}

            {/* BENTO CONTAINER FOR THE CHART */}
            {activeChild && (
              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
                
                {/* Header configuration & Toggle area for Recharts panel */}
                <div className="flex justify-between items-center flex-wrap gap-4 bg-slate-50 p-2.5 rounded-2xl border border-slate-100">
                  {/* Metric Switch with Sliding Motion Pill */}
                  <div className="flex space-x-1.5 bg-slate-200/60 p-1 rounded-2xl relative">
                    <button
                      onClick={() => setChartMetric("height")}
                      className={`relative px-3.5 py-1.5 text-xs rounded-xl font-bold transition-colors duration-200 cursor-pointer z-10 ${
                        chartMetric === "height"
                          ? "text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {chartMetric === "height" && (
                        <motion.div
                          layoutId="activeMetricPill"
                          className={`absolute inset-0 rounded-xl -z-10 shadow-md ${
                            activeChild.gender === "girl" ? "bg-rose-500" : "bg-teal-650 bg-teal-600"
                          }`}
                          transition={{ type: "spring", stiffness: 380, damping: 28 }}
                        />
                      )}
                      <span>📏 身高长曲线</span>
                    </button>
                    <button
                      onClick={() => setChartMetric("weight")}
                      className={`relative px-3.5 py-1.5 text-xs rounded-xl font-bold transition-colors duration-200 cursor-pointer z-10 ${
                        chartMetric === "weight"
                          ? "text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {chartMetric === "weight" && (
                        <motion.div
                          layoutId="activeMetricPill"
                          className={`absolute inset-0 rounded-xl -z-10 shadow-md ${
                            activeChild.gender === "girl" ? "bg-rose-500" : "bg-teal-650 bg-teal-600"
                          }`}
                          transition={{ type: "spring", stiffness: 380, damping: 28 }}
                        />
                      )}
                      <span>⚖️ 体重曲线</span>
                    </button>
                    <button
                      onClick={() => setChartMetric("bmi")}
                      className={`relative px-3.5 py-1.5 text-xs rounded-xl font-bold transition-colors duration-200 cursor-pointer z-10 ${
                        chartMetric === "bmi"
                          ? "text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {chartMetric === "bmi" && (
                        <motion.div
                          layoutId="activeMetricPill"
                          className={`absolute inset-0 rounded-xl -z-10 shadow-md ${
                            activeChild.gender === "girl" ? "bg-rose-500" : "bg-teal-650 bg-teal-600"
                          }`}
                          transition={{ type: "spring", stiffness: 380, damping: 28 }}
                        />
                      )}
                      <span>🧬 BMI 曲线</span>
                    </button>
                  </div>

                  {/* Age bracket Switch */}
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[11px] text-slate-400 font-medium">看年龄段:</span>
                    <select
                      value={chartAgeRange}
                      onChange={(e) => setChartAgeRange(e.target.value as any)}
                      className="text-xs border border-slate-200 rounded-lg px-2.5 py-1 focus:outline-none bg-white font-medium text-slate-700 cursor-pointer"
                    >
                      <option value="0-3">0-3 岁 (婴幼儿)</option>
                      <option value="0-6">0-6 岁 (学龄前)</option>
                      <option value="0-18">0-18 岁 (全育龄段)</option>
                    </select>
                  </div>
                </div>

                {/* GRAPH CONTAINER */}
                <div className="w-full relative py-3">
                  <div className="text-center font-bold text-slate-800 text-sm mb-3 flex items-center justify-center space-x-2">
                    <span>
                      {activeChild.name} 的{" "}
                      {chartMetric === "height"
                        ? "身高(长)发育对照图"
                        : chartMetric === "weight"
                        ? "体重发育对照图"
                        : "BMI(体格指数)发育对照图"}
                    </span>
                    <span className="font-normal text-slate-400 text-xs">
                      (X轴为分龄月，Y轴为实测物理指标)
                    </span>
                  </div>

                  <div className="h-[360px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={chartData}
                        margin={{ top: 10, right: 15, left: -10, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        
                        <XAxis
                          type="number"
                          dataKey="month"
                          domain={[0, chartAgeRange === "0-3" ? 36 : chartAgeRange === "0-6" ? 72 : 216]}
                          tickCount={chartAgeRange === "0-3" ? 13 : chartAgeRange === "0-6" ? 13 : 19}
                          tickFormatter={(m) => {
                            if (m === 0) return "出生";
                            if (m < 12) return `${m}月`;
                            const yr = Math.floor(m / 12);
                            const rem = m % 12;
                            return rem === 0 ? `${yr}岁` : `${yr}岁${rem}m`;
                          }}
                          stroke="#94a3b8"
                          style={{ fontSize: "10px", fontFamily: "sans-serif" }}
                        />

                        <YAxis
                          type="number"
                          domain={[
                            "auto",
                            "auto"
                          ]}
                          stroke="#94a3b8"
                          style={{ fontSize: "10px", fontFamily: "sans-serif" }}
                        />

                        <Tooltip content={<CustomTooltip />} />
                        
                        <Legend
                          verticalAlign="top"
                          height={32}
                          iconSize={10}
                          iconType="plainline"
                          wrapperStyle={{ fontSize: "11px", fontWeight: 500 }}
                        />

                        {/* Standard Percentile lines - WHO guidelines */}
                        <Line
                          name="P97 (发育上限线)"
                          type="monotone"
                          dataKey="p97"
                          stroke="#ef4444"
                          strokeWidth={1.2}
                          strokeDasharray="4 4"
                          dot={false}
                          activeDot={false}
                          connectNulls
                          isAnimationActive={true}
                          animationDuration={850}
                          animationEasing="ease-in-out"
                        />
                        <Line
                          name="P85 (偏高参考线)"
                          type="monotone"
                          dataKey="p85"
                          stroke="#f97316"
                          strokeWidth={1.0}
                          strokeDasharray="3 3"
                          dot={false}
                          activeDot={false}
                          connectNulls
                          isAnimationActive={true}
                          animationDuration={850}
                          animationEasing="ease-in-out"
                        />
                        <Line
                          name="P50 (世卫中位线)"
                          type="monotone"
                          dataKey="p50"
                          stroke="#22c55e"
                          strokeWidth={2.2}
                          dot={false}
                          activeDot={false}
                          connectNulls
                          isAnimationActive={true}
                          animationDuration={850}
                          animationEasing="ease-in-out"
                        />
                        <Line
                          name="P15 (偏低参考线)"
                          type="monotone"
                          dataKey="p15"
                          stroke="#a855f7"
                          strokeWidth={1.0}
                          strokeDasharray="3 3"
                          dot={false}
                          activeDot={false}
                          connectNulls
                          isAnimationActive={true}
                          animationDuration={850}
                          animationEasing="ease-in-out"
                        />
                        <Line
                          name="P3 (极落后警戒线)"
                          type="monotone"
                          dataKey="p3"
                          stroke="#dc2626"
                          strokeWidth={1.2}
                          strokeDasharray="4 4"
                          dot={false}
                          activeDot={false}
                          connectNulls
                          isAnimationActive={true}
                          animationDuration={850}
                          animationEasing="ease-in-out"
                        />

                        {/* Child dynamic measurement values overlay - Smooth point shift */}
                        <Line
                          name="宝宝实测轨迹 (连点成线)"
                          type="monotone"
                          dataKey="childValue"
                          stroke={uiTheme.childColor}
                          strokeWidth={3}
                          dot={{
                            r: 5.5,
                            fill: uiTheme.childColor,
                            stroke: "#ffffff",
                            strokeWidth: 2
                          }}
                          activeDot={{ r: 7.5 }}
                          connectNulls
                          isAnimationActive={true}
                          animationDuration={850}
                          animationEasing="ease-in-out"
                        />

                        {/* Future Predict Trendline Overlay */}
                        {predictionResults && (
                          <Line
                            name="未来3-6月预测走向 (等效信道推演)"
                            type="monotone"
                            dataKey="predictedValue"
                            stroke="#d97706" // Warm amber accent
                            strokeWidth={3}
                            strokeDasharray="5 5"
                            dot={{
                              r: 4.5,
                              fill: "#f59e0b",
                              stroke: "#ffffff",
                              strokeWidth: 1.5
                            }}
                            activeDot={{ r: 6.5 }}
                            connectNulls
                            isAnimationActive={true}
                            animationDuration={850}
                            animationEasing="ease-in-out"
                          />
                        )}
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-400 bg-slate-50 px-3 py-2 rounded-xl mt-3 border border-slate-100 font-normal">
                    <span>💡 【图表解读说明】</span>
                    <span>实测虚线落在P50线代表在同月龄中最中等；落在3%以下或97%以上属异常偏矮/偏重，需医生核实。</span>
                  </div>
                </div>
              </div>
            )}

            {/* FUTURE GROWTH PROJECTION PANEL */}
            {activeChild && (
              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-5">
                {/* Header */}
                <div className="flex justify-between items-center flex-wrap gap-3 border-b pb-3 border-slate-100">
                  <div className="flex items-center space-x-2.5">
                    <div className="p-2 bg-amber-50 rounded-xl border border-amber-100">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 flex-wrap">
                        <span>未来 3 - 6 个月生长规律趋势预测与预见分析</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded-full font-bold bg-amber-50 text-amber-800 border border-amber-200">
                          生长推演
                        </span>
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        根据宝宝历史测量数据，通过世卫组织发育信道定位与斜率拟合双曲线算法，预见中长期发育走势
                      </p>
                    </div>
                  </div>

                  {/* Model Toggle Tab */}
                  {predictionResults && (
                    <div className="flex bg-slate-100/85 p-1 rounded-xl border border-slate-200/50">
                      <button
                        type="button"
                        onClick={() => setPredictionModel("default")}
                        className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                          predictionModel === "default"
                            ? "bg-white text-slate-800 shadow-sm"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                        title="结合近期增长斜率以及WHO标准通道，按权重进行加权平滑"
                      >
                        ⚖️ 智能特征融合
                      </button>
                      <button
                        type="button"
                        onClick={() => setPredictionModel("channel")}
                        className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                          predictionModel === "channel"
                            ? "bg-white text-slate-800 shadow-sm"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                        title="假设宝宝维持在世卫发育图谱当前分位段曲线匀速爬升"
                      >
                        🧬 等百分位信道
                      </button>
                      <button
                        type="button"
                        onClick={() => setPredictionModel("linear")}
                        disabled={!predictionResults.hasLinearHistory}
                        className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                          predictionModel === "linear"
                            ? "bg-white text-slate-800 shadow-sm"
                            : "text-slate-400 cursor-not-allowed"
                        }`}
                        title={predictionResults.hasLinearHistory ? "利用滚动最小二乘法，提取近月连续记录的线性延长率" : "需要至少2笔记录方可解锁历史拟合"}
                      >
                        📈 历史斜率拟合
                      </button>
                    </div>
                  )}
                </div>

                {!predictionResults ? (
                  <div className="bg-slate-50/50 p-6 rounded-2xl border border-dashed border-slate-200 text-center text-xs text-slate-400 space-y-1.5 py-8">
                    <TrendingUp className="w-8 h-8 text-slate-300 mx-auto" />
                    <p className="font-semibold text-slate-600">暂无测量历史数据，无法推演未来趋势</p>
                    <p className="max-w-[280px] mx-auto text-[11px] leading-relaxed">
                      请先在左侧录入一笔身高和体重，系统就会立即运用医学插值并投影后面 3 - 6 个月的走势。
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Bento Prediction Matrix Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                      
                      {/* CARD 0: Current base status */}
                      <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-3.5 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 block mb-1">📅 当前起跑基点</span>
                          <span className="text-xs font-black text-slate-800">
                            年龄: {formatAgeInChinese(predictionResults.m0)}
                          </span>
                          <span className="text-[9px] block text-slate-400 mt-0.5">测量基期: {latestMeasurement?.date}</span>
                        </div>
                        <div className="mt-2.5 space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-500">最新身高:</span>
                            <span className="font-bold text-slate-700">{predictionResults.h0} cm</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">最新体重:</span>
                            <span className="font-bold text-slate-700">{predictionResults.w0} kg</span>
                          </div>
                          <div className="flex justify-between pt-1 border-t border-slate-200/65 mt-1">
                            <span className="text-slate-500">实测 BMI:</span>
                            <span className="font-semibold text-slate-650 text-slate-600">{latestMeasurement?.bmi} kg/m²</span>
                          </div>
                        </div>
                      </div>

                      {/* CARD 1: 3-month prediction */}
                      <div className="bg-amber-50/20 border border-amber-100/50 rounded-2xl p-3.5 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-amber-600 block mb-0.5">🔮 3 个月后预见</span>
                          <span className="text-xs font-black text-amber-950">
                            预计年龄: {predictionResults.formattedAge3}
                          </span>
                          <span className="text-[9px] block text-slate-400 mt-0.5">
                            估算时间: {
                              (() => {
                                if (!latestMeasurement) return "";
                                const d = new Date(new Date(latestMeasurement.date).getTime() + 3 * 30.4375 * 24 * 60 * 60 * 1000);
                                return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
                              })()
                            }
                          </span>
                        </div>
                        <div className="mt-2.5 space-y-1.5 text-xs">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500">预估身高:</span>
                            <div className="text-right">
                              <span className="font-extrabold text-slate-800 text-sm">{predictionResults.h3} cm</span>
                              <span className={`text-[9px] px-1 py-0.2 rounded ml-1 font-semibold ${
                                predictionResults.evalH3.level === "deficient" || predictionResults.evalH3.level === "excessive"
                                  ? "bg-rose-50 text-rose-700 border border-rose-100"
                                  : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                              }`}>
                                {predictionResults.evalH3.percentileText}
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500">预估体重:</span>
                            <div className="text-right">
                              <span className="font-extrabold text-slate-800 text-sm">{(predictionResults.w3).toFixed(1)} kg</span>
                              <span className={`text-[9px] px-1 py-0.2 rounded ml-1 font-semibold ${
                                predictionResults.evalW3.level === "deficient" || predictionResults.evalW3.level === "excessive"
                                  ? "bg-rose-50 text-rose-700 border border-rose-100"
                                  : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                              }`}>
                                {predictionResults.evalW3.percentileText}
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center pt-1 border-t border-slate-200/50 mt-1 text-[11px]">
                            <span className="text-slate-500">预计 BMI:</span>
                            <span className={`font-bold ${
                              predictionResults.evalBmi3.level === "normal" ? "text-emerald-700" : "text-amber-700"
                            }`}>{predictionResults.bmi3} ({predictionResults.evalBmi3.levelText.split(" (")[0]})</span>
                          </div>
                        </div>
                      </div>

                      {/* CARD 2: 6-month prediction */}
                      <div className="bg-teal-50/25 border border-teal-100/50 rounded-2xl p-3.5 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-teal-600 block mb-0.5">🚀 6 个月后预见</span>
                          <span className="text-xs font-black text-teal-950">
                            预计年龄: {predictionResults.formattedAge6}
                          </span>
                          <span className="text-[9px] block text-slate-400 mt-0.5">
                            估算时间: {
                              (() => {
                                if (!latestMeasurement) return "";
                                const d = new Date(new Date(latestMeasurement.date).getTime() + 6 * 30.4375 * 24 * 60 * 60 * 1000);
                                return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
                              })()
                            }
                          </span>
                        </div>
                        <div className="mt-2.5 space-y-1.5 text-xs">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500">预估身高:</span>
                            <div className="text-right">
                              <span className="font-extrabold text-slate-800 text-sm">{predictionResults.h6} cm</span>
                              <span className={`text-[9px] px-1 py-0.2 rounded ml-1 font-semibold ${
                                predictionResults.evalH6.level === "deficient" || predictionResults.evalH6.level === "excessive"
                                  ? "bg-rose-50 text-rose-700 border border-rose-100"
                                  : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                              }`}>
                                {predictionResults.evalH6.percentileText}
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500">预估体重:</span>
                            <div className="text-right">
                              <span className="font-extrabold text-slate-800 text-sm">{(predictionResults.w6).toFixed(1)} kg</span>
                              <span className={`text-[9px] px-1 py-0.2 rounded ml-1 font-semibold ${
                                predictionResults.evalW6.level === "deficient" || predictionResults.evalW6.level === "excessive"
                                  ? "bg-rose-50 text-rose-700 border border-rose-100"
                                  : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                              }`}>
                                {predictionResults.evalW6.percentileText}
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center pt-1 border-t border-slate-200/50 mt-1 text-[11px]">
                            <span className="text-slate-500">预计 BMI:</span>
                            <span className={`font-bold ${
                              predictionResults.evalBmi6.level === "normal" ? "text-emerald-700" : "text-amber-700"
                            }`}>{predictionResults.bmi6} ({predictionResults.evalBmi6.levelText.split(" (")[0]})</span>
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* Scientific diagnosis commentary paragraph */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700 leading-relaxed font-normal">
                      <div className="font-bold text-slate-800 flex items-center gap-1.5 mb-2 border-b pb-1.5 border-slate-200/60">
                        <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>中长期体质发育推演评估报告：</span>
                      </div>
                      
                      <div className="space-y-2.5">
                        {/* Bullet 1: Height prediction feedback */}
                        <div className="flex items-start gap-1.5">
                          <span className="text-emerald-600 font-bold shrink-0">·</span>
                          <p>
                            <span className="font-semibold text-slate-800">身高(长)生长通道判断：</span>
                            按照【{predictionModel === "default" ? "智能特征融合模型" : predictionModel === "channel" ? "等百分位信道预测模型" : "历史斜率拟合模型"}】演算，
                            宝宝在6个月后身高预计达到 <span className="font-extrabold text-teal-600 text-sm">{predictionResults.h6} cm</span>。
                            处于同年龄段世卫标准第 <span className="font-bold text-indigo-700">{predictionResults.evalH6.percentileText}</span> 百分位，
                            发育评价分类为【<span className="font-bold text-slate-800">{predictionResults.evalH6.levelText}</span>】。
                            {predictionResults.evalH6.level === "deficient" ? (
                              " ⚠️ 生长推演发现，如果不改变当前的喂养和锻练习惯，未来身高可能会面临落后风险。建议家长及早对蛋白质摄入和夜间睡眠进行针对性干预，并适量增加多方位跳跃、摸高互动。"
                            ) : predictionResults.evalH6.level === "low_normal" ? (
                              " 📈 生长通道基本平稳但略有中下等倾向。建议日常适当增加优质精益肉质及牛奶供给，日间阳光充沛时进行不低于1.5小时的户外耐力运动，有助于激发骨骼骨骺板骨化释放。"
                            ) : (
                              " 🎉 预测显示宝宝骨骼生长速率势头明朗，能稳健维持在优质的标准区间内。建议保持目前的起居习惯与营养配比继续坚持成长。"
                            )}
                          </p>
                        </div>

                        {/* Bullet 2: Weight prediction feedback */}
                        <div className="flex items-start gap-1.5">
                          <span className="text-emerald-600 font-bold shrink-0">·</span>
                          <p>
                            <span className="font-semibold text-slate-800">体重长势与匀称质合：</span>
                            宝宝在6个月后体重预计达到 <span className="font-extrabold text-teal-600 text-sm">{(predictionResults.w6).toFixed(1)} kg</span>，
                            契合世界卫生组织第 <span className="font-bold text-indigo-700">{predictionResults.evalW6.percentileText}</span> 百分位点。
                            结合所得的身高预估，其 6 个月后的计算体质指数将处于 BMI <span className="font-bold text-slate-850 text-slate-800">{predictionResults.bmi6} kg/m²</span> 状态。
                            评级为【<span className="font-bold text-slate-800">{predictionResults.evalBmi6.levelText}</span>】。
                            {predictionResults.evalBmi6.level === "normal" ? (
                              " 🍀 这显示宝宝后期体型匀称，BMI将持续契合中国及世卫标准的完美匀称身形。骨肉比例和谐，是科学喂养成功的有力表现。"
                            ) : predictionResults.evalBmi6.level === "deficient" ? (
                              " ⚠️ 走向显示宝宝可能会趋向偏瘦甚至营养不良，身高比重偏轻显著。建议辅食阶段增加优质原切蛋黄、核桃油及牛油果泥等密实能量比重，促进生长所需复合脂质储备。"
                            ) : (
                              " ⚠️ 走向显示体型可能会进入胖大或超重级别，体重增长斜率偏斜。建议在三餐中以粗粮复合碳水代替全部白米面，减少饮料或零糖零食比重，配合中低强度的爬行/慢跑阻断脂肪过速增加。"
                            )}
                          </p>
                        </div>

                        {/* Bullet 3: Velocity contextual tip */}
                        {predictionResults.hasLinearHistory ? (
                          <div className="text-[11px] text-slate-500 bg-white p-2.5 rounded-xl border border-slate-100 flex items-start gap-1.5 font-normal leading-relaxed">
                            <span className="text-amber-500 font-bold">💡</span>
                            <p>
                              <span className="font-semibold text-slate-700">斜率拟合提示：</span>
                              宝宝档案内积累了丰富的历史记录。实测数据的成长斜率换算为
                              <span className="font-bold text-slate-800"> 身高: {Number((predictionResults.linear.slopeH).toFixed(2))} cm/月</span>，
                              <span className="font-bold text-slate-800"> 重量: {Number((predictionResults.linear.slopeW).toFixed(2))} kg/月</span>。
                              【智能特征融合】模型通过提取该斜率，并在 3 - 6 个月的预测中融合世卫自然边际递减效应，能比等百分位通道更合理地反映孩子当下的追赶势头或减缓节奏。
                            </p>
                          </div>
                        ) : (
                          <div className="text-[11px] text-indigo-500 bg-white p-2.5 rounded-xl border border-slate-100 flex items-start gap-1.5 font-normal leading-relaxed">
                            <span className="text-indigo-500 font-bold">💡</span>
                            <p>
                              <span className="font-semibold text-indigo-800">斜率拟合提示：</span>
                              因当前仅有单笔记录，【斜率拟合】暂时使用标准常态常数（常模）。
                              强烈建议家长下月相同日期再次测量并登记一笔数值。
                              系统在获取 2 笔以上连续连点后，将自适应算得孩子专属在最近阶段的实际生理生长动量，提供更为逼真的个性外推服务。
                            </p>
                          </div>
                        )}
                        
                        <p className="text-[10px] text-slate-400 mt-1.5 border-t border-dashed border-slate-200/80 pt-2 font-normal">
                          ※ 免责声明：成长预测系运用微积分与插值拟合等算法演绎得出的数学模型走势，真实的发育情况将受到夜间生长激素、食物热卡、突发性患病等多重儿童生长干扰因数影响。预测数据属于辅助筛查和预警提示，不可用于任何医学临床确诊。
                        </p>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            )}

            {/* RESULTS EVALUATION PANEL (EXPERT MEDICAL REPORT BADGES) */}
            {activeChild && latestMeasurement && latestEvaluation ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* BENTO CARD A: Growth level current status report */}
                <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    <span>最新生长水平测试评价</span>
                  </h3>

                  <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 divide-y divide-slate-100 space-y-3">
                    {/* Height Status */}
                    <div className="pt-1.5 pb-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-slate-600 flex items-center gap-1">
                          <Ruler className="w-3.5 h-3.5 text-slate-400" />
                          身高/长水平
                        </span>
                        <span className="font-bold text-slate-800">
                          {latestEvaluation.height} cm
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 mt-1.5">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-100 ${
                          latestEvaluation.heightEval.level === "deficient" || latestEvaluation.heightEval.level === "excessive"
                            ? "bg-rose-50 text-rose-700 border border-rose-100"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                        }`}>
                          发育水平：{latestEvaluation.heightEval.levelText}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          处于同龄第 {latestEvaluation.heightEval.percentileText} 百分位
                        </span>
                      </div>
                    </div>

                    {/* Weight Status */}
                    <div className="pt-2.5 pb-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-slate-600 flex items-center gap-1">
                          <Scale className="w-3.5 h-3.5 text-slate-400" />
                          体重水平
                        </span>
                        <span className="font-bold text-slate-800">
                          {latestEvaluation.weight} kg
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 mt-1.5">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-100 ${
                          latestEvaluation.weightEval.level === "deficient" || latestEvaluation.weightEval.level === "excessive"
                            ? "bg-rose-50 text-rose-700 border border-rose-100"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                        }`}>
                          重量水平：{latestEvaluation.weightEval.levelText}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          处于同龄第 {latestEvaluation.weightEval.percentileText} 百分位
                        </span>
                      </div>
                    </div>

                    {/* BMI Harmony Status */}
                    <div className="pt-2.5 pb-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-slate-600 flex items-center gap-1">
                          <Info className="w-3.5 h-3.5 text-slate-400" />
                          体质指数 (BMI)
                        </span>
                        <span className="font-bold text-slate-800">
                          {latestEvaluation.bmi} kg/m²
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 mt-1.5">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          latestEvaluation.bmiEval.level === "normal"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                            : "bg-amber-50 text-amber-700 border border-amber-100"
                        }`}>
                          匀称程度：{latestEvaluation.bmiEval.levelText}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          处于同龄第 {latestEvaluation.bmiEval.percentileText} 百分位
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Summary Rating Alert box */}
                  <div className={`p-3 rounded-2xl border text-xs leading-relaxed font-normal ${
                    latestEvaluation.bmiEval.level === "normal" && latestEvaluation.heightEval.level === "normal"
                      ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                      : "bg-amber-50 border-amber-200 text-amber-800"
                  }`}>
                    <div className="font-bold mb-1 flex items-center gap-1">
                      <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                      当前体态匀称度综合诊断：
                    </div>
                    <span>
                      {latestEvaluation.heightEval.level === "deficient" ? "宝宝存在一定发育落后，建议加强蛋白质摄入并合理增加摸高练习。" : ""}
                      {latestEvaluation.bmiEval.level === "normal"
                        ? "宝宝目前体态完美匀称，身高体重协调度属于优质水平，说明前期膳食供给管理和活动分流极为成功，请继续坚持保持！"
                        : latestEvaluation.bmiEval.level === "deficient"
                        ? "宝宝体态消瘦，体质指数过低，建议排查挑食或积食现象，辅食中加浓优质蛋白与油脂，促进组织肌群健康生长。"
                        : "目前宝宝偏胖或存在超重隐患，体脂指数偏高。请调整精米面比例，严控糖浆饮料，晚间避免过量摄食，结合室外活动控制增幅。"}
                    </span>
                  </div>
                </div>

                {/* BENTO CARD B: Growth velocity speed report */}
                <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                      <Activity className="w-4 h-4 text-emerald-500" />
                      <span>生长速度评估 (Velocity)</span>
                    </h3>

                    {velocityEvaluation ? (
                      velocityEvaluation.isTooShort ? (
                        <div className="mt-4 p-3.5 bg-amber-50 text-amber-800 text-xs rounded-2xl border border-amber-150 space-y-1 font-normal leading-relaxed">
                          <p className="font-bold flex items-center gap-1 mb-1 text-slate-800">
                            ⚠️ 速度计算精度受限
                          </p>
                          <p>{velocityEvaluation.text}</p>
                        </div>
                      ) : (
                        <div className="mt-2.5 space-y-3.5">
                          <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 space-y-2.5 text-xs text-slate-600">
                            <div className="flex justify-between font-normal">
                              <span>两次测距间隔：</span>
                              <span className="font-bold text-slate-800">{velocityEvaluation.intervalDays} 天</span>
                            </div>
                            <div className="flex justify-between font-normal">
                              <span>身高变化幅度：</span>
                              <span className="font-bold text-emerald-600">+{velocityEvaluation.heightDiff} cm</span>
                            </div>
                            <div className="flex justify-between font-normal">
                              <span>体重变化幅度：</span>
                              <span className="font-bold text-emerald-600">+{velocityEvaluation.weightDiff} kg</span>
                            </div>
                            <div className="border-t border-slate-100 pt-2 flex justify-between items-center">
                              <span className="font-semibold text-slate-700">年化升高速度：</span>
                              <span className={`font-black text-sm px-2.5 py-0.5 rounded-lg text-white ${
                                velocityEvaluation.heightHealthStatus.includes("慢") || velocityEvaluation.heightHealthStatus.includes("缓")
                                  ? "bg-rose-500"
                                  : "bg-emerald-600"
                              }`}>
                                {velocityEvaluation.heightVeloctyCmPerYear} cm/年
                              </span>
                            </div>
                          </div>

                          <div className="p-3 bg-teal-50 border border-teal-150 rounded-2xl text-xs leading-relaxed font-normal text-teal-800">
                            <div className="font-bold text-teal-950 flex items-center gap-1.5 mb-1">
                              <TrendingUp className="w-4 h-4 text-teal-600 shrink-0" />
                              生长速度：{velocityEvaluation.heightHealthStatus}
                            </div>
                            <p>{velocityEvaluation.speedVerdictText}</p>
                          </div>
                        </div>
                      )
                    ) : (
                      <div className="mt-4 p-5 bg-slate-50 text-slate-400 text-xs rounded-2xl border border-dashed border-slate-200 text-center flex flex-col items-center justify-center space-y-2 font-normal">
                        <TrendingUp className="w-8 h-8 text-slate-300" />
                        <p className="font-semibold text-slate-600">需要至少两次连续测量</p>
                        <p className="max-w-[240px] leading-relaxed">
                          当前只有 1 笔测量值。在不同日期再次登记，系统就能为您算出惊人的精确年化身高/体重发育速率。
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="text-[10px] text-slate-400 font-normal pt-3 border-t border-slate-100 mt-2.5">
                    📢 中国指南：3岁到青春期前，若身高每年增长小于 4cm 称生长缓慢，可能存在生长素缺乏，需尽早就诊。
                  </div>
                </div>

              </div>
            ) : null}

            {/* CARD C: SCIENTIFIC PARENTING ADVICE */}
            {activeChild && latestMeasurement && latestEvaluation ? (
              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
                <div className="flex items-center space-x-2 border-b pb-3 border-slate-100">
                  <Heart className="w-5 h-5 text-rose-500 fill-rose-100 animate-pulse" />
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">
                      科学喂养与运动成长方案指导
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      根据年龄段 ({scientificAdvice.title}) 及最新测评提供的专属干预策略
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Targeted specific warnings */}
                  {scientificAdvice.targeted.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-700 block">🎯 专项靶向干预建议：</span>
                      <div className="space-y-2">
                        {scientificAdvice.targeted.map((item, idx) => (
                          <div
                            key={idx}
                            className="text-xs p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 text-slate-700 leading-relaxed font-normal"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* General age guidelines list */}
                  <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 space-y-2.5">
                    <span className="text-xs font-bold text-slate-700 flex items-center gap-1 mb-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      {scientificAdvice.title} 基础要领：
                    </span>
                    <ul className="space-y-2.5">
                      {scientificAdvice.adviceList.map((advice, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs text-slate-600 font-normal leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                          <span>{advice}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : null}

            {/* MEASUREMENT LOGS TABLE (FOR EDIT & DELETE CONTROLS) */}
            {activeChild && (
              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-3.5">
                <span className="text-sm font-bold text-slate-800 block flex items-center gap-2">
                  <FileText className="w-4 h-4 text-slate-600" />
                  历史记录明细 ({activeChildMeasurements.length} 笔)
                </span>

                {activeChildMeasurements.length === 0 ? (
                  <div className="bg-slate-50 rounded-2xl py-8 text-center text-slate-400 text-xs border border-dashed border-slate-200 font-normal">
                    👉 目前该宝宝还没有任何测量日志，在左下侧输入数据并点击“确认录入”。
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-slate-150">
                    <table className="w-full text-xs text-left text-slate-700 border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-150 font-bold text-slate-700">
                          <th className="p-3">测量日期</th>
                          <th className="p-3">测算年龄</th>
                          <th className="p-3">身高 (cm)</th>
                          <th className="p-3">体重 (kg)</th>
                          <th className="p-3">BMI</th>
                          <th className="p-3">备注记录</th>
                          <th className="p-3 text-center">操作</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {activeChildMeasurements.slice().reverse().map((m) => {
                          return (
                            <tr key={m.id} className="hover:bg-slate-50/50 transition">
                              <td className="p-3 font-semibold text-slate-800 flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                {m.date}
                              </td>
                              <td className="p-3 font-medium text-slate-600">
                                {formatAgeInChinese(m.ageInMonths)}
                              </td>
                              <td className="p-3 text-slate-800 font-bold">{m.height} cm</td>
                              <td className="p-3 text-slate-800 font-bold">{m.weight} kg</td>
                              <td className="p-3 text-slate-500 font-mono">{m.bmi}</td>
                              <td className="p-3 text-slate-550 max-w-[150px] truncate" title={m.notes}>
                                {m.notes ?? <span className="text-slate-300">无备注</span>}
                              </td>
                              <td className="p-3 text-center">
                                <button
                                  onClick={() => handleDeleteMeasurement(m.id, m.date)}
                                  className="text-slate-400 hover:text-red-600 p-1 rounded hover:bg-slate-150 transition cursor-pointer"
                                  title="确认删除该测量记录"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Export Report Action Area */}
                {activeChild && activeChildMeasurements.length > 0 && (
                  <div className="flex justify-end pt-4 border-t border-slate-100 mt-4">
                    <button
                      onClick={() => window.print()}
                      className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white transition shadow-md hover:shadow-lg cursor-pointer ${uiTheme.primaryBg} ${uiTheme.primaryHover}`}
                    >
                      <Printer className="w-4 h-4" />
                      <span>导出 PDF 成长发育报告</span>
                    </button>
                  </div>
                )}
              </div>
            )}

          </section>

        </div>
      </main>

      {/* Brand Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-6 border-t border-slate-200/60 pt-6 text-center text-xs text-slate-400 space-y-1.5">
        <p className="font-bold text-slate-600 flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>儿童发育测评及科学评估系统 · 涛哥工作室荣誉出品</span>
        </p>
        <p>WHO 2006/2007 国际青少年儿童成长曲线及健康评定引擎驱动</p>
        <p className="text-[10px] font-mono text-slate-350">Copyright © 2026 TaoGe Studio. All rights reserved. 版权所有</p>
      </footer>
      </div>

      {/* High-Fidelity Professional Print-Only Medical Growth Assessment Report */}
      {activeChild && (
        <div className="hidden print:block bg-white text-slate-900 font-sans p-8 max-w-4xl mx-auto space-y-6">
          <div className="text-center border-b-2 pb-4 border-slate-300 space-y-2">
            <h1 className="text-2xl font-black tracking-tight text-slate-900">儿童生长发育综合评价与日常监护报告单</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Growth Assessment & Pediatric Health Evaluation Report</p>
            <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1 font-mono">
              <span>报告核算时间: {new Date().toLocaleString('zh-CN', { hour12: false })}</span>
              <span>WHO 2006/2007 国际儿童生长发育分龄标准</span>
              <span>评估报告编号: EV-WHO-{Date.now().toString().substring(4)}</span>
            </div>
          </div>

          {/* Child Information Card Grid */}
          <div className="space-y-3">
            <h2 className="text-xs font-black bg-slate-100 px-3 py-1.5 rounded text-slate-800 border-l-4 border-slate-705">
              一、儿童基本体质建档背景 (Demographics)
            </h2>
            <div className="grid grid-cols-3 gap-y-2 gap-x-6 text-[11px] bg-slate-50/50 p-4 rounded-xl border border-slate-200">
              <p><span className="text-slate-500 font-medium font-sans">儿童姓名:</span> <strong className="text-slate-900 text-xs">{activeChild.name}</strong></p>
              <p><span className="text-slate-500 font-medium font-sans">生理性别:</span> <strong className="text-slate-900 text-xs">{activeChild.gender === "boy" ? "男童 (Boy)" : "女童 (Girl)"}</strong></p>
              <p><span className="text-slate-500 font-medium font-sans">出生日期:</span> <strong className="text-slate-900 text-xs">{activeChild.birthDate}</strong></p>
              <p><span className="text-slate-500 font-medium font-sans">最后测量日期:</span> <strong className="text-slate-900 text-xs">{latestMeasurement?.date ?? "暂无数据"}</strong></p>
              <p><span className="text-slate-500 font-medium font-sans">最近测算年龄:</span> <strong className="text-slate-900 text-xs">{latestEvaluation ? `${latestEvaluation.formattedAge} (约 ${latestEvaluation.ageInMonths.toFixed(1)} 个月龄)` : "暂无"}</strong></p>
              <p><span className="text-slate-500 font-medium font-sans">累计物理记录点:</span> <strong className="text-slate-900 text-xs">{activeChildMeasurements.length} 笔体质记录</strong></p>
              {activeChild.notes && (
                <p className="col-span-3 text-[10px] text-slate-500 italic mt-1 border-t pt-1.5 border-dashed border-slate-200">
                  初始建档备注寄语: {activeChild.notes}
                </p>
              )}
            </div>
          </div>

          {/* Standards Evaluation Results Table */}
          {latestEvaluation && (
            <div className="space-y-3">
              <h2 className="text-xs font-black bg-slate-100 px-3 py-1.5 rounded text-slate-800 border-l-4 border-slate-705 border-slate-700">
                二、最新体格发育基准指标评定 (WHO Quantitative Assessment)
              </h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="border border-slate-200 rounded-xl p-3 text-center bg-white">
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block">📏 身高/身长水平 (Height)</span>
                  <span className="text-lg font-black block text-slate-800 my-1">{latestEvaluation.height} cm</span>
                  <span className={`inline-block text-[10px] px-2 py-0.2 rounded-full font-bold ${
                    latestEvaluation.heightEval.level === "deficient" || latestEvaluation.heightEval.level === "excessive"
                      ? "bg-rose-50 text-rose-700"
                      : "bg-emerald-50 text-emerald-700"
                  }`}>
                    等级: {latestEvaluation.heightEval.levelText}
                  </span>
                  <p className="text-[9px] text-slate-400 mt-1">分龄第 {latestEvaluation.heightEval.percentileText} 百分位</p>
                </div>

                <div className="border border-slate-200 rounded-xl p-3 text-center bg-white">
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block">⚖️ 家用测定体重 (Weight)</span>
                  <span className="text-lg font-black block text-slate-800 my-1">{latestEvaluation.weight} kg</span>
                  <span className={`inline-block text-[10px] px-2 py-0.2 rounded-full font-bold ${
                    latestEvaluation.weightEval.level === "deficient" || latestEvaluation.weightEval.level === "excessive"
                      ? "bg-rose-50 text-rose-700"
                      : "bg-emerald-50 text-emerald-700"
                  }`}>
                    等级: {latestEvaluation.weightEval.levelText}
                  </span>
                  <p className="text-[9px] text-slate-400 mt-1">分龄第 {latestEvaluation.weightEval.percentileText} 百分位</p>
                </div>

                <div className="border border-slate-200 rounded-xl p-3 text-center bg-white">
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block">🧬 体质比例指数 (BMI)</span>
                  <span className="text-lg font-black block text-slate-800 my-1">{latestEvaluation.bmi} kg/m²</span>
                  <span className={`inline-block text-[10px] px-2 py-0.2 rounded-full font-bold ${
                    latestEvaluation.bmiEval.level === "normal"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}>
                    匀称度: {latestEvaluation.bmiEval.levelText}
                  </span>
                  <p className="text-[9px] text-slate-400 mt-1">分龄第 {latestEvaluation.bmiEval.percentileText} 百分位</p>
                </div>
              </div>

              {/* Specialist assessment verdict */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-[11px] leading-relaxed">
                <span className="font-bold text-slate-800 block mb-1">📋 儿科成长医学建议 (Parenting Assessment):</span>
                <p className="text-slate-700">
                  {latestEvaluation.heightEval.level === "deficient" ? "检测提示当前儿童存在身高发育滞后，除摄足富钙因子和维生素D3外，更应激发核心关节的运动。 " : ""}
                  {latestEvaluation.bmiEval.level === "normal"
                    ? "结合WHO健康标准，该幼儿的生长密度、高宽及质量配比完全合格。身高和常备体重和谐匀称，展现了极佳的食物喂养控制和良性日常吸收节奏，建议原样高品质维持。"
                    : latestEvaluation.bmiEval.level === "deficient"
                    ? "分析判定体格倾向消瘦态。需排除阶段性挑食、消化吸收障碍或近期生病导致体质快速消耗，建议在日常膳食中优化添加高卵磷脂和微量高密度必需脂肪酸，并注意暖胃调理健康消化系统。"
                    : "体质分析提示儿童有超重/不匀称风险。需严格调优主食组成，尽量限制果汁乳饮料与晚间的饱腹点心喂养，加强白天的爬行、跑跳与平衡训练。"}
                </p>
              </div>
            </div>
          )}

          {/* Section: Growth Velocity Evaluation */}
          <div className="space-y-3">
            <h2 className="text-xs font-black bg-slate-100 px-3 py-1.5 rounded text-slate-800 border-l-4 border-slate-700">
              三、骨骼发育与生长加速度核定 (Dynamic Growth Velocity)
            </h2>
            {velocityEvaluation ? (
              velocityEvaluation.isTooShort ? (
                <p className="text-[11px] text-slate-500 italic bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                  ⚠️ 【动态速度因前后测试日期过近未满足精密核算阈值（需间隔30天以上）】: {velocityEvaluation.text}
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-4 text-[11px]">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5">
                    <p className="flex justify-between"><span className="text-slate-500">检测起讫总间隔:</span> <strong className="text-slate-800">{velocityEvaluation.intervalDays} 天</strong></p>
                    <p className="flex justify-between"><span className="text-slate-500">此跨度身高净变化:</span> <strong className="text-teal-700">+{velocityEvaluation.heightDiff} cm</strong></p>
                    <p className="flex justify-between"><span className="text-slate-500">此跨度体重净变化:</span> <strong className="text-teal-700">+{velocityEvaluation.weightDiff} kg</strong></p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-col justify-center space-y-1.5">
                    <p className="flex justify-between items-center">
                      <span className="text-slate-500 font-sans font-semibold">骨骼年化拉伸速度:</span> 
                      <span className={`font-bold px-2 py-0.5 rounded text-white ${
                        velocityEvaluation.heightHealthStatus.includes("慢") || velocityEvaluation.heightHealthStatus.includes("缓")
                          ? "bg-rose-500"
                          : "bg-emerald-600"
                      }`}>
                        {velocityEvaluation.heightVeloctyCmPerYear} cm/年
                      </span>
                    </p>
                    <p className="flex justify-between items-center"><span className="text-slate-500">体重年化转化增长:</span> <strong className="text-slate-800">+{velocityEvaluation.weightVelocityKgPerYear} kg/年</strong></p>
                  </div>
                  <p className="col-span-2 text-[11px] p-3 bg-cyan-50 text-cyan-950 rounded-xl leading-relaxed border border-cyan-150">
                    <strong>趋势诊断: {velocityEvaluation.heightHealthStatus}。</strong> {velocityEvaluation.speedVerdictText}
                  </p>
                </div>
              )
            ) : (
              <p className="text-[11px] text-slate-400 p-4 border border-dashed rounded-xl bg-slate-50 text-center">
                由于当前系统内仅留存 1 笔测定记录，未具备多次起讫变化点，无法测算骨骼拉高年化加速度。请在未来周期进行复查记录。
              </p>
            )}
          </div>

          {/* Section: Medical Prescription */}
          <div className="space-y-3">
            <h2 className="text-xs font-black bg-slate-100 px-3 py-1.5 rounded text-slate-800 border-l-4 border-slate-700">
              四、科学喂养、精细活动与成长处方 (Pediatric Health Prescription)
            </h2>
            <div className="space-y-3 text-[11px] leading-relaxed">
              {scientificAdvice.targeted.length > 0 && (
                <div className="bg-amber-50 p-3 rounded-lg border border-amber-200">
                  <strong className="text-amber-950 block mb-1">📌 特殊体格靶向策略：</strong>
                  {scientificAdvice.targeted.map((item, idx) => (
                    <p key={idx} className="text-slate-700 ml-1.5">★ {item}</p>
                  ))}
                </div>
              )}
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg space-y-2">
                <strong className="text-slate-855 block">{scientificAdvice.title} 重点科学培育要领：</strong>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-slate-600">
                  {scientificAdvice.adviceList.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-1.5">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Section: Tabular Log history */}
          <div className="space-y-3">
            <h2 className="text-xs font-black bg-slate-100 px-3 py-1.5 rounded text-slate-800 border-l-4 border-slate-700">
              五、系统登记历次健康测量明细账 (Historical Physical Log Sheet)
            </h2>
            <table className="w-full text-[10px] text-left border-collapse border border-slate-300">
              <thead>
                <tr className="bg-slate-100 font-bold border-b border-slate-300 text-slate-800">
                  <th className="p-2 border-r border-slate-300">测量日期</th>
                  <th className="p-2 border-r border-slate-300">测算生理月龄</th>
                  <th className="p-2 border-r border-slate-300">实测身高(cm)</th>
                  <th className="p-2 border-r border-slate-300">实测体重(kg)</th>
                  <th className="p-2 border-r border-slate-300">体质指数(BMI)</th>
                  <th className="p-2">家长补充生长日常随笔</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {activeChildMeasurements.slice().reverse().map((m) => {
                  const mStd = getStandardForAge(activeChild.gender, m.ageInMonths);
                  const hEval = evaluateValue(m.height, mStd.height).levelText;
                  const wEval = evaluateValue(m.weight, mStd.weight).levelText;
                  return (
                    <tr key={m.id} className="hover:bg-slate-50 text-slate-700 font-medium font-sans">
                      <td className="p-2 border-r border-slate-200 font-mono text-slate-900">{m.date}</td>
                      <td className="p-2 border-r border-slate-200">{formatAgeInChinese(m.ageInMonths)}</td>
                      <td className="p-2 border-r border-slate-200 text-slate-900 font-bold">{m.height} cm <span className="text-[9px] font-normal text-slate-400 font-sans">({hEval})</span></td>
                      <td className="p-2 border-r border-slate-200 text-slate-900 font-bold">{m.weight} kg <span className="text-[9px] font-normal text-slate-400 font-sans">({wEval})</span></td>
                      <td className="p-2 border-r border-slate-200 font-mono text-slate-600">{m.bmi}</td>
                      <td className="p-2 text-slate-500 italic font-sans">{m.notes ?? "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Signature Disclaimer Footer */}
          <div className="pt-6 border-t-2 border-slate-300 grid grid-cols-2 gap-4 text-[11px] text-slate-500 leading-snug">
            <div className="space-y-2 font-sans">
              <p className="text-[9px] text-slate-400 italic">
                * 科学说明：本评定报告算法完全依据世界卫生组织 (WHO) 规定的 0-18 周岁青少年儿童身高、体重与体质发育常态曲线。报告内容旨在辅助科学调护，评价非绝对临床诊断，最终的医学诊疗应当结合线下儿童保健专科医生的面诊结果。
              </p>
            </div>
            <div className="flex flex-col items-end justify-end space-y-3 font-sans">
              <div className="text-right space-y-1.5">
                <p className="font-bold text-slate-700">儿科日常保健 / 监护签字 (Signature): _____________________</p>
                <p className="text-[9px] text-slate-400 font-mono">报告数字指纹(Ver.): {Date.now().toString(16).substring(4).toUpperCase()}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
