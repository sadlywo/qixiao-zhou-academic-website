import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "dock-sediment-deformation",
    title: {
      zh: "码头淤泥区地层形变监测及预测技术研究",
      en: "Strata Deformation Monitoring and Prediction in Dock Sediment Areas"
    },
    period: "2023.10-2024.10",
    role: {
      zh: "第一学生负责人",
      en: "Lead student investigator"
    },
    source: {
      zh: "浙江省一般科研项目，Y202353199",
      en: "Zhejiang Provincial Research Project, Y202353199"
    },
    description: {
      zh: "负责总体方案、团队协作与进度管理，构建水平与垂直 MEMS 传感阵列及立体监测网络，研究时空关联缺失数据插补和 PSO-VMD-LSTM 预测方法，并在惠民桥码头与宁波舟山港完成现场验证。测试集 R² 最高达到 0.937，项目形成 4 篇 SCI 论文、2 项发明专利和 3 项软件著作权。",
      en: "Led the system design, team coordination, and schedule; built horizontal and vertical MEMS arrays for three-dimensional monitoring; and studied spatiotemporal imputation and PSO-VMD-LSTM forecasting. Field trials at Huimin Bridge Wharf and Ningbo-Zhoushan Port achieved a best test-set R² of 0.937 and supported four SCI papers, two invention patents, and three software copyrights."
    },
    keywords: [
      { zh: "码头淤泥区", en: "Dock sediment" },
      { zh: "形变预测", en: "Deformation prediction" },
      { zh: "PSO-VMD-LSTM", en: "PSO-VMD-LSTM" }
    ]
  },
  {
    id: "submarine-pipeline-health-monitoring",
    title: {
      zh: "海底管道健康状况实时监测方法研究",
      en: "Real-time Health Monitoring Methods for Submarine Pipelines"
    },
    period: "2022.09-2023.09",
    role: {
      zh: "第一学生负责人",
      en: "Lead student investigator"
    },
    source: {
      zh: "国家级创新训练项目，No. 202210335131",
      en: "National College Student Innovation Training Program, No. 202210335131"
    },
    description: {
      zh: "负责方案设计、器件选型、监测算法、软件开发与项目协调。系统利用 MEMS 阵列采集管道加速度、角速度和姿态数据，结合卡尔曼滤波、坐标递推与三维重构还原管道形态，并通过 Qt、RS-485、SD 卡和北斗通信实现可视化、同步采集与远程传输。",
      en: "Led system design, component selection, monitoring algorithms, software development, and project coordination. The system combined a MEMS array with Kalman filtering, coordinate recursion, and 3D reconstruction, while Qt, RS-485, SD storage, and BeiDou communication supported visualization, synchronized acquisition, and remote transmission."
    },
    keywords: [
      { zh: "海底管道", en: "Submarine pipeline" },
      { zh: "实时监测", en: "Real-time monitoring" },
      { zh: "三维重构", en: "3D reconstruction" }
    ]
  },
  {
    id: "cast-doctoral-sponsorship",
    title: {
      zh: "中国科协青年科技人才培育工程博士生专项计划",
      en: "CAST Young Science and Technology Talent Development Program — Doctoral Student Track"
    },
    period: "2025",
    role: { zh: "2025 年度入选者", en: "Selected in the 2025 cohort" },
    source: {
      zh: "中国科协；培育学会：中国仪器仪表学会",
      en: "China Association for Science and Technology (CAST); cultivating society: China Instrument and Control Society"
    },
    description: {
      zh: "入选 2025 年度中国科协青年科技人才培育工程博士生专项计划，培育学会为中国仪器仪表学会，支持博士阶段科研能力提升与学术交流。",
      en: "Selected for the 2025 doctoral student track of CAST's young science and technology talent development program, with the China Instrument and Control Society as the cultivating society, supporting doctoral research development and academic exchange."
    },
    keywords: [
      { zh: "中国科协", en: "CAST" },
      { zh: "博士生专项", en: "Doctoral sponsorship" },
      { zh: "中国仪器仪表学会", en: "China Instrument and Control Society" }
    ]
  },
  {
    id: "seabed-hydrate-mound-monitoring",
    title: {
      zh: "海底水合物丘生长与消亡原位监测机理与方法研究",
      en: "In-situ Monitoring Mechanisms and Methods for the Growth and Dissipation of Submarine Hydrate Mounds"
    },
    period: "2019.01-2024.03",
    role: {
      zh: "参与",
      en: "Participant"
    },
    source: {
      zh: "国家自然科学基金面上项目，No. 4197060386",
      en: "National Natural Science Foundation of China, No. 4197060386"
    },
    description: {
      zh: "参与三维 MEMS 传感网络的方案设计、节点布设与软硬件联调，开展传感数据预处理、姿态解算、地层形变计算和三维可视化，并协助完成现场试验与科研论文撰写，为深海水合物丘演化的长期原位监测提供数据支撑。",
      en: "Contributed to the design, deployment, and integration of a three-dimensional MEMS sensor network; processed sensor observations for attitude estimation, strata-deformation calculation, and 3D visualization; and supported field experiments and publications on long-term hydrate-mound monitoring."
    },
    keywords: [
      { zh: "海底水合物丘", en: "Submarine hydrate mounds" },
      { zh: "原位监测", en: "In-situ monitoring" },
      { zh: "海底地层", en: "Seabed strata" }
    ]
  },
  {
    id: "port-dredging-intelligent-monitoring",
    title: {
      zh: "海洋科技关键技术、装备研发及应用示范-大型港口码头后方清淤减载装备与智能监控技术",
      en: "Key Marine Technology, Equipment R&D and Application Demonstration: Intelligent Monitoring for Port Dredging and Unloading Equipment"
    },
    period: "2021.01-2024.03",
    role: {
      zh: "参与",
      en: "Participant"
    },
    source: {
      zh: "浙江省重点研发计划项目，No. 2021C03014",
      en: "Zhejiang Key R&D Program, No. 2021C03014"
    },
    description: {
      zh: "参与智能监测系统设计、传感器选型布设与数据采集，利用 MEMS 和光纤光栅等传感器分析淤泥区地层形变、桩基应力应变及装备运行状态，并协助完成清淤装备与监测系统联调、码头现场试验和数据有效性验证。",
      en: "Contributed to monitoring-system design, sensor deployment, and data acquisition using MEMS and fiber Bragg grating sensors to assess strata deformation, pile-foundation stress and strain, and equipment state; also supported system integration, dock trials, and data validation."
    },
    keywords: [
      { zh: "港口装备", en: "Port equipment" },
      { zh: "智能监控", en: "Intelligent monitoring" },
      { zh: "海洋工程", en: "Marine engineering" }
    ]
  },
  {
    id: "cezhen-submarine-pipeline-mapping",
    title: {
      zh: "册镇海底管道变形缺陷三维精准测绘",
      en: "Three-dimensional Precision Mapping of Deformation Defects in Cezhen Submarine Pipelines"
    },
    period: "2020.09-2023.09",
    role: {
      zh: "参与",
      en: "Participant"
    },
    source: {
      zh: "校企合作项目",
      en: "Industry-university collaboration project"
    },
    description: {
      zh: "参与测绘系统的传感器选型、数据采集与软硬件联调，研究传感数据滤波、姿态解算、坐标重构和三维可视化算法，并完成模拟管道试验、参数调试、误差分析与现场测试，为管道缺陷定位和健康评估提供依据。",
      en: "Supported sensor selection, acquisition, and system integration; developed filtering, attitude-estimation, coordinate-reconstruction, and 3D visualization methods; and contributed to simulated-pipeline tests, parameter tuning, error analysis, and field validation."
    },
    keywords: [
      { zh: "海底管道", en: "Submarine pipeline" },
      { zh: "三维测绘", en: "3D mapping" },
      { zh: "变形缺陷", en: "Deformation defects" }
    ]
  },
  {
    id: "underwater-hydraulic-manipulator-control",
    title: {
      zh: "水下液压机械臂精密运动控制方法研究",
      en: "Precision Motion Control Methods for an Underwater Hydraulic Manipulator"
    },
    period: "2020.09-2021.06",
    role: {
      zh: "参与",
      en: "Participant"
    },
    source: {
      zh: "校级创新训练项目",
      en: "University-level innovation training project"
    },
    description: {
      zh: "参与水下液压机械臂运动学与液压系统建模，使用 MATLAB 和 AMESim 开展控制参数仿真、轨迹跟踪与运动性能评估，为高负载、强扰动和非线性条件下的精密控制研究提供支持。",
      en: "Contributed to kinematic and hydraulic-system modeling, using MATLAB and AMESim to evaluate control parameters, trajectory tracking, and motion performance under high loads, disturbances, and nonlinear dynamics."
    },
    keywords: [
      { zh: "液压机械臂", en: "Hydraulic manipulator" },
      { zh: "运动控制", en: "Motion control" },
      { zh: "MATLAB / AMESim", en: "MATLAB / AMESim" }
    ]
  },
];
