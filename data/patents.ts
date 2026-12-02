import type { Patent, PatentStatus, SoftwareCopyright } from "./types";

export const patentSummary = {
  granted: 19,
  published: 10,
  representative: 6,
  asOf: "2026-10-18",
  publishedScope: "Historical CV count; not a current count of pending applications"
} as const;

const statuses: Record<PatentStatus, Patent["status"]> = {
  granted: { zh: "授权", en: "Granted" },
  published: { zh: "公开", en: "Published application" },
  unknown: { zh: "授权信息待核", en: "Grant details to verify" }
};

export const patents: Patent[] = [
  {
    id: "soft-mounted-imu-artifact-compensation",
    title: {
      zh: "一种软附着惯性测量单元伪影补偿方法及装置",
      en: "Method and Device for Compensating Artifacts in a Soft-Mounted Inertial Measurement Unit"
    },
    publicationNumber: "CN122329368B",
    date: "2026.09.04",
    year: 2026,
    statusKey: "granted",
    status: statuses.granted,
    inventors: {
      zh: "李铁风*，周琦骁，胡益铭等",
      en: "Tiefeng Li*, Qixiao Zhou, Yiming Hu, et al."
    },
    summary: {
      zh: "通过对软附着与刚性参考 IMU 信号进行时间对齐和窗口切分，构建附着状态感知残差时序网络，在不同运动条件下补偿软附着引入的运动伪影。",
      en: "Aligns soft-mounted and rigid-reference IMU signals and uses an attachment-state-aware residual temporal network to compensate motion artifacts across operating conditions."
    },
    keywords: [
      { zh: "软附着 IMU", en: "Soft-mounted IMU" },
      { zh: "伪影补偿", en: "Artifact compensation" },
      { zh: "残差时序建模", en: "Residual temporal modeling" }
    ],
    selected: true
  },
  {
    id: "imu-missing-data-imputation",
    title: {
      zh: "一种惯性测量单元的缺失数据插补方法及装置",
      en: "Method and Device for Imputing Missing Data from an Inertial Measurement Unit"
    },
    publicationNumber: "CN122015832B",
    date: "2026.08.11",
    year: 2026,
    statusKey: "granted",
    status: statuses.granted,
    inventors: {
      zh: "李铁风*，周琦骁，朱许胤等",
      en: "Tiefeng Li*, Qixiao Zhou, Xuyin Zhu, et al."
    },
    summary: {
      zh: "以基线插补与残差观测构造缺失感知特征，并行利用双向 LNN 与双向 LSTM 提取时序信息，通过不确定性感知的自适应融合获得物理一致的插补结果。",
      en: "Builds missingness-aware residual features and combines parallel bidirectional LNN and LSTM branches through uncertainty-aware adaptive fusion for physically consistent IMU imputation."
    },
    keywords: [
      { zh: "IMU 缺失数据", en: "IMU missing data" },
      { zh: "BiLNN-BiLSTM", en: "BiLNN-BiLSTM" },
      { zh: "自适应融合", en: "Adaptive fusion" }
    ],
    selected: true
  },
  {
    id: "tidal-flat-strata-prediction",
    title: {
      zh: "一种潮滩浅地层形变预测装置及方法",
      en: "Device and Method for Predicting Deformation of Shallow Strata in Tidal Flats"
    },
    publicationNumber: "CN119642774B",
    date: "2025.09.05",
    year: 2025,
    statusKey: "granted",
    status: statuses.granted,
    inventors: {
      zh: "陈家旺*，周琦骁，葛勇强等",
      en: "Jiawang Chen*, Qixiao Zhou, Yongqiang Ge, et al."
    },
    summary: {
      zh: "以垂直贯入浅地层的 MEMS 传感阵列联合降雨量和潮位数据，构造分区状态序列并输入不同预测模型，实现潮滩浅地层未来形变的有效预测。",
      en: "Combines a vertically embedded MEMS sensor array with rainfall and tide observations, then applies cluster-specific models to predict future deformation of shallow tidal-flat strata."
    },
    keywords: [
      { zh: "浅地层形变", en: "Shallow-strata deformation" },
      { zh: "MEMS 传感阵列", en: "MEMS sensor array" },
      { zh: "环境驱动预测", en: "Environment-driven prediction" }
    ],
    selected: true
  },
  {
    id: "array-terrain-data-processing",
    title: {
      zh: "一种阵列式地形测量数据处理方法、装置、介质及产品",
      en: "Method, Device, Medium, and Product for Processing Array-Based Terrain Measurement Data"
    },
    publicationNumber: "CN118484620A",
    date: "2024.08.13",
    year: 2024,
    statusKey: "unknown",
    status: statuses.unknown,
    inventors: {
      zh: "陈家旺*，周琦骁，葛勇强等",
      en: "Jiawang Chen*, Qixiao Zhou, Yongqiang Ge, et al."
    },
    summary: {
      zh: "将阵列式地形测量数据重组为多节点矩阵，先以均值完成初步补缺，再利用补缺值预测模型迭代修复，提高地形测量数据的填补精度。",
      en: "Reshapes array-based terrain measurements into multi-node matrices, applies initial mean imputation, and refines the estimates with a predictive model to improve data-recovery accuracy."
    },
    keywords: [
      { zh: "阵列测量", en: "Array measurement" },
      { zh: "数据插补", en: "Data imputation" },
      { zh: "地形监测", en: "Terrain monitoring" }
    ],
    selected: false
  },
  {
    id: "muddy-terrain-prediction-monitoring",
    title: {
      zh: "一种淤泥质地形预测监测方法、系统及电子设备",
      en: "Method, System, and Electronic Device for Predicting and Monitoring Muddy Terrain"
    },
    publicationNumber: "CN117648639A",
    date: "2024.03.05",
    year: 2024,
    statusKey: "unknown",
    status: statuses.unknown,
    inventors: {
      zh: "陈家旺*，周琦骁，葛勇强等",
      en: "Jiawang Chen*, Qixiao Zhou, Yongqiang Ge, et al."
    },
    summary: {
      zh: "利用粒子群算法优化变分模态分解，将形变序列拆分为频响与趋势分量并分别预测，汇总得到当前时段的淤泥质地形形变结果，提高监测预测精度。",
      en: "Uses particle-swarm-optimized variational mode decomposition to forecast frequency-response and trend components separately, improving deformation prediction for muddy terrain."
    },
    keywords: [
      { zh: "PSO-VMD", en: "PSO-VMD" },
      { zh: "形变预测", en: "Deformation prediction" },
      { zh: "淤泥质地形", en: "Muddy terrain" }
    ],
    selected: false
  },
  {
    id: "pipeline-clamp-sealing-inspection",
    title: {
      zh: "一种海底管道夹具的密封性检测装置及方法",
      en: "Device and Method for Testing the Sealing Performance of a Submarine Pipeline Clamp"
    },
    publicationNumber: "CN116698300B",
    date: "2026.03.31",
    year: 2026,
    statusKey: "granted",
    status: statuses.granted,
    inventors: {
      zh: "陈家旺*，周琦骁，葛晗等",
      en: "Jiawang Chen*, Qixiao Zhou, Han Ge, et al."
    },
    summary: {
      zh: "通过可移动检测机构在海底管道夹具不同区段形成测量区域，利用超声时间间隔估算流量并判断泄漏，实现布放完成后的分段密封性快速检测。",
      en: "Moves an ultrasonic inspection assembly along a submarine pipeline clamp, estimates flow from timing data, and evaluates leakage section by section after deployment."
    },
    keywords: [
      { zh: "海底管道夹具", en: "Submarine pipeline clamp" },
      { zh: "超声检测", en: "Ultrasonic inspection" },
      { zh: "密封性评估", en: "Sealing assessment" }
    ],
    selected: false
  }
];

