const express = require("express");
const bodyParser = require('body-parser');
const mysql = require("mysql2");
const app = express();
const bcrypt = require("bcrypt");

app.use(express.json());


//login
app.post("/login", (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    const mockUsername = "admin";
    const mockPassword = "admin";

    if (username === mockUsername && password === mockPassword) {
        res.json({
        success: true,
        message: "Login successful",
        token: "encrypted token goes here",
        });  
    } else {
        res.json({
        success: false,
        message: "Login failed",
        });    
    }

})
// เชื่อมต่อฐานข้อมูล
const db = mysql.createConnection({
    host: "localhost",           // หรือ host ของมหาลัย
    user: "s67160239",           // username ของ MySQL
    password: "uRyxPg2f",   // password ของ MySQL
    database: "s67160239"      // ชื่อฐานข้อมูลที่มีสิทธิ์ใช้
});

db.connect(err => {
    if (err) {
        console.error("เชื่อมต่อฐานข้อมูลไม่สำเร็จ:", err); // แสดง object ทั้งหมด
        return;
    }
    console.log("เชื่อมต่อฐานข้อมูลสำเร็จ!");
});

// Register
app.post("/register", async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.json({ success: false, message: "กรุณากรอก username และ password" });
    }

    // ตรวจสอบว่าผู้ใช้มีอยู่แล้วหรือไม่
    db.query("SELECT * FROM users WHERE username = ?", [username], async (err, results) => {
        if (err) {
            return res.json({ success: false, message: "Database error" });
        }

        if (results.length > 0) {
            return res.json({ success: false, message: "Username นี้มีคนใช้แล้ว" });
        }

        // Hash password
        const hash = await bcrypt.hash(password, 10);

        // เพิ่มผู้ใช้ใหม่
        db.query("INSERT INTO users (username, password_hash) VALUES (?, ?)", [username, hash], (err, result) => {
            if (err) {
                return res.json({ success: false, message: "ไม่สามารถสร้างผู้ใช้ได้" });
            }

            res.json({ success: true, message: "สมัครสมาชิกเรียบร้อย!" });
        });
    });
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
