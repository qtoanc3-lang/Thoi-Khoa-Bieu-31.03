export type GroupFilter = 'all' | 'nhom5' | 'nhom6';
export type SessionType = 'SÁNG' | 'CHIỀU' | 'TỐI';
export type ColorTheme = 'blue' | 'amber' | 'purple' | 'emerald' | 'indigo' | 'rose' | 'cyan' | 'teal';

export interface Student {
  stt: number;
  id: string;
  lastName: string;
  firstName: string;
  group: 'nhom5' | 'nhom6';
  groupLabel: 'Nhóm 5' | 'Nhóm 6';
}

export interface DayInfo {
  dayOfWeek: number;
  label: string;
  shortLabel: string;
  offsetFromMonday: number;
}

export interface WeekData {
  id: string;
  name: string;
  shortTitle: string;
  rangeText: string;
  noteSummary: string;
  start: string;
  end: string;
}

export interface ScheduleItem {
  id: string;
  dayOfWeek: number;
  session: SessionType;
  subject: string;
  shortCode: string;
  room: string;
  groups: ('nhom5' | 'nhom6')[];
  groupBadge: string;
  rosterKey: GroupFilter | null;
  periods: string;
  startDate: string;
  endDate: string;
  totalWeeks: number | null;
  durationText: string;
  colorTheme: ColorTheme;
  timeRange?: string;
  icsStart?: string;
  icsEnd?: string;
}

export const STUDENTS_DATA: Student[] = [
  // NHÓM 5 (14 Sinh viên)
  { stt: 1, id: '3126112818', lastName: 'Lê Phan', firstName: 'An', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 2, id: '3126112829', lastName: 'Nguyễn Đức', firstName: 'Anh', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 3, id: '3126137635', lastName: 'Nguyễn Huy', firstName: 'Anh', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 4, id: '3126129849', lastName: 'Nguyễn Khang', firstName: 'Anh', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 5, id: '3126130270', lastName: 'Trần Thị Quỳnh', firstName: 'Anh', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 6, id: '3126118029', lastName: 'Vũ Gia', firstName: 'Bảo', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 7, id: '3126122196', lastName: 'Hoàng Hữu', firstName: 'Bình', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 8, id: '3126138637', lastName: 'Nguyễn Thái', firstName: 'Bình', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 9, id: '3126124545', lastName: 'Vũ Nguyễn Nguyên', firstName: 'Bình', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 10, id: '3126124300', lastName: 'Lê Quỳnh', firstName: 'Chi', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 11, id: '3126137625', lastName: 'Nguyễn Duy', firstName: 'Cường', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 12, id: '3126122958', lastName: 'Nguyễn Nam', firstName: 'Giang', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 13, id: '3126121421', lastName: 'Trần Như', firstName: 'Hải', group: 'nhom5', groupLabel: 'Nhóm 5' },
  { stt: 14, id: '3126112564', lastName: 'Trương Hoàng', firstName: 'Hiệp', group: 'nhom5', groupLabel: 'Nhóm 5' },

  // NHÓM 6 (13 Sinh viên)
  { stt: 1, id: '3126125494', lastName: 'Lê Văn', firstName: 'Hòe', group: 'nhom6', groupLabel: 'Nhóm 6' },
  { stt: 2, id: '3126136065', lastName: 'Nguyễn Tiến', firstName: 'Huy', group: 'nhom6', groupLabel: 'Nhóm 6' },
  { stt: 3, id: '3126130050', lastName: 'Nguyễn Thị Mai', firstName: 'Hương', group: 'nhom6', groupLabel: 'Nhóm 6' },
  { stt: 4, id: '3126138652', lastName: 'Trần Anh', firstName: 'Khoa', group: 'nhom6', groupLabel: 'Nhóm 6' },
  { stt: 5, id: '3126131483', lastName: 'Hoàng Khánh', firstName: 'Ly', group: 'nhom6', groupLabel: 'Nhóm 6' },
  { stt: 6, id: '3126129867', lastName: 'Nguyễn Tuấn', firstName: 'Minh', group: 'nhom6', groupLabel: 'Nhóm 6' },
  { stt: 7, id: '3126137671', lastName: 'Lê Tuấn Anh', firstName: 'Nghĩa', group: 'nhom6', groupLabel: 'Nhóm 6' },
  { stt: 8, id: '3126132158', lastName: 'Hướng Lương', firstName: 'Nguyên', group: 'nhom6', groupLabel: 'Nhóm 6' },
  { stt: 9, id: '3126129428', lastName: 'Nguyễn Ngọc Như', firstName: 'Quỳnh', group: 'nhom6', groupLabel: 'Nhóm 6' },
  { stt: 10, id: '3126118181', lastName: 'Nguyễn Khắc', firstName: 'Sáng', group: 'nhom6', groupLabel: 'Nhóm 6' },
  { stt: 11, id: '3126115645', lastName: 'Lê Quốc', firstName: 'Toản', group: 'nhom6', groupLabel: 'Nhóm 6' },
  { stt: 12, id: '3126137658', lastName: 'Dương Gia Anh', firstName: 'Vũ', group: 'nhom6', groupLabel: 'Nhóm 6' },
  { stt: 13, id: '3126130211', lastName: 'Phạm Đường', firstName: 'Vũ', group: 'nhom6', groupLabel: 'Nhóm 6' }
];

