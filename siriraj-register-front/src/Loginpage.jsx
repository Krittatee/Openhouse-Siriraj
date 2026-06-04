import React, { useState } from 'react';
import axios from 'axios';

function LoginPage({ onGoBack }) {
    // State สำหรับเก็บประเภทผู้ใช้งาน (null = ยังไม่เลือก, 'student' = นักเรียน, 'parent' = ผู้ปกครอง)
    const [role, setRole] = useState(null);

    // State สำหรับเก็บข้อมูล input
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');

    // State สำหรับเก็บข้อความแจ้งเตือนข้อผิดพลาด
    const [error, setError] = useState('');

    // State สำหรับเก็บข้อมูลผู้ใช้งานหลังล็อคอินสำเร็จ
    const [user, setUser] = useState(null);

    // ฟังก์ชันสำหรับส่งข้อมูลเข้าสู่ระบบ
    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        if (role === 'student') {
            if (!phone.trim()) {
                setError('กรุณากรอกเบอร์โทรศัพท์');
                return;
            }
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phone)) {
                setError('เบอร์โทรศัพท์ต้องเป็นตัวเลข 10 หลัก');
                return;
            }

            try {
                const response = await axios.post('http://localhost:5000/api/login/student', { phone });
                if (response.data.success) {
                    setUser(response.data.user);
                }
            } catch (err) {
                console.error(err);
                setError(err.response?.data?.message || 'ไม่สามารถติดต่อเซิร์ฟเวอร์หลังบ้านได้ หรือไม่มีข้อมูลในระบบ');
            }
        } else if (role === 'parent') {
            if (!email.trim()) {
                setError('กรุณากรอกอีเมล');
                return;
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                setError('รูปแบบอีเมลไม่ถูกต้อง');
                return;
            }

            try {
                const response = await axios.post('http://localhost:5000/api/login/parent', { email });
                if (response.data.success) {
                    setUser(response.data.user);
                }
            } catch (err) {
                console.error(err);
                setError(err.response?.data?.message || 'ไม่สามารถติดต่อเซิร์ฟเวอร์หลังบ้านได้ หรือไม่มีข้อมูลในระบบ');
            }
        }
    };

    // ฟังก์ชันสำหรับออกจากระบบ (ย้อนสถานะ)
    const handleLogout = () => {
        setUser(null);
        setRole(null);
        setPhone('');
        setEmail('');
        setError('');
    };

    // 🔹 ส่วนที่ 1: หน้าเลือกประเภทเข้าสู่ระบบ (นักเรียน หรือ ผู้ปกครอง)
    if (!role) {
        return (
            
            <div className="text-center max-w-[480px] mx-auto my-[60px] px-5">
                <h2 className="text-3xl font-semibold mb-10 text-[var(--text-h)]">เข้าสู่ระบบ</h2>
                <div className="flex flex-col gap-5">
                    <button type="button" className="bg-[#5B2E8F] hover:bg-[#4F2C77] text-white border-none py-4 px-8 text-lg font-semibold rounded-xl cursor-pointer shadow-[0_4px_12px_rgba(10,55,151,0.2)] transition-all hover:translate-y-[-2px] hover:shadow-[0_6px_16px_rgba(10,55,151,0.3)]" onClick={() => { setRole('student'); setStudentErrors({}); }}>นักเรียน</button>
                    <button type="button" className="bg-[#C5C22B] hover:bg-[#AFAD28] text-white border-none py-4 px-8 text-lg font-semibold rounded-xl cursor-pointer shadow-[0_4px_12px_rgba(10,55,151,0.2)] transition-all hover:translate-y-[-2px] hover:shadow-[0_6px_16px_rgba(10,55,151,0.3)]" onClick={() => { setRole('parent'); setParentErrors({}); }}>ผู้ปกครอง</button>
                </div>
                <button
                    type="button"
                    className="mt-10 text-gray-500 hover:text-gray-700 underline cursor-pointer border-none bg-transparent"
                    onClick={onGoBack}
                >
                    กลับสู่หน้าหลัก
                </button>
            </div>
            
        );
    }

    // 🔹 ส่วนที่ 3: หน้าแสดง QR Code ร่วมกิจกรรม (เมื่อเข้าสู่ระบบสำเร็จ)
    if (user) {
        const isStudent = role === 'student';
        const displayName = isStudent ? user.fullname_th : `${user.firstname} ${user.lastname}`;
        const qrData = isStudent ? `student:${user.phone}` : `parent:${user.email}`;

        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-[#3b6fc4] w-full p-6 text-black select-none">
                <div className="w-full max-w-[420px] bg-white rounded-[32px] p-8 shadow-xl flex flex-col items-center min-h-[500px]">

                    <h2 className="text-xl font-bold text-[#0A3797] text-center mb-1">QR CODE ร่วมกิจกรรม</h2>
                    <p className="text-xs text-gray-500 text-center mb-6">สำหรับผู้ลงทะเบียนล่วงหน้า</p>

                    <div className="w-full border-t border-dashed border-gray-300 my-2"></div>

                    {/* แสดงข้อมูลผู้เข้างาน */}
                    <div className="text-center my-4">
                        <p className="text-sm text-gray-500 mb-1">ชื่อ นามสกุล</p>
                        <p className="text-2xl font-bold text-gray-800">{displayName}</p>
                        <p className="text-xs text-gray-400 mt-1">ประเภท: {isStudent ? 'นักเรียน' : 'ผู้ปกครอง'}</p>
                    </div>

                    {/* QR Code generator */}
                    <div className="my-6 p-4 bg-gray-50 rounded-2xl shadow-inner border border-gray-100">
                        <img
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(qrData)}`}
                            alt="User QR Code"
                            className="w-[180px] h-[180px]"
                        />
                    </div>

                    <p className="text-xs text-gray-500 text-center px-4 mb-8 leading-relaxed">
                        แสดง QR CODE เพื่อ SCAN เข้าร่วมกิจกรรม เมื่อ SCAN ครบ สามารถแลกรับเกียรติบัตรหลังจบงาน
                    </p>

                    {/* ปุ่มออกจากระบบ */}
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full max-w-[280px] bg-[#E942A6] hover:bg-[#d83597] text-white text-lg font-semibold py-3 px-6 rounded-full transition-all duration-200 shadow-md cursor-pointer border-none outline-none transform hover:scale-[1.03] active:scale-[0.98]"
                    >
                        ออกจากระบบ
                    </button>
                </div>
            </div>
        );
    }

    // 🔹 ส่วนที่ 2: หน้ากรอกข้อมูลล็อกอิน (เบอร์โทร หรือ อีเมล) ตามบทบาทที่เลือก
    const isStudent = role === 'student';
    
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-[#3b6fc4] w-full p-6 select-none">
            <h2 className="text-4xl font-bold text-white mb-6"> Login Account </h2>
            <form onSubmit={handleLogin} className="w-full max-w-[420px] flex flex-col items-center gap-6">

                {/* ฟิลด์กรอกข้อมูล */}
                <div className="w-full bg-[#E1E7F5] rounded-3xl p-8 shadow-md flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <label className="text-lg font-medium text-gray-800 shrink-0">
                            {isStudent ? 'เบอร์โทรศัพท์ :' : 'อีเมล :'}
                        </label>
                        <input
                            type={isStudent ? 'text' : 'email'}
                            value={isStudent ? phone : email}
                            onChange={(e) => isStudent ? setPhone(e.target.value) : setEmail(e.target.value)}
                            placeholder={isStudent ? 'กรอกเบอร์โทรศัพท์ 10 หลัก' : 'กรอกอีเมลของคุณ'}
                            className="flex-1 min-w-[150px] px-4 py-2 border border-gray-300 rounded-lg bg-white text-black outline-none shadow-sm focus:border-blue-500"
                        />
                    </div>
                    {error && (
                        <div className="text-sm font-medium text-left" style={{ color: 'red' }}>
                            *{error}
                        </div>
                    )}
                </div>

                {/* ปุ่มเข้าสู่ระบบ */}
                <button
                    type="submit"
                    className="w-full max-w-[280px] bg-[#0087D2] hover:bg-[#0076b9] text-white text-xl font-medium py-3.5 px-6 rounded-full transition-all duration-200 shadow-md cursor-pointer border-none outline-none transform hover:scale-[1.03] active:scale-[0.98]"
                >
                    เข้าสู่ระบบ
                </button>

                {/* ปุ่มย้อนกลับไปหน้าเลือกประเภท */}
                <button
                    type="button"
                    onClick={() => { setRole(null); setError(''); }}
                    className="w-full max-w-[280px] bg-[#E942A6] hover:bg-[#d83597] text-white text-xl font-medium py-3.5 px-6 rounded-full transition-all duration-200 shadow-md cursor-pointer border-none outline-none transform hover:scale-[1.03] active:scale-[0.98]"
                >
                    ย้อนกลับ
                </button>

            </form>
        </div>
    );
}

export default LoginPage;
