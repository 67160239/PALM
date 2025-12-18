const mysql = require("mysql2/promise");

// สร้าง Pool
const pool = mysql.createPool({
  host: "localhost",     // เปลี่ยนเป็น host ของคุณ
  user: "root",          // ชื่อผู้ใช้
  password: "",          // รหัสผ่าน
  database: "palm_oil",  // ชื่อฐานข้อมูล
  waitForConnections: true,
  connectionLimit: 10,   // จำนวน connection สูงสุดใน pool
  queueLimit: 0
});

module.exports = pool;
