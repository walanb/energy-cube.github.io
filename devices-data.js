window.ROOMS = {
  high: {
    name: "高压室",
    summary: "10kV 高压配电系统"
  },
  low: {
    name: "低压室",
    summary: "0.4kV 低压配电系统"
  },
  transformer: {
    name: "变压器室",
    summary: "10kV / 0.4kV 干式变压器及温控系统"
  }
};

window.DEVICES = [
  {
    id: "EC-HV-001", name: "高压进线柜", model: "KYN28A-12", type: "进线开关柜",
    roomKey: "high", roomName: "高压室", status: "运行中", statusType: "run",
    ratedVoltage: "12 kV", ratedCurrent: "630 A", frequency: "50 Hz",
    breakingCurrent: "31.5 kA", shortTime: "31.5 kA / 4 s", peakCurrent: "80 kA",
    insulation: "工频 42 kV / 冲击 75 kV", ctRatio: "630/5 A", ip: "IP4X",
    dimensions: "800×1500×2300 mm", weight: "约 860 kg",
    factoryDate: "2024-05-18", installDate: "2024-06-30",
    location: "1号高压配电室 A排01位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "cabinet"
  },
  {
    id: "EC-HV-002", name: "PT柜（电压互感器柜）", model: "KYN28A-12", type: "电压互感器柜",
    roomKey: "high", roomName: "高压室", status: "运行中", statusType: "run",
    ratedVoltage: "12 kV", ratedCurrent: "630 A", frequency: "50 Hz",
    breakingCurrent: "—（隔离/熔断保护）", shortTime: "20 kA / 4 s", peakCurrent: "50 kA",
    insulation: "工频 42 kV / 冲击 75 kV", ctRatio: "PT 10/0.1/0.1 kV", ip: "IP4X",
    dimensions: "800×1500×2300 mm", weight: "约 620 kg",
    factoryDate: "2024-05-18", installDate: "2024-06-30",
    location: "1号高压配电室 A排02位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "cabinet"
  },
  {
    id: "EC-HV-003", name: "计量柜", model: "KYN28A-12", type: "电能计量柜",
    roomKey: "high", roomName: "高压室", status: "运行中", statusType: "run",
    ratedVoltage: "12 kV", ratedCurrent: "630 A", frequency: "50 Hz",
    breakingCurrent: "—（计量隔离）", shortTime: "20 kA / 4 s", peakCurrent: "50 kA",
    insulation: "工频 42 kV / 冲击 75 kV", ctRatio: "0.2S 级 500/5 A", ip: "IP4X",
    dimensions: "800×1500×2300 mm", weight: "约 580 kg",
    factoryDate: "2024-05-18", installDate: "2024-06-30",
    location: "1号高压配电室 A排03位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "cabinet"
  },
  {
    id: "EC-HV-004", name: "母联柜", model: "KYN28A-12", type: "母线联络柜",
    roomKey: "high", roomName: "高压室", status: "待机", statusType: "standby",
    ratedVoltage: "12 kV", ratedCurrent: "1250 A", frequency: "50 Hz",
    breakingCurrent: "31.5 kA", shortTime: "31.5 kA / 4 s", peakCurrent: "80 kA",
    insulation: "工频 42 kV / 冲击 75 kV", ctRatio: "1250/5 A", ip: "IP4X",
    dimensions: "1000×1500×2300 mm", weight: "约 1020 kg",
    factoryDate: "2024-05-18", installDate: "2024-06-30",
    location: "1号高压配电室 A排04位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "cabinet"
  },
  {
    id: "EC-HV-005", name: "高压出线柜 1", model: "KYN28A-12", type: "馈线开关柜",
    roomKey: "high", roomName: "高压室", status: "运行中", statusType: "run",
    ratedVoltage: "12 kV", ratedCurrent: "630 A", frequency: "50 Hz",
    breakingCurrent: "31.5 kA", shortTime: "31.5 kA / 4 s", peakCurrent: "80 kA",
    insulation: "工频 42 kV / 冲击 75 kV", ctRatio: "600/5 A", ip: "IP4X",
    dimensions: "800×1500×2300 mm", weight: "约 840 kg",
    factoryDate: "2024-05-20", installDate: "2024-06-30",
    location: "1号高压配电室 B排01位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "cabinet"
  },
  {
    id: "EC-HV-006", name: "高压出线柜 2", model: "KYN28A-12", type: "馈线开关柜",
    roomKey: "high", roomName: "高压室", status: "运行中", statusType: "run",
    ratedVoltage: "12 kV", ratedCurrent: "630 A", frequency: "50 Hz",
    breakingCurrent: "31.5 kA", shortTime: "31.5 kA / 4 s", peakCurrent: "80 kA",
    insulation: "工频 42 kV / 冲击 75 kV", ctRatio: "600/5 A", ip: "IP4X",
    dimensions: "800×1500×2300 mm", weight: "约 840 kg",
    factoryDate: "2024-05-20", installDate: "2024-06-30",
    location: "1号高压配电室 B排02位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "cabinet"
  },
  {
    id: "EC-HV-007", name: "隔离柜", model: "KYN28A-12", type: "隔离柜",
    roomKey: "high", roomName: "高压室", status: "待机", statusType: "standby",
    ratedVoltage: "12 kV", ratedCurrent: "630 A", frequency: "50 Hz",
    breakingCurrent: "—", shortTime: "20 kA / 4 s", peakCurrent: "50 kA",
    insulation: "工频 42 kV / 冲击 75 kV", ctRatio: "—", ip: "IP4X",
    dimensions: "800×1500×2300 mm", weight: "约 520 kg",
    factoryDate: "2024-05-20", installDate: "2024-06-30",
    location: "1号高压配电室 B排03位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "cabinet"
  },
  {
    id: "EC-LV-001", name: "低压进线柜", model: "GGD-0.4", type: "低压总进线柜",
    roomKey: "low", roomName: "低压室", status: "运行中", statusType: "run",
    ratedVoltage: "0.4 kV", ratedCurrent: "2500 A", frequency: "50 Hz",
    breakingCurrent: "50 kA", shortTime: "50 kA / 1 s", peakCurrent: "105 kA",
    insulation: "工频 2.5 kV", ctRatio: "2500/5 A", ip: "IP30",
    dimensions: "1000×600×2200 mm", weight: "约 480 kg",
    factoryDate: "2024-06-02", installDate: "2024-07-15",
    location: "低压配电室 1排01位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "cabinet"
  },
  {
    id: "EC-LV-002", name: "电容补偿柜", model: "GGJ-0.4", type: "无功补偿柜",
    roomKey: "low", roomName: "低压室", status: "运行中", statusType: "run",
    ratedVoltage: "0.4 kV", ratedCurrent: "600 A", frequency: "50 Hz",
    breakingCurrent: "—", shortTime: "30 kA / 1 s", peakCurrent: "63 kA",
    insulation: "工频 2.5 kV", ctRatio: "600/5 A", ip: "IP30",
    dimensions: "1000×600×2200 mm", weight: "约 520 kg（含电容组）",
    factoryDate: "2024-06-02", installDate: "2024-07-15",
    location: "低压配电室 1排02位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "cabinet"
  },
  {
    id: "EC-LV-003", name: "低压馈电柜 1", model: "GGD-0.4", type: "低压馈线柜",
    roomKey: "low", roomName: "低压室", status: "运行中", statusType: "run",
    ratedVoltage: "0.4 kV", ratedCurrent: "1000 A", frequency: "50 Hz",
    breakingCurrent: "35 kA", shortTime: "35 kA / 1 s", peakCurrent: "73.5 kA",
    insulation: "工频 2.5 kV", ctRatio: "1000/5 A", ip: "IP30",
    dimensions: "800×600×2200 mm", weight: "约 390 kg",
    factoryDate: "2024-06-02", installDate: "2024-07-15",
    location: "低压配电室 1排03位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "cabinet"
  },
  {
    id: "EC-LV-004", name: "低压馈电柜 2", model: "GGD-0.4", type: "低压馈线柜",
    roomKey: "low", roomName: "低压室", status: "运行中", statusType: "run",
    ratedVoltage: "0.4 kV", ratedCurrent: "1000 A", frequency: "50 Hz",
    breakingCurrent: "35 kA", shortTime: "35 kA / 1 s", peakCurrent: "73.5 kA",
    insulation: "工频 2.5 kV", ctRatio: "1000/5 A", ip: "IP30",
    dimensions: "800×600×2200 mm", weight: "约 390 kg",
    factoryDate: "2024-06-02", installDate: "2024-07-15",
    location: "低压配电室 1排04位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "cabinet"
  },
  {
    id: "EC-LV-005", name: "低压母联柜", model: "GGD-0.4", type: "母线联络柜",
    roomKey: "low", roomName: "低压室", status: "待机", statusType: "standby",
    ratedVoltage: "0.4 kV", ratedCurrent: "2000 A", frequency: "50 Hz",
    breakingCurrent: "50 kA", shortTime: "50 kA / 1 s", peakCurrent: "105 kA",
    insulation: "工频 2.5 kV", ctRatio: "2000/5 A", ip: "IP30",
    dimensions: "800×600×2200 mm", weight: "约 420 kg",
    factoryDate: "2024-06-03", installDate: "2024-07-15",
    location: "低压配电室 1排05位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "cabinet"
  },
  {
    id: "EC-TR-001", name: "干式变压器 1#", model: "SCB13-1250/10", type: "环氧树脂浇注干式变压器",
    roomKey: "transformer", roomName: "变压器室", status: "运行中", statusType: "run",
    ratedVoltage: "10 / 0.4 kV", ratedCurrent: "72.2 / 1804 A", frequency: "50 Hz",
    breakingCurrent: "—", shortTime: "—", peakCurrent: "—",
    insulation: "F级绝缘 / 工频 35 kV", ctRatio: "—", ip: "IP20（户内）",
    dimensions: "1900×1250×1750 mm", weight: "约 2850 kg",
    factoryDate: "2024-04-15", installDate: "2024-07-01",
    location: "变压器室 1#位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "transformer"
  },
  {
    id: "EC-TR-002", name: "干式变压器 2#", model: "SCB13-1250/10", type: "环氧树脂浇注干式变压器",
    roomKey: "transformer", roomName: "变压器室", status: "运行中", statusType: "run",
    ratedVoltage: "10 / 0.4 kV", ratedCurrent: "72.2 / 1804 A", frequency: "50 Hz",
    breakingCurrent: "—", shortTime: "—", peakCurrent: "—",
    insulation: "F级绝缘 / 工频 35 kV", ctRatio: "—", ip: "IP20（户内）",
    dimensions: "1900×1250×1750 mm", weight: "约 2850 kg",
    factoryDate: "2024-04-15", installDate: "2024-07-01",
    location: "变压器室 2#位", manufacturer: "能源魔方电气设备有限公司",
    drawing: "transformer"
  },
  {
    id: "EC-TR-003", name: "干变温控装置", model: "BWDK-3208", type: "变压器温度控制器",
    roomKey: "transformer", roomName: "变压器室", status: "运行中", statusType: "run",
    ratedVoltage: "AC 220 V", ratedCurrent: "5 A", frequency: "50 Hz",
    breakingCurrent: "—", shortTime: "—", peakCurrent: "—",
    insulation: "工频 2 kV", ctRatio: "PT100 三路测温", ip: "IP54",
    dimensions: "260×180×90 mm", weight: "约 1.8 kg",
    factoryDate: "2024-04-15", installDate: "2024-07-01",
    location: "变压器室 2#变本体侧", manufacturer: "能源魔方电气设备有限公司",
    drawing: "controller"
  }
];