export const DAYS_INFO: DayInfo[] = [
  { dayOfWeek: 2, label: 'Thứ Hai', shortLabel: 'T2', offsetFromMonday: 0 },
  { dayOfWeek: 3, label: 'Thứ Ba', shortLabel: 'T3', offsetFromMonday: 1 },
  { dayOfWeek: 4, label: 'Thứ Tư', shortLabel: 'T4', offsetFromMonday: 2 },
  { dayOfWeek: 5, label: 'Thứ Năm', shortLabel: 'T5', offsetFromMonday: 3 },
  { dayOfWeek: 6, label: 'Thứ Sáu', shortLabel: 'T6', offsetFromMonday: 4 },
  { dayOfWeek: 7, label: 'Thứ Bảy', shortLabel: 'T7', offsetFromMonday: 5 },
  { dayOfWeek: 8, label: 'Chủ Nhật', shortLabel: 'CN', offsetFromMonday: 6 }
];

export const WEEKS_DATA: WeekData[] = [
  {
    id: 'all',
    name: 'Lịch tổng quát toàn kỳ (12/10 – 19/12/2026)',
    shortTitle: 'Toàn học kỳ I',
    rangeText: '12/10 – 19/12/2026',
    noteSummary: 'Hiển thị toàn bộ học phần Học kỳ I (N5: TH Hóa HC Chiều T4, TH GP Sáng T5 · N6: TH GP thi chạy trạm Sáng T4, TH Hóa HC Sáng T5, bù TH Hóa Sáng T2 07/12 · KN Tin 1: Tối T5 P. D503 & Tin 2: Tối T7 P. D505 từ 17:30 · Bù TA chuyên ngành: Chiều T4 09/12 & Sáng T6 11/12 kiểm tra nghe). Nhấn vào tên nhóm để xem danh sách SV.',
    start: '2026-10-12',
    end: '2026-12-20'
  },
  {
    id: '1',
    name: 'Tuần 1 (12/10 – 18/10/2026) · Bắt đầu Lý thuyết',
    shortTitle: 'Tuần 1',
    rangeText: '12/10 – 18/10/2026',
    noteSummary: 'Tuần 1 bắt đầu các môn Lý thuyết và học phần nhà A. Chưa học Thực hành Giải phẫu (C402) và Thực hành Hóa học (C606).',
    start: '2026-10-12',
    end: '2026-10-18'
  },
  {
    id: '2',
    name: 'Tuần 2 (19/10 – 25/10/2026) · Chưa học TH GP & TH HH',
    shortTitle: 'Tuần 2',
    rangeText: '19/10 – 25/10/2026',
    noteSummary: 'Tuần 2 chưa bắt đầu học Thực hành Giải phẫu (C402) và Thực hành Hóa học (C606).',
    start: '2026-10-19',
    end: '2026-10-25'
  },
  {
    id: '3',
    name: 'Tuần 3 (26/10 – 01/11/2026) · Bắt đầu Thực hành Giải phẫu',
    shortTitle: 'Tuần 3',
    rangeText: '26/10 – 01/11/2026',
    noteSummary: 'Tuần 3 bắt đầu Thực hành Giải phẫu (P. C402). Thực hành Hóa học (P. C606) được đẩy sang tuần sau vì chưa có áo blouse.',
    start: '2026-10-26',
    end: '2026-11-01'
  },
  {
    id: '4',
    name: 'Tuần 4 (02/11 – 08/11/2026) · Lùi TH Hóa (chưa có áo blouse)',
    shortTitle: 'Tuần 4',
    rangeText: '02/11 – 08/11/2026',
    noteSummary: 'Buổi Thực hành Hóa học (P. C606) của cả Nhóm 5 và Nhóm 6 được đẩy sang tuần sau (bắt đầu từ 09/11/2026) vì chưa có áo blouse.',
    start: '2026-11-02',
    end: '2026-11-08'
  },
  {
    id: '5',
    name: 'Tuần 5 (09/11 – 15/11/2026) · Bắt đầu Thực hành Hóa học (N6 Sáng T2, N5 Chiều T4)',
    shortTitle: 'Tuần 5',
    rangeText: '09/11 – 15/11/2026',
    noteSummary: 'Tuần 5 bắt đầu Thực hành Hóa học (P. C606): Nhóm 6 học Sáng Thứ 2, Nhóm 5 học Chiều Thứ 4. Thực hành Giải phẫu (P. C402): Nhóm 6 học Chiều Thứ 4, Nhóm 5 học Sáng Thứ 5.',
    start: '2026-11-09',
    end: '2026-11-15'
  },
  {
    id: '6',
    name: 'Tuần 6 (16/11 – 22/11/2026) · Học đầy đủ các môn',
    shortTitle: 'Tuần 6',
    rangeText: '16/11 – 22/11/2026',
    noteSummary: 'Tuần 6 học đầy đủ cả Lý thuyết và Thực hành theo đúng phân nhóm (N6: TH Hóa Sáng T2 & TH GP Chiều T4; N5: TH Hóa Chiều T4 & TH GP Sáng T5).',
    start: '2026-11-16',
    end: '2026-11-22'
  },
  {
    id: '7',
    name: 'Tuần 7 (23/11 – 29/11/2026) · Học đầy đủ các môn',
    shortTitle: 'Tuần 7',
    rangeText: '23/11 – 29/11/2026',
    noteSummary: 'Tuần 7 học đầy đủ cả Lý thuyết và Thực hành theo đúng phân nhóm.',
    start: '2026-11-23',
    end: '2026-11-29'
  },
  {
    id: '8',
    name: 'Tuần 8 (30/11 – 06/12/2026) · TH Hóa HC, Thi chạy trạm GP, KN Tin 1–2 & Học bù TACN (04/12)',
    shortTitle: 'Tuần 8',
    rangeText: '30/11 – 06/12/2026',
    noteSummary: 'Tuần 8: TH Giải phẫu thi chạy trạm Sáng Thứ 4 (N6) & Sáng Thứ 5 (N5); TH Hóa Hữu cơ (P. C606) N5 Chiều T4, N6 Sáng T5; Khởi nghiệp Tin 1 Tối Thứ 5 (P. D503) & Khởi nghiệp Tin 2 Tối Thứ 7 (P. D505) từ 17:30; Học bù Tiếng Anh chuyên ngành Sáng Thứ 6 ngày 04/12/2026 (07:30 – 11:05).',
    start: '2026-11-30',
    end: '2026-12-06'
  },
  {
    id: '9',
    name: 'Tuần 9 (07/12 – 13/12/2026) · Bù TH Hóa (N6 T2) & Bù TACN (T4, T6 KT Nghe)',
    shortTitle: 'Tuần 9',
    rangeText: '07/12 – 13/12/2026',
    noteSummary: 'Tuần 9: Nhóm 6 học bù Thực hành Hóa học Sáng Thứ 2 (07/12 · P. C606); Cả lớp học bù Tiếng Anh chuyên ngành Chiều Thứ 4 (09/12 · 13:00–17:05) & Sáng Thứ 6 (11/12 · Kiểm tra nghe); TH Hóa Hữu cơ (P. C606) N5 Chiều T4, N6 Sáng T5; Khởi nghiệp Tin 1 Tối T5 (P. D503) & Tin 2 Tối T7 (P. D505) từ 17:30.',
    start: '2026-12-07',
    end: '2026-12-13'
  },
  {
    id: '10',
    name: 'Tuần 10 (14/12 – 20/12/2026) · TH Hóa Hữu cơ (C606) & Khởi nghiệp Tin 1–2',
    shortTitle: 'Tuần 10',
    rangeText: '14/12 – 20/12/2026',
    noteSummary: 'Tuần 10 học Thực hành Hóa Hữu cơ (P. C606), Khởi nghiệp Tin 1 (Tối T5 · P. D503) & Khởi nghiệp Tin 2 (Tối T7 · P. D505) từ 17:30 và hoàn thành các môn lý thuyết còn lại.',
    start: '2026-12-14',
    end: '2026-12-20'
  },
  {
    id: '11',
    name: 'Tuần 11 (21/12 – 27/12/2026) · Học TH Hóa Hữu cơ (P. C606)',
    shortTitle: 'Tuần 11',
    rangeText: '21/12 – 27/12/2026',
    noteSummary: 'Tuần 11 học Thực hành Hóa Hữu cơ (P. C606) cho cả Nhóm 5 (Chiều T4) và Nhóm 6 (Sáng T5).',
    start: '2026-12-21',
    end: '2026-12-27'
  },
  {
    id: '12',
    name: 'Tuần 12 (28/12/2026 – 03/01/2027) · Tuần cuối TH Hóa Hữu cơ (P. C606)',
    shortTitle: 'Tuần 12',
    rangeText: '28/12 – 03/01/2027',
    noteSummary: 'Tuần 12 hoàn thành Thực hành Hóa Hữu cơ (P. C606) cho cả Nhóm 5 và Nhóm 6.',
    start: '2026-12-28',
    end: '2027-01-03'
  }
];

