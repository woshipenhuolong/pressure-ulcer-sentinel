// 压疮前哨 - 模拟数据
// 用于前端演示，实际部署时替换为真实API调用

export type UserRole = 'nurse' | 'supervisor' | 'manager' | 'family';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  ward?: string;
  patientId?: string; // 家属关联患者
}

export interface Patient {
  id: string;
  name: string;
  bedNo: string;
  ward: string;
  age: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  lastEvent?: string;
}

export interface IncontinenceEvent {
  id: string;
  patientId: string;
  bedNo: string;
  patientName: string;
  ward: string;
  incontinenceTime: string;
  alarmTime: string;
  responseTime?: string;
  completionTime?: string;
  exposureDuration?: number; // 分钟
  nurseId?: string;
  nurseName?: string;
  notes?: string;
  status: 'pending' | 'responded' | 'completed';
}

export interface ShiftReport {
  id: string;
  shiftDate: string;
  shiftType: 'morning' | 'afternoon' | 'night';
  ward: string;
  generatedAt: string;
  bedReports: BedShiftReport[];
}

export interface BedShiftReport {
  bedNo: string;
  patientName: string;
  totalEvents: number;
  avgExposureMinutes: number;
  maxExposureMinutes: number;
  maxExposureTime?: string;
  nurses: string[];
  skinStatus: string;
  notes?: string;
}

export interface Alert {
  id: string;
  level: 1 | 2 | 3;
  bedNo: string;
  patientName: string;
  type: 'long_exposure' | 'slow_response' | 'high_frequency';
  message: string;
  triggeredAt: string;
  isRead: boolean;
  details: string;
}

export interface FamilyRecord {
  date: string;
  eventCount: number;
  avgResponseMinutes: number;
  skinStatus: 'good' | 'attention' | 'concern';
  note?: string;
}

// ===== 模拟用户数据 =====
export const mockUsers: User[] = [
  { id: 'N001', name: '李晓燕', role: 'nurse', ward: 'A区' },
  { id: 'N002', name: '王芳', role: 'nurse', ward: 'A区' },
  { id: 'S001', name: '张主任', role: 'supervisor', ward: 'A区' },
  { id: 'M001', name: '陈院长', role: 'manager' },
  { id: 'F001', name: '刘家属', role: 'family', patientId: 'P003' },
];

// ===== 模拟患者数据 =====
export const mockPatients: Patient[] = [
  { id: 'P001', name: '张*明', bedNo: 'A-01', ward: 'A区', age: 82, riskLevel: 'high', lastEvent: '2小时前' },
  { id: 'P002', name: '李*华', bedNo: 'A-02', ward: 'A区', age: 76, riskLevel: 'medium', lastEvent: '5小时前' },
  { id: 'P003', name: '王*芳', bedNo: 'A-03', ward: 'A区', age: 89, riskLevel: 'critical', lastEvent: '45分钟前' },
  { id: 'P004', name: '赵*国', bedNo: 'A-04', ward: 'A区', age: 71, riskLevel: 'low', lastEvent: '昨天' },
  { id: 'P005', name: '陈*英', bedNo: 'A-05', ward: 'A区', age: 84, riskLevel: 'medium', lastEvent: '3小时前' },
  { id: 'P006', name: '周*强', bedNo: 'B-01', ward: 'B区', age: 78, riskLevel: 'high', lastEvent: '1小时前' },
  { id: 'P007', name: '吴*梅', bedNo: 'B-02', ward: 'B区', age: 91, riskLevel: 'critical', lastEvent: '20分钟前' },
  { id: 'P008', name: '郑*海', bedNo: 'B-03', ward: 'B区', age: 67, riskLevel: 'low', lastEvent: '2天前' },
];

