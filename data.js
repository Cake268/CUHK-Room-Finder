/**
 * Mock data for CUHK 2026-2027 Term 2 Classroom Schedule Prototype.
 * Data schema is intentionally flat so real CUSIS CSV/JSON exports can drop right in.
 *
 * Fields per session:
 * - buildingCode: e.g. "YIA"
 * - buildingName: e.g. "康本國際學術園"
 * - floor:        e.g. "5"
 * - room:         e.g. "YIA 501"
 * - roomType:     optional, e.g. "講堂" / "研討室"
 * - day:          1 (Mon) .. 6 (Sat)
 * - start:        "HH:MM" (24-hour)
 * - end:          "HH:MM" (24-hour)
 * - courseCode:   e.g. "CSCI2100"
 * - courseTitle:  e.g. "Data Structures"
 * - instructor:   e.g. "Prof. CHAN Tai Man"
 */

window.CUHK_DAYS = [
  { id: 1, label: '星期一', short: 'Mon' },
  { id: 2, label: '星期二', short: 'Tue' },
  { id: 3, label: '星期三', short: 'Wed' },
  { id: 4, label: '星期四', short: 'Thu' },
  { id: 5, label: '星期五', short: 'Fri' },
  { id: 6, label: '星期六', short: 'Sat' },
];

window.CUHK_TIME_PRESETS = ['08:30', '09:30', '10:30', '11:30', '13:30', '14:30', '16:30', '18:30'];

