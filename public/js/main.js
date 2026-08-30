/**
 * RegiSys - Modern Academic Registration & Management System
 * Core State Store, Role-Based Access Control, Authentication, and Interactive Controllers
 */

// =========================================================================
// 1. INITIAL MOCK DATABASE & SEED DATA
// =========================================================================

const INITIAL_COURSES = [
  {
    id: "CS101",
    code: "CS101",
    nameTh: "การเขียนโปรแกรมคอมพิวเตอร์เบื้องต้น",
    nameEn: "Introduction to Computer Programming",
    category: "Core",
    credits: 3,
    prerequisites: [],
    sections: [
      {
        secNo: 1,
        instructor: "อ.ดร.สมชาย ปัญญาดี",
        day: "Mon",
        dayTh: "จันทร์",
        startTime: "09:00",
        endTime: "12:00",
        room: "Lab 301 ตึก IT",
        capacity: 40,
        enrolled: 38,
        waitlist: 0,
        midtermExam: "10 ต.ค. 2567 (09:00 - 12:00)",
        finalExam: "15 ธ.ค. 2567 (09:00 - 12:00)",
      },
      {
        secNo: 2,
        instructor: "ผศ.ดร.วิชัย เก่งการสอน",
        day: "Tue",
        dayTh: "อังคาร",
        startTime: "13:00",
        endTime: "16:00",
        room: "Lab 302 ตึก IT",
        capacity: 40,
        enrolled: 40, // Full section for testing capacity/waitlist
        waitlist: 2,
        midtermExam: "10 ต.ค. 2567 (09:00 - 12:00)",
        finalExam: "15 ธ.ค. 2567 (09:00 - 12:00)",
      }
    ]
  },
  {
    id: "CS102",
    code: "CS102",
    nameTh: "การเขียนโปรแกรมเชิงวัตถุ",
    nameEn: "Object-Oriented Programming",
    category: "Core",
    credits: 3,
    prerequisites: ["CS101"],
    sections: [
      {
        secNo: 1,
        instructor: "ผศ.ดร.วิชัย เก่งการสอน",
        day: "Tue",
        dayTh: "อังคาร",
        startTime: "09:00",
        endTime: "12:00",
        room: "Lab 305 ตึก IT",
        capacity: 45,
        enrolled: 32,
        waitlist: 0,
        midtermExam: "11 ต.ค. 2567 (09:00 - 12:00)",
        finalExam: "16 ธ.ค. 2567 (09:00 - 12:00)",
      }
    ]
  },
  {
    id: "CS201",
    code: "CS201",
    nameTh: "โครงสร้างข้อมูลและขั้นตอนวิธี",
    nameEn: "Data Structures & Algorithms",
    category: "Core",
    credits: 3,
    prerequisites: ["CS101"],
    sections: [
      {
        secNo: 1,
        instructor: "รศ.ดร.กานดา สุขสม",
        day: "Wed",
        dayTh: "พุธ",
        startTime: "09:00",
        endTime: "12:00",
        room: "Room 402 ตึก SC",
        capacity: 50,
        enrolled: 44,
        waitlist: 0,
        midtermExam: "12 ต.ค. 2567 (09:00 - 12:00)",
        finalExam: "17 ธ.ค. 2567 (09:00 - 12:00)",
      }
    ]
  },
  {
    id: "CS202",
    code: "CS202",
    nameTh: "ระบบจัดการฐานข้อมูล",
    nameEn: "Database Management Systems",
    category: "Core",
    credits: 3,
    prerequisites: ["CS101"],
    sections: [
      {
        secNo: 1,
        instructor: "อ.ดร.สมชาย ปัญญาดี",
        day: "Thu",
        dayTh: "พฤหัสบดี",
        startTime: "09:00",
        endTime: "12:00",
        room: "Lab 401 ตึก IT",
        capacity: 45,
        enrolled: 30,
        waitlist: 0,
        midtermExam: "13 ต.ค. 2567 (13:00 - 16:00)",
        finalExam: "18 ธ.ค. 2567 (13:00 - 16:00)",
      }
    ]
  },
  {
    id: "CS301",
    code: "CS301",
    nameTh: "ปัญญาประดิษฐ์และการเรียนรู้ของเครื่อง",
    nameEn: "Artificial Intelligence & Machine Learning",
    category: "Major Elective",
    credits: 3,
    prerequisites: ["CS201", "MA101"], // Hard prereq
    sections: [
      {
        secNo: 1,
        instructor: "ศ.ดร.นพพร ปัญญาเลิศ",
        day: "Fri",
        dayTh: "ศุกร์",
        startTime: "09:00",
        endTime: "12:00",
        room: "Smart Lab 601",
        capacity: 35,
        enrolled: 25,
        waitlist: 0,
        midtermExam: "14 ต.ค. 2567 (09:00 - 12:00)",
        finalExam: "19 ธ.ค. 2567 (09:00 - 12:00)",
      }
    ]
  },
  {
    id: "MA101",
    code: "MA101",
    nameTh: "แคลคูลัสสำหรับวิทยาการคอมพิวเตอร์",
    nameEn: "Calculus for Computing",
    category: "Core",
    credits: 3,
    prerequisites: [],
    sections: [
      {
        secNo: 1,
        instructor: "ผศ.มาลี ดียิ่ง",
        day: "Mon",
        dayTh: "จันทร์",
        startTime: "13:00",
        endTime: "16:00",
        room: "Room 201 ตึก SC",
        capacity: 60,
        enrolled: 52,
        waitlist: 0,
        midtermExam: "10 ต.ค. 2567 (13:00 - 16:00)",
        finalExam: "15 ธ.ค. 2567 (13:00 - 16:00)",
      },
      {
        secNo: 2,
        instructor: "อ.ประพันธ์ ยอดเยี่ยม",
        day: "Mon",
        dayTh: "จันทร์",
        startTime: "09:00",
        endTime: "12:00",
        room: "Room 202 ตึก SC",
        capacity: 50,
        enrolled: 40,
        waitlist: 0,
        midtermExam: "10 ต.ค. 2567 (09:00 - 12:00)",
        finalExam: "15 ธ.ค. 2567 (09:00 - 12:00)",
      }
    ]
  },
  {
    id: "GE101",
    code: "GE101",
    nameTh: "ทักษะการสื่อสารภาษาอังกฤษร่วมสมัย",
    nameEn: "Contemporary English Communication",
    category: "GenEd",
    credits: 3,
    prerequisites: [],
    sections: [
      {
        secNo: 1,
        instructor: "Aj. Sarah Jenkins",
        day: "Wed",
        dayTh: "พุธ",
        startTime: "13:00",
        endTime: "16:00",
        room: "Language Lab 102",
        capacity: 40,
        enrolled: 35,
        waitlist: 0,
        midtermExam: "12 ต.ค. 2567 (13:00 - 16:00)",
        finalExam: "17 ธ.ค. 2567 (13:00 - 16:00)",
      }
    ]
  },
  {
    id: "GE102",
    code: "GE102",
    nameTh: "การเป็นผู้ประกอบการและนวัตกรรมดิจิทัล",
    nameEn: "Digital Innovation & Entrepreneurship",
    category: "GenEd",
    credits: 3,
    prerequisites: [],
    sections: [
      {
        secNo: 1,
        instructor: "ดร.อนุชา ธนากิจ",
        day: "Thu",
        dayTh: "พฤหัสบดี",
        startTime: "13:00",
        endTime: "16:00",
        room: "Auditorium 2",
        capacity: 80,
        enrolled: 65,
        waitlist: 0,
        midtermExam: "13 ต.ค. 2567 (09:00 - 12:00)",
        finalExam: "18 ธ.ค. 2567 (09:00 - 12:00)",
      }
    ]
  }
];

// Student Personas
const STUDENT_PROFILES = {
  "66010042": {
    id: "66010042",
    title: "นาย",
    firstName: "ณัฐพล",
    lastName: "ใจดี",
    faculty: "คณะเทคโนโลยีสารสนเทศและนวัตกรรมดิจิทัล",
    major: "สาขาวิทยาการคอมพิวเตอร์ (Computer Science)",
    yearLevel: 2,
    advisor: "อ.ดร.สมชาย ปัญญาดี",
    passedCourses: [
      { code: "CS101", nameTh: "การเขียนโปรแกรมคอมพิวเตอร์เบื้องต้น", credits: 3, grade: "A", score: 86, term: "1/2566" },
      { code: "EN101", nameTh: "ภาษาอังกฤษเพื่อการสื่อสาร 1", credits: 3, grade: "B+", score: 78, term: "1/2566" },
      { code: "SC101", nameTh: "ฟิสิกส์ทั่วไป", credits: 3, grade: "B", score: 72, term: "1/2566" },
      { code: "MA101", nameTh: "แคลคูลัสสำหรับวิทยาการคอมพิวเตอร์", credits: 3, grade: "A", score: 88, term: "2/2566" },
      { code: "CS102", nameTh: "การเขียนโปรแกรมเชิงวัตถุ", credits: 3, grade: "A", score: 91, term: "2/2566" },
      { code: "GE101", nameTh: "ทักษะการสื่อสารภาษาอังกฤษร่วมสมัย", credits: 3, grade: "B+", score: 76, term: "2/2566" },
    ],
    enrolled: [
      { courseId: "CS201", code: "CS201", secNo: 1, status: "enrolled", dateAdded: "2026-08-29 09:15" },
      { courseId: "CS202", code: "CS202", secNo: 1, status: "enrolled", dateAdded: "2026-08-29 09:18" },
      { courseId: "GE102", code: "GE102", secNo: 1, status: "enrolled", dateAdded: "2026-08-29 09:20" },
    ],
    planStatus: "submitted",
    advisorComment: "แผนการเรียนเหมาะสม หน่วยกิตครบตามเกณฑ์หมวดบังคับสาขา",
    tuitionPaid: false,
    paymentRef: null,
    overloadApproved: false
  },
  "66010088": {
    id: "66010088",
    title: "นางสาว",
    firstName: "ศิริพร",
    lastName: "บุญส่ง",
    faculty: "คณะเทคโนโลยีสารสนเทศและนวัตกรรมดิจิทัล",
    major: "สาขาวิทยาการคอมพิวเตอร์ (Computer Science)",
    yearLevel: 4,
    advisor: "อ.ดร.สมชาย ปัญญาดี",
    passedCourses: [
      { code: "CS101", nameTh: "การเขียนโปรแกรมคอมพิวเตอร์เบื้องต้น", credits: 3, grade: "A", score: 95, term: "1/2564" },
      { code: "MA101", nameTh: "แคลคูลัสสำหรับวิทยาการคอมพิวเตอร์", credits: 3, grade: "A", score: 92, term: "1/2564" },
      { code: "CS102", nameTh: "การเขียนโปรแกรมเชิงวัตถุ", credits: 3, grade: "A", score: 90, term: "2/2564" },
      { code: "CS201", nameTh: "โครงสร้างข้อมูลและขั้นตอนวิธี", credits: 3, grade: "A", score: 88, term: "1/2565" },
      { code: "CS202", nameTh: "ระบบจัดการฐานข้อมูล", credits: 3, grade: "A", score: 89, term: "2/2565" },
      { code: "CS301", nameTh: "ปัญญาประดิษฐ์", credits: 3, grade: "A", score: 91, term: "1/2566" },
    ],
    enrolled: [
      { courseId: "CS201", code: "CS201", secNo: 1, status: "enrolled", dateAdded: "2026-08-29 09:10" },
      { courseId: "CS202", code: "CS202", secNo: 1, status: "enrolled", dateAdded: "2026-08-29 09:12" },
      { courseId: "CS301", code: "CS301", secNo: 1, status: "enrolled", dateAdded: "2026-08-29 09:14" },
      { courseId: "MA101", code: "MA101", secNo: 1, status: "enrolled", dateAdded: "2026-08-29 09:16" },
      { courseId: "GE102", code: "GE102", secNo: 1, status: "enrolled", dateAdded: "2026-08-29 09:18" },
    ],
    planStatus: "approved",
    advisorComment: "นักศึกษาขอจบการศึกษาในภาคนี้ อนุมัติลงทะเบียน 25 หน่วยกิต",
    tuitionPaid: true,
    paymentRef: "PAY-6701-8832",
    overloadApproved: true
  },
  "66010115": {
    id: "66010115",
    title: "นาย",
    firstName: "เอกชัย",
    lastName: "มงคล",
    faculty: "คณะเทคโนโลยีสารสนเทศและนวัตกรรมดิจิทัล",
    major: "สาขาวิทยาการคอมพิวเตอร์ (Computer Science)",
    yearLevel: 2,
    advisor: "อ.ดร.สมชาย ปัญญาดี",
    passedCourses: [
      { code: "CS101", nameTh: "การเขียนโปรแกรมคอมพิวเตอร์เบื้องต้น", credits: 3, grade: "D", score: 52, term: "1/2566" },
      { code: "EN101", nameTh: "ภาษาอังกฤษเพื่อการสื่อสาร 1", credits: 3, grade: "D+", score: 56, term: "1/2566" },
      { code: "SC101", nameTh: "ฟิสิกส์ทั่วไป", credits: 3, grade: "F", score: 42, term: "1/2566" },
    ],
    enrolled: [
      { courseId: "CS201", code: "CS201", secNo: 1, status: "enrolled", dateAdded: "2026-08-29 09:30" },
      { courseId: "CS102", code: "CS102", secNo: 1, status: "enrolled", dateAdded: "2026-08-29 09:35" },
    ],
    planStatus: "rejected",
    advisorComment: "นักศึกษาอยู่ในสถานะวิทยาทัณฑ์ (Probation) หน่วยกิตปัจจุบัน 6 นก. ต่ำกว่าเกณฑ์ กรุณาปรับแผน",
    tuitionPaid: false,
    paymentRef: null,
    overloadApproved: false
  }
};

const INITIAL_NOTIFICATIONS = [
  { id: 1, title: "แผนการเรียนได้รับการอนุมัติ", desc: "ดร.สมชาย ปัญญาดี ได้อนุมัติแผนการเรียน ภาค 1/2567 เรียบร้อยแล้ว", time: "10 นาทีที่แล้ว", unread: true },
  { id: 2, title: "แจ้งเตือนเปิดที่นั่งเพิ่ม", desc: "วิชา CS101 การเขียนโปรแกรม กลุ่ม 2 เปิดเพิ่ม 5 ที่นั่ง", time: "1 ชั่วโมงที่แล้ว", unread: true },
  { id: 3, title: "ใบแจ้งหนี้พร้อมชำระ", desc: "ใบแจ้งหนี้ INV-2567-0042 ออกเรียบร้อยแล้ว รองรับ PromptPay QR", time: "2 ชั่วโมงที่แล้ว", unread: true },
];

