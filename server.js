const http = require('http');

// กำหนดพอร์ต (Port) ให้รองรับระบบ Cloud
const port = process.env.PORT || 3000;

// สร้างตัวเซิร์ฟเวอร์
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  // ข้อความที่จะแสดงบนหน้าเว็บ (เปลี่ยนข้อความในเครื่องหมาย '' ได้ตามต้องการ)
  res.end('<h1>ยินดีต้อนรับสู่เว็บเซิร์ฟเวอร์ของฉันบนระบบ Cloud ด้วย Railway!</h1>');
});

// สั่งให้เซิร์ฟเวอร์ทำงาน
server.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
