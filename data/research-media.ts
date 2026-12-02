import type { EvidenceImage } from "@/components/EvidenceFigure";
import type { LocalizedString } from "./types";

function figure(file: string, zh: string, en: string): EvidenceImage {
  return { src: `/images/portfolio/${file}.webp`, alt: { zh, en }, caption: { zh, en } };
}

export const patentFigures: Record<string, EvidenceImage[]> = {
  "soft-mounted-imu-artifact-compensation": [
    {
      "src": "/images/portfolio/patent-imu-compensation.webp",
      "width": 328,
      "height": 508,
      "alt": {
        "zh": "软附着 IMU 伪影补偿流程",
        "en": "Soft-mounted IMU artifact compensation workflow"
      },
      "caption": {
        "zh": "软附着 IMU 伪影补偿流程",
        "en": "Soft-mounted IMU artifact compensation workflow"
      }
    },
    {
      "src": "/images/portfolio/patent-imu-compensation-result-a.webp",
      "width": 323,
      "height": 241,
      "alt": {
        "zh": "软附着信号、刚性参考与补偿输出对比（一）",
        "en": "Soft-mounted signals, rigid reference and compensated output (I)"
      },
      "caption": {
        "zh": "软附着信号、刚性参考与补偿输出对比（一）",
        "en": "Soft-mounted signals, rigid reference and compensated output (I)"
      }
    },
    {
      "src": "/images/portfolio/patent-imu-compensation-result-b.webp",
      "width": 321,
      "height": 236,
      "alt": {
        "zh": "软附着信号、刚性参考与补偿输出对比（二）",
        "en": "Soft-mounted signals, rigid reference and compensated output (II)"
      },
      "caption": {
        "zh": "软附着信号、刚性参考与补偿输出对比（二）",
        "en": "Soft-mounted signals, rigid reference and compensated output (II)"
      }
    }
  ],
  "imu-missing-data-imputation": [
    {
      "src": "/images/portfolio/patent-imu-imputation.webp",
      "width": 293,
      "height": 532,
      "alt": {
        "zh": "惯性测量单元缺失数据插补流程",
        "en": "IMU missing-data imputation workflow"
      },
      "caption": {
        "zh": "惯性测量单元缺失数据插补流程",
        "en": "IMU missing-data imputation workflow"
      }
    },
    {
      "src": "/images/portfolio/patent-imu-imputation-gating.webp",
      "width": 482,
      "height": 248,
      "alt": {
        "zh": "双向 LNN 与 LSTM 自适应门控融合",
        "en": "Adaptive gated fusion of bidirectional LNN and LSTM branches"
      },
      "caption": {
        "zh": "双向 LNN 与 LSTM 自适应门控融合",
        "en": "Adaptive gated fusion of bidirectional LNN and LSTM branches"
      }
    },
    {
      "src": "/images/portfolio/patent-imu-imputation-results.webp",
      "width": 643,
      "height": 469,
      "alt": {
        "zh": "加速度计与陀螺仪缺失数据插补结果",
        "en": "Imputation results for accelerometer and gyroscope channels"
      },
      "caption": {
        "zh": "加速度计与陀螺仪缺失数据插补结果",
        "en": "Imputation results for accelerometer and gyroscope channels"
      }
    }
  ],
  "tidal-flat-strata-prediction": [
    {
      "src": "/images/portfolio/patent-strata-prediction.webp",
      "width": 403,
      "height": 276,
      "alt": {
        "zh": "潮滩浅地层形变预测装置示意",
        "en": "Shallow tidal-flat strata-deformation prediction apparatus"
      },
      "caption": {
        "zh": "潮滩浅地层形变预测装置示意",
        "en": "Shallow tidal-flat strata-deformation prediction apparatus"
      }
    },
    {
      "src": "/images/portfolio/patent-strata-prediction-sensor.webp",
      "width": 434,
      "height": 190,
      "alt": {
        "zh": "传感节点结构",
        "en": "Sensor-node structure"
      },
      "caption": {
        "zh": "传感节点结构",
        "en": "Sensor-node structure"
      }
    },
    {
      "src": "/images/portfolio/patent-strata-prediction-workflow.webp",
      "width": 408,
      "height": 436,
      "alt": {
        "zh": "结合降雨与潮位的浅地层形变预测流程",
        "en": "Strata-deformation prediction using rainfall and tide observations"
      },
      "caption": {
        "zh": "结合降雨与潮位的浅地层形变预测流程",
        "en": "Strata-deformation prediction using rainfall and tide observations"
      }
    }
  ],
  "array-terrain-data-processing": [
    {
      "src": "/images/portfolio/patent-array-processing.webp",
      "width": 608,
      "height": 473,
      "alt": {
        "zh": "阵列式地形数据处理与缺失插补流程",
        "en": "Array-based terrain data processing and imputation"
      },
      "caption": {
        "zh": "阵列式地形数据处理与缺失插补流程",
        "en": "Array-based terrain data processing and imputation"
      }
    },
    {
      "src": "/images/portfolio/patent-array-processing-device.webp",
      "width": 639,
      "height": 829,
      "alt": {
        "zh": "参数曲线与计算设备结构",
        "en": "Parameter curves and computing-device architecture"
      },
      "caption": {
        "zh": "参数曲线与计算设备结构",
        "en": "Parameter curves and computing-device architecture"
      }
    }
  ],
  "muddy-terrain-prediction-monitoring": [
    {
      "src": "/images/portfolio/patent-terrain-forecast.webp",
      "width": 601,
      "height": 540,
      "alt": {
        "zh": "淤泥质地形预测监测方法流程",
        "en": "Muddy-terrain prediction and monitoring workflow"
      },
      "caption": {
        "zh": "淤泥质地形预测监测方法流程",
        "en": "Muddy-terrain prediction and monitoring workflow"
      }
    },
    {
      "src": "/images/portfolio/patent-terrain-forecast-window.webp",
      "width": 439,
      "height": 417,
      "alt": {
        "zh": "滑动时间窗口预测示意",
        "en": "Prediction using a sliding time window"
      },
      "caption": {
        "zh": "滑动时间窗口预测示意",
        "en": "Prediction using a sliding time window"
      }
    }
  ],
  "pipeline-clamp-sealing-inspection": [
    {
      "src": "/images/portfolio/patent-pipeline-sealing.webp",
      "width": 1600,
      "height": 860,
      "alt": {
        "zh": "海底管道夹具密封性检测装置",
        "en": "Submarine pipeline clamp seal-inspection apparatus"
      },
      "caption": {
        "zh": "海底管道夹具密封性检测装置",
        "en": "Submarine pipeline clamp seal-inspection apparatus"
      }
    },
    {
      "src": "/images/portfolio/patent-pipeline-sealing-assembly.webp",
      "width": 1600,
      "height": 860,
      "alt": {
        "zh": "夹具检测装置结构",
        "en": "Clamp inspection assembly"
      },
      "caption": {
        "zh": "夹具检测装置结构",
        "en": "Clamp inspection assembly"
      }
    },
    {
      "src": "/images/portfolio/patent-pipeline-sealing-detail.webp",
      "width": 805,
      "height": 559,
      "alt": {
        "zh": "检测机构局部结构",
        "en": "Inspection mechanism detail"
      },
      "caption": {
        "zh": "检测机构局部结构",
        "en": "Inspection mechanism detail"
      }
    }
  ]
};

