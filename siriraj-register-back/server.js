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

// 🔹 Route 2: สำหรับรับข้อมูล "ผู้ปกครอง" ลงตาราง parent_registrations
app.post('/api/register-parent', (req, res) => {
    const data = req.body;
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

app.listen(5000, () => {
    console.log('Backend Server กำลังทำงานที่ Port 5000');
});