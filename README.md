# 🚀 Node.js & HTML Modern Web Project

โปรเจกต์เว็บแอปพลิเคชันพื้นฐานที่พร้อมพัฒนาต่อ พัฒนาด้วย **Node.js (Express.js)** และฝั่งหน้าบ้านด้วย **Modern HTML5, CSS3, JavaScript (ES6+)**

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
newproject/
├── node_modules/         # ไลบรารีของ Node.js (สร้างขึ้นหลังรัน npm install)
├── public/               # โฟลเดอร์สำหรับไฟล์ฝั่งหน้าเว็บ (Frontend)
│   ├── css/
│   │   └── style.css     # ไฟล์สไตล์ CSS (รองรับ Light / Dark Mode & Responsive)
│   ├── js/
│   │   └── main.js       # ไฟล์ JavaScript สำหรับ Interactive & การเชื่อมต่อ API
│   └── index.html        # โครงสร้างหน้าเว็บหลัก
├── .gitignore            # ไฟล์ที่ไม่ต้องการนำขึ้น Git
├── package.json          # ข้อมูลโปรเจกต์และ Dependencies
├── README.md             # คู่มือการใช้งานโปรเจกต์
└── server.js             # เซิร์ฟเวอร์ Node.js (Express Web Server & REST API)
```

---

## ⚡ วิธีการติดตั้งและรันโปรเจกต์ (Getting Started)

### 1. ติดตั้ง Dependencies (หากยังไม่ได้ติดตั้ง)
```bash
npm install
```

### 2. เริ่มต้นรันเว็บเซิร์ฟเวอร์

**สำหรับ Production หรือรันปกติ:**
```bash
npm start
```

**สำหรับ Development (Auto-Reload เมื่อแก้โค้ด):**
```bash
npm run dev
```

### 3. เปิดเบราว์เซอร์
เปิดเบราว์เซอร์แล้วเข้าไปที่:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🔌 รายการ RESTful API ในระบบ

| Method | Endpoint | รายละเอียด |
|---|---|---|
| `GET` | `/api/status` | ดูสถานะเซิร์ฟเวอร์, Uptime, Node version, RAM |
| `GET` | `/api/tasks` | ดึงรายการงานทั้งหมด |
| `POST` | `/api/tasks` | เพิ่มงานใหม่ (ส่ง Body JSON `{ "text": "..." }`) |
| `PATCH` | `/api/tasks/:id/toggle` | สลับสถานะงาน (เสร็จ / ยังไม่เสร็จ) |
| `DELETE` | `/api/tasks/:id` | ลบงานตาม ID |

---

## 🛠️ จุดเด่นของเทมเพลตนี้

1. **Light / Dark Mode**: สลับธีมมืดและสว่างได้ พร้อมบันทึกลง `localStorage`
2. **Server Monitor**: แสดงสเปกและสถานะระบบแบบ Real-time Polling
3. **Interactive CRUD Demo**: มีระบบ Todo ตัวอย่างที่เชื่อมต่อ REST API แบบสมบูรณ์
4. **API Explorer**: มีเครื่องมือทดสอบส่ง HTTP Request ในหน้าเว็บได้ทันที
5. **Modern Design**: ใช้ CSS Variables, Flexbox/Grid, Glassmorphism และ Responsive รองรับทุกขนาดหน้าจอ