export const projectFigures: Record<string, EvidenceImage[]> = {
  "dock-sediment-deformation": [
    figure("project-mems-array", "潮滩地层形变监测传感阵列", "Sensor array for tidal-flat strata-deformation monitoring"),
    figure("project-field-deployment", "近岸码头潮滩原位实验", "In-situ tidal-flat experiment near a coastal wharf")
  ],
  "port-dredging-intelligent-monitoring": [
    figure("project-tidal-flat", "码头潮滩原位监测布放现场", "Field deployment of tidal-flat monitoring near a wharf")
  ],
  "cezhen-submarine-pipeline-mapping": [
    figure("project-subsea-pipeline", "册镇海底管道三维测绘项目设备现场", "Equipment in the Cezhen submarine-pipeline mapping project")
  ]
};

export const softwareCertificates: Record<string, { image: EvidenceImage; number: string; date: string; holder: LocalizedString }> = {
  "mems-node-angle-displacement-analysis": {
    image: figure("software-node-analysis", "节点角度 / 位移实时多功能分析软件登记证书", "Registration certificate for node angle and displacement analysis software"),
    number: "2023SR1665637", date: "2023-12-18", holder: { zh: "浙江大学", en: "Zhejiang University" }
  },
  "mems-node-displacement-prediction": {
    image: figure("software-displacement-prediction", "节点位移多方法预测分析软件登记证书", "Registration certificate for node-displacement prediction software"),
    number: "2023SR1717598", date: "2023-12-21", holder: { zh: "浙江大学", en: "Zhejiang University" }
  },
  "mems-missing-data-generation-imputation": {
    image: figure("software-imputation", "缺失数据生成与插补软件登记证书", "Registration certificate for missing-data generation and imputation software"),
    number: "2024SR0668049", date: "2024-05-17", holder: { zh: "浙江大学", en: "Zhejiang University" }
  },
  "tidal-flat-strata-deformation-visualization": {
    image: figure("software-strata-visualization", "潮滩浅地层形变分析可视化软件登记证书", "Registration certificate for tidal-flat deformation visualization software"),
    number: "2025SR0231624", date: "2025-02-10", holder: { zh: "东海实验室；浙江大学", en: "Donghai Laboratory; Zhejiang University" }
  }
};
