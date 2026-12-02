import type { LocalizedString } from "./types";

export type ProjectVisual = {
  stages: [LocalizedString, LocalizedString, LocalizedString];
  caption: LocalizedString;
};

// Conceptual workflows summarize the existing project descriptions, not experimental results.
export const projectVisuals: Record<string, ProjectVisual> = {
  "dock-sediment-deformation": {
    stages: [
      { zh: "MEMS 阵列 · 原位采集", en: "MEMS array · In-situ sensing" },
      { zh: "时空插补 · 特征提取", en: "Spatiotemporal imputation" },
      { zh: "PSO-VMD-LSTM · 形变预测", en: "PSO-VMD-LSTM · Forecasting" }
    ],
    caption: { zh: "联合水平与垂直传感阵列，连接现场观测、数据恢复和地层形变预测。", en: "Horizontal and vertical arrays connect field observations, data recovery and strata-deformation forecasting." }
  },
  "submarine-pipeline-health-monitoring": {
    stages: [
      { zh: "管道 MEMS 阵列", en: "Pipeline MEMS array" },
      { zh: "卡尔曼滤波 · 姿态解算", en: "Kalman filter · Attitude" },
      { zh: "三维重构 · 远程监测", en: "3D reconstruction · Monitoring" }
    ],
    caption: { zh: "由加速度、角速度与姿态数据重建管道形态，支持可视化与远程传输。", en: "Reconstructing pipeline geometry from inertial observations for visualization and remote transmission." }
  },
  "seabed-hydrate-mound-monitoring": {
    stages: [
      { zh: "三维传感网络", en: "3D sensor network" },
      { zh: "姿态解算 · 形变计算", en: "Attitude · Deformation" },
      { zh: "水合物丘原位监测", en: "In-situ mound monitoring" }
    ],
    caption: { zh: "利用多节点观测与三维可视化，为水合物丘演化研究提供数据。", en: "Multi-node observations and 3D visualization support studies of hydrate-mound evolution." }
  },
  "port-dredging-intelligent-monitoring": {
    stages: [
      { zh: "MEMS · 光纤光栅", en: "MEMS · Fiber Bragg gratings" },
      { zh: "形变 · 应力应变", en: "Deformation · Stress / strain" },
      { zh: "装备状态 · 智能监控", en: "Equipment-state monitoring" }
    ],
    caption: { zh: "融合多源观测，评估码头地层、桩基与清淤装备状态。", en: "Combining observations to assess strata, pile foundations and dredging equipment." }
  },
  "cezhen-submarine-pipeline-mapping": {
    stages: [
      { zh: "管道传感数据采集", en: "Pipeline data acquisition" },
      { zh: "滤波 · 坐标重构", en: "Filtering · Coordinate recovery" },
      { zh: "三维测绘 · 缺陷定位", en: "3D mapping · Defect localization" }
    ],
    caption: { zh: "将传感器观测转换为管道三维形态，支持变形缺陷定位与评估。", en: "Converting sensor observations into pipeline geometry for deformation-defect localization and assessment." }
  },
  "underwater-hydraulic-manipulator-control": {
    stages: [
      { zh: "运动学 · 液压建模", en: "Kinematic · Hydraulic models" },
      { zh: "MATLAB · AMESim 仿真", en: "MATLAB · AMESim simulation" },
      { zh: "轨迹跟踪 · 性能评估", en: "Trajectory tracking · Evaluation" }
    ],
    caption: { zh: "通过建模与参数仿真，研究高负载、强扰动下的水下机械臂控制。", en: "Models and parameter simulations support underwater manipulation under high loads and disturbances." }
  }
};