window.CUHK_MOCK_SESSIONS = [
  // ===== 康本國際學術園 (YIA) - 5樓 (預設展示) =====
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 501', roomType: '課室', day: 4, start: '08:30', end: '10:15', courseCode: 'CSCI2100', courseTitle: 'Data Structures', instructor: 'Prof. CHAN Kin Wa' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 501', roomType: '課室', day: 4, start: '10:30', end: '12:15', courseCode: 'UGFH1000', courseTitle: 'In Dialogue with Humanity', instructor: 'Dr. WONG Wing Yan' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 501', roomType: '課室', day: 4, start: '14:30', end: '16:15', courseCode: 'ECON2011', courseTitle: 'Basic Microeconomics', instructor: 'Prof. LAM Chi Kit' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 501', roomType: '課室', day: 2, start: '09:30', end: '11:15', courseCode: 'CSCI2100', courseTitle: 'Data Structures', instructor: 'Prof. CHAN Kin Wa' },

  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 502', roomType: '課室', day: 4, start: '09:30', end: '11:15', courseCode: 'PSYC1000', courseTitle: 'General Psychology', instructor: 'Dr. LEUNG Ho Yin' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 502', roomType: '課室', day: 4, start: '13:30', end: '15:15', courseCode: 'CHLT1100', courseTitle: 'University Chinese I', instructor: 'Mr. CHEUNG Pak Ho' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 502', roomType: '課室', day: 1, start: '10:30', end: '12:15', courseCode: 'PSYC1000', courseTitle: 'General Psychology', instructor: 'Dr. LEUNG Ho Yin' },

  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 503', roomType: '研討室', day: 4, start: '10:30', end: '12:15', courseCode: 'ENGG1110', courseTitle: 'Problem Solving By Programming', instructor: 'Dr. HO Chun Wai' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 503', roomType: '研討室', day: 4, start: '16:30', end: '18:15', courseCode: 'FINA2010', courseTitle: 'Financial Management', instructor: 'Prof. TAM Siu Ming' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 503', roomType: '研討室', day: 3, start: '09:30', end: '11:15', courseCode: 'STAT1012', courseTitle: 'Basic Statistical Concepts', instructor: 'Dr. NG Wai Man' },

  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 504', roomType: '課室', day: 4, start: '08:30', end: '10:15', courseCode: 'MATH1010', courseTitle: 'University Mathematics', instructor: 'Dr. TSE Ka Lok' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 504', roomType: '課室', day: 4, start: '14:30', end: '17:15', courseCode: 'SOCI2001', courseTitle: 'Sociological Theory', instructor: 'Prof. MA Yuen Yee' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 504', roomType: '課室', day: 5, start: '10:30', end: '12:15', courseCode: 'MATH1010', courseTitle: 'University Mathematics', instructor: 'Dr. TSE Ka Lok' },

  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 505', roomType: '課室', day: 4, start: '09:30', end: '12:15', courseCode: 'COMM2150', courseTitle: 'Media Ethics and Law', instructor: 'Prof. LAU Mei Ling' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 505', roomType: '課室', day: 4, start: '15:30', end: '17:15', courseCode: 'ELTU2014', courseTitle: 'English for Engineering Students', instructor: 'Ms. KWOK Hiu Tung' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 505', roomType: '課室', day: 2, start: '14:30', end: '16:15', courseCode: 'JASP1010', courseTitle: 'Practical Japanese I', instructor: 'Ms. SATO Yumi' },

  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 506', roomType: '研討室', day: 4, start: '11:30', end: '13:15', courseCode: 'HIST2103', courseTitle: 'Modern Hong Kong History', instructor: 'Prof. YIP Kwok Keung' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 506', roomType: '研討室', day: 4, start: '18:30', end: '21:15', courseCode: 'MGNT3010', courseTitle: 'Organizational Behaviour', instructor: 'Dr. LEE Chun Pong' },

  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 507', roomType: '課室', day: 4, start: '09:00', end: '10:45', courseCode: 'ACCT2111', courseTitle: 'Introductory Financial Accounting', instructor: 'Mr. FONG Wing Kit' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 507', roomType: '課室', day: 4, start: '12:30', end: '14:15', courseCode: 'UGFN1000', courseTitle: 'In Dialogue with Nature', instructor: 'Dr. AU YEUNG Ming' },

  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 508', roomType: '課室', day: 4, start: '10:00', end: '11:45', courseCode: 'PHIL1110', courseTitle: 'Introduction to Philosophy', instructor: 'Prof. CHOW Ka Fai' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '5', room: 'YIA 508', roomType: '課室', day: 1, start: '14:30', end: '16:15', courseCode: 'PHIL1110', courseTitle: 'Introduction to Philosophy', instructor: 'Prof. CHOW Ka Fai' },

  // ===== 康本國際學術園 (YIA) - 4樓 =====
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '4', room: 'YIA 401', roomType: '課室', day: 4, start: '09:30', end: '11:15', courseCode: 'BIOL1101', courseTitle: 'Introduction to Biology', instructor: 'Prof. TANG Wai Fung' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '4', room: 'YIA 402', roomType: '課室', day: 4, start: '10:30', end: '12:15', courseCode: 'CHEM1070', courseTitle: 'Principles of Modern Chemistry', instructor: 'Dr. WOO Siu Fung' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '4', room: 'YIA 403', roomType: '研討室', day: 4, start: '08:30', end: '10:15', courseCode: 'FREN1000', courseTitle: 'French I', instructor: 'Dr. MARTIN Claire' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: '4', room: 'YIA 404', roomType: '課室', day: 4, start: '14:30', end: '16:15', courseCode: 'GEOG1001', courseTitle: 'Fundamentals of Geography', instructor: 'Prof. LO Shiu Hung' },

  // ===== 康本國際學術園 (YIA) - LT =====
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: 'LT', room: 'YIA LT1', roomType: '大講堂', day: 4, start: '09:30', end: '11:15', courseCode: 'UGFH1000', courseTitle: 'In Dialogue with Humanity', instructor: 'Prof. CHAN Siu Fung' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: 'LT', room: 'YIA LT2', roomType: '大講堂', day: 4, start: '09:30', end: '10:15', courseCode: 'ECON1010', courseTitle: 'Perspectives in Economics', instructor: 'Prof. CHENG Ka Yee' },
  { buildingCode: 'YIA', buildingName: '康本國際學術園', floor: 'LT', room: 'YIA LT3', roomType: '大講堂', day: 4, start: '11:30', end: '13:15', courseCode: 'MKTG2010', courseTitle: 'Marketing Management', instructor: 'Prof. SIN Yat Ming' },

  // ===== 何善衡工程學大樓 (SHB) - 9樓 =====
  { buildingCode: 'SHB', buildingName: '何善衡工程學大樓', floor: '9', room: 'SHB 901', roomType: '課室', day: 4, start: '09:30', end: '11:15', courseCode: 'CSCI3100', courseTitle: 'Software Engineering', instructor: 'Prof. LYU Rung Tsong' },
  { buildingCode: 'SHB', buildingName: '何善衡工程學大樓', floor: '9', room: 'SHB 902', roomType: '課室', day: 4, start: '08:30', end: '10:15', courseCode: 'CSCI3150', courseTitle: 'Introduction to Operating Systems', instructor: 'Prof. LEE Pak Ching' },
  { buildingCode: 'SHB', buildingName: '何善衡工程學大樓', floor: '9', room: 'SHB 903', roomType: '實驗室', day: 4, start: '10:30', end: '12:15', courseCode: 'IERG3310', courseTitle: 'Computer Networks', instructor: 'Prof. ZHANG Ying Jun' },
  { buildingCode: 'SHB', buildingName: '何善衡工程學大樓', floor: '9', room: 'SHB 924', roomType: '研討室', day: 4, start: '14:30', end: '16:15', courseCode: 'AIST2010', courseTitle: 'Introduction to Artificial Intelligence', instructor: 'Prof. WANG Liwei' },

  // ===== 何善衡工程學大樓 (SHB) - 8樓 =====
  { buildingCode: 'SHB', buildingName: '何善衡工程學大樓', floor: '8', room: 'SHB 801', roomType: '課室', day: 4, start: '09:30', end: '11:15', courseCode: 'ELEG2110', courseTitle: 'Electric Circuits', instructor: 'Prof. TSANG Hon Ki' },
  { buildingCode: 'SHB', buildingName: '何善衡工程學大樓', floor: '8', room: 'SHB 802', roomType: '課室', day: 4, start: '13:30', end: '15:15', courseCode: 'MAEG2010', courseTitle: 'Engineering Mechanics', instructor: 'Prof. CHEN Shih-Chi' },

  // ===== 李兆基樓 (LSK) - 2樓 =====
  { buildingCode: 'LSK', buildingName: '李兆基樓', floor: '2', room: 'LSK 201', roomType: '課室', day: 4, start: '09:30', end: '11:15', courseCode: 'TRAN1010', courseTitle: 'Introduction to Translation', instructor: 'Prof. TONG Man Yee' },
  { buildingCode: 'LSK', buildingName: '李兆基樓', floor: '2', room: 'LSK 202', roomType: '課室', day: 4, start: '10:30', end: '12:15', courseCode: 'DOTE2030', courseTitle: 'Operations Management', instructor: 'Prof. HUANG Simin' },
  { buildingCode: 'LSK', buildingName: '李兆基樓', floor: '2', room: 'LSK 203', roomType: '課室', day: 4, start: '08:30', end: '10:15', courseCode: 'LAW1010', courseTitle: 'Legal System of Hong Kong', instructor: 'Prof. SO Wing Chi' },
  { buildingCode: 'LSK', buildingName: '李兆基樓', floor: '2', room: 'LSK 204', roomType: '研討室', day: 4, start: '14:30', end: '16:15', courseCode: 'EDUC2210', courseTitle: 'Child Development', instructor: 'Dr. YUEN Hoi Yan' },

  // ===== 蒙民偉樓 (MMW) - 7樓 =====
  { buildingCode: 'MMW', buildingName: '蒙民偉樓', floor: '7', room: 'MMW 702', roomType: '課室', day: 4, start: '09:30', end: '11:15', courseCode: 'STAT2001', courseTitle: 'Basic Concepts in Statistics', instructor: 'Prof. CHAN Ngai Hang' },
  { buildingCode: 'MMW', buildingName: '蒙民偉樓', floor: '7', room: 'MMW 703', roomType: '課室', day: 4, start: '11:30', end: '13:15', courseCode: 'ENSC2515', courseTitle: 'Environmental Science', instructor: 'Dr. LUI Kwok Fai' },
  { buildingCode: 'MMW', buildingName: '蒙民偉樓', floor: '7', room: 'MMW 704', roomType: '課室', day: 4, start: '08:30', end: '10:15', courseCode: 'PHYS1111', courseTitle: 'Introduction to University Physics', instructor: 'Prof. CHU Ming Chung' },
  { buildingCode: 'MMW', buildingName: '蒙民偉樓', floor: '7', room: 'MMW 705', roomType: '研討室', day: 4, start: '16:30', end: '18:15', courseCode: 'BCHE2030', courseTitle: 'Fundamentals of Biochemistry', instructor: 'Prof. FONG Wing Ping' },
];
