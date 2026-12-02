import type { LocalizedString } from "./types";

export type PatentInventoryStatus = "granted" | "published" | "unknown" | "rejected";

export type PatentInventoryRecord = {
  applicationNumber: string;
  title: LocalizedString;
  filingDate: string;
  publicationNumber: string;
  publicationDate: string;
  grantNumber?: string;
  grantDate?: string;
  statusKey: PatentInventoryStatus;
  inventors: string[];
  inventorRank: number;
  sourceUrl: string;
  statusNote?: LocalizedString;
};

// Audited against public patent records and supplied certificates on 2026-10-18.
// One row per application: A and B publications are not counted separately.
export const patentInventory: PatentInventoryRecord[] = [
  {
    "applicationNumber": "202610787089.3",
    "title": {
      "zh": "一种软附着惯性测量单元伪影补偿方法及装置",
      "en": "Method and Device for Compensating Artifacts in a Soft-Mounted Inertial Measurement Unit"
    },
    "filingDate": "2026-06-03",
    "publicationNumber": "CN122329368A",
    "publicationDate": "2026-07-03",
    "statusKey": "granted",
    "inventors": [
      "李铁风",
      "周琦骁",
      "胡益铭",
      "周方浩"
    ],
    "inventorRank": 2,
    "sourceUrl": "https://patents.google.com/patent/CN122329368A/zh",
    "grantNumber": "CN122329368B",
    "grantDate": "2026-09-04",
    "statusNote": {
      "zh": "授权信息据发明专利证书，公开库链接为申请公开文本。",
      "en": "Grant verified from the patent certificate; the database link displays the published application."
    }
  },
  {
    "applicationNumber": "202610492250.4",
    "title": {
      "zh": "一种惯性测量单元的缺失数据插补方法及装置",
      "en": "Method and Device for Imputing Missing Data from an Inertial Measurement Unit"
    },
    "filingDate": "2026-04-15",
    "publicationNumber": "CN122015832A",
    "publicationDate": "2026-05-12",
    "statusKey": "granted",
    "inventors": [
      "李铁风",
      "周琦骁",
      "朱许胤",
      "周方浩"
    ],
    "inventorRank": 2,
    "sourceUrl": "https://patents.google.com/patent/CN122015832B/zh",
    "grantNumber": "CN122015832B",
    "grantDate": "2026-08-11"
  },
  {
    "applicationNumber": "202510261300.3",
    "title": {
      "zh": "一种深海地层空间钻探机器人定位装置、方法、设备、介质及产品",
      "en": "Positioning Device, Method, Equipment, Medium, and Product for a Deep-Sea Strata Drilling Robot"
    },
    "filingDate": "2025-03-06",
    "publicationNumber": "CN120101771A",
    "publicationDate": "2025-06-06",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "周朋",
      "周琦骁",
      "金章勇",
      "韩博",
      "孙尚",
      "李军辉",
      "葛勇强",
      "任自强",
      "王玉红",
      "朱杨涛",
      "司玉林"
    ],
    "inventorRank": 3,
    "sourceUrl": "https://patents.google.com/patent/CN120101771B/zh",
    "grantNumber": "CN120101771B",
    "grantDate": "2025-11-25"
  },
  {
    "applicationNumber": "202411783402.3",
    "title": {
      "zh": "一种潮滩浅地层形变预测装置及方法",
      "en": "Device and Method for Predicting Deformation of Shallow Strata in Tidal Flats"
    },
    "filingDate": "2024-12-06",
    "publicationNumber": "CN119642774A",
    "publicationDate": "2025-03-18",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "周琦骁",
      "葛勇强",
      "任雪玉",
      "周朋",
      "郭进",
      "葛晗"
    ],
    "inventorRank": 2,
    "sourceUrl": "https://patents.google.com/patent/CN119642774B/zh",
    "grantNumber": "CN119642774B",
    "grantDate": "2025-09-05"
  },
  {
    "applicationNumber": "202411745353.4",
    "title": {
      "zh": "一种海底地层空间钻探机器人",
      "en": "Robot for Spatial Drilling in Seabed Strata"
    },
    "filingDate": "2024-12-02",
    "publicationNumber": "CN119531733A",
    "publicationDate": "2025-02-28",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "周朋",
      "刘文佳",
      "周琦骁",
      "金章勇",
      "周航",
      "李辰阳",
      "高巧玲",
      "南立文",
      "张培豪",
      "朱杨涛",
      "司玉林"
    ],
    "inventorRank": 4,
    "sourceUrl": "https://patents.google.com/patent/CN119531733B/zh",
    "grantNumber": "CN119531733B",
    "grantDate": "2025-11-04"
  },
  {
    "applicationNumber": "202410564665.9",
    "title": {
      "zh": "一种阵列式地形测量数据处理方法、装置、介质及产品",
      "en": "Method, Device, Medium, and Product for Processing Array-Based Terrain Measurement Data"
    },
    "filingDate": "2024-05-09",
    "publicationNumber": "CN118484620A",
    "publicationDate": "2024-08-13",
    "statusKey": "unknown",
    "inventors": [
      "陈家旺",
      "周琦骁",
      "葛勇强",
      "任雪玉",
      "周朋",
      "郭进",
      "葛晗"
    ],
    "inventorRank": 2,
    "sourceUrl": "https://patents.google.com/patent/CN118484620A/zh",
    "statusNote": {
      "zh": "简历列为授权；已核对申请公开文本，授权公告号与日期待补充。",
      "en": "Listed as granted in the CV; the published application is verified, while the grant number and date await confirmation."
    }
  },
  {
    "applicationNumber": "202311668340.7",
    "title": {
      "zh": "一种淤泥质地形预测监测方法、系统及电子设备",
      "en": "Method, System, and Electronic Device for Predicting and Monitoring Muddy Terrain"
    },
    "filingDate": "2023-12-06",
    "publicationNumber": "CN117648639A",
    "publicationDate": "2024-03-05",
    "statusKey": "unknown",
    "inventors": [
      "陈家旺",
      "周琦骁",
      "葛勇强",
      "任雪玉",
      "艾景坤",
      "郭进",
      "葛晗"
    ],
    "inventorRank": 2,
    "sourceUrl": "https://patents.google.com/patent/CN117648639A/zh",
    "statusNote": {
      "zh": "简历列为授权；已核对申请公开文本，授权公告号与日期待补充。",
      "en": "Listed as granted in the CV; the published application is verified, while the grant number and date await confirmation."
    }
  },
  {
    "applicationNumber": "202311464881.8",
    "title": {
      "zh": "一种适用于海底管道的作业装置",
      "en": "Operating Device for Submarine Pipelines"
    },
    "filingDate": "2023-11-07",
    "publicationNumber": "CN117345994A",
    "publicationDate": "2024-01-05",
    "statusKey": "published",
    "inventors": [
      "陈家旺",
      "朱海",
      "金章勇",
      "郭进",
      "任雪玉",
      "周朋",
      "李浩南",
      "王开创",
      "林佩雯",
      "彭晓清",
      "周琦骁",
      "方玉平",
      "周忠会",
      "戴文迪",
      "高峰"
    ],
    "inventorRank": 11,
    "sourceUrl": "https://patents.google.com/patent/CN117345994A/zh"
  },
  {
    "applicationNumber": "202311084557.3",
    "title": {
      "zh": "面向码头淤泥区地形及地层监测阵列的布放装置及方法",
      "en": "Deployment Device and Method for Terrain and Strata Monitoring Arrays in Dock Sediment Areas"
    },
    "filingDate": "2023-08-28",
    "publicationNumber": "CN117169984A",
    "publicationDate": "2023-12-05",
    "statusKey": "published",
    "inventors": [
      "陈家旺",
      "葛勇强",
      "周琦骁",
      "方玉平",
      "司玉林",
      "艾景坤",
      "任自强",
      "高峰"
    ],
    "inventorRank": 3,
    "sourceUrl": "https://patents.google.com/patent/CN117169984A/zh"
  },
  {
    "applicationNumber": "202310483017.6",
    "title": {
      "zh": "用于海底管道测绘工装的浮力动态平衡布放与回收方法",
      "en": "Dynamic Buoyancy Balancing Method for Deploying and Recovering Submarine Pipeline Survey Equipment"
    },
    "filingDate": "2023-05-04",
    "publicationNumber": "CN116461679A",
    "publicationDate": "2023-07-21",
    "statusKey": "granted",
    "inventors": [
      "李浩南",
      "陈家旺",
      "陈雪华",
      "高旭",
      "朱海",
      "周琦骁",
      "葛晗",
      "林渊",
      "方玉平",
      "周朋",
      "周忠会"
    ],
    "inventorRank": 6,
    "sourceUrl": "https://patents.google.com/patent/CN116461679B/zh",
    "grantNumber": "CN116461679B",
    "grantDate": "2026-01-30"
  },
  {
    "applicationNumber": "202310394045.0",
    "title": {
      "zh": "一种海底管道夹具的密封性检测装置及方法",
      "en": "Device and Method for Testing the Sealing Performance of a Submarine Pipeline Clamp"
    },
    "filingDate": "2023-04-13",
    "publicationNumber": "CN116698300A",
    "publicationDate": "2023-09-05",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "周琦骁",
      "葛晗",
      "林佩雯",
      "朱海",
      "彭晓清",
      "王开创",
      "方玉平",
      "李浩南",
      "周忠会",
      "周朋",
      "任雪玉",
      "陈雪华",
      "彭云超"
    ],
    "inventorRank": 2,
    "sourceUrl": "https://patents.google.com/patent/CN116698300B/zh",
    "grantNumber": "CN116698300B",
    "grantDate": "2026-03-31"
  },
  {
    "applicationNumber": "202310137762.5",
    "title": {
      "zh": "载人作业的海底管道一体化测绘设备及海底管道测绘方法",
      "en": "Integrated Survey Equipment and Method for Manned Submarine Pipeline Operations"
    },
    "filingDate": "2023-02-20",
    "publicationNumber": "CN116118982A",
    "publicationDate": "2023-05-16",
    "statusKey": "published",
    "inventors": [
      "陈家旺",
      "朱海",
      "周琦骁",
      "林佩雯",
      "彭晓清",
      "李浩南",
      "王开创",
      "郭进",
      "任雪玉",
      "金章勇",
      "谭星晖",
      "林渊",
      "葛晗",
      "方玉平",
      "周朋",
      "周忠会",
      "高峰",
      "杜晓敏",
      "戴文迪",
      "吴来富"
    ],
    "inventorRank": 3,
    "sourceUrl": "https://patents.google.com/patent/CN116118982A/zh"
  },
  {
    "applicationNumber": "202310059616.5",
    "title": {
      "zh": "海底管道悬空监测装置及海底管道悬空监测方法",
      "en": "Device and Method for Monitoring Free Spans of Submarine Pipelines"
    },
    "filingDate": "2023-01-16",
    "publicationNumber": "CN116047486A",
    "publicationDate": "2023-05-02",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "任雪玉",
      "周琦骁",
      "黄聪驰",
      "林佩雯",
      "戴文迪",
      "梁涛",
      "周朋",
      "陈雪华",
      "曹国民",
      "贾文宝",
      "高旭"
    ],
    "inventorRank": 3,
    "sourceUrl": "https://patents.google.com/patent/CN116047486B/zh",
    "grantNumber": "CN116047486B",
    "grantDate": "2026-05-15"
  },
  {
    "applicationNumber": "202310059386.2",
    "title": {
      "zh": "一种管道外形检测装置",
      "en": "Device for Inspecting Pipeline Exterior Geometry"
    },
    "filingDate": "2023-01-13",
    "publicationNumber": "CN116045847A",
    "publicationDate": "2023-05-02",
    "statusKey": "published",
    "inventors": [
      "林渊",
      "林佩雯",
      "陈家旺",
      "王开创",
      "朱海",
      "彭晓清",
      "李浩南",
      "周琦骁",
      "韩政",
      "方玉平",
      "周朋",
      "周忠会",
      "高峰"
    ],
    "inventorRank": 8,
    "sourceUrl": "https://patents.google.com/patent/CN116045847A/zh"
  },
  {
    "applicationNumber": "202211643457.5",
    "title": {
      "zh": "一种除锈设备及射流喷头",
      "en": "Rust Removal Equipment and Jet Nozzle"
    },
    "filingDate": "2022-12-20",
    "publicationNumber": "CN115814976A",
    "publicationDate": "2023-03-21",
    "statusKey": "published",
    "inventors": [
      "陈家旺",
      "李浩南",
      "周琦骁",
      "葛永强",
      "郭进",
      "王豪",
      "葛涵",
      "林渊"
    ],
    "inventorRank": 3,
    "sourceUrl": "https://patents.google.com/patent/CN115814976A/zh"
  },
  {
    "applicationNumber": "202211638523.X",
    "title": {
      "zh": "一种浅地层形变监测缆的布放装置及布放方法",
      "en": "Deployment Device and Method for a Shallow-Strata Deformation Monitoring Cable"
    },
    "filingDate": "2022-12-20",
    "publicationNumber": "CN115986661A",
    "publicationDate": "2023-04-18",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "葛勇强",
      "周琦骁",
      "艾景坤",
      "任自强",
      "方玉平",
      "高峰"
    ],
    "inventorRank": 3,
    "sourceUrl": "https://patents.google.com/patent/CN115986661B/zh",
    "grantNumber": "CN115986661B",
    "grantDate": "2025-09-16"
  },
  {
    "applicationNumber": "202211635940.9",
    "title": {
      "zh": "一种贯入式海底原位监测探杆",
      "en": "Penetrating Probe for In-Situ Seabed Monitoring"
    },
    "filingDate": "2022-12-20",
    "publicationNumber": "CN115902164A",
    "publicationDate": "2023-04-04",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "葛勇强",
      "周琦骁",
      "郭进",
      "艾景坤",
      "曹晨",
      "周朋",
      "方玉平"
    ],
    "inventorRank": 3,
    "sourceUrl": "https://patents.google.com/patent/CN115902164B/zh",
    "grantNumber": "CN115902164B",
    "grantDate": "2025-04-18"
  },
  {
    "applicationNumber": "202211571060.X",
    "title": {
      "zh": "一种潮滩地形形变预测方法、系统、电子设备及介质",
      "en": "Method, System, Electronic Device, and Medium for Predicting Tidal-Flat Terrain Deformation"
    },
    "filingDate": "2022-12-08",
    "publicationNumber": "CN115982561A",
    "publicationDate": "2023-04-18",
    "statusKey": "granted",
    "inventors": [
      "葛勇强",
      "陈家旺",
      "张春月",
      "曹晨",
      "周朋",
      "周琦骁"
    ],
    "inventorRank": 6,
    "sourceUrl": "https://patents.google.com/patent/CN115982561B/zh",
    "grantNumber": "CN115982561B",
    "grantDate": "2025-08-19"
  },
  {
    "applicationNumber": "202211452018.6",
    "title": {
      "zh": "一种海底管道变形监测装置",
      "en": "Submarine Pipeline Deformation Monitoring Device"
    },
    "filingDate": "2022-11-21",
    "publicationNumber": "CN115824029A",
    "publicationDate": "2023-03-21",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "任雪玉",
      "彭晓清",
      "戴文迪",
      "周琦骁",
      "金章勇",
      "周朋",
      "梁涛",
      "高峰"
    ],
    "inventorRank": 5,
    "sourceUrl": "https://patents.google.com/patent/CN115824029B/zh",
    "grantNumber": "CN115824029B",
    "grantDate": "2026-05-08"
  },
  {
    "applicationNumber": "202211130087.5",
    "title": {
      "zh": "一种海底管道外形结构三维测绘驱动装置",
      "en": "3D Survey Drive Mechanism for the External Structure of Submarine Pipelines"
    },
    "filingDate": "2022-09-16",
    "publicationNumber": "CN115540781A",
    "publicationDate": "2022-12-30",
    "statusKey": "published",
    "inventors": [
      "林渊",
      "林佩雯",
      "朱海",
      "王开创",
      "陈家旺",
      "彭晓清",
      "任雪玉",
      "李浩南",
      "周琦骁",
      "方玉平",
      "吴超杰",
      "高峰",
      "周朋",
      "周忠会",
      "姜振军",
      "王庆云",
      "陈雪华",
      "高旭"
    ],
    "inventorRank": 9,
    "sourceUrl": "https://patents.google.com/patent/CN115540781A/zh"
  },
  {
    "applicationNumber": "202211112420.X",
    "title": {
      "zh": "一种适用于海底管道修复工程的空腔介质置换系统及方法",
      "en": "Cavity Medium Replacement System and Method for Submarine Pipeline Repair"
    },
    "filingDate": "2022-09-14",
    "publicationNumber": "CN115479159A",
    "publicationDate": "2022-12-16",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "王开创",
      "林佩雯",
      "彭晓清",
      "朱海",
      "葛晗",
      "李浩南",
      "周琦骁",
      "方玉平",
      "周朋",
      "陈雪华",
      "高旭",
      "周忠会",
      "姜振军"
    ],
    "inventorRank": 8,
    "sourceUrl": "https://patents.google.com/patent/CN115479159B/zh",
    "grantNumber": "CN115479159B",
    "grantDate": "2025-06-10"
  },
  {
    "applicationNumber": "202211030493.4",
    "title": {
      "zh": "基于酒精原位封装保存的沉积物定周期取样装置及方法",
      "en": "Periodic Sediment Sampling Device and Method with In-Situ Alcohol Preservation"
    },
    "filingDate": "2022-08-26",
    "publicationNumber": "CN115326477A",
    "publicationDate": "2022-11-11",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "郭进",
      "周琦骁",
      "王豪",
      "王荧",
      "刘后宏",
      "方玉平",
      "周朋"
    ],
    "inventorRank": 3,
    "sourceUrl": "https://patents.google.com/patent/CN115326477B/zh",
    "grantNumber": "CN115326477B",
    "grantDate": "2025-07-25"
  },
  {
    "applicationNumber": "202211026004.8",
    "title": {
      "zh": "一种海底管道三维测绘系统",
      "en": "3D Survey System for Submarine Pipelines"
    },
    "filingDate": "2022-08-25",
    "publicationNumber": "CN115560256A",
    "publicationDate": "2023-01-03",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "彭晓清",
      "朱海",
      "周朋",
      "任雪玉",
      "林佩雯",
      "王开创",
      "周忠会",
      "方玉平",
      "李浩南",
      "周琦骁"
    ],
    "inventorRank": 11,
    "sourceUrl": "https://patents.google.com/patent/CN115560256B/zh",
    "grantNumber": "CN115560256B",
    "grantDate": "2025-12-02"
  },
  {
    "applicationNumber": "202211002322.0",
    "title": {
      "zh": "一种海底输油管道水下干舱式三维测绘数据采集装置",
      "en": "Underwater Dry-Chamber 3D Survey Data Acquisition Device for Submarine Oil Pipelines"
    },
    "filingDate": "2022-08-22",
    "publicationNumber": "CN115326032A",
    "publicationDate": "2022-11-11",
    "statusKey": "rejected",
    "inventors": [
      "陈家旺",
      "彭晓清",
      "周朋",
      "朱海",
      "任雪玉",
      "林佩雯",
      "王开创",
      "周忠会",
      "方玉平",
      "李浩南",
      "周琦骁"
    ],
    "inventorRank": 11,
    "sourceUrl": "https://patents.google.com/patent/CN115326032A/zh",
    "statusNote": {
      "zh": "公开法律事件记录：2026-07-21 申请公开后驳回。",
      "en": "The public legal-event record reports rejection after publication on 2026-07-21."
    }
  },
  {
    "applicationNumber": "202210838435.8",
    "title": {
      "zh": "一种基于空化射流的水下管道配重层破拆装置",
      "en": "Cavitation-Jet Device for Removing Submerged Pipeline Weight Coatings"
    },
    "filingDate": "2022-07-18",
    "publicationNumber": "CN115193827A",
    "publicationDate": "2022-10-18",
    "statusKey": "granted",
    "inventors": [
      "葛晗",
      "王开创",
      "陈家旺",
      "林佩雯",
      "朱海",
      "彭晓清",
      "李浩南",
      "周琦骁",
      "方玉平",
      "周忠会",
      "周朋",
      "高峰"
    ],
    "inventorRank": 8,
    "sourceUrl": "https://patents.google.com/patent/CN115193827B/zh",
    "grantNumber": "CN115193827B",
    "grantDate": "2024-03-22"
  },
  {
    "applicationNumber": "202210701434.9",
    "title": {
      "zh": "深渊片脚类生物代谢速率原位自动测量装置及使用方法",
      "en": "In-Situ Automatic Measurement Device and Method for the Metabolic Rate of Hadal Amphipods"
    },
    "filingDate": "2022-06-21",
    "publicationNumber": "CN114767071A",
    "publicationDate": "2022-07-22",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "王豪",
      "周琦骁",
      "任自强",
      "胡晓辉",
      "梁涛",
      "曹晨"
    ],
    "inventorRank": 3,
    "sourceUrl": "https://patents.google.com/patent/CN114767071B/zh",
    "grantNumber": "CN114767071B",
    "grantDate": "2022-11-08"
  },
  {
    "applicationNumber": "202210525259.2",
    "title": {
      "zh": "一种适用于复杂海域的海底管道三维高精快速检测装置",
      "en": "High-Precision Rapid 3D Inspection Device for Submarine Pipelines in Complex Sea Conditions"
    },
    "filingDate": "2022-05-15",
    "publicationNumber": "CN114962944A",
    "publicationDate": "2022-08-30",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "王开创",
      "任雪玉",
      "林佩雯",
      "葛晗",
      "彭晓清",
      "李浩南",
      "周琦骁",
      "朱海",
      "方玉平",
      "梁涛",
      "高峰",
      "周朋"
    ],
    "inventorRank": 8,
    "sourceUrl": "https://patents.google.com/patent/CN114962944B/zh",
    "grantNumber": "CN114962944B",
    "grantDate": "2023-05-12"
  },
  {
    "applicationNumber": "202210075990.X",
    "title": {
      "zh": "用于深海保压取样器的主动式液体精准补偿装置与方法",
      "en": "Active Precision Liquid Compensation Device and Method for Deep-Sea Pressure-Retaining Samplers"
    },
    "filingDate": "2022-01-23",
    "publicationNumber": "CN114459818A",
    "publicationDate": "2022-05-10",
    "statusKey": "granted",
    "inventors": [
      "陈家旺",
      "王豪",
      "周琦骁",
      "高巧玲",
      "曹晨",
      "王威"
    ],
    "inventorRank": 3,
    "sourceUrl": "https://patents.google.com/patent/CN114459818B/zh",
    "grantNumber": "CN114459818B",
    "grantDate": "2023-11-10"
  }
];

export const patentInventorySummary = {
  asOf: "2026-10-18",
  total: patentInventory.length,
  granted: patentInventory.filter((record) => record.statusKey === "granted").length,
  published: patentInventory.filter((record) => record.statusKey === "published").length,
  unknown: patentInventory.filter((record) => record.statusKey === "unknown").length,
  rejected: patentInventory.filter((record) => record.statusKey === "rejected").length
} as const;

export const patentInventoryStatusLabels: Record<PatentInventoryStatus, LocalizedString> = {
  granted: { zh: "已授权", en: "Granted" },
  published: { zh: "申请公开", en: "Published application" },
  unknown: { zh: "授权信息待核", en: "Grant details to verify" },
  rejected: { zh: "已驳回", en: "Rejected" }
};

export function filterPatentInventory(keyword: string, status: PatentInventoryStatus | "all" = "all") {
  const query = keyword.trim().toLocaleLowerCase();
  return patentInventory.filter((record) => {
    if (status !== "all" && record.statusKey !== status) return false;
    const searchable = [record.title.zh, record.title.en, record.applicationNumber, record.publicationNumber, record.grantNumber ?? "", ...record.inventors].join(" ").toLocaleLowerCase();
    return !query || searchable.includes(query);
  });
}