export const softwareCopyrights: SoftwareCopyright[] = [
  {
    id: "mems-node-angle-displacement-analysis",
    title: {
      zh: "基于 MEMS 传感阵列的节点角度/位移实时多功能分析软件",
      en: "Real-Time Multifunctional Node Angle and Displacement Analysis Software Based on a MEMS Sensor Array"
    },
    authors: {
      zh: "陈家旺*，周琦骁等",
      en: "Jiawang Chen*, Qixiao Zhou, et al."
    },
    status: { zh: "授权", en: "Registered" }
  },
  {
    id: "mems-node-displacement-prediction",
    title: {
      zh: "基于 MEMS 传感阵列节点位移的多方法预测分析软件",
      en: "Multi-Method Predictive Analysis Software for Node Displacement in a MEMS Sensor Array"
    },
    authors: {
      zh: "陈家旺*，周琦骁等",
      en: "Jiawang Chen*, Qixiao Zhou, et al."
    },
    status: { zh: "授权", en: "Registered" }
  },
  {
    id: "mems-missing-data-generation-imputation",
    title: {
      zh: "基于 MEMS 传感阵列的缺失数据生成与插补软件",
      en: "Missing-Data Generation and Imputation Software Based on a MEMS Sensor Array"
    },
    authors: {
      zh: "陈家旺*，周琦骁等",
      en: "Jiawang Chen*, Qixiao Zhou, et al."
    },
    status: { zh: "授权", en: "Registered" }
  },
  {
    id: "tidal-flat-strata-deformation-visualization",
    title: {
      zh: "基于传感阵列的潮滩浅地层形变分析可视化软件",
      en: "Visualization Software for Tidal-Flat Shallow-Strata Deformation Analysis Based on a Sensor Array"
    },
    authors: {
      zh: "陈家旺*，周琦骁等",
      en: "Jiawang Chen*, Qixiao Zhou, et al."
    },
    status: { zh: "授权", en: "Registered" }
  }
];