// ===== 模拟事件日志 =====
export const mockEvents: IncontinenceEvent[] = [
  {
    id: 'E001',
    patientId: 'P007',
    bedNo: 'B-02',
    patientName: '吴*梅',
    ward: 'B区',
    incontinenceTime: '2026-04-19 09:32:00',
    alarmTime: '2026-04-19 09:33:15',
    responseTime: '2026-04-19 09:51:20',
    completionTime: '2026-04-19 10:05:00',
    exposureDuration: 19,
    nurseId: 'N001',
    nurseName: '李晓燕',
    notes: '患者情绪稳定，皮肤无异常',
    status: 'completed',
  },
  {
    id: 'E002',
    patientId: 'P003',
    bedNo: 'A-03',
    patientName: '王*芳',
    ward: 'A区',
    incontinenceTime: '2026-04-19 10:15:00',
    alarmTime: '2026-04-19 10:16:00',
    responseTime: undefined,
    completionTime: undefined,
    exposureDuration: undefined,
    nurseId: undefined,
    nurseName: undefined,
    status: 'pending',
  },
  {
    id: 'E003',
    patientId: 'P001',
    bedNo: 'A-01',
    patientName: '张*明',
    ward: 'A区',
    incontinenceTime: '2026-04-19 08:20:00',
    alarmTime: '2026-04-19 08:21:00',
    responseTime: '2026-04-19 08:55:00',
    completionTime: '2026-04-19 09:10:00',
    exposureDuration: 35,
    nurseId: 'N002',
    nurseName: '王芳',
    notes: '暴露时间较长，已重点观察皮肤状态',
    status: 'completed',
  },
  {
    id: 'E004',
    patientId: 'P006',
    bedNo: 'B-01',
    patientName: '周*强',
    ward: 'B区',
    incontinenceTime: '2026-04-19 10:05:00',
    alarmTime: '2026-04-19 10:06:00',
    responseTime: '2026-04-19 10:22:00',
    completionTime: undefined,
    exposureDuration: 17,
    nurseId: 'N001',
    nurseName: '李晓燕',
    status: 'responded',
  },
  {
    id: 'E005',
    patientId: 'P002',
    bedNo: 'A-02',
    patientName: '李*华',
    ward: 'A区',
    incontinenceTime: '2026-04-19 06:10:00',
    alarmTime: '2026-04-19 06:11:00',
    responseTime: '2026-04-19 06:23:00',
    completionTime: '2026-04-19 06:38:00',
    exposureDuration: 13,
    nurseId: 'N002',
    nurseName: '王芳',
    status: 'completed',
  },
  {
    id: 'E006',
    patientId: 'P005',
    bedNo: 'A-05',
    patientName: '陈*英',
    ward: 'A区',
    incontinenceTime: '2026-04-19 07:45:00',
    alarmTime: '2026-04-19 07:46:00',
    responseTime: '2026-04-19 07:58:00',
    completionTime: '2026-04-19 08:12:00',
    exposureDuration: 13,
    nurseId: 'N001',
    nurseName: '李晓燕',
    status: 'completed',
  },
];

// ===== 模拟交班报告 =====
export const mockShiftReports: ShiftReport[] = [
  {
    id: 'SR001',
    shiftDate: '2026-04-19',
    shiftType: 'morning',
    ward: 'A区',
    generatedAt: '2026-04-19 14:00:00',
    bedReports: [
      {
        bedNo: 'A-01',
        patientName: '张*明',
        totalEvents: 2,
        avgExposureMinutes: 32,
        maxExposureMinutes: 35,
        maxExposureTime: '08:20',
        nurses: ['王芳'],
        skinStatus: '骶尾部皮肤轻度发红，已加强翻身频率',
        notes: '建议接班护理人员重点关注，每2小时翻身一次',
      },
      {
        bedNo: 'A-02',
        patientName: '李*华',
        totalEvents: 1,
        avgExposureMinutes: 13,
        maxExposureMinutes: 13,
        nurses: ['王芳'],
        skinStatus: '皮肤状态良好，无异常',
      },
      {
        bedNo: 'A-03',
        patientName: '王*芳',
        totalEvents: 3,
        avgExposureMinutes: 28,
        maxExposureMinutes: 42,
        maxExposureTime: '06:30',
        nurses: ['李晓燕', '王芳'],
        skinStatus: '会阴部皮肤潮红，已使用皮肤保护膜',
        notes: '失禁频率较昨日增加，建议关注病情变化',
      },
      {
        bedNo: 'A-04',
        patientName: '赵*国',
        totalEvents: 0,
        avgExposureMinutes: 0,
        maxExposureMinutes: 0,
        nurses: [],
        skinStatus: '皮肤状态良好',
      },
      {
        bedNo: 'A-05',
        patientName: '陈*英',
        totalEvents: 1,
        avgExposureMinutes: 13,
        maxExposureMinutes: 13,
        nurses: ['李晓燕'],
        skinStatus: '皮肤状态良好，无异常',
      },
    ],
  },
];