export const SCHEDULE_ITEMS: ScheduleItem[] = [
  // THỨ HAI - SÁNG: Nhóm 6 học bù Thực hành Hóa học (07/12/2026) - Phòng C606
  {
    id: 'mon-sang-thhh-n6-bu',
    dayOfWeek: 2,
    session: 'SÁNG',
    subject: 'Thực hành Hóa học (Học bù)',
    shortCode: 'TH Hóa (Bù)',
    room: 'Phòng C606',
    groups: ['nhom6'],
    groupBadge: 'Nhóm 6 (13 SV)',
    rosterKey: 'nhom6',
    periods: 'Học bù 1 buổi · 4 tiết · 07/12/2026',
    startDate: '2026-12-07',
    endDate: '2026-12-07',
    totalWeeks: 1,
    durationText: 'Chỉ ngày 07/12/2026',
    colorTheme: 'purple'
  },
  // THỨ HAI - CHIỀU: Lý thuyết Giải phẫu - Phòng D112
  {
    id: 'mon-chieu-ltgp',
    dayOfWeek: 2,
    session: 'CHIỀU',
    subject: 'Lý thuyết Giải phẫu',
    shortCode: 'LT Giải phẫu',
    room: 'Phòng D112',
    groups: ['nhom5', 'nhom6'],
    groupBadge: 'Chung N5–N8',
    rosterKey: null,
    periods: '4 tiết/buổi',
    startDate: '2026-10-12',
    endDate: '2026-12-05',
    totalWeeks: 8,
    durationText: '8 tuần (12/10 – 05/12/2026)',
    colorTheme: 'blue'
  },
  // THỨ TƯ - SÁNG: Nhóm 6 thi chạy trạm Thực hành Giải phẫu (đổi từ Chiều Thứ 4 sang Sáng Thứ 4)
  {
    id: 'wed-sang-thgp-n6',
    dayOfWeek: 4,
    session: 'SÁNG',
    subject: 'Thực hành Giải phẫu (Thi chạy trạm)',
    shortCode: 'TH GP',
    room: 'Phòng C402',
    groups: ['nhom6'],
    groupBadge: 'Nhóm 6 (13 SV)',
    rosterKey: 'nhom6',
    periods: '5 tiết/buổi · Thi chạy trạm',
    startDate: '2026-10-26',
    endDate: '2026-12-05',
    totalWeeks: 6,
    durationText: '6 tuần (26/10 – 05/12/2026)',
    colorTheme: 'amber'
  },
  // THỨ TƯ - CHIỀU: Nhóm 5 học Thực hành Hóa Hữu cơ (C606)
  {
    id: 'wed-chieu-thhh-n5',
    dayOfWeek: 4,
    session: 'CHIỀU',
    subject: 'Thực hành Hóa Hữu cơ',
    shortCode: 'TH Hóa HC',
    room: 'Phòng C606',
    groups: ['nhom5'],
    groupBadge: 'Nhóm 5 (14 SV)',
    rosterKey: 'nhom5',
    periods: '4 tiết/buổi',
    startDate: '2026-11-30',
    endDate: '2027-01-02',
    totalWeeks: null,
    durationText: 'Bắt đầu từ 30/11/2026',
    colorTheme: 'purple'
  },
  // THỨ TƯ - CHIỀU: Tiếng Anh chuyên ngành (Học bù ngày 09/12/2026)
  {
    id: 'wed-chieu-tacn-bu',
    dayOfWeek: 4,
    session: 'CHIỀU',
    subject: 'Tiếng Anh chuyên ngành (Học bù)',
    shortCode: 'TACN (Bù)',
    room: 'Theo thông báo',
    groups: ['nhom5', 'nhom6'],
    groupBadge: 'Cả lớp (27 SV)',
    rosterKey: 'all',
    periods: '13:00 – 17:05 · Học bù 1 buổi · 09/12/2026',
    startDate: '2026-12-09',
    endDate: '2026-12-09',
    totalWeeks: 1,
    durationText: 'Chỉ ngày 09/12/2026',
    colorTheme: 'indigo',
    timeRange: '13:00 – 17:05',
    icsStart: '130000',
    icsEnd: '170500'
  },
  // THỨ NĂM - SÁNG: Nhóm 5 học Thực hành Giải phẫu (C402), Nhóm 6 học Thực hành Hóa Hữu cơ (C606)
  {
    id: 'thu-sang-thgp-n5',
    dayOfWeek: 5,
    session: 'SÁNG',
    subject: 'Thực hành Giải phẫu',
    shortCode: 'TH GP',
    room: 'Phòng C402',
    groups: ['nhom5'],
    groupBadge: 'Nhóm 5 (14 SV)',
    rosterKey: 'nhom5',
    periods: '5 tiết/buổi',
    startDate: '2026-10-26',
    endDate: '2026-12-05',
    totalWeeks: 6,
    durationText: '6 tuần (26/10 – 05/12/2026)',
    colorTheme: 'amber'
  },
  {
    id: 'thu-sang-thhh-n6',
    dayOfWeek: 5,
    session: 'SÁNG',
    subject: 'Thực hành Hóa Hữu cơ',
    shortCode: 'TH Hóa HC',
    room: 'Phòng C606',
    groups: ['nhom6'],
    groupBadge: 'Nhóm 6 (13 SV)',
    rosterKey: 'nhom6',
    periods: '4 tiết/buổi',
    startDate: '2026-11-30',
    endDate: '2027-01-02',
    totalWeeks: null,
    durationText: 'Bắt đầu từ 30/11/2026',
    colorTheme: 'purple'
  },
  // THỨ NĂM - CHIỀU: HAT (Tiếng Anh 1) - Phòng C222 (13:00 – 17:05)
  {
    id: 'thu-chieu-hat',
    dayOfWeek: 5,
    session: 'CHIỀU',
    subject: 'Tiếng Anh 1 (HAT)',
    shortCode: 'HAT',
    room: 'Phòng C222',
    groups: ['nhom5', 'nhom6'],
    groupBadge: 'Cả lớp (27 SV)',
    rosterKey: 'all',
    periods: '13:00 – 17:05 · Theo lịch nhà C',
    startDate: '2026-10-12',
    endDate: '2026-12-19',
    totalWeeks: null,
    durationText: 'Bắt đầu từ 12/10/2026',
    colorTheme: 'rose',
    timeRange: '13:00 – 17:05',
    icsStart: '130000',
    icsEnd: '170500'
  },
  // THỨ NĂM - TỐI: Khởi nghiệp Tin 1 - Phòng D503 (17:30 - chưa rõ giờ kết thúc)
  {
    id: 'thu-toi-kntin1',
    dayOfWeek: 5,
    session: 'TỐI',
    subject: 'Khởi nghiệp Tin 1',
    shortCode: 'KN Tin 1',
    room: 'Phòng D503',
    groups: ['nhom5', 'nhom6'],
    groupBadge: 'Cả lớp (27 SV)',
    rosterKey: 'all',
    periods: 'Từ 17:30 (chưa rõ giờ kết thúc)',
    startDate: '2026-11-30',
    endDate: '2027-01-03',
    totalWeeks: null,
    durationText: 'Bắt đầu từ 30/11/2026',
    colorTheme: 'teal',
    timeRange: '17:30 – ?',
    icsStart: '173000',
    icsEnd: '200000'
  },
  // THỨ SÁU - SÁNG: Tiếng Anh chuyên ngành (Học bù 1 buổi ngày 04/12/2026)
  {
    id: 'fri-sang-tacn-bu',
    dayOfWeek: 6,
    session: 'SÁNG',
    subject: 'Tiếng Anh chuyên ngành (Học bù)',
    shortCode: 'TACN (Bù)',
    room: 'Theo thông báo',
    groups: ['nhom5', 'nhom6'],
    groupBadge: 'Cả lớp (27 SV)',
    rosterKey: 'all',
    periods: 'Học bù 1 buổi · 04/12/2026',
    startDate: '2026-12-04',
    endDate: '2026-12-04',
    totalWeeks: 1,
    durationText: 'Chỉ ngày 04/12/2026',
    colorTheme: 'indigo'
  },
  // THỨ SÁU - SÁNG: Tiếng Anh chuyên ngành (Học bù · Kiểm tra nghe ngày 11/12/2026)
  {
    id: 'fri-sang-tacn-bu-1112',
    dayOfWeek: 6,
    session: 'SÁNG',
    subject: 'Tiếng Anh chuyên ngành (Học bù · Kiểm tra nghe)',
    shortCode: 'TACN (KT Nghe)',
    room: 'Theo thông báo',
    groups: ['nhom5', 'nhom6'],
    groupBadge: 'Cả lớp (27 SV)',
    rosterKey: 'all',
    periods: 'Học bù · Kiểm tra nghe · 11/12/2026',
    startDate: '2026-12-11',
    endDate: '2026-12-11',
    totalWeeks: 1,
    durationText: 'Chỉ ngày 11/12/2026',
    colorTheme: 'indigo'
  },
  // THỨ BẢY - SÁNG: TIN 1 (TINT) - Phòng D314
  {
    id: 'sat-sang-tint',
    dayOfWeek: 7,
    session: 'SÁNG',
    subject: 'Tin 1 (TINT - Tin học)',
    shortCode: 'TINT',
    room: 'Phòng D314',
    groups: ['nhom5', 'nhom6'],
    groupBadge: 'Cả lớp (27 SV)',
    rosterKey: 'all',
    periods: 'Theo lịch nhà D',
    startDate: '2026-10-12',
    endDate: '2026-12-19',
    totalWeeks: null,
    durationText: 'Bắt đầu từ 12/10/2026',
    colorTheme: 'cyan'
  },
  // THỨ BẢY - CHIỀU: Lý thuyết Hóa học - Phòng C208
  {
    id: 'sat-chieu-lthh',
    dayOfWeek: 7,
    session: 'CHIỀU',
    subject: 'Lý thuyết Hóa học',
    shortCode: 'LT Hóa học',
    room: 'Phòng C208',
    groups: ['nhom5', 'nhom6'],
    groupBadge: 'Chung N5–N8',
    rosterKey: null,
    periods: '4 tiết/buổi',
    startDate: '2026-10-12',
    endDate: '2026-12-05',
    totalWeeks: 8,
    durationText: '8 tuần (12/10 – 05/12/2026)',
    colorTheme: 'emerald'
  },
  // THỨ BẢY - TỐI: Khởi nghiệp Tin 2 - Phòng D505 (17:30 - chưa rõ giờ kết thúc)
  {
    id: 'sat-toi-kntin1',
    dayOfWeek: 7,
    session: 'TỐI',
    subject: 'Khởi nghiệp Tin 2',
    shortCode: 'KN Tin 2',
    room: 'Phòng D505',
    groups: ['nhom5', 'nhom6'],
    groupBadge: 'Cả lớp (27 SV)',
    rosterKey: 'all',
    periods: 'Từ 17:30 (chưa rõ giờ kết thúc)',
    startDate: '2026-11-30',
    endDate: '2027-01-03',
    totalWeeks: null,
    durationText: 'Bắt đầu từ 30/11/2026',
    colorTheme: 'teal',
    timeRange: '17:30 – ?',
    icsStart: '173000',
    icsEnd: '200000'
  },
  // CHỦ NHẬT - SÁNG: TNRHM (Thuật ngữ A-V RHM) - Học cố định Sáng Chủ Nhật tại Phòng D202
  {
    id: 'sun-sang-tnrhm',
    dayOfWeek: 8,
    session: 'SÁNG',
    subject: 'TNRHM (Thuật ngữ A-V RHM)',
    shortCode: 'TNRHM',
    room: 'Phòng D202',
    groups: ['nhom5', 'nhom6'],
    groupBadge: 'Cả lớp (27 SV)',
    rosterKey: 'all',
    periods: 'Cố định Sáng CN',
    startDate: '2026-10-12',
    endDate: '2026-12-20',
    totalWeeks: null,
    durationText: 'Cố định Sáng Chủ Nhật hàng tuần',
    colorTheme: 'indigo'
  }
];

