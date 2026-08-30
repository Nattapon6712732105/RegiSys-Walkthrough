const express = require('express');
const path = require('path');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static assets from 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data store for demonstration
let tasks = [
  { id: 1, text: 'ติดตั้งและรัน Node.js Server', completed: true, createdAt: new Date().toISOString() },
  { id: 2, text: 'ออกแบบหน้าเว็บด้วย Modern HTML & CSS', completed: true, createdAt: new Date().toISOString() },
  { id: 3, text: 'เชื่อมต่อ Frontend กับ REST API หลังบ้าน', completed: false, createdAt: new Date().toISOString() },
  { id: 4, text: 'ต่อยอดระบบตามความต้องการของคุณ', completed: false, createdAt: new Date().toISOString() },
];

let nextId = 5;

// API: System Status
app.get('/api/status', (req, res) => {
  const uptime = process.uptime();
  const formatUptime = (seconds) => {
    const pad = (s) => (s < 10 ? '0' : '') + s;
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${pad(hours)}:${pad(minutes)}:${pad(secs)}`;
  };

  res.json({
    status: 'online',
    uptime: formatUptime(uptime),
    nodeVersion: process.version,
    platform: `${os.type()} (${os.arch()})`,
    memory: {
      total: (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2) + ' GB',
      free: (os.freemem() / (1024 * 1024 * 1024)).toFixed(2) + ' GB',
      processUsed: (process.memoryUsage().heapUsed / (1024 * 1024)).toFixed(2) + ' MB',
    },
    serverTime: new Date().toLocaleString('th-TH', { timeZone: 'Asia/Bangkok' }),
  });
});

// API: Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json({
    success: true,
    data: tasks,
    total: tasks.length,
  });
});

// API: Add a new task
app.post('/api/tasks', (req, res) => {
  const { text } = req.body;

  if (!text || typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({
      success: false,
      message: 'กรุณากรอกข้อความงาน (text is required)',
    });
  }

  const newTask = {
    id: nextId++,
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.unshift(newTask);

  res.status(201).json({
    success: true,
    message: 'เพิ่มงานสำเร็จ',
    data: newTask,
  });
});

// API: Toggle task status
app.patch('/api/tasks/:id/toggle', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: `ไม่พบงาน ID ${id}`,
    });
  }

  task.completed = !task.completed;

  res.json({
    success: true,
    message: 'อัปเดตสถานะสำเร็จ',
    data: task,
  });
});

// API: Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `ไม่พบงาน ID ${id}`,
    });
  }

  const [deletedTask] = tasks.splice(taskIndex, 1);

  res.json({
    success: true,
    message: 'ลบงานสำเร็จ',
    data: deletedTask,
  });
});

// Fallback: Send index.html for SPA-style routing if needed
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`🚀 Node.js Web Server is running!`);
    console.log(`🌐 Local URL: http://localhost:${PORT}`);
    console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`=========================================`);
  });
} else {
  app.listen(PORT);
}

module.exports = app;
