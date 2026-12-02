import type { LocalizedString } from "./types";

export type IpSubmission = {
  id: string;
  date: string | null;
  kind: "patent" | "software";
  title: LocalizedString;
  status: "submitted" | "submitted-for-review";
  ownership?: "personal";
};

export const submissionStatusLabels: Record<IpSubmission["status"], LocalizedString> = {
  submitted: { zh: "提交申请", en: "Application submitted" },
  "submitted-for-review": { zh: "提交审查", en: "Submitted for review" }
};

// Dates, titles and submission states supplied by the owner; null dates were not specified.
// Separate from numbered patents and registered software; no numbers or grants inferred.
export const ipSubmissions: IpSubmission[] = [
  {
    id: "time-augmented-path-signature-inertial-prediction", date: null, kind: "patent", status: "submitted",
    title: { zh: "一种时间增强二阶路径签名的惯性预测方法及系统", en: "An Inertial Prediction Method and System Using Time-Augmented Second-Order Path Signatures" }
  },
  {
    id: "inertial-attachment-agent-workstation", date: "2026-11-06", kind: "patent", status: "submitted",
    title: { zh: "一种惯性附着实验智能体工作站及附着条件优选方法", en: "An Agent Workstation for Inertial Attachment Experiments and a Method for Selecting Attachment Conditions" }
  },
  {
    id: "slip-compensated-flexible-array", date: "2026-11-06", kind: "patent", status: "submitted",
    title: { zh: "一种滑移补偿型柔性阵列及表面样貌重构方法", en: "A Slip-Compensated Flexible Array and Surface Morphology Reconstruction Method" }
  },
  {
    id: "tendon-driven-shape-control-software", date: "2026-11-04", kind: "software", status: "submitted-for-review",
    title: { zh: "绳驱柔性形态控制与状态监测软件V1.0", en: "Tendon-Driven Flexible Shape Control and State Monitoring Software V1.0" }
  },
  {
    id: "daylog-shared-video-software", date: "2026-11-04", kind: "software", status: "submitted", ownership: "personal",
    title: { zh: "DayLog多人日常视频记录与共享软件", en: "DayLog Multi-User Daily Video Recording and Sharing Software" }
  },
  {
    id: "continuum-shape-self-drift-calibration", date: "2026-11-01", kind: "patent", status: "submitted",
    title: { zh: "一种连续体三维形态估计的自漂移校准方法及系统", en: "A Self-Drift Calibration Method and System for Three-Dimensional Shape Estimation of a Continuum" }
  },
  {
    id: "compliant-interface-inertial-sensing", date: "2026-10-28", kind: "patent", status: "submitted-for-review",
    title: { zh: "一种基于柔顺界面动态响应的惯性感知方法及系统", en: "An Inertial Sensing Method and System Based on the Dynamic Response of a Compliant Interface" }
  },
  {
    id: "research-weekly-report-software", date: "2026-10-20", kind: "software", status: "submitted-for-review",
    title: { zh: "科研周报自动生成软件", en: "Automated Research Weekly Report Generation Software" }
  },
  {
    id: "dual-sided-pressure-fin-ranging", date: "2026-10-03", kind: "patent", status: "submitted-for-review",
    title: { zh: "一种双面压力阵列摆动鱼鳍及其水下感知测距方法", en: "An Oscillating Fin with a Dual-Sided Pressure Array and Its Underwater Perception and Ranging Method" }
  },
  {
    id: "flexible-arm-posture-shape-software", date: "2026-09-28", kind: "software", status: "submitted-for-review",
    title: { zh: "柔性臂多节点姿态与弯曲形态重构软件V2.0", en: "Flexible Arm Multi-Node Attitude and Bending Shape Reconstruction Software V2.0" }
  },
  {
    id: "hasel-experiment-analysis-software", date: "2026-09-28", kind: "software", status: "submitted-for-review",
    title: { zh: "HASEL软体驱动器实验平台数据采集与分析软件V2.0", en: "HASEL Soft Actuator Experimental Platform Data Acquisition and Analysis Software V2.0" }
  },
  {
    id: "continuum-shape-force-simulation-software", date: "2026-09-20", kind: "software", status: "submitted-for-review",
    title: { zh: "柔性连续体形态仿真和力感知软件", en: "Flexible Continuum Shape Simulation and Force Sensing Software" }
  },
  {
    id: "weighing-draw-wire-paired-measurement-software", date: "2026-09-17", kind: "software", status: "submitted-for-review",
    title: { zh: "称重和拉绳时序配对测量软件", en: "Time-Series Paired Measurement Software for Weighing and Draw-Wire Sensing" }
  }
];
