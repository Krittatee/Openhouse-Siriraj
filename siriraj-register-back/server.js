const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); // 👈 สำคัญมาก: บังคับให้ Server อ่าน JSON body ที่ส่งมาจาก React ได้

// เชื่อมต่อฐานข้อมูล XAMPP ด้วย Pool เพื่อป้องกันปัญหา Connection Lost (PROTOCOL_CONNECTION_LOST)
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'siriraj_openhouse',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// ตรวจสอบความถูกต้องของการเชื่อมต่อ
db.getConnection((err, connection) => {
    if (err) {
        console.error('MySQL Connection Error:', err);
    } else {
        console.log('เชื่อมต่อ MySQL สำเร็จเเล้วบน XAMPP (ใช้ Connection Pool)');
        connection.release();
    }
});

// 🔹 Route 1: สำหรับรับข้อมูล "นักศึกษา" ลงตาราง registrations
app.post('/api/register', (req, res) => {
    const data = req.body;

    // ตรวจสอบก่อนว่ามีเบอร์โทรศัพท์นี้ลงทะเบียนไปแล้วหรือยัง
    const checkQuery = 'SELECT id FROM registrations WHERE phone = ? LIMIT 1';
    db.query(checkQuery, [data.phone], (checkErr, checkResults) => {
        if (checkErr) {
            console.error(checkErr);
            return res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาดในการตรวจสอบข้อมูล' });
        }
        if (checkResults.length > 0) {
            return res.status(400).json({ success: false, message: 'เบอร์โทรศัพท์นี้ถูกใช้งานไปแล้ว' });
        }

        // หากยังไม่มีการใช้เบอร์โทรศัพท์นี้ ให้บันทึกข้อมูล
        const query = `INSERT INTO registrations 
        (phone, title, fullname_th, fullname_en, education_level, other_education, school_name, province, program_interest, attended_before, source_channel, other_source) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

        const values = [
            data.phone, data.title, data.fullname_th, data.fullname_en,
            data.education_level, data.other_education, data.school_name,
            data.province, data.program_interest, data.attended_before,
            data.source_channel, data.other_source
        ];

        db.query(query, values, (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ success: false, message: 'บันทึกข้อมูลนักศึกษาล้มเหลว' });
            }
            res.status(200).json({ success: true, message: 'ลงทะเบียนนักศึกษาสำเร็จเเล้ว!' });
        });
    });
});

// 🔹 Route 2: สำหรับรับข้อมูล "ผู้ปกครอง" ลงตาราง parent_registrations
app.post('/api/register-parent', (req, res) => {
    const data = req.body;

    // ตรวจสอบก่อนว่ามีอีเมลนี้ลงทะเบียนไปแล้วหรือยัง
    const checkQuery = 'SELECT id FROM parent_registrations WHERE email = ? LIMIT 1';
    db.query(checkQuery, [data.email], (checkErr, checkResults) => {
        if (checkErr) {
            console.error(checkErr);
            return res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาดในการตรวจสอบข้อมูล' });
        }
        if (checkResults.length > 0) {
            return res.status(400).json({ success: false, message: 'อีเมลนี้ถูกใช้งานไปแล้ว' });
        }

        // หากยังไม่มีการใช้อีเมลนี้ ให้บันทึกข้อมูล
        const query = `INSERT INTO parent_registrations 
        (email, title, firstname, lastname, province, attended_before, source_channel, other_source) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

        const values = [
            data.email, data.title, data.firstname, data.lastname,
            data.province, data.attended_before, data.source_channel, data.other_source
        ];

        db.query(query, values, (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ success: false, message: 'บันทึกข้อมูลผู้ปกครองล้มเหลว' });
            }
            res.status(200).json({ success: true, message: 'ลงทะเบียนผู้ปกครองสำเร็จเเล้ว!' });
        });
    });
});

// 🔹 Route 3: สำหรับล็อกอิน "นักเรียน" ด้วยเบอร์โทรศัพท์
app.post('/api/login/student', (req, res) => {
    const { phone } = req.body;
    if (!phone) {
        return res.status(400).json({ success: false, message: 'กรุณากรอกเบอร์โทรศัพท์' });
    }

    const query = 'SELECT * FROM registrations WHERE phone = ? LIMIT 1';
    db.query(query, [phone], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ' });
        }
        if (results.length === 0) {
            return res.status(404).json({ success: false, message: 'ไม่พบเบอร์โทรศัพท์นี้ในระบบลงทะเบียน' });
        }
        res.status(200).json({ success: true, message: 'เข้าสู่ระบบสำเร็จ!', user: results[0] });
    });
});

// 🔹 Route 4: สำหรับล็อกอิน "ผู้ปกครอง" ด้วยอีเมล
app.post('/api/login/parent', (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ success: false, message: 'กรุณากรอกอีเมล' });
    }

    const query = 'SELECT * FROM parent_registrations WHERE email = ? LIMIT 1';
    db.query(query, [email], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ' });
        }
        if (results.length === 0) {
            return res.status(404).json({ success: false, message: 'ไม่พบอีเมลนี้ในระบบลงทะเบียน' });
        }
        res.status(200).json({ success: true, message: 'เข้าสู่ระบบสำเร็จ!', user: results[0] });
    });
});

app.listen(5000, () => {
    console.log('Backend Server กำลังทำงานที่ Port 5000');
});