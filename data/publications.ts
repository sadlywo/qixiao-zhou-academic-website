import type { Publication } from "./types";

const placeholderLinks = {
  pdf: "#",
  doi: "#",
  code: "#",
  bibtex: "#"
};

export const publications: Publication[] = [
  {
    id: "zhou-2026-imu-benchmark",
    title:
      "Benchmarking Data-Driven Imputation Methods for IMU Sensors: A Comprehensive Evaluation Across Scenarios and Parameters",
    authors: "Q. Zhou, X. Zhu, T. Li*, et al.",
    venue: "IEEE Sensors Journal",
    year: 2026,
    status: "Accepted",
    type: "Journal Article",
    tags: ["IMU/MEMS", "Missing Data", "Benchmarking", "Sensor Data"],
    links: {
      ...placeholderLinks,
      doi: "https://doi.org/10.1109/JSEN.2026.3673176"
    },
    abstractImage: {
      src: "/images/publications/abstract-missing-imputation-benchmarking.jpg",
      alt: "Graphical abstract for benchmarking data-driven IMU sensor imputation methods."
    },
    selected: true
  },
  {
    id: "zhou-2026-physics-informed-gated-hybrid",
    title:
      "Physics-Informed Gated Hybrid Network for IMU Missing Data Imputation: An Integrated BiLNN-BiLSTM Model",
    authors: "Q. Zhou, Z. Ding, T. Li*, et al.",
    venue: "Fundamental Research",
    year: 2026,
    status: "Under review",
    reviewRound: 1,
    authorPosition: 1,
    type: "Journal Article",
    tags: ["Physics-Informed Learning", "BiLSTM", "Missing Data", "IMU/MEMS"],
    links: placeholderLinks,
    abstractImage: {
      src: "/images/publications/abstract-lnn-imputation.png",
      alt: "Graphical abstract for a physics-informed gated hybrid network for IMU missing data imputation."
    },
    selected: true
  },
  {
    id: "zhou-2026-tact-crawl-space-traversal",
    title: "TACT: Top-Contact Admittance-Guided Compliance Training for Proprioceptive Crawl-Space Traversal",
    authors: "",
    venue: "IEEE Robotics and Automation Letters (RA-L)",
    year: 2026,
    status: "Accepted",
    authorPosition: 3,
    type: "Journal Article",
    tags: ["Proprioception", "Admittance Control", "Compliance Training", "Crawl-Space Traversal"],
    links: placeholderLinks,
    selected: true
  },
  {
    id: "zhou-paired-fin-surface-pressure",
    title: "Paired Fin-Surface Pressure Patterns for Short-Window Motion and Inflow Estimation",
    authors: "",
    venue: "OCEANS",
    year: null,
    status: "Under review",
    type: "Conference Paper",
    tags: ["Fin-Surface Pressure", "Motion Estimation", "Inflow Estimation"],
    links: placeholderLinks,
    selected: true
  },
  {
    id: "zhou-2026-flexible-mems-sediment-deformation-coupling",
    title: "Deformation Coupling between Flexible MEMS Sensor Arrays and Seabed Sediments: Mechanical Modeling, CEL Simulations, and Laboratory Tests",
    authors: "",
    venue: "Ocean Engineering",
    year: 2026,
    status: "Under review",
    reviewRound: 1,
    authorRole: { zh: "参与作者", en: "Contributing author" },
    type: "Journal Article",
    tags: ["Flexible MEMS Arrays", "Seabed Sediments", "Mechanical Modeling", "CEL Simulations"],
    links: placeholderLinks,
    selected: true
  },
  {
    id: "zhou-trunq-quadruped-mobile-manipulation",
    title: "TrunQ: A Compliant Elephant Trunk for Quadruped Mobile Manipulation",
    authors: "",
    venue: "IEEE International Conference on Robotics and Automation (ICRA 2027)",
    year: 2027,
    status: "Under review",
    authorRole: { zh: "参与作者", en: "Contributing author" },
    type: "Conference Paper",
    tags: ["Compliant Manipulation", "Quadruped Robots", "Mobile Manipulation"],
    links: placeholderLinks,
    selected: true
  },
  {
    id: "zhou-2026-soft-mounted-imu-artifact-compensation",
    title: "Attachment-Aware Causal Residual Temporal Modeling for Soft-Mounted IMU Artifact Compensation",
    authors: "Q. Zhou, T. Li*, et al.",
    venue: "Manuscript submitted",
    year: 2026,
    status: "Under review",
    type: "Journal Article",
    tags: ["IMU/MEMS", "Artifact Compensation", "Residual Temporal Modeling", "Proprioception"],
    links: placeholderLinks,
    selected: false
  },
  {
    id: "zhou-2025-mems-error-compensation",
    title: "A Novel Error Compensation Framework for MEMS Sensor Array Applied to Seabed Terrain Deformation Monitoring",
    authors: "Q. Zhou, Y. Ge, J. Chen*, et al.",
    venue: "IEEE Sensors Journal",
    year: 2025,
    status: "Accepted",
    type: "Journal Article",
    tags: ["MEMS Sensor Array", "Error Compensation", "BiLSTM", "Seabed Monitoring"],
    links: placeholderLinks,
    selected: false
  },
  {
    id: "ge-2025-intertidal-clustering",
    title:
      "A Combined Model for Evaluating Strata Deformation Characteristics of Intertidal Zone Utilizing Improved Time Series Clustering Method",
    authors: "Y. Ge, Q. Zhou, et al.",
    venue: "IEEE Transactions on Instrumentation & Measurement",
    year: 2025,
    status: "Accepted; co-first author",
    type: "Journal Article",
    tags: ["Time-Series Clustering", "Strata Deformation", "Intertidal Zone"],
    links: {
      ...placeholderLinks,
      doi: "https://doi.org/10.1109/TIM.2025.3597675"
    },
    abstractImage: {
      src: "/images/publications/abstract-combined-model.jpg",
      alt: "Graphical abstract for a combined model evaluating intertidal strata deformation characteristics."
    },
    selected: true
  },
  {
    id: "ren-2025-sea-level-tft",
    title:
      "Towards Cost-effective and Interpretable Sea Level Prediction: MEMS Sensors and Temporal Fusion Transformer",
    authors: "X. Ren, J. Chen*, Q. Zhou, et al.",
    venue: "IEEE Transactions on Instrumentation & Measurement",
    year: 2025,
    status: "Accepted",
    type: "Journal Article",
    tags: ["Sea Level Prediction", "MEMS Sensors", "Temporal Fusion Transformer"],
    links: placeholderLinks,
    selected: false
  },
  {
    id: "ge-2025-seabed-imputation",
    title:
      "Missing Data Imputation Method for Seabed Terrain and Strata Deformation Monitoring Utilizing Spatiotemporal Correlation",
    authors: "Y. Ge, Q. Zhou, J. Chen*, et al.",
    venue: "IEEE Sensors Journal",
    year: 2025,
    status: "Accepted; co-first author",
    type: "Journal Article",
    tags: ["Missing Data", "Spatiotemporal Modeling", "Seabed Monitoring"],
    links: {
      ...placeholderLinks,
      doi: "https://doi.org/10.1109/JSEN.2024.3462458"
    },
    abstractImage: {
      src: "/images/publications/abstract-missing-ci-rfr.jpg",
      alt: "Graphical abstract for spatiotemporal correlation based seabed terrain and strata deformation data imputation."
    },
    selected: true
  },
  {
    id: "zhou-2024-tidal-flat-prediction",
    title: "Short-term Prediction of Vertical Deformation in Tidal Flat Terrains Based on PSO-VMD-LSTM",
    authors: "Q. Zhou, Y. Ge, J. Chen*, et al.",
    venue: "IEEE Transactions on Instrumentation & Measurement",
    year: 2024,
    status: "Accepted",
    type: "Journal Article",
    tags: ["LSTM", "Tidal Flat", "Deformation Prediction"],
    links: {
      ...placeholderLinks,
      doi: "https://doi.org/10.1109/TIM.2024.3413180"
    },
    abstractImage: {
      src: "/images/publications/abstract-pso-vmd-lstm.jpg",
      alt: "Graphical abstract for PSO-VMD-LSTM based vertical deformation prediction in tidal flat terrains."
    },
    selected: true
  },
  {
    id: "ge-2024-intertidal-sensor-array",
    title:
      "Research and Application on In-situ Monitoring System Based on Sensor Array for Intertidal Beach Topography",
    authors: "Y. Ge, Q. Zhou, P. Zhou, J. Chen*, et al.",
    venue: "IEEE Sensors Journal",
    year: 2024,
    status: "Accepted",
    type: "Journal Article",
    tags: ["Sensor Array", "In-situ Monitoring", "Intertidal Topography"],
    links: placeholderLinks,
    selected: false
  },
  {
    id: "ge-2024-cold-seeps-mems",
    title:
      "Research and Application on In-situ Monitoring of Strata Movement Submarine Cold Seeps Area Based on Three-dimensional MEMS Sensor Network",
    authors: "Y. Ge, P. Zhou, Q. Zhou, J. Chen*, et al.",
    venue: "Measurement",
    year: 2024,
    status: "Accepted",
    type: "Journal Article",
    tags: ["MEMS Sensor Network", "Cold Seeps", "Strata Movement"],
    links: placeholderLinks,
    selected: false
  },
  {
    id: "guo-2024-submarine-pipeline-seal",
    title:
      "Study on Sealing Performance and Optimization Design of a New Type Non-standard Seal Strip of Submarine Pipeline Maintenance Dry Cabin",
    authors: "J. Guo, Q. Zhou, X. Tan, J. Chen*, et al.",
    venue: "Ocean Engineering",
    year: 2024,
    status: "Accepted",
    type: "Journal Article",
    tags: ["Submarine Pipeline", "Seal Design", "Ocean Engineering"],
    links: placeholderLinks,
    selected: false
  },
  {
    id: "ai-2024-fbg-dock-foundations",
    title:
      "Monitoring System Design for Stress-Strain Analysis of Piled Foundations in Dock Sediment Areas Using Fiber Bragg Grating Sensors",
    authors: "J. Ai, J. Chen, Z. Jin, Y. Ge, X. Tan, X. Ren, Q. Zhou",
    venue: "ISOPE International Ocean and Polar Engineering Conference",
    year: 2024,
    status: "Conference paper, ISOPE-I-24-171",
    type: "Conference Paper",
    tags: ["FBG Sensors", "Dock Sediment", "Stress-Strain Monitoring"],
    links: placeholderLinks,
    selected: false
  },
  {
    id: "lin-2023-air-habitat",
    title: "Air Habitat for Detection and Repair of Submarine Oil Pipelines in Complex Sea Conditions",
    authors: "P. Lin, X. Lin, Q. Zhou, J. Chen*, et al.",
    venue: "OCEANS 2023 Limerick",
    year: 2023,
    status: "Published",
    type: "Conference Paper",
    tags: ["Submarine Oil Pipeline", "Detection", "Repair"],
    links: placeholderLinks,
    selected: false
  },
  {
    id: "zhou-2023-isobaric-sediment-transfer",
    title: "Research on the Isobaric Transfer Method and Device for Sediment of Full-Ocean Depth",
    authors: "Q. Zhou, H. Wang, P. Zhang, J. Chen*, et al.",
    venue: "Marine Technology Society Journal",
    year: 2023,
    status: "Published, 57(1): 44-51",
    type: "Journal Article",
    tags: ["Full-Ocean Depth", "Sediment Transfer", "Isobaric Sampling"],
    links: placeholderLinks,
    abstractImage: {
      src: "/images/publications/abstract-pressure-compensation.jpg",
      alt: "Graphical abstract for the isobaric transfer method and device for full-ocean-depth sediment."
    },
    selected: true
  },
  {
    id: "peng-2023-hydraulic-manipulator",
    title:
      "Research on the Control Algorithm of Full Sea Heavy Load Proportional Seven-Function Hydraulic Manipulator Based on Load Sensing",
    authors: "X. Peng, J. Chen*, Q. Zhou, et al.",
    venue: "Marine Technology Society Journal",
    year: 2023,
    status: "Published, 57(1): 105-121",
    type: "Journal Article",
    tags: ["Hydraulic Manipulator", "Load Sensing", "Marine Equipment"],
    links: placeholderLinks,
    selected: false
  },
  {
    id: "guo-2022-pressure-retaining-transfer",
    title: "Development of a Pressure-retaining Separation and Transfer System for Sediment and Overlying Seawater",
    authors: "J. Guo, Q. Zhou, Y. Ge, J. Chen*, et al.",
    venue: "Frontiers in Marine Science",
    year: 2022,
    status: "Published, 9: 1052802",
    type: "Journal Article",
    tags: ["Pressure-retaining System", "Sediment", "Seawater"],
    links: placeholderLinks,
    selected: false
  },
  {
    id: "wang-2022-isobaric-macro-organisms",
    title: "Isobaric Sampling Apparatus and Key Techniques for Deep Sea Macro-organisms: A Brief Review",
    authors: "H. Wang, J. Chen*, Q. Zhou, et al.",
    venue: "Frontiers in Marine Science",
    year: 2022,
    status: "Published, 9: 1071940",
    type: "Journal Article",
    tags: ["Deep Sea Sampling", "Isobaric Apparatus", "Review"],
    links: placeholderLinks,
    selected: false
  },
  {
    id: "ge-2022-mems-sensor-network",
    title:
      "MEMS Sensor Network for Submarine Terrain and Strata Deformation Monitoring: Design and Field Experiment",
    authors: "Y. Ge, J. Chen*, C. Cao, P. Zhou, C. Xu, H. Zhu, Q. Zhou",
    venue: "IEEE Transactions on Instrumentation and Measurement",
    year: 2022,
    status: "Published, 71: 1-17",
    type: "Journal Article",
    tags: ["MEMS Sensor Network", "Submarine Terrain", "Field Experiment"],
    links: placeholderLinks,
    selected: false
  }
];
