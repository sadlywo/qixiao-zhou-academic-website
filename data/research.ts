export const researchInterests = [
  {
    title: {
      zh: "鲁棒本体感知与惯性数据建模",
      en: "Robust Proprioception and Inertial Data Modeling"
    },
    description: {
      zh: "围绕 IMU/MEMS 等本体传感器，研究缺失、噪声与异常条件下的数据恢复与感知可靠性，为机器人与智能装备提供高质量时序输入。",
      en: "Recovering reliable IMU/MEMS observations under missingness, noise, and anomalies to provide high-quality temporal inputs for robots and intelligent equipment."
    }
  },
  {
    title: {
      zh: "物理信息时序学习",
      en: "Physics-Informed Temporal Learning"
    },
    description: {
      zh: "融合时空相关性、运动约束与惯性方程，研究深度时序模型的传感数据插补、预测及跨场景泛化能力。",
      en: "Combining spatiotemporal structure, motion constraints, and inertial equations for sensor imputation, forecasting, and cross-scenario generalization."
    }
  },
  {
    title: {
      zh: "多传感器融合与时空建模",
      en: "Multi-Sensor Fusion and Spatiotemporal Modeling"
    },
    description: {
      zh: "研究多传感器数据同步、特征融合和时空关联建模，连接现场感知、数据质量与状态估计。",
      en: "Studying multi-sensor synchronization, feature fusion, and spatiotemporal relationships across field sensing, data quality, and state estimation."
    }
  },
  {
    title: {
      zh: "复杂环境智能监测",
      en: "Intelligent Monitoring in Complex Environments"
    },
    description: {
      zh: "面向海洋原位监测、地层形变与装备状态感知，开展智能传感算法和软硬件一体化系统研究。",
      en: "Developing intelligent sensing algorithms and integrated systems for marine in-situ monitoring, strata deformation, and equipment-state perception."
    }
  }
] as const;

export const metrics = [
  { value: "17", label: { zh: "SCI 论文", en: "SCI Papers" } },
  { value: "6", label: { zh: "第一 / 共同第一作者论文", en: "First / Co-first Author Papers" } },
  { value: "19", label: { zh: "授权发明专利", en: "Granted Invention Patents" } },
  { value: "4", label: { zh: "授权软件著作权", en: "Software Copyrights" } }
] as const;

export const researchStatisticsNote = {
  zh: "成果总数依据 2026-10-15 科研作品集；SCI 总数为作品集统计口径，逐篇论文与在审稿件分别展示。",
  en: "Output totals follow the research portfolio dated 2026-10-15. The SCI total is portfolio-reported; individual publications and manuscripts under review are listed separately."
} as const;