export const QUICK_NOTE_TEMPLATES = [
  'Nhớ mang áo Blouse trắng',
  'Mang giáo trình & tài liệu',
  'Có bài kiểm tra',
  'Điểm danh đầu giờ'
];

export function removeVietnameseTones(str: string): string {
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export function parseDateLocal(yyyy_mm_dd: string): Date {
  const [y, m, d] = yyyy_mm_dd.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function formatDateISO(dateObj: Date): string {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDDMM(dateObj: Date): string {
  const d = String(dateObj.getDate()).padStart(2, '0');
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  return `${d}/${m}`;
}

export function formatDDMMYYYY(yyyy_mm_dd: string): string {
  const [y, m, d] = yyyy_mm_dd.split('-');
  return `${d}/${m}/${y}`;
}

export function getVietnamToday(): Date {
  const now = new Date();
  const vnString = now.toLocaleString('en-US', { timeZone: 'Asia/Ho_Chi_Minh' });
  const vnDate = new Date(vnString);
  return new Date(vnDate.getFullYear(), vnDate.getMonth(), vnDate.getDate());
}

export function getVNDayOfWeek(dateObj: Date): number {
  const jsDay = dateObj.getDay();
  return jsDay === 0 ? 8 : jsDay + 1;
}

export interface EvaluatedStatus {
  status: 'upcoming' | 'active' | 'ended';
  active: boolean;
  label: string;
  textClass: string;
}

export function evaluateItemStatusOnDate(item: ScheduleItem, targetDateStr: string): EvaluatedStatus {
  const targetDate = parseDateLocal(targetDateStr);
  const startDate = parseDateLocal(item.startDate);
  const endDate = parseDateLocal(item.endDate);
  const isSingleDay = item.startDate === item.endDate;

  const isListeningTest = item.subject.includes('Kiểm tra nghe');

  if (targetDate < startDate) {
    return {
      status: 'upcoming',
      active: false,
      label: isSingleDay
        ? `${isListeningTest ? 'Học bù · KT nghe' : 'Học bù'} ngày ${formatDDMM(startDate)}`
        : `Chưa bắt đầu · Học từ ${formatDDMM(startDate)}`,
      textClass: 'text-amber-700 dark:text-amber-400'
    };
  }
  if (targetDate > endDate) {
    return {
      status: 'ended',
      active: false,
      label: isSingleDay
        ? `Đã học bù (${formatDDMM(endDate)})`
        : `Đã kết thúc (${formatDDMM(endDate)})`,
      textClass: 'text-slate-500 dark:text-slate-400'
    };
  }

  if (isSingleDay) {
    return {
      status: 'active',
      active: true,
      label: isListeningTest
        ? `Học bù · Kiểm tra nghe · ${formatDDMM(startDate)}/2026`
        : `Học bù · ${formatDDMM(startDate)}/2026`,
      textClass: isListeningTest
        ? 'text-rose-700 dark:text-rose-400'
        : 'text-emerald-700 dark:text-emerald-400'
    };
  }

  if (item.totalWeeks) {
    const diffDays = Math.floor((targetDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    const weekNum = Math.floor(diffDays / 7) + 1;
    return {
      status: 'active',
      active: true,
      label: `Đang học · Buổi ${weekNum}/${item.totalWeeks}`,
      textClass: 'text-emerald-700 dark:text-emerald-400'
    };
  }

  return {
    status: 'active',
    active: true,
    label: 'Đang học tuần này',
    textClass: 'text-emerald-700 dark:text-emerald-400'
  };
}

export function getItemTimeRange(item: ScheduleItem): string {
  if (item.timeRange) return item.timeRange;
  if (item.session === 'SÁNG') return '07:30 – 11:05';
  if (item.session === 'TỐI') return '17:30 – ?';
  return '13:00 – 16:35';
}

export function getItemIcsTimes(item: ScheduleItem): { start: string; end: string } {
  const defaultStart =
    item.session === 'SÁNG' ? '073000' : item.session === 'TỐI' ? '173000' : '130000';
  const defaultEnd =
    item.session === 'SÁNG' ? '110500' : item.session === 'TỐI' ? '200000' : '163500';
  return {
    start: item.icsStart ?? defaultStart,
    end: item.icsEnd ?? defaultEnd
  };
}