const INITIAL_ADVISEES = [
  {
    id: "66010042",
    name: "นายณัฐพล ใจดี",
    major: "Computer Science (ปี 2)",
    credits: 9,
    planStatus: "submitted",
    gpax: 3.67,
    standing: "ปกติ (Normal)",
    courses: ["CS201 (Sec 1)", "CS202 (Sec 1)", "GE102 (Sec 1)"],
    grades: { CS201: { score: 85, grade: "A" } }
  },
  {
    id: "66010088",
    name: "นางสาวศิริพร บุญส่ง",
    major: "Computer Science (ปี 4)",
    credits: 15,
    planStatus: "approved",
    gpax: 3.82,
    standing: "ปกติ (Normal)",
    courses: ["CS201 (Sec 1)", "CS202 (Sec 1)", "CS301 (Sec 1)", "GE102 (Sec 1)", "MA101 (Sec 1)"],
    grades: { CS201: { score: 92, grade: "A" } }
  },
  {
    id: "66010115",
    name: "นายเอกชัย มงคล",
    major: "Computer Science (ปี 2)",
    credits: 6,
    planStatus: "rejected",
    gpax: 1.85,
    standing: "วิทยาทัณฑ์ (Probation)",
    courses: ["CS201 (Sec 1)", "CS102 (Sec 1)"],
    advisorComment: "หน่วยกิตต่ำกว่าเกณฑ์ขั้นต่ำ 9 หน่วยกิต กรุณาเพิ่มรายวิชา",
    grades: { CS201: { score: 58, grade: "D+" } }
  },
  {
    id: "66010150",
    name: "นายวรวุฒิ กล้าหาญ",
    major: "Computer Science (ปี 2)",
    credits: 12,
    planStatus: "approved",
    gpax: 1.42,
    standing: "เสี่ยงพ้นสภาพ (Dismissal Warning)",
    courses: ["CS101 (Sec 1)", "CS102 (Sec 1)", "MA101 (Sec 1)", "GE101 (Sec 1)"],
    grades: { CS201: { score: 45, grade: "F" } }
  }
];

const INITIAL_AUDIT_LOGS = [
  {
    id: 1,
    timestamp: "2026-08-30 09:00:15",
    actor: "SYSTEM",
    role: "System",
    action: "OPEN_REGISTRATION",
    details: "เปิดระบบลงทะเบียน ภาคเรียน 1/2567 (Concurrency Queue Activated)",
    ip: "127.0.0.1",
    status: "SUCCESS"
  },
  {
    id: 2,
    timestamp: "2026-08-30 09:15:30",
    actor: "66010042 (ณัฐพล)",
    role: "Student",
    action: "ADD_COURSE",
    details: "ลงทะเบียนวิชา CS201 กลุ่ม 1 (3 หน่วยกิต)",
    ip: "192.168.1.104",
    status: "SUCCESS"
  },
  {
    id: 3,
    timestamp: "2026-08-30 09:18:44",
    actor: "66010042 (ณัฐพล)",
    role: "Student",
    action: "ADD_COURSE",
    details: "ลงทะเบียนวิชา CS202 กลุ่ม 1 (3 หน่วยกิต)",
    ip: "192.168.1.104",
    status: "SUCCESS"
  },
  {
    id: 4,
    timestamp: "2026-08-30 09:20:10",
    actor: "66010042 (ณัฐพล)",
    role: "Student",
    action: "ADD_COURSE",
    details: "ลงทะเบียนวิชา GE102 กลุ่ม 1 (3 หน่วยกิต)",
    ip: "192.168.1.104",
    status: "SUCCESS"
  },
  {
    id: 5,
    timestamp: "2026-08-30 09:22:00",
    actor: "66010042 (ณัฐพล)",
    role: "Student",
    action: "SUBMIT_PLAN",
    details: "ยื่นคำขออนุมัติแผนการเรียนรวม 9 หน่วยกิต ถึง ดร.สมชาย ปัญญาดี",
    ip: "192.168.1.104",
    status: "SUCCESS"
  }
];

// =========================================================================
// 2. REACTIVE STATE STORE WITH LOCALSTORAGE PERSISTENCE
// =========================================================================

class RegiStateStore {
  constructor() {
    this.storageKey = "REGISYS_STATE_V3";
    this.state = this.loadState();
  }

  loadState() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn("Could not load from localStorage, using initial mock data", e);
    }

    return {
      isAuthenticated: true, // Auto login for demo preview
      currentRole: "student", // 'student', 'advisor', 'registrar'
      currentStudentId: "66010042",
      studentProfiles: JSON.parse(JSON.stringify(STUDENT_PROFILES)),
      courses: JSON.parse(JSON.stringify(INITIAL_COURSES)),
      advisees: JSON.parse(JSON.stringify(INITIAL_ADVISEES)),
      notifications: JSON.parse(JSON.stringify(INITIAL_NOTIFICATIONS)),
      auditLogs: JSON.parse(JSON.stringify(INITIAL_AUDIT_LOGS)),
      activeView: "registration",
      activeDoc: "transcript",
      systemConfig: {
        semester: "1/2567",
        minCredits: 9,
        maxCredits: 22,
        pricePerCredit: 800,
        univBaseFee: 5000,
      }
    };
  }

  get student() {
    return this.state.studentProfiles[this.state.currentStudentId] || this.state.studentProfiles["66010042"];
  }

  save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch (e) {
      console.error("Failed to save state to localStorage", e);
    }
  }

  reset() {
    localStorage.removeItem(this.storageKey);
    this.state = this.loadState();
    this.save();
  }

  logAudit(action, details, status = "SUCCESS") {
    let actorName = "User";
    if (this.state.currentRole === "student") {
      actorName = `${this.student.id} (${this.student.firstName})`;
    } else if (this.state.currentRole === "advisor") {
      actorName = "ดร.สมชาย (Advisor)";
    } else {
      actorName = "สุชาดา (Admin Registrar)";
    }
    
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const ts = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    const newLog = {
      id: Date.now(),
      timestamp: ts,
      actor: actorName,
      role: this.state.currentRole,
      action,
      details,
      ip: "192.168.1." + Math.floor(100 + Math.random() * 50),
      status
    };

    this.state.auditLogs.unshift(newLog);
    this.save();
  }
}

const store = new RegiStateStore();

// =========================================================================
// 3. REAL-TIME VALIDATION ENGINE
// =========================================================================

const ValidationEngine = {
  timeToMins(timeStr) {
    const [h, m] = timeStr.split(":").map(Number);
    return h * 60 + m;
  },

  isOverlapping(startA, endA, startB, endB) {
    const a1 = this.timeToMins(startA);
    const a2 = this.timeToMins(endA);
    const b1 = this.timeToMins(startB);
    const b2 = this.timeToMins(endB);
    return Math.max(a1, b1) < Math.min(a2, b2);
  },

  checkTimeConflict(targetCourse, targetSec, enrolledList, coursesDB) {
    const conflicts = [];
    for (const item of enrolledList) {
      if (item.courseId === targetCourse.id) continue;
      const c = coursesDB.find(x => x.id === item.courseId);
      if (!c) continue;
      const sec = c.sections.find(s => s.secNo === item.secNo);
      if (!sec) continue;

      if (sec.day === targetSec.day) {
        if (this.isOverlapping(targetSec.startTime, targetSec.endTime, sec.startTime, sec.endTime)) {
          conflicts.push({
            conflictingCourse: c,
            conflictingSec: sec,
            reason: `เวลาเรียนชนกับ ${c.code} Sec ${sec.secNo} (${sec.dayTh} ${sec.startTime}-${sec.endTime})`
          });
        }
      }
    }
    return conflicts;
  },

  checkExamConflict(targetCourse, targetSec, enrolledList, coursesDB) {
    const conflicts = [];
    for (const item of enrolledList) {
      if (item.courseId === targetCourse.id) continue;
      const c = coursesDB.find(x => x.id === item.courseId);
      if (!c) continue;
      const sec = c.sections.find(s => s.secNo === item.secNo);
      if (!sec) continue;

      if (sec.midtermExam && targetSec.midtermExam && sec.midtermExam === targetSec.midtermExam) {
        conflicts.push({
          type: "Midterm",
          conflictingCourse: c,
          reason: `วัน-เวลาสอบกลางภาคชนกับ ${c.code}: ${sec.midtermExam}`
        });
      }

      if (sec.finalExam && targetSec.finalExam && sec.finalExam === targetSec.finalExam) {
        conflicts.push({
          type: "Final",
          conflictingCourse: c,
          reason: `วัน-เวลาสอบปลายภาคชนกับ ${c.code}: ${sec.finalExam}`
        });
      }
    }
    return conflicts;
  },

  checkPrerequisites(course, passedList) {
    if (!course.prerequisites || course.prerequisites.length === 0) {
      return { passed: true, missing: [] };
    }

    const passedCodes = passedList.filter(p => p.grade !== "F" && p.grade !== "W").map(p => p.code);
    const missing = course.prerequisites.filter(req => !passedCodes.includes(req));

    return {
      passed: missing.length === 0,
      missing
    };
  },

  checkCapacity(sec) {
    const remaining = sec.capacity - sec.enrolled;
    return {
      isFull: remaining <= 0,
      remaining: Math.max(0, remaining),
      waitlistCount: sec.waitlist || 0
    };
  }
};

// =========================================================================
// 4. GPA / GPAX AND ACADEMIC STANDING CALCULATION
// =========================================================================

const GradeEngine = {
  gradePoints: {
    "A": 4.0,
    "B+": 3.5,
    "B": 3.0,
    "C+": 2.5,
    "C": 2.0,
    "D+": 1.5,
    "D": 1.0,
    "F": 0.0,
    "W": null,
    "I": null
  },

  scoreToGrade(score) {
    const s = Number(score);
    if (s >= 80) return "A";
    if (s >= 75) return "B+";
    if (s >= 70) return "B";
    if (s >= 65) return "C+";
    if (s >= 60) return "C";
    if (s >= 55) return "D+";
    if (s >= 50) return "D";
    return "F";
  },

  calculateGPA(courseList) {
    let totalPoints = 0;
    let totalCredits = 0;

    for (const c of courseList) {
      const pt = this.gradePoints[c.grade];
      if (pt !== null && pt !== undefined) {
        totalPoints += pt * c.credits;
        totalCredits += c.credits;
      }
    }

    if (totalCredits === 0) return { gpa: "0.00", totalCredits: 0 };
    const gpa = (totalPoints / totalCredits).toFixed(2);
    return { gpa, totalCredits };
  },

  getStanding(gpax) {
    const val = parseFloat(gpax);
    if (val >= 2.00) return { text: "ปกติ (Normal)", badgeClass: "badge-success" };
    if (val >= 1.50) return { text: "วิทยาทัณฑ์ (Probation)", badgeClass: "badge-warning" };
    return { text: "เสี่ยงพ้นสภาพ (Dismissal Warning)", badgeClass: "badge-danger" };
  }
};