// ===== 模拟预警数据 =====
export const mockAlerts: Alert[] = [
  {
    id: 'AL001',
    level: 1,
    bedNo: 'A-01',
    patientName: '张*明',
    type: 'long_exposure',
    message: '单次暴露时长超过30分钟',
    triggeredAt: '2026-04-19 08:55:00',
    isRead: false,
    details: '本次失禁事件湿热暴露时长达35分钟，超过预设阈值（30分钟）。建议在更换完成后重点观察该患者骶尾部皮肤状态。',
  },
  {
    id: 'AL002',
    level: 2,
    bedNo: 'A-03',
    patientName: '王*芳',
    type: 'slow_response',
    message: '连续3次响应时间偏长',
    triggeredAt: '2026-04-19 09:00:00',
    isRead: false,
    details: '该床位近3次失禁事件平均响应时间为28分钟，超过设定阈值（20分钟）。建议调整该床位护理排班或增加巡视频率。',
  },
  {
    id: 'AL003',
    level: 3,
    bedNo: 'A-03',
    patientName: '王*芳',
    type: 'high_frequency',
    message: '失禁频率较近7日均值增加67%',
    triggeredAt: '2026-04-19 10:00:00',
    isRead: false,
    details: '今日失禁次数已达3次，较近7日日均1.8次增加67%，超过预警阈值（50%）。建议及时评估患者病情变化并通知相关医护人员。',
  },
  {
    id: 'AL004',
    level: 1,
    bedNo: 'B-01',
    patientName: '周*强',
    type: 'long_exposure',
    message: '单次暴露时长超过30分钟',
    triggeredAt: '2026-04-19 10:36:00',
    isRead: true,
    details: '本次失禁事件湿热暴露时长达32分钟，超过预设阈值（30分钟）。',
  },
];

// ===== 家属端数据 =====
export const mockFamilyData = {
  patient: { name: '王*芳', bedNo: 'A-03', ward: 'A区' },
  weeklyStats: [
    { date: '04/13', events: 2, avgResponse: 18 },
    { date: '04/14', events: 1, avgResponse: 12 },
    { date: '04/15', events: 3, avgResponse: 22 },
    { date: '04/16', events: 2, avgResponse: 15 },
    { date: '04/17', events: 2, avgResponse: 19 },
    { date: '04/18', events: 2, avgResponse: 25 },
    { date: '04/19', events: 3, avgResponse: 28 },
  ],
  recentEvents: [
    { time: '10:15', responseMinutes: null, status: 'pending' as const },
    { time: '06:30', responseMinutes: 42, status: 'completed' as const },
    { time: '昨日 22:10', responseMinutes: 18, status: 'completed' as const },
  ],
  skinWeeklyReport: {
    date: '2026-04-19',
    status: 'attention' as const,
    description: '会阴部皮肤轻度潮红，护理团队已加强皮肤护理措施，使用皮肤保护膜，每2小时翻身一次。',
    updatedBy: '责任护士',
  },
  institutionNotice: '本周护理团队已对王*芳女士的护理方案进行调整，增加了皮肤评估频率。如有疑问请联系护士站。',
};

// ===== 统计数据 =====
export const mockStats = {
  todayEvents: 6,
  pendingAlerts: 3,
  avgResponseTime: 18.5,
  avgResponseTrend: -2.3, // 较昨日
  totalBeds: 8,
  highRiskBeds: 3,
  completionRate: 83,
  weeklyTrend: [
    { day: '周一', events: 8, avgResponse: 22 },
    { day: '周二', events: 6, avgResponse: 19 },
    { day: '周三', events: 9, avgResponse: 25 },
    { day: '周四', events: 7, avgResponse: 18 },
    { day: '周五', events: 5, avgResponse: 15 },
    { day: '周六', events: 8, avgResponse: 20 },
    { day: '周日', events: 6, avgResponse: 18 },
  ],
};
