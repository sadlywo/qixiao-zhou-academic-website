export const education = [
  {
    degree: {
      zh: "海洋技术与工程，硕博连读",
      en: "Integrated M.S.-Ph.D. Program, Ocean Technology and Engineering"
    },
    institution: { zh: "浙江大学", en: "Zhejiang University" },
    period: {
      zh: "2022.09-至今（预计 2027.06 毕业）",
      en: "2022.09-Present (expected 2027.06)"
    },
    detail: {
      zh: "导师：李铁风、陈家旺；研究方向：智能传感网络。",
      en: "Advisors: Tiefeng Li and Jiawang Chen; research direction: intelligent sensor networks."
    }
  },
  {
    degree: {
      zh: "海洋工程与技术，工学学士",
      en: "B.Eng., Ocean Engineering and Technology"
    },
    institution: { zh: "浙江大学", en: "Zhejiang University" },
    period: { zh: "2018.09-2022.06", en: "2018.09-2022.06" },
    detail: {
      zh: "本科绩点排名前 5%。",
      en: "Undergraduate GPA ranked in the top 5%."
    }
  }
] as const;

export const skillGroups = [
  {
    title: { zh: "编程与 AI", en: "Programming and AI" },
    items: [
      { zh: "Python", en: "Python" },
      { zh: "MATLAB", en: "MATLAB" },
      { zh: "C/C++", en: "C/C++" },
      { zh: "PyTorch", en: "PyTorch" },
      { zh: "深度时序模型开发、训练与评估", en: "Deep temporal model development, training, and evaluation" }
    ]
  },
  {
    title: { zh: "嵌入式与机器人", en: "Embedded Systems and Robotics" },
    items: [
      { zh: "STM32", en: "STM32" },
      { zh: "ESP32", en: "ESP32" },
      { zh: "ROS 2", en: "ROS 2" },
      { zh: "传感器采集与软硬件联调", en: "Sensor acquisition and hardware-software integration" }
    ]
  },
  {
    title: { zh: "边缘 AI 部署", en: "Edge AI Deployment" },
    items: [
      { zh: "Linux (Ubuntu)", en: "Linux (Ubuntu)" },
      { zh: "Jetson", en: "Jetson" },
      { zh: "ONNX", en: "ONNX" },
      { zh: "模型转换、端侧推理与边缘计算", en: "Model conversion, on-device inference, and edge computing" }
    ]
  },
  {
    title: { zh: "设计与仿真", en: "Design and Simulation" },
    items: [
      { zh: "SolidWorks", en: "SolidWorks" },
      { zh: "COMSOL Multiphysics", en: "COMSOL Multiphysics" },
      { zh: "机械结构建模与多物理场仿真", en: "Mechanical modeling and multiphysics simulation" }
    ]
  },
  {
    title: { zh: "AI 研发工具", en: "AI Development Tools" },
    items: [
      { zh: "Codex", en: "Codex" },
      { zh: "Claude Code", en: "Claude Code" },
      { zh: "代码开发、调试测试、重构与技术文档", en: "Coding, debugging, testing, refactoring, and technical documentation" }
    ]
  }
] as const;

export const publicationSummary = [
  { zh: "SCI 论文 17 篇（2026-10-15 作品集统计）", en: "17 SCI papers (reported in the 2026-10-15 portfolio)" },
  { zh: "第一 / 共同第一作者论文 6 篇", en: "6 first / co-first author papers" },
  { zh: "在投 / 审 SCI 论文 2 篇", en: "2 SCI manuscripts under review" },
  { zh: "EI 会议论文 2 篇", en: "2 EI conference papers" },
  { zh: "授权发明专利 19 项", en: "19 granted invention patents" },
  { zh: "去重专利申请 28 项（含授权、公开等状态）", en: "28 distinct patent applications across all statuses" },
  { zh: "授权软件著作权 4 项", en: "4 registered software copyrights" }
] as const;