// =========================================================================
// 5. TOAST NOTIFICATIONS & UI HELPERS
// =========================================================================

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  const iconMap = {
    success: '<i class="fa-solid fa-circle-check" style="color:#10b981;"></i>',
    danger: '<i class="fa-solid fa-circle-xmark" style="color:#ef4444;"></i>',
    warning: '<i class="fa-solid fa-triangle-exclamation" style="color:#f59e0b;"></i>',
    info: '<i class="fa-solid fa-circle-info" style="color:#38bdf8;"></i>'
  };

  toast.innerHTML = `
    ${iconMap[type] || iconMap.info}
    <div style="flex:1;">${message}</div>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    setTimeout(() => toast.remove(), 250);
  }, 4000);
}

// =========================================================================
// 6. MAIN APPLICATION CONTROLLER WITH STRICT ROLE ISOLATION
// =========================================================================

class RegiApp {
  constructor() {
    this.initElements();
    this.bindEvents();
    this.startLiveClock();
    this.startCountdownTimer();
    this.renderAuthAndWorkspace();
  }

  initElements() {
    this.authScreen = document.getElementById("auth-portal-screen");
    this.appWorkspace = document.getElementById("app-workspace");

    this.sidebarNavContainer = document.getElementById("sidebar-nav-container");
    this.viewPanels = document.querySelectorAll(".view-panel");
    this.personaSelect = document.getElementById("persona-select");

    // Course Search & Catalog
    this.courseListContainer = document.getElementById("course-list-container");
    this.courseSearchInput = document.getElementById("course-search-input");
    this.courseCategoryFilter = document.getElementById("course-category-filter");
    this.courseDayFilter = document.getElementById("course-day-filter");
    this.filterAvailableOnly = document.getElementById("filter-available-only");

    // Registration Summary Table & Mini Timetable
    this.enrolledTableBody = document.getElementById("enrolled-table-body");
    this.miniTimetableGrid = document.getElementById("mini-timetable-grid");
    this.validationAlerts = document.getElementById("validation-alerts");

    // Full Timetable
    this.fullWeeklyTimetable = document.getElementById("full-weekly-timetable");
    this.examScheduleBody = document.getElementById("exam-schedule-body");

    // Advisor View
    this.adviseeStudentList = document.getElementById("advisee-student-list");
    this.adviseeDetailView = document.getElementById("advisee-detail-view");

    // Grading View
    this.gradeCourseSelect = document.getElementById("grade-course-select");
    this.gradeEntryTbody = document.getElementById("grade-entry-tbody");
    this.gradingCourseTitle = document.getElementById("grading-course-title");

    // Billing View
    this.billingInvoiceBox = document.getElementById("billing-invoice-box");

    // Documents View
    this.docTabs = document.querySelectorAll(".doc-tab-btn");
    this.documentRenderTarget = document.getElementById("document-render-target");

    // Master Data View
    this.masterCoursesTbody = document.getElementById("master-courses-tbody");

    // Audit Logs View
    this.auditLogTbody = document.getElementById("audit-log-tbody");
    this.auditSearchInput = document.getElementById("audit-search-input");
    this.auditActionFilter = document.getElementById("audit-action-filter");

    // Notification Menu
    this.btnToggleNotif = document.getElementById("btn-toggle-notif");
    this.notifMenu = document.getElementById("notif-menu");
    this.notifListContainer = document.getElementById("notif-list-container");
    this.notifUnreadBadge = document.getElementById("notif-unread-badge");
  }

  bindEvents() {
    // Persona Switching
    if (this.personaSelect) {
      this.personaSelect.addEventListener("change", (e) => {
        store.state.currentStudentId = e.target.value;
        store.save();
        this.updateRoleUI();
        showToast(`สลับโปรไฟล์นักศึกษาเป็น: ${store.student.title}${store.student.firstName} (${store.student.id})`, "info");
        store.logAudit("SWITCH_PERSONA", `สลับโปรไฟล์นักศึกษาเป็น ${store.student.id}`);
        this.render();
      });
    }

    // Document Tabs
    this.docTabs.forEach(btn => {
      btn.addEventListener("click", () => {
        this.docTabs.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        store.state.activeDoc = btn.dataset.doc;
        this.renderDocumentsView();
      });
    });

    // Notifications Toggle
    if (this.btnToggleNotif) {
      this.btnToggleNotif.addEventListener("click", (e) => {
        e.stopPropagation();
        this.notifMenu.classList.toggle("active");
      });
    }

    document.addEventListener("click", (e) => {
      if (this.notifMenu && !this.notifMenu.contains(e.target) && e.target !== this.btnToggleNotif) {
        this.notifMenu.classList.remove("active");
      }
    });

    const markAllBtn = document.getElementById("btn-mark-all-read");
    if (markAllBtn) {
      markAllBtn.addEventListener("click", () => {
        store.state.notifications.forEach(n => n.unread = false);
        store.save();
        this.renderNotifications();
        showToast("อ่านการแจ้งเตือนทั้งหมดแล้ว", "info");
      });
    }

    // Prerequisite Tree Modal Open
    const btnTree = document.getElementById("btn-open-prereq-tree");
    if (btnTree) btnTree.addEventListener("click", () => this.openModal("modal-prereq-tree"));

    // Overload Petition Modal Open & Submit
    const btnOverload = document.getElementById("btn-open-overload-modal");
    if (btnOverload) btnOverload.addEventListener("click", () => this.openModal("modal-overload-petition"));

    const btnSubmitOverload = document.getElementById("btn-submit-overload-petition");
    if (btnSubmitOverload) {
      btnSubmitOverload.addEventListener("click", (e) => {
        e.preventDefault();
        const reason = document.getElementById("petition-reason").value.trim();
        if (!reason) {
          showToast("กรุณาระบุเหตุผลความจำเป็นในการขอลงเกิน 22 หน่วยกิต", "danger");
          return;
        }
        store.student.overloadApproved = true;
        store.save();
        this.closeModal("modal-overload-petition");
        store.logAudit("SUBMIT_PETITION", `ยื่นคำร้องขอลงทะเบียนเกิน 22 หน่วยกิต (เหตุผล: ${reason})`);
        showToast("ยื่นคำร้องขอลงทะเบียนเกินหน่วยกิตและได้รับการอนุมัติเป็นกรณีพิเศษเรียบร้อย", "success");
        this.render();
      });
    }

    // Export iCalendar (.ICS)
    const btnICS = document.getElementById("btn-export-ics");
    if (btnICS) btnICS.addEventListener("click", () => this.exportICS());

    // Course Catalog Filter & Search
    const triggerSearch = () => this.renderCourseCatalog();
    if (this.courseSearchInput) this.courseSearchInput.addEventListener("input", triggerSearch);
    if (this.courseCategoryFilter) this.courseCategoryFilter.addEventListener("change", triggerSearch);
    if (this.courseDayFilter) this.courseDayFilter.addEventListener("change", triggerSearch);
    if (this.filterAvailableOnly) this.filterAvailableOnly.addEventListener("change", triggerSearch);

    // Audit Log Filter
    const triggerAuditFilter = () => this.renderAuditLog();
    if (this.auditSearchInput) this.auditSearchInput.addEventListener("input", triggerAuditFilter);
    if (this.auditActionFilter) this.auditActionFilter.addEventListener("change", triggerAuditFilter);

    // Clear Cart Button
    const btnClearCart = document.getElementById("btn-clear-cart");
    if (btnClearCart) {
      btnClearCart.addEventListener("click", () => {
        if (confirm("ต้องการล้างรายวิชาที่เลือกทั้งหมดหรือไม่?")) {
          store.student.enrolled = [];
          store.student.planStatus = "draft";
          store.save();
          store.logAudit("CLEAR_CART", "ล้างรายวิชาที่เลือกทั้งหมดในแผน");
          showToast("ล้างรายการทั้งหมดเรียบร้อย", "warning");
          this.render();
        }
      });
    }

    // Submit Plan Buttons
    const submitHandler = () => this.submitRegistrationPlan();
    const btnSubmitReg = document.getElementById("btn-submit-registration");
    const btnConfirmRegInline = document.getElementById("btn-confirm-reg-inline");
    if (btnSubmitReg) btnSubmitReg.addEventListener("click", submitHandler);
    if (btnConfirmRegInline) btnConfirmRegInline.addEventListener("click", submitHandler);

    // Quick Go to full schedule button
    const btnGotoFull = document.getElementById("btn-goto-full-schedule");
    if (btnGotoFull) {
      btnGotoFull.addEventListener("click", () => this.switchView("timetable"));
    }

    // Reset Demo Data Button
    const btnResetDemo = document.getElementById("btn-reset-demo");
    if (btnResetDemo) {
      btnResetDemo.addEventListener("click", () => {
        if (confirm("ต้องการรีเซ็ตข้อมูลตัวอย่างทั้งหมดกลับเป็นค่าเริ่มต้นหรือไม่?")) {
          store.reset();
          showToast("รีเซ็ตข้อมูลระบบกลับเป็นค่าเริ่มต้นเรียบร้อย", "info");
          this.render();
        }
      });
    }

    // Master Data Modal Open
    const btnAddCourse = document.getElementById("btn-open-add-course-modal");
    if (btnAddCourse) btnAddCourse.addEventListener("click", () => this.openCourseFormModal());

    const btnSaveCourse = document.getElementById("btn-save-course-form");
    if (btnSaveCourse) btnSaveCourse.addEventListener("click", () => this.saveCourseForm());

    // Clear Logs Button
    const btnClearLogs = document.getElementById("btn-clear-logs");
    if (btnClearLogs) {
      btnClearLogs.addEventListener("click", () => {
        if (confirm("ต้องการล้างรายการ Audit Logs หรือไม่?")) {
          store.state.auditLogs = [];
          store.save();
          this.renderAuditLog();
          showToast("ล้างบันทึก Logs เรียบร้อย", "info");
        }
      });
    }

    // Grading Course Select
    if (this.gradeCourseSelect) {
      this.gradeCourseSelect.addEventListener("change", () => this.renderGradingView());
    }

    const btnSaveGrades = document.getElementById("btn-save-grades");
    if (btnSaveGrades) btnSaveGrades.addEventListener("click", () => this.saveGrades());

    // Modal Close Buttons
    document.querySelectorAll("[data-close]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.close;
        this.closeModal(target);
      });
    });

    // Print Buttons
    const btnPrintTT = document.getElementById("btn-print-timetable");
    if (btnPrintTT) btnPrintTT.addEventListener("click", () => window.print());

    const btnPrintInv = document.getElementById("btn-print-invoice");
    if (btnPrintInv) btnPrintInv.addEventListener("click", () => window.print());
  }

  // =========================================================================
  // 7. AUTHENTICATION & LOGIN WORKFLOW
  // =========================================================================

  quickLogin(role, username) {
    store.state.isAuthenticated = true;
    store.state.currentRole = role;
    if (role === "student") {
      store.state.currentStudentId = username || "66010042";
      store.state.activeView = "registration";
    } else if (role === "advisor") {
      store.state.activeView = "approval";
    } else {
      store.state.activeView = "masterdata";
    }
    store.save();
    store.logAudit("LOGIN", `เข้าสู่ระบบสำเร็จในบทบาท ${role} (${username})`);
    showToast(`ยินดีต้อนรับ! เข้าสู่ระบบในฐานะ ${role === 'student' ? 'นักศึกษา' : (role === 'advisor' ? 'อาจารย์ที่ปรึกษา' : 'นายทะเบียน')}`, "success");
    this.renderAuthAndWorkspace();
  }

  handleManualLogin(event) {
    event.preventDefault();
    const username = document.getElementById("auth-input-username").value.trim();
    const role = document.getElementById("auth-input-role").value;
    this.quickLogin(role, username);
  }

  logout() {
    store.state.isAuthenticated = false;
    store.save();
    store.logAudit("LOGOUT", "ออกจากระบบเรียบร้อย");
    showToast("ออกจากระบบเรียบร้อยแล้ว", "info");
    this.renderAuthAndWorkspace();
  }

  showRoleSwitchModal() {
    this.openModal("modal-role-switcher");
  }

  switchRoleFromModal(newRole) {
    this.closeModal("modal-role-switcher");
    this.quickLogin(newRole, newRole === "student" ? "66010042" : (newRole === "advisor" ? "advisor01" : "admin01"));
  }

  renderAuthAndWorkspace() {
    if (!store.state.isAuthenticated) {
      this.authScreen.style.display = "flex";
      this.appWorkspace.style.display = "none";
    } else {
      this.authScreen.style.display = "none";
      this.appWorkspace.style.display = "block";
      this.render();
    }
  }

  startLiveClock() {
    const clockEl = document.getElementById("live-clock");
    const update = () => {
      const now = new Date();
      const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
      if (clockEl) clockEl.textContent = now.toLocaleDateString('th-TH', options);
    };
    update();
    setInterval(update, 1000);
  }

  startCountdownTimer() {
    const countdownEl = document.getElementById("reg-timer-countdown");
    let totalSecs = (2 * 24 * 3600) + (14 * 3600) + (28 * 60) + 40;

    setInterval(() => {
      totalSecs = Math.max(0, totalSecs - 1);
      const days = Math.floor(totalSecs / (24 * 3600));
      const hours = Math.floor((totalSecs % (24 * 3600)) / 3600);
      const mins = Math.floor((totalSecs % 3600) / 60);
      const secs = totalSecs % 60;
      const pad = (n) => String(n).padStart(2, "0");

      if (countdownEl) {
        countdownEl.textContent = `${pad(days)}วัน ${pad(hours)}:${pad(mins)}:${pad(secs)}`;
      }
    }, 1000);
  }

  // =========================================================================
  // 8. STRICT ROLE SEPARATION & NAVIGATION GENERATOR
  // =========================================================================

  renderSidebarNavForRole() {
    const role = store.state.currentRole;
    let navHtml = '';

    if (role === "student") {
      navHtml = `
        <div class="nav-group-title">เมนูนักศึกษา (Student)</div>
        <button class="nav-item ${store.state.activeView === 'registration' ? 'active' : ''}" data-view="registration">
          <i class="fa-solid fa-cart-plus"></i>
          <span>ค้นหาและลงทะเบียน (Register)</span>
        </button>
        <button class="nav-item ${store.state.activeView === 'timetable' ? 'active' : ''}" data-view="timetable">
          <i class="fa-solid fa-calendar-days"></i>
          <span>ตารางเรียน & ตารางสอบ (Schedule)</span>
          <span class="nav-badge" id="nav-enrolled-count">${store.student.enrolled.length}</span>
        </button>
        <button class="nav-item ${store.state.activeView === 'billing' ? 'active' : ''}" data-view="billing">
          <i class="fa-solid fa-file-invoice-dollar"></i>
          <span>ค่าธรรมเนียม & ชำระเงิน (Billing)</span>
          <span class="nav-badge badge-dot"></span>
        </button>
        <button class="nav-item ${store.state.activeView === 'documents' ? 'active' : ''}" data-view="documents">
          <i class="fa-solid fa-print"></i>
          <span>เอกสาร & Transcript (Reports)</span>
        </button>
      `;
    } else if (role === "advisor") {
      const pendingCount = store.state.advisees.filter(a => a.planStatus === "submitted").length;
      navHtml = `
        <div class="nav-group-title">เมนูอาจารย์ (Faculty & Advisor)</div>
        <button class="nav-item ${store.state.activeView === 'approval' ? 'active' : ''}" data-view="approval">
          <i class="fa-solid fa-clipboard-check"></i>
          <span>อนุมัติคำขอลงทะเบียน (Approval)</span>
          <span class="nav-badge badge-danger">${pendingCount}</span>
        </button>
        <button class="nav-item ${store.state.activeView === 'grading' ? 'active' : ''}" data-view="grading">
          <i class="fa-solid fa-award"></i>
          <span>บันทึกและประมวลผลเกรด (Grading)</span>
        </button>
      `;
    } else if (role === "registrar") {
      navHtml = `
        <div class="nav-group-title">เมนูฝ่ายทะเบียนกลาง (Registrar Admin)</div>
        <button class="nav-item ${store.state.activeView === 'masterdata' ? 'active' : ''}" data-view="masterdata">
          <i class="fa-solid fa-cubes"></i>
          <span>จัดการหลักสูตร & รายวิชา (Courses)</span>
        </button>
        <button class="nav-item ${store.state.activeView === 'auditlog' ? 'active' : ''}" data-view="auditlog">
          <i class="fa-solid fa-shield-halved"></i>
          <span>Audit Logs & ตรวจสอบระบบ</span>
        </button>
      `;
    }

    this.sidebarNavContainer.innerHTML = navHtml;

    // Bind click events to dynamically generated nav items
    this.sidebarNavContainer.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => {
        this.switchView(btn.dataset.view);
      });
    });
  }

  switchView(viewName) {
    const role = store.state.currentRole;

    // Validate access permission based on role
    const studentViews = ["registration", "timetable", "billing", "documents"];
    const advisorViews = ["approval", "grading"];
    const adminViews = ["masterdata", "auditlog"];

    if (role === "student" && !studentViews.includes(viewName)) viewName = "registration";
    if (role === "advisor" && !advisorViews.includes(viewName)) viewName = "approval";
    if (role === "registrar" && !adminViews.includes(viewName)) viewName = "masterdata";

    store.state.activeView = viewName;
    store.save();

    this.sidebarNavContainer.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    this.viewPanels.forEach(panel => {
      panel.classList.toggle("active", panel.id === `view-${viewName}`);
    });

    if (viewName === "registration") this.renderRegistrationView();
    if (viewName === "timetable") this.renderTimetableView();
    if (viewName === "approval") this.renderApprovalView();
    if (viewName === "grading") this.renderGradingView();
    if (viewName === "billing") this.renderBillingView();
    if (viewName === "documents") this.renderDocumentsView();
    if (viewName === "masterdata") this.renderMasterDataView();
    if (viewName === "auditlog") this.renderAuditLog();
  }

  updateRoleUI() {
    const role = store.state.currentRole;
    const nameEl = document.getElementById("user-name-display");
    const roleEl = document.getElementById("user-role-display");
    const avatarEl = document.getElementById("user-avatar");
    const personaWrap = document.getElementById("persona-selector-wrap");
    const portalBadge = document.getElementById("app-portal-badge");

    const studentInfoBox = document.getElementById("sidebar-student-info");
    const advisorInfoBox = document.getElementById("sidebar-advisor-info");
    const adminInfoBox = document.getElementById("sidebar-admin-info");

    if (role === "student") {
      if (personaWrap) personaWrap.style.display = "flex";
      if (portalBadge) portalBadge.textContent = "Student Portal";
      nameEl.textContent = `${store.student.title}${store.student.firstName} ${store.student.lastName}`;
      roleEl.textContent = `รหัส ${store.student.id} • นักศึกษา CS ปี ${store.student.yearLevel}`;
      avatarEl.textContent = store.student.firstName.charAt(0);
      avatarEl.style.background = "linear-gradient(135deg, #ec4899, #8b5cf6)";

      if (studentInfoBox) studentInfoBox.style.display = "block";
      if (advisorInfoBox) advisorInfoBox.style.display = "none";
      if (adminInfoBox) adminInfoBox.style.display = "none";
    } else if (role === "advisor") {
      if (personaWrap) personaWrap.style.display = "none";
      if (portalBadge) portalBadge.textContent = "Faculty Advisor Portal";
      nameEl.textContent = "ดร.สมชาย ปัญญาดี";
      roleEl.textContent = "อาจารย์ที่ปรึกษา / ผู้สอน";
      avatarEl.textContent = "ส";
      avatarEl.style.background = "linear-gradient(135deg, #3b82f6, #06b6d4)";

      if (studentInfoBox) studentInfoBox.style.display = "none";
      if (advisorInfoBox) advisorInfoBox.style.display = "block";
      if (adminInfoBox) adminInfoBox.style.display = "none";
    } else {
      if (personaWrap) personaWrap.style.display = "none";
      if (portalBadge) portalBadge.textContent = "Registrar Admin Portal";
      nameEl.textContent = "นางสาวสุชาดา ทะเบียนดี";
      roleEl.textContent = "เจ้าหน้าที่ฝ่ายทะเบียนกลาง (Admin)";
      avatarEl.textContent = "ท";
      avatarEl.style.background = "linear-gradient(135deg, #f59e0b, #ef4444)";

      if (studentInfoBox) studentInfoBox.style.display = "none";
      if (advisorInfoBox) advisorInfoBox.style.display = "none";
      if (adminInfoBox) adminInfoBox.style.display = "block";
    }

    this.renderSidebarNavForRole();
  }

  renderNotifications() {
    const list = store.state.notifications || [];
    const unreadCount = list.filter(n => n.unread).length;
    if (this.notifUnreadBadge) {
      this.notifUnreadBadge.textContent = unreadCount;
      this.notifUnreadBadge.style.display = unreadCount > 0 ? "flex" : "none";
    }

    if (this.notifListContainer) {
      this.notifListContainer.innerHTML = list.map(n => `
        <div class="notif-item ${n.unread ? 'unread' : ''}">
          <div class="notif-item-icon">
            <i class="fa-solid fa-bell"></i>
          </div>
          <div>
            <div class="notif-item-title">${n.title}</div>
            <div style="font-size:0.75rem; color:#64748b;">${n.desc}</div>
            <div class="notif-item-time"><i class="fa-regular fa-clock"></i> ${n.time}</div>
          </div>
        </div>
      `).join("");
    }
  }

  render() {
    this.updateRoleUI();
    this.renderSidebarStudentSummary();
    this.renderNotifications();
    this.switchView(store.state.activeView);
  }

  renderSidebarStudentSummary() {
    if (store.state.currentRole !== "student") return;

    const student = store.student;
    const enrolled = student.enrolled;
    const coursesDB = store.state.courses;

    let totalCredits = 0;
    enrolled.forEach(item => {
      const c = coursesDB.find(x => x.id === item.courseId);
      if (c && item.status !== "waitlist") {
        totalCredits += c.credits;
      }
    });

    const badge = document.getElementById("credit-count-badge");
    const pbar = document.getElementById("credit-progress-bar");
    const statusText = document.getElementById("credit-limit-status");
    const overloadBtn = document.getElementById("btn-open-overload-modal");

    if (badge) badge.textContent = totalCredits;
    const percent = Math.min(100, (totalCredits / store.state.systemConfig.maxCredits) * 100);
    if (pbar) pbar.style.width = `${percent}%`;

    if (statusText) {
      if (totalCredits < store.state.systemConfig.minCredits) {
        statusText.textContent = "ต่ำกว่าเกณฑ์ 9 หน่วยกิต";
        statusText.style.color = "#fbbf24";
        if (pbar) pbar.className = "progress-bar warning";
        if (overloadBtn) overloadBtn.style.display = "none";
      } else if (totalCredits > store.state.systemConfig.maxCredits) {
        if (student.overloadApproved) {
          statusText.textContent = "อนุมัติกรณีพิเศษ (25 นก.)";
          statusText.style.color = "#10b981";
          if (pbar) pbar.className = "progress-bar";
          if (overloadBtn) overloadBtn.style.display = "none";
        } else {
          statusText.textContent = "เกินขีดจำกัด 22 หน่วยกิต";
          statusText.style.color = "#ef4444";
          if (pbar) pbar.className = "progress-bar warning";
          if (overloadBtn) overloadBtn.style.display = "inline-flex";
        }
      } else {
        statusText.textContent = "อยู่ในเกณฑ์ปกติ";
        statusText.style.color = "#34d399";
        if (pbar) pbar.className = "progress-bar";
        if (overloadBtn) overloadBtn.style.display = "none";
      }
    }

    const gpaxResult = GradeEngine.calculateGPA(student.passedCourses);
    const gpaxEl = document.getElementById("sidebar-gpax");
    if (gpaxEl) gpaxEl.textContent = gpaxResult.gpa;

    const standing = GradeEngine.getStanding(gpaxResult.gpa);
    const standingBadge = document.getElementById("sidebar-academic-status");
    if (standingBadge) {
      standingBadge.textContent = standing.text;
      standingBadge.className = `badge ${standing.badgeClass}`;
    }

    const regStatus = document.getElementById("sidebar-reg-status");
    if (regStatus) {
      const statusMap = {
        draft: { text: "ฉบับร่าง (Draft)", cls: "badge-secondary" },
        submitted: { text: "รออนุมัติ (Submitted)", cls: "badge-warning" },
        approved: { text: "อนุมัติแล้ว (Approved)", cls: "badge-success" },
        rejected: { text: "ส่งกลับแก้ไข (Rejected)", cls: "badge-danger" }
      };
      const s = statusMap[student.planStatus] || statusMap.draft;
      regStatus.textContent = s.text;
      regStatus.className = `badge ${s.cls}`;
    }

    const navCount = document.getElementById("nav-enrolled-count");
    if (navCount) navCount.textContent = enrolled.length;
  }

  // =========================================================================
  // 9. REGISTRATION & CATALOG VIEW
  // =========================================================================

  renderRegistrationView() {
    this.renderCourseCatalog();
    this.renderEnrolledCart();
    this.renderValidationAlerts();
    this.renderMiniTimetable();
  }

  renderCourseCatalog() {
    if (!this.courseListContainer) return;

    const searchVal = this.courseSearchInput?.value.toLowerCase().trim() || "";
    const catVal = this.courseCategoryFilter?.value || "all";
    const dayVal = this.courseDayFilter?.value || "all";
    const availableOnly = this.filterAvailableOnly?.checked || false;

    const student = store.student;
    const enrolled = student.enrolled;
    const courses = store.state.courses;

    let filtered = courses.filter(c => {
      const matchSearch = c.code.toLowerCase().includes(searchVal) ||
        c.nameTh.toLowerCase().includes(searchVal) ||
        c.nameEn.toLowerCase().includes(searchVal) ||
        c.sections.some(s => s.instructor.toLowerCase().includes(searchVal));

      if (!matchSearch) return false;
      if (catVal !== "all" && c.category !== catVal) return false;
      if (dayVal !== "all" && !c.sections.some(s => s.day === dayVal)) return false;
      if (availableOnly && !c.sections.some(s => (s.capacity - s.enrolled) > 0)) return false;

      return true;
    });

    const countEl = document.getElementById("available-course-count");
    if (countEl) countEl.textContent = `${filtered.length} รายวิชา`;

    if (filtered.length === 0) {
      this.courseListContainer.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: #94a3b8;">
          <i class="fa-solid fa-magnifying-glass" style="font-size: 2rem; margin-bottom: 0.5rem;"></i>
          <p>ไม่พบรายวิชาที่ตรงกับเงื่อนไขการค้นหา</p>
        </div>
      `;
      return;
    }

    this.courseListContainer.innerHTML = filtered.map(course => {
      const isEnrolled = enrolled.some(e => e.courseId === course.id);
      const prereqCheck = ValidationEngine.checkPrerequisites(course, student.passedCourses);

      const catBadgeClass = {
        Core: "core",
        "Major Elective": "elective",
        GenEd: "gened",
        "Free Elective": "free"
      }[course.category] || "core";

      return `
        <div class="course-card-item ${isEnrolled ? 'enrolled' : ''}">
          <div class="course-header-row">
            <div>
              <span class="cat-tag ${catBadgeClass}">${course.category}</span>
              <span class="course-code-badge ml-2">${course.code}</span>
              <div class="course-name-th">${course.nameTh}</div>
              <div class="course-name-en">${course.nameEn}</div>
            </div>
            <span class="course-credits-badge">${course.credits} หน่วยกิต</span>
          </div>

          ${course.prerequisites.length > 0 ? `
            <div class="course-prereq-box ${!prereqCheck.passed ? 'unmet' : ''}">
              <i class="fa-solid ${prereqCheck.passed ? 'fa-circle-check text-success' : 'fa-circle-xmark text-danger'}"></i>
              <strong>วิชาบังคับก่อน (Prereq):</strong> ${course.prerequisites.join(", ")}
              ${!prereqCheck.passed ? `<span style="color:#ef4444; font-weight:600;">(คุณยังไม่ผ่าน: ${prereqCheck.missing.join(", ")})</span>` : '<span style="color:#10b981;">(ผ่านเกณฑ์แล้ว)</span>'}
            </div>
          ` : ''}

          <div class="section-chips-container">
            ${course.sections.map(sec => {
              const enrolledThisSec = enrolled.find(e => e.courseId === course.id && e.secNo === sec.secNo);
              const isFull = sec.enrolled >= sec.capacity;
              const remainingSeats = sec.capacity - sec.enrolled;

              const timeConflicts = ValidationEngine.checkTimeConflict(course, sec, enrolled, courses);
              const examConflicts = ValidationEngine.checkExamConflict(course, sec, enrolled, courses);
              const hasConflict = timeConflicts.length > 0 || examConflicts.length > 0;

              return `
                <div class="sec-chip ${enrolledThisSec ? 'selected' : ''}">
                  <div class="sec-info">
                    <strong>กลุ่ม ${sec.secNo}</strong>
                    <span class="sec-schedule"><i class="fa-regular fa-clock"></i> ${sec.dayTh} ${sec.startTime}-${sec.endTime} (${sec.room})</span>
                    <span class="sec-instructor"><i class="fa-solid fa-user-tie"></i> ${sec.instructor}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap: 0.6rem;">
                    <span class="sec-capacity ${isFull ? 'full' : 'available'}">
                      <i class="fa-solid fa-chair"></i> ${sec.enrolled}/${sec.capacity} ${isFull ? '(เต็ม)' : `(ว่าง ${remainingSeats})`}
                    </span>

                    ${enrolledThisSec ? `
                      <button class="btn btn-outline-danger btn-xs" onclick="app.dropCourse('${course.id}')">
                        <i class="fa-solid fa-trash"></i> ถอนวิชา
                      </button>
                    ` : `
                      <button class="btn ${isFull ? 'btn-warning-soft' : (hasConflict ? 'btn-outline-danger' : 'btn-primary')} btn-xs"
                        onclick="app.addCourse('${course.id}', ${sec.secNo})">
                        ${isFull ? '<i class="fa-solid fa-hourglass-half"></i> เข้าคิว Waitlist' : (hasConflict ? '<i class="fa-solid fa-triangle-exclamation"></i> เลือก (มีเวลาชน)' : '<i class="fa-solid fa-plus"></i> เลือกวิชา')}
                      </button>
                    `}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }).join("");
  }

  renderEnrolledCart() {
    if (!this.enrolledTableBody) return;

    const student = store.student;
    const enrolled = student.enrolled;
    const coursesDB = store.state.courses;

    const countBadge = document.getElementById("cart-item-count");
    const totalSub = document.getElementById("cart-total-subjects");
    if (countBadge) countBadge.textContent = `${enrolled.length} รายวิชา`;
    if (totalSub) totalSub.textContent = enrolled.length;

    let totalCredits = 0;
    this.enrolledTableBody.innerHTML = "";

    if (enrolled.length === 0) {
      this.enrolledTableBody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center" style="padding: 2rem; color: #94a3b8;">
            <i class="fa-solid fa-cart-arrow-down" style="font-size: 1.8rem; margin-bottom: 0.4rem; display:block;"></i>
            ยังไม่มีรายวิชาที่เลือกในแผน กรุณาเลือกวิชาจากรายการด้านซ้าย
          </td>
        </tr>
      `;
    } else {
      this.enrolledTableBody.innerHTML = enrolled.map(item => {
        const c = coursesDB.find(x => x.id === item.courseId);
        if (!c) return '';
        const sec = c.sections.find(s => s.secNo === item.secNo) || c.sections[0];
        if (item.status !== "waitlist") {
          totalCredits += c.credits;
        }

        const timeConflicts = ValidationEngine.checkTimeConflict(c, sec, enrolled, coursesDB);
        const examConflicts = ValidationEngine.checkExamConflict(c, sec, enrolled, coursesDB);
        const isConflict = timeConflicts.length > 0 || examConflicts.length > 0;

        return `
          <tr style="${isConflict ? 'background: #fff1f2;' : ''}">
            <td>
              <strong class="text-primary">${c.code}</strong>
              <div style="font-size: 0.76rem; color:#475569;">${c.nameTh}</div>
            </td>
            <td>กลุ่ม ${sec.secNo}</td>
            <td><strong>${c.credits}</strong></td>
            <td>
              <div>${sec.dayTh} ${sec.startTime}-${sec.endTime}</div>
              <small style="color: #64748b;">${sec.room}</small>
            </td>
            <td>
              ${item.status === "waitlist" ? 
                '<span class="badge badge-warning"><i class="fa-solid fa-hourglass-half"></i> คิวสำรอง #1</span>' : 
                (isConflict ? '<span class="badge badge-danger"><i class="fa-solid fa-triangle-exclamation"></i> เวลาชนกัน!</span>' : '<span class="badge badge-success"><i class="fa-solid fa-check"></i> พร้อมลงทะเบียน</span>')
              }
            </td>
            <td class="text-center">
              <button class="btn btn-outline-danger btn-xs" onclick="app.dropCourse('${c.id}')" title="ลบออกจากแผน">
                <i class="fa-solid fa-xmark"></i>
              </button>
            </td>
          </tr>
        `;
      }).join("");
    }

    const totalCredEl = document.getElementById("cart-total-credits");
    if (totalCredEl) totalCredEl.textContent = totalCredits;

    const estFee = (totalCredits * store.state.systemConfig.pricePerCredit) + store.state.systemConfig.univBaseFee;
    const estFeeEl = document.getElementById("cart-est-tuition");
    if (estFeeEl) estFeeEl.textContent = `${estFee.toLocaleString()} ฿`;
  }

  renderValidationAlerts() {
    if (!this.validationAlerts) return;

    const student = store.student;
    const enrolled = student.enrolled;
    const coursesDB = store.state.courses;

    const alertList = [];

    for (let i = 0; i < enrolled.length; i++) {
      for (let j = i + 1; j < enrolled.length; j++) {
        const c1 = coursesDB.find(x => x.id === enrolled[i].courseId);
        const c2 = coursesDB.find(x => x.id === enrolled[j].courseId);
        if (!c1 || !c2) continue;
        const s1 = c1.sections.find(s => s.secNo === enrolled[i].secNo);
        const s2 = c2.sections.find(s => s.secNo === enrolled[j].secNo);
        if (!s1 || !s2) continue;

        if (s1.day === s2.day && ValidationEngine.isOverlapping(s1.startTime, s1.endTime, s2.startTime, s2.endTime)) {
          alertList.push({
            type: "danger",
            title: "ตรวจพบเวลาเรียนชนกัน (Time Conflict Detection)",
            message: `วิชา <strong>${c1.code}</strong> (กลุ่ม ${s1.secNo}) และ <strong>${c2.code}</strong> (กลุ่ม ${s2.secNo}) มีเวลาเรียนตรงกันในวัน${s1.dayTh} เวลา ${s1.startTime}-${s1.endTime} น.`
          });
        }

        if (s1.midtermExam && s2.midtermExam && s1.midtermExam === s2.midtermExam) {
          alertList.push({
            type: "danger",
            title: "ตรวจพบเวลาสอบกลางภาคชนกัน (Midterm Exam Conflict)",
            message: `วิชา <strong>${c1.code}</strong> และ <strong>${c2.code}</strong> สอบกลางภาควันเดียวกัน: ${s1.midtermExam}`
          });
        }
      }
    }

    enrolled.forEach(item => {
      const c = coursesDB.find(x => x.id === item.courseId);
      if (c) {
        const check = ValidationEngine.checkPrerequisites(c, student.passedCourses);
        if (!check.passed) {
          alertList.push({
            type: "danger",
            title: `เงื่อนไขรายวิชาบังคับก่อนไม่ผ่าน (Prerequisite Unmet: ${c.code})`,
            message: `วิชา ${c.code} (${c.nameTh}) กำหนดให้ต้องผ่านวิชา <strong>${check.missing.join(", ")}</strong> ก่อน`
          });
        }
      }
    });

    let totalCredits = 0;
    enrolled.forEach(item => {
      const c = coursesDB.find(x => x.id === item.courseId);
      if (c && item.status !== "waitlist") totalCredits += c.credits;
    });

    if (totalCredits > 0 && totalCredits < store.state.systemConfig.minCredits) {
      alertList.push({
        type: "warning",
        title: "จำนวนหน่วยกิตต่ำกว่าเกณฑ์ขั้นต่ำ (Under Minimum Limit)",
        message: `ภาคการศึกษานี้กำหนดให้ลงทะเบียนขั้นต่ำ <strong>${store.state.systemConfig.minCredits} หน่วยกิต</strong> (ปัจจุบันเลือก ${totalCredits} หน่วยกิต)`
      });
    } else if (totalCredits > store.state.systemConfig.maxCredits && !student.overloadApproved) {
      alertList.push({
        type: "danger",
        title: "จำนวนหน่วยกิตเกินขีดจำกัดสูงสุด (Exceeded Maximum Limit)",
        message: `คุณลงทะเบียนเกินกำหนดสูงสุด <strong>${store.state.systemConfig.maxCredits} หน่วยกิต</strong> (ต้องการ 25 หน่วยกิต กรุณากดปุ่ม <em>ยื่นคำร้องขอลงเกิน 22 นก.</em> ด้านบน)`
      });
    }

    if (alertList.length === 0) {
      this.validationAlerts.innerHTML = `
        <div class="alert-banner success">
          <div class="alert-left">
            <i class="fa-solid fa-circle-check"></i>
            <div>
              <strong>ระบบตรวจสอบเงื่อนไขแบบเรียลไทม์:</strong> แผนการเรียนผ่านการตรวจสอบทั้งหมด ไม่พบเวลาเรียนหรือเวลาสอบชนกัน และผ่านเงื่อนไขวิชาบังคับก่อน
            </div>
          </div>
        </div>
      `;
    } else {
      this.validationAlerts.innerHTML = alertList.map(a => `
        <div class="alert-banner ${a.type}">
          <div class="alert-left">
            <i class="fa-solid ${a.type === 'danger' ? 'fa-triangle-exclamation' : 'fa-circle-info'}"></i>
            <div>
              <strong>${a.title}:</strong> ${a.message}
            </div>
          </div>
        </div>
      `).join("");
    }
  }

  renderMiniTimetable() {
    if (!this.miniTimetableGrid) return;

    const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
    const dayLabels = ["จ.", "อ.", "พ.", "พฤ.", "ศ."];
    const enrolled = store.student.enrolled;
    const coursesDB = store.state.courses;

    let html = `
      <div class="mini-grid-cell header">เวลา</div>
      ${dayLabels.map(d => `<div class="mini-grid-cell header">${d}</div>`).join("")}
    `;

    html += `<div class="mini-grid-cell header">เช้า</div>`;
    days.forEach(day => {
      const match = enrolled.filter(item => {
        const c = coursesDB.find(x => x.id === item.courseId);
        if (!c) return false;
        const sec = c.sections.find(s => s.secNo === item.secNo);
        return sec && sec.day === day && sec.startTime.startsWith("09");
      });

      if (match.length > 1) {
        html += `<div class="mini-grid-cell slot-conflict" title="ชนกัน: ${match.map(m => m.code).join(', ')}">ชน!</div>`;
      } else if (match.length === 1) {
        html += `<div class="mini-grid-cell slot-filled" title="${match[0].code}">${match[0].code}</div>`;
      } else {
        html += `<div class="mini-grid-cell"></div>`;
      }
    });

    html += `<div class="mini-grid-cell header">บ่าย</div>`;
    days.forEach(day => {
      const match = enrolled.filter(item => {
        const c = coursesDB.find(x => x.id === item.courseId);
        if (!c) return false;
        const sec = c.sections.find(s => s.secNo === item.secNo);
        return sec && sec.day === day && sec.startTime.startsWith("13");
      });

      if (match.length > 1) {
        html += `<div class="mini-grid-cell slot-conflict" title="ชนกัน: ${match.map(m => m.code).join(', ')}">ชน!</div>`;
      } else if (match.length === 1) {
        html += `<div class="mini-grid-cell slot-filled" title="${match[0].code}">${match[0].code}</div>`;
      } else {
        html += `<div class="mini-grid-cell"></div>`;
      }
    });

    this.miniTimetableGrid.innerHTML = html;
  }

  addCourse(courseId, secNo) {
    const course = store.state.courses.find(c => c.id === courseId);
    if (!course) return;
    const sec = course.sections.find(s => s.secNo === secNo);
    if (!sec) return;

    const student = store.student;
    const enrolled = student.enrolled;

    const existingIndex = enrolled.findIndex(e => e.courseId === courseId);
    if (existingIndex !== -1) {
      if (enrolled[existingIndex].secNo === secNo) {
        showToast(`คุณได้เลือกรายวิชา ${course.code} กลุ่ม ${secNo} ไว้ในแผนแล้ว`, "warning");
        return;
      }
      enrolled[existingIndex].secNo = secNo;
      store.save();
      store.logAudit("CHANGE_SECTION", `เปลี่ยนกลุ่มเรียน ${course.code} เป็นกลุ่ม ${secNo}`);
      showToast(`เปลี่ยนกลุ่มวิชา ${course.code} เป็นกลุ่ม ${secNo} สำเร็จ`, "info");
      this.render();
      return;
    }

    const capCheck = ValidationEngine.checkCapacity(sec);
    let status = "enrolled";

    if (capCheck.isFull) {
      if (confirm(`ที่นั่งกลุ่มเรียนนี้เต็มแล้ว (${sec.enrolled}/${sec.capacity})\nคุณต้องการลงชื่อเข้าสู่ระบบคอยสำรอง (Waitlist System) ลำดับที่ #${capCheck.waitlistCount + 1} หรือไม่?`)) {
        status = "waitlist";
        sec.waitlist = (sec.waitlist || 0) + 1;
        store.logAudit("JOIN_WAITLIST", `เข้าคิวสำรองวิชา ${course.code} Sec ${secNo} (Waitlist #${sec.waitlist})`);
        showToast(`ลงชื่อเข้าคิวสำรอง Waitlist #${sec.waitlist} วิชา ${course.code} สำเร็จ`, "warning");
      } else {
        return;
      }
    } else {
      sec.enrolled += 1;
      store.logAudit("ADD_COURSE", `ลงทะเบียนเลือกวิชา ${course.code} Sec ${secNo} (${course.nameTh})`);
      showToast(`เพิ่มรายวิชา ${course.code} Sec ${secNo} เข้าสู่แผนสำเร็จ`, "success");
    }

    enrolled.push({
      courseId,
      code: course.code,
      secNo,
      status,
      dateAdded: new Date().toLocaleString("th-TH")
    });

    student.planStatus = "draft";
    store.save();
    this.render();
  }

  dropCourse(courseId) {
    const student = store.student;
    const index = student.enrolled.findIndex(e => e.courseId === courseId);
    if (index === -1) return;

    const item = student.enrolled[index];
    const course = store.state.courses.find(c => c.id === courseId);

    if (course) {
      const sec = course.sections.find(s => s.secNo === item.secNo);
      if (sec) {
        if (item.status === "enrolled" && sec.enrolled > 0) {
          sec.enrolled -= 1;
        } else if (item.status === "waitlist" && sec.waitlist > 0) {
          sec.waitlist -= 1;
        }
      }
    }

    student.enrolled.splice(index, 1);
    student.planStatus = "draft";
    store.save();

    store.logAudit("DROP_COURSE", `ถอนรายวิชา ${item.code} ออกจากแผนการเรียน`);
    showToast(`ถอนรายวิชา ${item.code} ออกจากแผนเรียบร้อย`, "info");
    this.render();
  }

  submitRegistrationPlan() {
    const student = store.student;
    const enrolled = student.enrolled;
    const coursesDB = store.state.courses;

    if (enrolled.length === 0) {
      showToast("กรุณาเลือกรายวิชาในแผนอย่างน้อย 1 วิชา", "danger");
      return;
    }

    let totalCredits = 0;
    enrolled.forEach(e => {
      const c = coursesDB.find(x => x.id === e.courseId);
      if (c && e.status !== "waitlist") totalCredits += c.credits;
    });

    if (totalCredits < store.state.systemConfig.minCredits) {
      showToast(`ไม่สามารถยืนยันแผนได้: หน่วยกิตรวม (${totalCredits}) ต่ำกว่าเกณฑ์ขั้นต่ำ 9 หน่วยกิต`, "danger");
      return;
    }

    if (totalCredits > store.state.systemConfig.maxCredits && !student.overloadApproved) {
      showToast(`ไม่สามารถยืนยันแผนได้: หน่วยกิตรวม (${totalCredits}) เกินขีดจำกัด 22 หน่วยกิต (กรุณายื่นคำร้องขอลงเกิน)`, "danger");
      return;
    }

    for (let i = 0; i < enrolled.length; i++) {
      for (let j = i + 1; j < enrolled.length; j++) {
        const c1 = coursesDB.find(x => x.id === enrolled[i].courseId);
        const c2 = coursesDB.find(x => x.id === enrolled[j].courseId);
        if (!c1 || !c2) continue;
        const s1 = c1.sections.find(s => s.secNo === enrolled[i].secNo);
        const s2 = c2.sections.find(s => s.secNo === enrolled[j].secNo);
        if (!s1 || !s2) continue;

        if (s1.day === s2.day && ValidationEngine.isOverlapping(s1.startTime, s1.endTime, s2.startTime, s2.endTime)) {
          showToast(`ไม่สามารถส่งแผนได้: มีเวลาเรียนชนกันระหว่าง ${c1.code} และ ${c2.code}`, "danger");
          return;
        }
      }
    }

    student.planStatus = "submitted";
    store.save();

    const advisee = store.state.advisees.find(a => a.id === student.id);
    if (advisee) {
      advisee.planStatus = "submitted";
      advisee.credits = totalCredits;
      advisee.courses = enrolled.map(e => `${e.code} (Sec ${e.secNo})`);
      store.save();
    }

    store.logAudit("SUBMIT_PLAN", `ยืนยันส่งแผนการเรียนรวม ${totalCredits} หน่วยกิต ไปยังอาจารย์ที่ปรึกษา`);
    showToast("ยืนยันส่งแผนการลงทะเบียนให้อาจารย์ที่ปรึกษาตรวจสอบเรียบร้อยแล้ว", "success");
    this.render();
  }

  exportICS() {
    const student = store.student;
    const enrolled = student.enrolled;
    const coursesDB = store.state.courses;

    if (enrolled.length === 0) {
      showToast("ไม่มีรายวิชาในแผนที่จะส่งออกเป็นปฏิทิน", "warning");
      return;
    }

    const dayMap = { Mon: "MO", Tue: "TU", Wed: "WE", Thu: "TH", Fri: "FR", Sat: "SA", Sun: "SU" };
    let icsContent = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//RegiSys//Academic Schedule//TH\nCALSCALE:GREGORIAN\nMETHOD:PUBLISH\n";

    enrolled.forEach((item, idx) => {
      const c = coursesDB.find(x => x.id === item.courseId);
      if (!c) return;
      const sec = c.sections.find(s => s.secNo === item.secNo) || c.sections[0];

      const startClean = sec.startTime.replace(":", "") + "00";
      const endClean = sec.endTime.replace(":", "") + "00";

      icsContent += "BEGIN:VEVENT\n";
      icsContent += `UID:REGISYS-${student.id}-${c.code}-${idx}@university.ac.th\n`;
      icsContent += `SUMMARY:${c.code} ${c.nameEn} (Sec ${sec.secNo})\n`;
      icsContent += `LOCATION:${sec.room}\n`;
      icsContent += `DESCRIPTION:วิชา ${c.nameTh} ผู้สอน: ${sec.instructor}\n`;
      icsContent += `RRULE:FREQ=WEEKLY;BYDAY=${dayMap[sec.day] || 'MO'};UNTIL=20261231T235959Z\n`;
      icsContent += `DTSTART:20260901T${startClean}\n`;
      icsContent += `DTEND:20260901T${endClean}\n`;
      icsContent += "END:VEVENT\n";
    });

    icsContent += "END:VCALENDAR";

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `Class_Schedule_${student.id}_1_2567.ics`;
    link.click();

    showToast("ส่งออกไฟล์ตารางเรียน .ICS สำหรับ Google/Apple Calendar สำเร็จ", "success");
    store.logAudit("EXPORT_ICS", `ส่งออกไฟล์ปฏิทินตารางเรียน .ICS (${enrolled.length} รายวิชา)`);
  }

  // =========================================================================
  // 10. TIMETABLE & EXAM VIEW
  // =========================================================================

  renderTimetableView() {
    if (!this.fullWeeklyTimetable) return;

    const days = [
      { key: "Mon", name: "จันทร์ (Mon)" },
      { key: "Tue", name: "อังคาร (Tue)" },
      { key: "Wed", name: "พุธ (Wed)" },
      { key: "Thu", name: "พฤหัสบดี (Thu)" },
      { key: "Fri", name: "ศุกร์ (Fri)" },
      { key: "Sat", name: "เสาร์ (Sat)" },
      { key: "Sun", name: "อาทิตย์ (Sun)" }
    ];

    const timeSlots = [
      "08:00-09:00", "09:00-10:00", "10:00-11:00", "11:00-12:00",
      "12:00-13:00", "13:00-14:00", "14:00-15:00", "15:00-16:00",
      "16:00-17:00", "17:00-18:00", "18:00-19:00", "19:00-20:00"
    ];

    const enrolled = store.student.enrolled;
    const coursesDB = store.state.courses;

    let gridHtml = `<div class="tt-cell header-time">วัน / เวลา</div>`;
    timeSlots.forEach(t => {
      gridHtml += `<div class="tt-cell header-time">${t}</div>`;
    });

    days.forEach(dayObj => {
      gridHtml += `<div class="tt-cell header-day">${dayObj.name}</div>`;

      for (let hour = 8; hour < 20; hour++) {
        const slotStart = hour * 60;
        const slotEnd = (hour + 1) * 60;

        const matching = [];
        enrolled.forEach(item => {
          const c = coursesDB.find(x => x.id === item.courseId);
          if (!c) return;
          const sec = c.sections.find(s => s.secNo === item.secNo);
          if (!sec || sec.day !== dayObj.key) return;

          const cStart = ValidationEngine.timeToMins(sec.startTime);
          const cEnd = ValidationEngine.timeToMins(sec.endTime);

          if (Math.max(slotStart, cStart) < Math.min(slotEnd, cEnd)) {
            matching.push({ course: c, sec, item, cStart, cEnd });
          }
        });

        if (matching.length === 0) {
          gridHtml += `<div class="tt-cell"></div>`;
        } else if (matching.length > 1) {
          gridHtml += `
            <div class="tt-cell">
              <div class="tt-block conflict" title="เวลาชนกัน: ${matching.map(m => m.course.code).join(', ')}">
                <div class="tt-block-code"><i class="fa-solid fa-triangle-exclamation"></i> ชนเวลา!</div>
                <div class="tt-block-name">${matching.map(m => m.course.code).join(' + ')}</div>
              </div>
            </div>
          `;
        } else {
          const { course, sec, item } = matching[0];
          const catClass = {
            Core: "core",
            "Major Elective": "elective",
            GenEd: "gened",
            "Free Elective": "free"
          }[course.category] || "core";

          gridHtml += `
            <div class="tt-cell">
              <div class="tt-block ${item.status === 'waitlist' ? 'waitlist' : catClass}" title="${course.code} - ${course.nameTh} (${sec.instructor})">
                <div class="tt-block-code">${course.code} (Sec ${sec.secNo})</div>
                <div class="tt-block-name">${course.nameTh}</div>
                <div class="tt-block-room"><i class="fa-solid fa-location-dot"></i> ${sec.room}</div>
              </div>
            </div>
          `;
        }
      }
    });

    this.fullWeeklyTimetable.innerHTML = gridHtml;

    if (this.examScheduleBody) {
      if (enrolled.length === 0) {
        this.examScheduleBody.innerHTML = `
          <tr><td colspan="6" class="text-center p-3 text-muted">ไม่มีรายการสอบ</td></tr>
        `;
      } else {
        this.examScheduleBody.innerHTML = enrolled.map(item => {
          const c = coursesDB.find(x => x.id === item.courseId);
          if (!c) return '';
          const sec = c.sections.find(s => s.secNo === item.secNo) || c.sections[0];

          const examConflicts = ValidationEngine.checkExamConflict(c, sec, enrolled, coursesDB);
          const hasExamConflict = examConflicts.length > 0;

          return `
            <tr style="${hasExamConflict ? 'background:#fff1f2;' : ''}">
              <td><strong class="text-primary">${c.code}</strong></td>
              <td>${c.nameTh}</td>
              <td><i class="fa-regular fa-clock"></i> ${sec.midtermExam || '-'}</td>
              <td><i class="fa-regular fa-clock"></i> ${sec.finalExam || '-'}</td>
              <td>${sec.room}</td>
              <td>
                ${hasExamConflict ? 
                  `<span class="badge badge-danger"><i class="fa-solid fa-triangle-exclamation"></i> ชนกับ ${examConflicts[0].conflictingCourse.code}</span>` : 
                  `<span class="badge badge-success"><i class="fa-solid fa-check"></i> เรียบร้อย</span>`
                }
              </td>
            </tr>
          `;
        }).join("");
      }
    }
  }

  // =========================================================================
  // 11. ADVISOR APPROVAL WORKFLOW
  // =========================================================================

  renderApprovalView() {
    if (!this.adviseeStudentList) return;

    const advisees = store.state.advisees;
    const pendingCount = advisees.filter(a => a.planStatus === "submitted").length;
    const countBadge = document.getElementById("pending-count-badge");
    if (countBadge) countBadge.textContent = `รออนุมัติ ${pendingCount} รายการ`;

    this.adviseeStudentList.innerHTML = advisees.map((adv, idx) => {
      const statusBadges = {
        draft: '<span class="badge badge-secondary">ฉบับร่าง</span>',
        submitted: '<span class="badge badge-warning">รออนุมัติ</span>',
        approved: '<span class="badge badge-success">อนุมัติแล้ว</span>',
        rejected: '<span class="badge badge-danger">ส่งกลับแก้ไข</span>'
      };

      return `
        <div class="advisee-item ${idx === 0 ? 'active' : ''}" onclick="app.selectAdvisee('${adv.id}')">
          <div class="advisee-top">
            <span>${adv.name}</span>
            ${statusBadges[adv.planStatus] || ''}
          </div>
          <div class="advisee-sub">รหัส ${adv.id} • ${adv.major}</div>
          <div class="advisee-sub" style="color:#0284c7; font-weight:600;">ลงทะเบียน: ${adv.credits} หน่วยกิต | GPAX: ${adv.gpax}</div>
        </div>
      `;
    }).join("");

    this.renderAdviseeDetail(advisees[0]);
  }

  selectAdvisee(studentId) {
    const adv = store.state.advisees.find(a => a.id === studentId);
    if (!adv) return;
    this.renderAdviseeDetail(adv);
  }

  renderAdviseeDetail(adv) {
    if (!this.adviseeDetailView) return;

    const statusBadges = {
      draft: '<span class="badge badge-secondary">ฉบับร่าง (Draft)</span>',
      submitted: '<span class="badge badge-warning">รอการตรวจสอบ (Pending Approval)</span>',
      approved: '<span class="badge badge-success">อนุมัติแล้ว (Approved)</span>',
      rejected: '<span class="badge badge-danger">ส่งกลับแก้ไข (Rejected)</span>'
    };

    this.adviseeDetailView.innerHTML = `
      <div class="review-student-header">
        <div>
          <h2>${adv.name} (รหัส ${adv.id})</h2>
          <p style="color: #64748b; font-size: 0.84rem;">${adv.major} • GPAX สะสม: <strong>${adv.gpax}</strong> (${adv.standing})</p>
        </div>
        <div>
          ${statusBadges[adv.planStatus]}
        </div>
      </div>

      <div class="review-body">
        <h4><i class="fa-solid fa-list-check"></i> รายวิชาที่ขออนุมัติลงทะเบียน (ภาค 1/2567):</h4>
        <ul style="margin: 0.75rem 0 1.25rem 1.5rem; font-size: 0.88rem; color: #1e293b;">
          ${adv.courses.map(c => `<li><strong>${c}</strong></li>`).join("")}
        </ul>
        <div style="background: #f8fafc; padding: 0.75rem 1rem; border-radius: 8px; font-size: 0.84rem; margin-bottom: 1.25rem;">
          <span>หน่วยกิตรวม: <strong>${adv.credits}</strong> / 22 หน่วยกิต</span> | 
          <span>สถานะค่าธรรมเนียม: <strong>ออกใบแจ้งหนี้แล้ว</strong></span>
        </div>

        <div class="advisor-decision-box">
          <h4><i class="fa-solid fa-pen-to-square"></i> ความเห็นและการพิจารณาของอาจารย์ที่ปรึกษา</h4>
          <textarea id="advisor-comment-input" class="advisor-comment-area" placeholder="ระบุข้อเสนอแนะ หรือเหตุผลในการขอให้แก้ไขแผน...">${adv.advisorComment || ''}</textarea>
          
          <div style="display:flex; gap: 0.75rem; justify-content: flex-end;">
            <button class="btn btn-outline-danger" onclick="app.advisorAction('${adv.id}', 'rejected')">
              <i class="fa-solid fa-xmark"></i> ไม่อนุมัติ / ส่งกลับแก้ไข (Reject)
            </button>
            <button class="btn btn-success" onclick="app.advisorAction('${adv.id}', 'approved')">
              <i class="fa-solid fa-check"></i> อนุมัติแผนการเรียน (Approve)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  advisorAction(studentId, status) {
    const adv = store.state.advisees.find(a => a.id === studentId);
    if (!adv) return;

    const commentEl = document.getElementById("advisor-comment-input");
    const comment = commentEl ? commentEl.value.trim() : "";

    adv.planStatus = status;
    adv.advisorComment = comment;

    if (store.state.studentProfiles[studentId]) {
      store.state.studentProfiles[studentId].planStatus = status;
      store.state.studentProfiles[studentId].advisorComment = comment;
    }

    store.save();

    const actionText = status === "approved" ? "อนุมัติแผนการเรียน" : "ส่งกลับแก้ไขแผนการเรียน";
    store.logAudit("ADVISOR_APPROVAL", `${actionText} ของนักศึกษา ${adv.name} (${studentId}) หมายเหตุ: ${comment || '-'}`);
    showToast(`${actionText} ของ ${adv.name} สำเร็จ`, status === "approved" ? "success" : "warning");

    this.renderApprovalView();
    this.renderSidebarStudentSummary();
  }

  // =========================================================================
  // 12. GRADING & GPAX VIEW
  // =========================================================================

  renderGradingView() {
    if (!this.gradeEntryTbody) return;

    const courseCode = this.gradeCourseSelect?.value || "CS201";
    const course = store.state.courses.find(c => c.id === courseCode) || store.state.courses[0];
    if (this.gradingCourseTitle) this.gradingCourseTitle.textContent = `${course.code} ${course.nameEn} (Sec 1)`;

    const advisees = store.state.advisees;

    this.gradeEntryTbody.innerHTML = advisees.map(adv => {
      const currentGradeObj = (adv.grades && adv.grades[courseCode]) || { score: 80, grade: "A" };

      return `
        <tr>
          <td><strong class="text-primary">${adv.id}</strong></td>
          <td>${adv.name}</td>
          <td>${adv.major}</td>
          <td>
            <input type="number" min="0" max="100" class="grade-score-input" value="${currentGradeObj.score}"
              onchange="app.onGradeScoreChange('${adv.id}', '${courseCode}', this.value)">
          </td>
          <td>
            <select class="grade-select" id="grade-sel-${adv.id}" onchange="app.onGradeSelectChange('${adv.id}', '${courseCode}', this.value)">
              ${["A", "B+", "B", "C+", "C", "D+", "D", "F", "W", "I"].map(g => `
                <option value="${g}" ${g === currentGradeObj.grade ? 'selected' : ''}>${g}</option>
              `).join("")}
            </select>
          </td>
          <td><span id="grade-point-${adv.id}" style="font-family: var(--font-mono); font-weight:600;">${GradeEngine.gradePoints[currentGradeObj.grade] || '-'}</span></td>
          <td>
            <span class="badge ${GradeEngine.getStanding(adv.gpax).badgeClass}">${adv.standing}</span>
          </td>
        </tr>
      `;
    }).join("");

    this.renderGradeDistribution(courseCode);
  }

  renderGradeDistribution(courseCode) {
    const advisees = store.state.advisees;
    const gradesCount = { "A": 0, "B+": 0, "B": 0, "C+": 0, "C": 0, "D+": 0, "D": 0, "F": 0 };

    advisees.forEach(a => {
      const g = (a.grades && a.grades[courseCode]?.grade) || "A";
      if (gradesCount[g] !== undefined) gradesCount[g]++;
    });

    const maxCount = Math.max(1, ...Object.values(gradesCount));
    const distContainer = document.getElementById("grade-distribution-chart");

    if (distContainer) {
      distContainer.innerHTML = Object.entries(gradesCount).map(([g, count]) => {
        const heightPct = (count / maxCount) * 100;
        return `
          <div class="dist-bar-item">
            <div class="bar-val">${count} คน</div>
            <div class="bar-fill ${count > 0 ? 'highlight' : ''}" style="height: ${Math.max(6, heightPct)}%;"></div>
            <div class="bar-label">${g}</div>
          </div>
        `;
      }).join("");
    }
  }

  onGradeScoreChange(studentId, courseCode, score) {
    const autoGrade = GradeEngine.scoreToGrade(score);
    const sel = document.getElementById(`grade-sel-${studentId}`);
    if (sel) sel.value = autoGrade;
    const ptEl = document.getElementById(`grade-point-${studentId}`);
    if (ptEl) ptEl.textContent = GradeEngine.gradePoints[autoGrade] || '-';

    const adv = store.state.advisees.find(a => a.id === studentId);
    if (adv) {
      if (!adv.grades) adv.grades = {};
      adv.grades[courseCode] = { score: Number(score), grade: autoGrade };
    }
    this.renderGradeDistribution(courseCode);
  }

  onGradeSelectChange(studentId, courseCode, grade) {
    const ptEl = document.getElementById(`grade-point-${studentId}`);
    if (ptEl) ptEl.textContent = GradeEngine.gradePoints[grade] || '-';

    const adv = store.state.advisees.find(a => a.id === studentId);
    if (adv) {
      if (!adv.grades) adv.grades = {};
      adv.grades[courseCode] = { score: adv.grades[courseCode]?.score || 75, grade };
    }
    this.renderGradeDistribution(courseCode);
  }

  saveGrades() {
    const courseCode = this.gradeCourseSelect?.value || "CS201";
    store.save();
    store.logAudit("SUBMIT_GRADE", `บันทึกเกรดและประมวลผล GPAX รายวิชา ${courseCode}`);
    showToast(`บันทึกเกรดรายวิชา ${courseCode} และประมวลผล GPAX สำเร็จ`, "success");
    this.render();
  }

  // =========================================================================
  // 13. FEE BILLING & INVOICE VIEW
  // =========================================================================

  renderBillingView() {
    if (!this.billingInvoiceBox) return;

    const student = store.student;
    const enrolled = student.enrolled;
    const coursesDB = store.state.courses;
    const cfg = store.state.systemConfig;

    let totalCredits = 0;
    const lines = [];

    enrolled.forEach(e => {
      const c = coursesDB.find(x => x.id === e.courseId);
      if (c && e.status !== "waitlist") {
        totalCredits += c.credits;
        lines.push({
          desc: `ค่าหน่วยกิตวิชา ${c.code} (${c.nameTh})`,
          credits: c.credits,
          rate: cfg.pricePerCredit,
          amount: c.credits * cfg.pricePerCredit
        });
      }
    });

    lines.push({
      desc: "ค่าบำรุงมหาวิทยาลัยและการศึกษาดิจิทัล (University General Fee)",
      credits: "-",
      rate: "-",
      amount: cfg.univBaseFee
    });

    const grandTotal = lines.reduce((sum, item) => sum + item.amount, 0);

    this.billingInvoiceBox.innerHTML = `
      <div class="invoice-card">
        <div class="invoice-header">
          <div>
            <div class="invoice-title"><i class="fa-solid fa-file-invoice-dollar"></i> ใบแจ้งยอดชำระเงินค่าธรรมเนียมการศึกษา</div>
            <div style="font-size: 0.85rem; opacity: 0.9; margin-top: 0.3rem;">ภาคการศึกษาที่ ${cfg.semester} • มหาวิทยาลัยเทคโนโลยีสากล</div>
          </div>
          <div style="text-align: right;">
            <div style="font-family: var(--font-mono); font-size: 0.95rem; font-weight: 700;">INV-2567-0042</div>
            <div style="font-size: 0.78rem; opacity: 0.9;">กำหนดชำระภายใน: 15 ก.ย. 2567</div>
          </div>
        </div>

        <div class="invoice-meta-grid">
          <div>
            <div><strong>ชื่อ-นามสกุล:</strong> ${student.title}${student.firstName} ${student.lastName}</div>
            <div><strong>รหัสนักศึกษา:</strong> ${student.id}</div>
            <div><strong>สาขาวิชา:</strong> ${student.major}</div>
          </div>
          <div>
            <div><strong>สถานะแผน:</strong> <span class="badge badge-success">ผ่านการอนุมัติ</span></div>
            <div><strong>สถานะการชำระเงิน:</strong> 
              ${student.tuitionPaid ? 
                '<span class="badge badge-success"><i class="fa-solid fa-circle-check"></i> ชำระเงินเรียบร้อย (Paid)</span>' : 
                '<span class="badge badge-warning"><i class="fa-solid fa-clock"></i> รอการชำระเงิน (Unpaid)</span>'
              }
            </div>
          </div>
        </div>

        <div class="invoice-table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>ลำดับ</th>
                <th>รายการค่าธรรมเนียม (Description)</th>
                <th class="text-center">หน่วยกิต</th>
                <th class="text-center">อัตรา (บาท)</th>
                <th style="text-align: right;">จำนวนเงิน (บาท)</th>
              </tr>
            </thead>
            <tbody>
              ${lines.map((l, i) => `
                <tr>
                  <td>${i + 1}</td>
                  <td>${l.desc}</td>
                  <td class="text-center">${l.credits}</td>
                  <td class="text-center">${typeof l.rate === 'number' ? l.rate.toLocaleString() : l.rate}</td>
                  <td style="text-align: right; font-weight:600;">${l.amount.toLocaleString()} ฿</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div class="invoice-total-section">
          <div class="payment-qr-card">
            <div class="qr-code-box">
              <i class="fa-solid fa-qrcode" style="font-size: 3rem; color: #1e293b;"></i>
              <span>PromptPay QR</span>
            </div>
            <div>
              <strong style="font-size: 0.88rem; display:block;">สแกนเพื่อชำระเงินผ่าน Mobile Banking</strong>
              <small style="color: #64748b;">PromptPay Biller ID: 01055599999 • รหัสอ้างอิง: ${student.id}</small>
              
              <div style="margin-top: 0.6rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
                ${student.tuitionPaid ? `
                  <button class="btn btn-outline-secondary btn-sm" disabled>
                    <i class="fa-solid fa-check"></i> ชำระเงินเรียบร้อยแล้ว
                  </button>
                ` : `
                  <button class="btn btn-primary btn-sm" onclick="app.openModal('modal-slip-upload')">
                    <i class="fa-solid fa-cloud-arrow-up"></i> แนบสลิปโอนเงิน (Upload Slip)
                  </button>
                  <button class="btn btn-success btn-sm" onclick="app.simulatePayment(${grandTotal})">
                    <i class="fa-solid fa-bolt"></i> ตัดยอดด่วน (Instant Pay)
                  </button>
                `}
              </div>
            </div>
          </div>

          <div style="text-align: right;">
            <div style="font-size: 0.85rem; color: #64748b;">ยอดรวมทั้งสิ้น (Grand Total)</div>
            <div style="font-size: 1.8rem; font-weight: 800; color: #1e3a8a; font-family: var(--font-sans);">
              ${grandTotal.toLocaleString()} <span style="font-size: 1rem;">THB</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  handleSlipFileSelected(event) {
    const file = event.target.files[0];
    if (!file) return;

    const preview = document.getElementById("slip-preview-container");
    const confirmBtn = document.getElementById("btn-confirm-slip-verify");

    if (preview) preview.style.display = "block";
    if (confirmBtn) confirmBtn.removeAttribute("disabled");

    showToast("จำลองการประมวลผล Mock OCR สลิปสำเร็จ", "info");
  }

  confirmSlipPayment() {
    this.closeModal("modal-slip-upload");
    store.student.tuitionPaid = true;
    store.student.paymentRef = "SLIP-OCR-" + Date.now();
    store.save();
    store.logAudit("SLIP_VERIFY_PAY", `ตรวจสอบสลิปการโอนเงินผ่านระบบ OCR และยืนยันยอดสำเร็จ (Ref: ${store.student.paymentRef})`);
    showToast("ตรวจสอบสลิปและบันทึกการชำระเงินสำเร็จ!", "success");
    this.render();
  }

  simulatePayment(amount) {
    store.student.tuitionPaid = true;
    store.student.paymentRef = "PAY-" + Date.now();
    store.save();
    store.logAudit("PAYMENT_SUCCESS", `ชำระเงินค่าธรรมเนียมการศึกษา ${amount.toLocaleString()} บาท ผ่าน PromptPay QR (Ref: ${store.student.paymentRef})`);
    showToast("ชำระเงินค่าลงทะเบียนเรียนเรียบร้อยแล้ว! ขอบคุณครับ", "success");
    this.render();
  }

  // =========================================================================
  // 14. OFFICIAL DOCUMENTS & TRANSCRIPT VIEW
  // =========================================================================

  renderDocumentsView() {
    if (!this.documentRenderTarget) return;

    const docType = store.state.activeDoc || "transcript";
    const student = store.student;
    const coursesDB = store.state.courses;

    if (docType === "transcript") {
      this.documentRenderTarget.innerHTML = this.buildTranscriptHTML(student);
    } else if (docType === "degree-audit") {
      this.documentRenderTarget.innerHTML = this.buildDegreeAuditHTML(student, coursesDB);
    } else {
      this.documentRenderTarget.innerHTML = this.buildRegSlipHTML(student, coursesDB);
    }
  }

  buildTranscriptHTML(student) {
    const gpaxResult = GradeEngine.calculateGPA(student.passedCourses);

    return `
      <div class="official-doc-sheet">
        <div class="doc-header-official">
          <div class="univ-crest"><i class="fa-solid fa-graduation-cap"></i></div>
          <div class="univ-name-th">มหาวิทยาลัยเทคโนโลยีสากล</div>
          <div class="univ-name-en">INTERNATIONAL UNIVERSITY OF TECHNOLOGY</div>
          <div class="doc-name-badge">ใบแสดงผลการศึกษา (OFFICIAL ACADEMIC TRANSCRIPT)</div>
        </div>

        <div class="doc-student-info-grid">
          <div>
            <div><strong>ชื่อ-นามสกุล:</strong> ${student.title}${student.firstName} ${student.lastName}</div>
            <div><strong>STUDENT NAME:</strong> ${student.firstName.toUpperCase()} ${student.lastName.toUpperCase()}</div>
            <div><strong>รหัสประจำตัว:</strong> ${student.id}</div>
          </div>
          <div>
            <div><strong>คณะ:</strong> ${student.faculty}</div>
            <div><strong>สาขาวิชา:</strong> ${student.major}</div>
            <div><strong>อาจารย์ที่ปรึกษา:</strong> ${student.advisor}</div>
          </div>
        </div>

        <div class="transcript-term-block">
          <div class="term-title">ภาคการศึกษาที่ 1/2566 (First Semester 2023)</div>
          <table class="table">
            <thead>
              <tr>
                <th>รหัสวิชา (Code)</th>
                <th>ชื่อรายวิชา (Course Title)</th>
                <th class="text-center">หน่วยกิต (Credits)</th>
                <th class="text-center">ระดับคะแนน (Grade)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>CS101</td><td>การเขียนโปรแกรมคอมพิวเตอร์เบื้องต้น</td><td class="text-center">3</td><td class="text-center"><strong>A</strong></td></tr>
              <tr><td>EN101</td><td>ภาษาอังกฤษเพื่อการสื่อสาร 1</td><td class="text-center">3</td><td class="text-center"><strong>B+</strong></td></tr>
              <tr><td>SC101</td><td>ฟิสิกส์ทั่วไป</td><td class="text-center">3</td><td class="text-center"><strong>B</strong></td></tr>
            </tbody>
          </table>
        </div>

        <div class="transcript-term-block">
          <div class="term-title">ภาคการศึกษาที่ 2/2566 (Second Semester 2023)</div>
          <table class="table">
            <thead>
              <tr>
                <th>รหัสวิชา (Code)</th>
                <th>ชื่อรายวิชา (Course Title)</th>
                <th class="text-center">หน่วยกิต (Credits)</th>
                <th class="text-center">ระดับคะแนน (Grade)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>CS102</td><td>การเขียนโปรแกรมเชิงวัตถุ</td><td class="text-center">3</td><td class="text-center"><strong>A</strong></td></tr>
              <tr><td>MA101</td><td>แคลคูลัสสำหรับวิทยาการคอมพิวเตอร์</td><td class="text-center">3</td><td class="text-center"><strong>A</strong></td></tr>
              <tr><td>GE101</td><td>ทักษะการสื่อสารภาษาอังกฤษร่วมสมัย</td><td class="text-center">3</td><td class="text-center"><strong>B+</strong></td></tr>
            </tbody>
          </table>
        </div>

        <div style="background: #f8fafc; border: 1px solid #cbd5e1; padding: 1rem; border-radius: 6px; margin-top: 1.5rem; display:flex; justify-content:space-between;">
          <div>
            <div>หน่วยกิตสะสมที่สอบผ่าน: <strong>${gpaxResult.totalCredits} หน่วยกิต</strong></div>
            <div>สถานภาพนักศึกษา: <strong style="color:#047857;">ปกติ (Normal Standing)</strong></div>
          </div>
          <div style="text-align: right;">
            <div>แต้มระดับคะแนนเฉลี่ยสะสม (GPAX):</div>
            <div style="font-size: 1.5rem; font-weight: 800; color: #1e3a8a; font-family: var(--font-mono);">${gpaxResult.gpa}</div>
          </div>
        </div>

        <div class="doc-signature-row">
          <div class="sig-box">
            <div class="sig-line"></div>
            <div>นายทะเบียนมหาวิทยาลัย</div>
            <small>(University Registrar)</small>
          </div>
          <div class="sig-box">
            <div class="sig-line"></div>
            <div>รองอธิการบดีฝ่ายวิชาการ</div>
            <small>(Vice President for Academic Affairs)</small>
          </div>
        </div>
      </div>
    `;
  }

  buildDegreeAuditHTML(student, coursesDB) {
    return `
      <div class="official-doc-sheet">
        <div class="doc-header-official">
          <div class="univ-crest"><i class="fa-solid fa-diagram-project"></i></div>
          <div class="univ-name-th">มหาวิทยาลัยเทคโนโลยีสากล</div>
          <div class="doc-name-badge">ใบตรวจสอบโครงสร้างหลักสูตร (DEGREE AUDIT CHECKLIST)</div>
          <p style="font-size: 0.8rem; color: #64748b;">หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์ (หลักสูตรปรับปรุง พ.ศ. 2565) รวม 128 หน่วยกิต</p>
        </div>

        <div class="curriculum-progress-overview">
          <div class="curr-stat-box">
            <div style="font-size:0.75rem; color:#64748b;">หมวดศึกษาทั่วไป (GenEd)</div>
            <div style="font-size:1.2rem; font-weight:700; color:#0e7490;">6 / 30</div>
            <small>หน่วยกิต (20%)</small>
          </div>
          <div class="curr-stat-box">
            <div style="font-size:0.75rem; color:#64748b;">หมวดวิชาเฉพาะบังคับ (Core)</div>
            <div style="font-size:1.2rem; font-weight:700; color:#4338ca;">12 / 60</div>
            <small>หน่วยกิต (20%)</small>
          </div>
          <div class="curr-stat-box">
            <div style="font-size:0.75rem; color:#64748b;">หมวดวิชาเลือกสาขา (Major)</div>
            <div style="font-size:1.2rem; font-weight:700; color:#be185d;">0 / 30</div>
            <small>หน่วยกิต (0%)</small>
          </div>
          <div class="curr-stat-box">
            <div style="font-size:0.75rem; color:#64748b;">หมวดเลือกเสรี (Free)</div>
            <div style="font-size:1.2rem; font-weight:700; color:#6d28d9;">0 / 8</div>
            <small>หน่วยกิต (0%)</small>
          </div>
        </div>

        <h4><i class="fa-solid fa-list-check"></i> รายการตรวจสอบรายวิชาตามโครงสร้าง</h4>
        <table class="table mt-3">
          <thead>
            <tr>
              <th>รหัสวิชา</th>
              <th>ชื่อรายวิชา</th>
              <th>หมวดวิชา</th>
              <th class="text-center">หน่วยกิต</th>
              <th>สถานะการผ่านวิชา</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>CS101</td><td>การเขียนโปรแกรมคอมพิวเตอร์เบื้องต้น</td><td>หมวดเฉพาะบังคับ</td><td class="text-center">3</td><td><span class="badge badge-success">ผ่าน (Grade A)</span></td></tr>
            <tr><td>CS102</td><td>การเขียนโปรแกรมเชิงวัตถุ</td><td>หมวดเฉพาะบังคับ</td><td class="text-center">3</td><td><span class="badge badge-success">ผ่าน (Grade A)</span></td></tr>
            <tr><td>MA101</td><td>แคลคูลัสสำหรับวิทยาการคอมพิวเตอร์</td><td>หมวดเฉพาะบังคับ</td><td class="text-center">3</td><td><span class="badge badge-success">ผ่าน (Grade A)</span></td></tr>
            <tr><td>CS201</td><td>โครงสร้างข้อมูลและขั้นตอนวิธี</td><td>หมวดเฉพาะบังคับ</td><td class="text-center">3</td><td><span class="badge badge-info">กำลังศึกษา (1/2567)</span></td></tr>
            <tr><td>CS202</td><td>ระบบจัดการฐานข้อมูล</td><td>หมวดเฉพาะบังคับ</td><td class="text-center">3</td><td><span class="badge badge-info">กำลังศึกษา (1/2567)</span></td></tr>
            <tr><td>CS301</td><td>ปัญญาประดิษฐ์และการเรียนรู้ของเครื่อง</td><td>หมวดเลือกสาขา</td><td class="text-center">3</td><td><span class="badge badge-secondary">ยังไม่ลงทะเบียน</span></td></tr>
          </tbody>
        </table>
      </div>
    `;
  }

  buildRegSlipHTML(student, coursesDB) {
    const enrolled = student.enrolled;
    return `
      <div class="official-doc-sheet">
        <div class="doc-header-official">
          <div class="univ-crest"><i class="fa-solid fa-receipt"></i></div>
          <div class="univ-name-th">มหาวิทยาลัยเทคโนโลยีสากล</div>
          <div class="doc-name-badge">ใบแสดงผลการลงทะเบียนเรียน (REGISTRATION RECEIPT)</div>
          <p style="font-size: 0.8rem; color: #64748b;">ภาคการศึกษาที่ 1/2567 • วันที่พิมพ์: ${new Date().toLocaleDateString('th-TH')}</p>
        </div>

        <div class="doc-student-info-grid">
          <div>
            <div><strong>ชื่อ-สกุล:</strong> ${student.title}${student.firstName} ${student.lastName}</div>
            <div><strong>รหัสนักศึกษา:</strong> ${student.id}</div>
          </div>
          <div>
            <div><strong>สาขาวิชา:</strong> ${student.major}</div>
            <div><strong>สถานะ:</strong> อนุมัติและบันทึกข้อมูลเรียบร้อย</div>
          </div>
        </div>

        <table class="table">
          <thead>
            <tr>
              <th>รหัสวิชา</th>
              <th>ชื่อวิชา</th>
              <th>กลุ่ม</th>
              <th>หน่วยกิต</th>
              <th>วัน-เวลาเรียน</th>
              <th>ห้องเรียน</th>
            </tr>
          </thead>
          <tbody>
            ${enrolled.map(item => {
              const c = coursesDB.find(x => x.id === item.courseId);
              if (!c) return '';
              const sec = c.sections.find(s => s.secNo === item.secNo) || c.sections[0];
              return `
                <tr>
                  <td><strong>${c.code}</strong></td>
                  <td>${c.nameTh}</td>
                  <td>${sec.secNo}</td>
                  <td>${c.credits}</td>
                  <td>${sec.dayTh} ${sec.startTime}-${sec.endTime}</td>
                  <td>${sec.room}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  // =========================================================================
  // 15. MASTER DATA (REGISTRAR / ADMIN CRUD)
  // =========================================================================

  renderMasterDataView() {
    if (!this.masterCoursesTbody) return;

    const courses = store.state.courses;

    let totalSections = 0;
    let totalCapacity = 0;
    let totalEnrolled = 0;

    courses.forEach(c => {
      c.sections.forEach(s => {
        totalSections += 1;
        totalCapacity += s.capacity;
        totalEnrolled += s.enrolled;
      });
    });

    const totC = document.getElementById("master-total-courses");
    const totS = document.getElementById("master-total-sections");
    const totCap = document.getElementById("master-total-capacity");
    const totEnr = document.getElementById("master-total-enrolled");

    if (totC) totC.textContent = courses.length;
    if (totS) totS.textContent = totalSections;
    if (totCap) totCap.textContent = totalCapacity;
    if (totEnr) totEnr.textContent = totalEnrolled;

    this.masterCoursesTbody.innerHTML = courses.map(c => {
      return `
        <tr>
          <td><strong class="text-primary">${c.code}</strong></td>
          <td>
            <div><strong>${c.nameTh}</strong></div>
            <div style="font-size:0.75rem; color:#64748b;">${c.nameEn}</div>
          </td>
          <td>${c.credits} หน่วยกิต</td>
          <td>
            ${c.prerequisites.length > 0 ? c.prerequisites.map(p => `<span class="badge badge-secondary">${p}</span>`).join(" ") : '<span style="color:#94a3b8;">ไม่มี</span>'}
          </td>
          <td>
            ${c.sections.map(s => `
              <div style="font-size: 0.78rem;">
                <strong>Sec ${s.secNo}:</strong> ${s.dayTh} ${s.startTime}-${s.endTime} (${s.room})
              </div>
            `).join("")}
          </td>
          <td>
            ${c.sections.map(s => `
              <div style="font-size: 0.78rem;">
                Sec ${s.secNo}: <strong>${s.enrolled}/${s.capacity}</strong>
              </div>
            `).join("")}
          </td>
          <td>
            ${c.sections.map(s => `
              <div style="font-size: 0.72rem; color:#64748b;">
                M: ${s.midtermExam || '-'}<br>F: ${s.finalExam || '-'}
              </div>
            `).join("")}
          </td>
          <td class="text-center">
            <div style="display:flex; gap:0.4rem; justify-content:center;">
              <button class="btn btn-outline-danger btn-xs" onclick="app.deleteCourse('${c.id}')" title="ลบรายวิชา">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }

  openCourseFormModal() {
    document.getElementById("course-editor-form").reset();
    document.getElementById("edit-course-id").value = "";
    document.getElementById("modal-course-form-title").textContent = "เพิ่มรายวิชาและกลุ่มเรียนใหม่";
    this.openModal("modal-course-form");
  }

  saveCourseForm() {
    const code = document.getElementById("form-course-code").value.trim().toUpperCase();
    const nameTh = document.getElementById("form-course-name-th").value.trim();
    const nameEn = document.getElementById("form-course-name-en").value.trim();
    const category = document.getElementById("form-course-category").value;
    const credits = parseInt(document.getElementById("form-course-credits").value, 10) || 3;
    const prereqStr = document.getElementById("form-course-prereq").value.trim();
    const prereqs = prereqStr ? prereqStr.split(",").map(s => s.trim().toUpperCase()).filter(Boolean) : [];

    const secNo = parseInt(document.getElementById("form-sec-no").value, 10) || 1;
    const capacity = parseInt(document.getElementById("form-sec-capacity").value, 10) || 40;
    const instructor = document.getElementById("form-sec-instructor").value.trim() || "อาจารย์ประจำวิชา";
    const day = document.getElementById("form-sec-day").value;
    const dayMap = { Mon: "จันทร์", Tue: "อังคาร", Wed: "พุธ", Thu: "พฤหัสบดี", Fri: "ศุกร์", Sat: "เสาร์", Sun: "อาทิตย์" };
    const startTime = document.getElementById("form-sec-start").value;
    const endTime = document.getElementById("form-sec-end").value;
    const room = document.getElementById("form-sec-room").value.trim();
    const midtermExam = document.getElementById("form-sec-midterm").value.trim();
    const finalExam = document.getElementById("form-sec-final").value.trim();

    if (!code || !nameTh || !nameEn) {
      showToast("กรุณากรอกรหัสวิชา และชื่อวิชาให้ครบถ้วน", "danger");
      return;
    }

    const newCourse = {
      id: code,
      code,
      nameTh,
      nameEn,
      category,
      credits,
      prerequisites: prereqs,
      sections: [
        {
          secNo,
          instructor,
          day,
          dayTh: dayMap[day] || "จันทร์",
          startTime,
          endTime,
          room,
          capacity,
          enrolled: 0,
          waitlist: 0,
          midtermExam,
          finalExam
        }
      ]
    };

    store.state.courses.push(newCourse);
    store.save();
    store.logAudit("CREATE_COURSE", `เพิ่มรายวิชาใหม่ ${code} (${nameTh}) กลุ่ม 1 ที่นั่ง ${capacity}`);
    showToast(`เพิ่มรายวิชา ${code} เข้าสู่ระบบสำเร็จ`, "success");

    this.closeModal("modal-course-form");
    this.renderMasterDataView();
    this.renderCourseCatalog();
  }

  deleteCourse(courseId) {
    if (!confirm(`ต้องการลบรายวิชา ${courseId} ออกจากฐานข้อมูลหรือไม่?`)) return;

    const idx = store.state.courses.findIndex(c => c.id === courseId);
    if (idx !== -1) {
      store.state.courses.splice(idx, 1);
      store.save();
      store.logAudit("DELETE_COURSE", `ลบรายวิชา ${courseId} ออกจากระบบ`);
      showToast(`ลบรายวิชา ${courseId} สำเร็จ`, "info");
      this.renderMasterDataView();
      this.renderCourseCatalog();
    }
  }

  // =========================================================================
  // 16. AUDIT LOGS VIEW
  // =========================================================================

  renderAuditLog() {
    if (!this.auditLogTbody) return;

    const logs = store.state.auditLogs;
    const searchVal = this.auditSearchInput?.value.toLowerCase().trim() || "";
    const actionVal = this.auditActionFilter?.value || "all";

    const filtered = logs.filter(l => {
      const matchSearch = l.actor.toLowerCase().includes(searchVal) ||
        l.details.toLowerCase().includes(searchVal) ||
        l.action.toLowerCase().includes(searchVal) ||
        l.ip.toLowerCase().includes(searchVal);

      if (!matchSearch) return false;
      if (actionVal !== "all" && l.action !== actionVal) return false;
      return true;
    });

    const countBadge = document.getElementById("audit-log-count");
    if (countBadge) countBadge.textContent = `${filtered.length} รายการ`;

    if (filtered.length === 0) {
      this.auditLogTbody.innerHTML = `
        <tr><td colspan="7" class="text-center p-3 text-muted">ไม่พบข้อมูล Audit Logs ตามเงื่อนไข</td></tr>
      `;
      return;
    }

    this.auditLogTbody.innerHTML = filtered.map(l => {
      const statusBadges = {
        SUCCESS: '<span class="badge badge-success">SUCCESS</span>',
        FAILED: '<span class="badge badge-danger">FAILED</span>',
        BLOCKED_CONFLICT: '<span class="badge badge-danger">BLOCKED</span>'
      };

      return `
        <tr>
          <td><i class="fa-regular fa-clock"></i> ${l.timestamp}</td>
          <td><strong>${l.actor}</strong></td>
          <td><span class="badge badge-secondary">${l.role}</span></td>
          <td><span class="log-action-tag text-primary">${l.action}</span></td>
          <td>${l.details}</td>
          <td><span class="ip-tag">${l.ip}</span></td>
          <td>${statusBadges[l.status] || statusBadges.SUCCESS}</td>
        </tr>
      `;
    }).join("");
  }

  // =========================================================================
  // 17. MODALS & RUSH SIMULATOR
  // =========================================================================

  openModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.add("active");
  }

  closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.remove("active");
  }

  openRushHourModal() {
    this.openModal("modal-rush-room");
    let queue = 342;
    let timerSec = 8;
    const qNum = document.getElementById("rush-queue-number");
    const qTime = document.getElementById("rush-queue-timer");
    const pbar = document.getElementById("rush-progress-bar");

    const interval = setInterval(() => {
      queue = Math.max(1, queue - Math.floor(Math.random() * 45 + 15));
      timerSec = Math.max(0, timerSec - 1);

      if (qNum) qNum.textContent = `# ${queue}`;
      if (qTime) qTime.textContent = `00:0${timerSec}`;
      if (pbar) pbar.style.width = `${Math.min(100, (342 - queue) / 342 * 100)}%`;

      if (queue <= 5 || timerSec <= 0) {
        clearInterval(interval);
        setTimeout(() => {
          this.closeModal("modal-rush-room");
          showToast("ผ่านคิวเข้าสู่ระบบลงทะเบียนสำเร็จ!", "success");
        }, 500);
      }
    }, 1000);
  }

  dismissWelcomeBanner() {
    const banner = document.getElementById("welcome-demo-alert");
    if (banner) {
      banner.style.transition = "all 0.3s ease";
      banner.style.opacity = "0";
      banner.style.transform = "translateY(-10px)";
      setTimeout(() => {
        banner.style.display = "none";
      }, 300);
    }
  }
}

// Global App Instance
let app;
document.addEventListener("DOMContentLoaded", () => {
  app = new RegiApp();
});
