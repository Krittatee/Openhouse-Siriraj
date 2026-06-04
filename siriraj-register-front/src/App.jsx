import React, { useState } from 'react';
import axios from 'axios';
import { provinces } from './provinces';
import SuccessPage from './success';
import Homepage from './Homepage';
import LoginPage from './Loginpage';

function App() {
  // 0. State สำหรับกำหนด View หน้าเว็บ ('homepage' = หน้าหลัก, 'register' = ลงทะเบียน, 'details' = รายละเอียดงาน)
  const [view, setView] = useState('homepage');

  // 1. State สำหรับกำหนด Role ในการลงทะเบียน (null = เลือกประเภท, 'student' = นักเรียน, 'parent' = ผู้ปกครอง)
  const [role, setRole] = useState(null);


  // 2. State สำหรับเก็บข้อมูลในฟอร์มของนักเรียน
  const [studentFormData, setStudentFormData] = useState({
    phone: '',
    title: '',
    fullname_th: '',
    fullname_en: '',
    education_level: '',
    other_education: '',
    school_name: '',
    province: '',
    program_interest: '',
    attended_before: '',
    source_channel: '',
    other_source: ''
  });

  // 3. State สำหรับเก็บข้อมูลในฟอร์มของผู้ปกครอง
  const [parentFormData, setParentFormData] = useState({
    email: '',
    title: '',
    firstname: '',
    lastname: '',
    province: '',
    attended_before: '',
    source_channel: '',
    other_source: ''
  });

  // 4. State สำหรับเก็บ Error Messages ของการ Validate
  const [studentErrors, setStudentErrors] = useState({});
  const [parentErrors, setParentErrors] = useState({});

  // ฟังก์ชันอัปเดตค่าฟอร์มของนักเรียน
  const handleStudentChange = (e) => {
    const { name, value } = e.target;
    setStudentFormData({ ...studentFormData, [name]: value });
  };

  // ฟังก์ชันอัปเดตค่าฟอร์มของผู้ปกครอง
  const handleParentChange = (e) => {
    const { name, value } = e.target;
    setParentFormData({ ...parentFormData, [name]: value });
  };

  // 5. ฟังก์ชันสำหรับทำ Input Validation ของนักเรียน
  const validateStudentForm = () => {
    let tempErrors = {};

    const phoneRegex = /^[0-9]{10}$/;
    if (!studentFormData.phone) {
      tempErrors.phone = "กรุณากรอกเบอร์โทรศัพท์";
    } else if (!phoneRegex.test(studentFormData.phone)) {
      tempErrors.phone = "เบอร์โทรศัพท์ต้องเป็นตัวเลข 10 หลัก";
    }

    if (!studentFormData.title) tempErrors.title = "กรุณาเลือกคำนำหน้า";
    if (!studentFormData.fullname_th.trim()) tempErrors.fullname_th = "กรุณากรอกชื่อ-นามสกุลไทย";
    if (!studentFormData.fullname_en.trim()) tempErrors.fullname_en = "กรุณากรอกชื่อ-นามสกุลอังกฤษ";
    if (!studentFormData.education_level) tempErrors.education_level = "กรุณาเลือกระดับชั้น";

    if (studentFormData.education_level === 'อื่นๆ' && !studentFormData.other_education.trim()) {
      tempErrors.other_education = "กรุณาระบุระดับชั้นอื่นๆ";
    }

    if (!studentFormData.school_name.trim()) tempErrors.school_name = "กรุณากรอกชื่อโรงเรียน";
    if (!studentFormData.province.trim()) tempErrors.province = "กรุณากรอกจังหวัด";
    if (!studentFormData.program_interest) tempErrors.program_interest = "กรุณาเลือกหลักสูตรที่สนใจ";
    if (!studentFormData.attended_before) tempErrors.attended_before = "กรุณาเลือกประวัติการเข้าชมงาน";
    if (!studentFormData.source_channel) tempErrors.source_channel = "กรุณาเลือกช่องทางที่ได้รับข่าวสาร";

    setStudentErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // 6. ฟังก์ชันสำหรับทำ Input Validation ของผู้ปกครอง
  const validateParentForm = () => {
    let tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!parentFormData.email.trim()) {
      tempErrors.email = "กรุณากรอกอีเมล";
    } else if (!emailRegex.test(parentFormData.email)) {
      tempErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }

    if (!parentFormData.title) tempErrors.title = "กรุณาเลือกคำนำหน้า";
    if (!parentFormData.firstname.trim()) tempErrors.firstname = "กรุณากรอกชื่อจริง";
    if (!parentFormData.lastname.trim()) tempErrors.lastname = "กรุณากรอกนามสกุล";
    if (!parentFormData.province.trim()) tempErrors.province = "กรุณากรอกจังหวัด";
    if (!parentFormData.attended_before) tempErrors.attended_before = "กรุณาเลือกประวัติการเข้าชมงาน";
    if (!parentFormData.source_channel) tempErrors.source_channel = "กรุณาเลือกช่องทางที่ได้รับข่าวสาร";

    setParentErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // 7. ฟังก์ชัน Handle Submit สำหรับนักเรียน
  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    if (validateStudentForm()) {
      try {
        const response = await axios.post('http://localhost:5000/api/register', studentFormData);
        if (response.data.success) {
          alert(response.data.message);
          // เคลียร์ฟอร์มและย้อนกลับไปหน้าแรก
          setStudentFormData({
            phone: '',
            title: '',
            fullname_th: '',
            fullname_en: '',
            education_level: '',
            other_education: '',
            school_name: '',
            province: '',
            program_interest: '',
            attended_before: '',
            source_channel: '',
            other_source: ''
          });
          setStudentErrors({});
          setRole('success');
        }
      } catch (error) {
        console.error(error);
        const errMsg = error.response?.data?.message || "ไม่สามารถติดต่อเซิร์ฟเวอร์หลังบ้านได้ หรือเกิดข้อผิดพลาดในการเชื่อมต่อ";
        alert(errMsg);
      }
    }
  };

  // 8. ฟังก์ชัน Handle Submit สำหรับผู้ปกครอง
  const handleParentSubmit = async (e) => {
    e.preventDefault();
    if (validateParentForm()) {
      try {
        const response = await axios.post('http://localhost:5000/api/register-parent', parentFormData);
        if (response.data.success) {
          alert(response.data.message);
          // เคลียร์ฟอร์มและย้อนกลับไปหน้าแรก
          setParentFormData({
            email: '',
            title: '',
            firstname: '',
            lastname: '',
            province: '',
            attended_before: '',
            source_channel: '',
            other_source: ''
          });
          setParentErrors({});
          setRole('success');
        }
      } catch (error) {
        console.error(error);
        const errMsg = error.response?.data?.message || "ไม่สามารถติดต่อเซิร์ฟเวอร์หลังบ้านได้ หรือเกิดข้อผิดพลาดในการเชื่อมต่อ";
        alert(errMsg);
      }
    }
  };

  return (
    <div className="w-full min-h-screen box-border">

      {/* 🔹 หน้าแรกสุด: Homepage */}
      {view === 'homepage' && (
        <Homepage
          onGoToLogin={() => setView('login')}
          onGoToRegister={() => setView('register')}
          onGoToDetails={() => setView('details')}
        />
      )}

      {/* 🔹 หน้าเข้าสู่ระบบ */}
      {view === 'login' && (
        <LoginPage onGoBack={() => setView('homepage')} />
      )}

      {/* 🔹 หน้าแสดงรายละเอียดกิจกรรม */}
      {view === 'details' && (
        <div className="flex flex-col items-center justify-center min-h-screen bg-[#3b6fc4] w-full p-6 text-black select-none">
          <div className="w-full max-w-[420px] bg-white rounded-[32px] p-8 shadow-xl flex flex-col min-h-[400px]">
            <h2 className="text-2xl font-bold text-[#0A3797] mb-6 text-center">รายละเอียดภายในงาน</h2>
            <div className="text-base text-gray-700 leading-relaxed mb-8 flex-grow">
              <p className="font-semibold mb-2 text-lg text-gray-900 text-center">SIRIRAJ OPEN HOUSE 2025</p>
              <p className="mb-4 text-center text-gray-500 text-sm">เปิดบ้านคณะแพทยศาสตร์ศิริราชพยาบาล</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>แนะนำหลักสูตรการเรียนการสอนของคณะ</li>
                <li>เยี่ยมชมและสัมผัสบรรยากาศจริงในห้องกิ๊ฟ (Gross Lab)</li>
                <li>กิจกรรมเสวนาแนะแนวการเตรียมตัวสอบเข้าจากรุ่นพี่</li>
                <li>สะสมแสตมป์จากบูธกิจกรรมเพื่อรับเกียรติบัตรอิเล็กทรอนิกส์</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => setView('homepage')}
              className="w-full bg-[#0A3797] hover:bg-[#082d7c] text-white py-3.5 px-6 rounded-full font-semibold transition-all duration-200 cursor-pointer border-none outline-none"
            >
              กลับสู่หน้าหลัก
            </button>
          </div>
        </div>
      )}

      {/* 🔹 ส่วนการลงทะเบียน */}
      {view === 'register' && (
        <div className="max-w-[600px] mx-auto p-[10px] pb-48 box-border">
          {/* หน้าแรก: เลือกประเภทการลงทะเบียน */}
          {role === null && (
            <div className="text-center max-w-[480px] mx-auto my-[60px] px-5">
              <h2 className="text-3xl font-semibold mb-10 text-[var(--text-h)]">ลงทะเบียนเข้าร่วมงาน</h2>
              <div className="flex flex-col gap-5">
                <button type="button" className="bg-[#0A3797] hover:bg-[#082d7c] text-white border-none py-4 px-8 text-lg font-semibold rounded-xl cursor-pointer shadow-[0_4px_12px_rgba(10,55,151,0.2)] transition-all hover:translate-y-[-2px] hover:shadow-[0_6px_16px_rgba(10,55,151,0.3)]" onClick={() => { setRole('student'); setStudentErrors({}); }}>นักเรียน</button>
                <button type="button" className="bg-[#52B742] hover:bg-[#509E44] text-white border-none py-4 px-8 text-lg font-semibold rounded-xl cursor-pointer shadow-[0_4px_12px_rgba(10,55,151,0.2)] transition-all hover:translate-y-[-2px] hover:shadow-[0_6px_16px_rgba(10,55,151,0.3)]" onClick={() => { setRole('parent'); setParentErrors({}); }}>ผู้ปกครอง</button>
              </div>
              <button
                type="button"
                className="mt-10 text-gray-500 hover:text-gray-700 underline cursor-pointer border-none bg-transparent"
                onClick={() => setView('homepage')}
              >
                กลับสู่หน้าหลัก
              </button>
            </div>
          )}

          {/* หน้าลงทะเบียนเสร็จสิ้น */}
          {role === 'success' && (
            <SuccessPage onGoBack={() => { setRole(null); setView('homepage'); }} />
          )}

      {/* 🔹 ฟอร์มสำหรับนักเรียน */}
      {role === 'student' && (
        <div>
          <button type="button" className="bg-transparent border border-[var(--border)] text-[var(--text)] py-2 px-[18px] rounded-lg cursor-pointer font-medium text-[15px] transition-all hover:bg-[var(--code-bg)] hover:text-[var(--text-h)] hover:border-[var(--text)] mb-5" onClick={() => { setRole(null); setStudentErrors({}); }}>ย้อนกลับ</button>
          <h2 className="text-center text-3xl font-semibold mb-8 text-[var(--text-h)]">ลงทะเบียนสำหรับนักเรียน</h2>
          <form className="flex flex-col" onSubmit={handleStudentSubmit}>
            {/* เบอร์โทรศัพท์ */}
            <div className="flex items-center mb-6 gap-4 flex-wrap">
              <label className="w-[160px] font-medium text-[var(--text-h)] text-[16.5px] text-left">เบอร์โทรศัพท์ :</label>
              <div className="flex-1 min-w-[250px] flex flex-col">
                <input type="text" name="phone" className="w-full px-[18px] py-3 text-base border border-[#d1d5db] rounded-[10px] bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none box-border transition-all focus:border-[#0A3797] focus:shadow-[0_4px_12px_rgba(10,55,151,0.2)]" value={studentFormData.phone} onChange={handleStudentChange} />
                {studentErrors.phone && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{studentErrors.phone}</div>}
              </div>
            </div>

            {/* คำนำหน้า */}
            <div className="flex items-center mb-6 gap-4 flex-wrap">
              <label className="w-[160px] font-medium text-[var(--text-h)] text-[16.5px] text-left">คำนำหน้า :</label>
              <div className="flex flex-wrap gap-x-6 gap-y-4 items-center">
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="title" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="นาย" checked={studentFormData.title === 'นาย'} onChange={handleStudentChange} /> นาย
                </label>
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="title" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="นางสาว" checked={studentFormData.title === 'นางสาว'} onChange={handleStudentChange} /> นางสาว
                </label>
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="title" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="ด.ช." checked={studentFormData.title === 'ด.ช.'} onChange={handleStudentChange} /> ด.ช.
                </label>
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="title" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="ด.ญ." checked={studentFormData.title === 'ด.ญ.'} onChange={handleStudentChange} /> ด.ญ.
                </label>
                {studentErrors.title && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{studentErrors.title}</div>}
              </div>
            </div>

            {/* ชื่อ-นามสกุลไทย */}
            <div className="flex items-center mb-6 gap-4 flex-wrap">
              <label className="w-[160px] font-medium text-[var(--text-h)] text-[16.5px] text-left">ชื่อ-นามสกุลไทย :</label>
              <div className="flex-1 min-w-[250px] flex flex-col">
                <input type="text" name="fullname_th" className="w-full px-[18px] py-3 text-base border border-[#d1d5db] rounded-[10px] bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none box-border transition-all focus:border-[#0A3797] focus:shadow-[0_4px_12px_rgba(10,55,151,0.2)]" value={studentFormData.fullname_th} onChange={handleStudentChange} />
                {studentErrors.fullname_th && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{studentErrors.fullname_th}</div>}
              </div>
            </div>

            {/* ชื่อ-นามสกุลอังกฤษ */}
            <div className="flex items-center mb-6 gap-4 flex-wrap">
              <label className="w-[160px] font-medium text-[var(--text-h)] text-[16.5px] text-left">ชื่อ-นามสกุลอังกฤษ :</label>
              <div className="flex-1 min-w-[250px] flex flex-col">
                <input type="text" name="fullname_en" className="w-full px-[18px] py-3 text-base border border-[#d1d5db] rounded-[10px] bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none box-border transition-all focus:border-[#0A3797] focus:shadow-[0_4px_12px_rgba(10,55,151,0.2)]" value={studentFormData.fullname_en} onChange={handleStudentChange} />
                {studentErrors.fullname_en && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{studentErrors.fullname_en}</div>}
              </div>
            </div>

            {/* ระดับชั้น */}
            <div className="flex items-start mb-6 gap-4 flex-wrap">
              <label className="w-[160px] font-medium text-[var(--text-h)] text-[16.5px] text-left">ระดับชั้น :</label>
              <div className="flex flex-col gap-3 flex-1">
                <div className="flex flex-wrap gap-x-6 gap-y-4 items-center">
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="education_level" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="ม.ต้น" checked={studentFormData.education_level === 'ม.ต้น'} onChange={handleStudentChange} /> ม.ต้น
                  </label>
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="education_level" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="ม.4" checked={studentFormData.education_level === 'ม.4'} onChange={handleStudentChange} /> ม.4
                  </label>
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="education_level" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="ม.5" checked={studentFormData.education_level === 'ม.5'} onChange={handleStudentChange} /> ม.5
                  </label>
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="education_level" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="ม.6" checked={studentFormData.education_level === 'ม.6'} onChange={handleStudentChange} /> ม.6
                  </label>
                </div>
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="education_level" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="อื่นๆ" checked={studentFormData.education_level === 'อื่นๆ'} onChange={handleStudentChange} /> อื่นๆ
                  </label>
                  <input type="text" name="other_education" className="flex-1 px-4 py-2.5 text-base border border-[#d1d5db] rounded-[10px] bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none box-border transition-all focus:border-[#0A3797]" value={studentFormData.other_education} onChange={handleStudentChange} placeholder="ระบุระดับชั้น" />
                </div>
                {studentErrors.education_level && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{studentErrors.education_level}</div>}
                {studentErrors.other_education && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{studentErrors.other_education}</div>}
              </div>
            </div>

            {/* โรงเรียน */}
            <div className="flex items-center mb-6 gap-4 flex-wrap">
              <label className="w-[160px] font-medium text-[var(--text-h)] text-[16.5px] text-left">โรงเรียน :</label>
              <div className="flex-1 min-w-[250px] flex flex-col">
                <input type="text" name="school_name" className="w-full px-[18px] py-3 text-base border border-[#d1d5db] rounded-[10px] bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none box-border transition-all focus:border-[#0A3797] focus:shadow-[0_4px_12px_rgba(10,55,151,0.2)]" value={studentFormData.school_name} onChange={handleStudentChange} />
                {studentErrors.school_name && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{studentErrors.school_name}</div>}
              </div>
            </div>

            {/* จังหวัด */}
            <div className="flex items-center mb-6 gap-4 flex-wrap">
              <label className="w-[160px] font-medium text-[var(--text-h)] text-[16.5px] text-left">จังหวัด :</label>
              <div className="flex-1 min-w-[250px] flex flex-col">
                <select name="province" className="w-full px-[18px] py-3 text-base border border-[#d1d5db] rounded-[10px] bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none box-border transition-all focus:border-[#0A3797] focus:shadow-[0_4px_12px_rgba(10,55,151,0.2)]" value={studentFormData.province} onChange={handleStudentChange}>
                  <option value="">-- กรุณาเลือกจังหวัด --</option>
                  {provinces.map((province, index) => (
                    <option key={index} value={province}>
                      {province}
                    </option>
                  ))}
                </select>
                {studentErrors.province && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{studentErrors.province}</div>}
              </div>
            </div>

            {/* หลักสูตรที่สนใจ */}
            <div className="flex flex-col mb-7">
              <label className="font-semibold text-[16.5px] text-[var(--text-h)] mb-4 text-left">ท่านสนใจเข้าศึกษาในหลักสูตรใด :</label>
              <div className="flex flex-col gap-3.5">
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="program_interest" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="แพทยศาสตรบัณฑิต" checked={studentFormData.program_interest === 'แพทยศาสตรบัณฑิต'} onChange={handleStudentChange} /> แพทยศาสตรบัณฑิต
                </label>
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="program_interest" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="แพทย์แผนไทยประยุกต์บัณฑิต" checked={studentFormData.program_interest === 'แพทย์แผนไทยประยุกต์บัณฑิต'} onChange={handleStudentChange} /> แพทย์แผนไทยประยุกต์บัณฑิต
                </label>
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="program_interest" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="วิทยาศาสตรบัณฑิต สาขากายอุปกรณ์" checked={studentFormData.program_interest === 'วิทยาศาสตรบัณฑิต สาขากายอุปกรณ์'} onChange={handleStudentChange} /> วิทยาศาสตรบัณฑิต สาขากายอุปกรณ์
                </label>
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="program_interest" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="เทคโนโลยีบัณฑิต สาขาวิชาเทคโนโลยีการศึกษาแพทยศาสตร์" checked={studentFormData.program_interest === 'เทคโนโลยีบัณฑิต สาขาวิชาเทคโนโลยีการศึกษาแพทยศาสตร์'} onChange={handleStudentChange} /> เทคโนโลยีบัณฑิต สาขาวิชาเทคโนโลยีการศึกษาแพทยศาสตร์
                </label>
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="program_interest" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="ประกาศนียบัตรผู้ช่วยพยาบาล" checked={studentFormData.program_interest === 'ประกาศนียบัตรผู้ช่วยพยาบาล'} onChange={handleStudentChange} /> ประกาศนียบัตรผู้ช่วยพยาบาล
                </label>
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="program_interest" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="ไม่แน่ใจ" checked={studentFormData.program_interest === 'ไม่แน่ใจ'} onChange={handleStudentChange} /> ไม่แน่ใจ
                </label>
                {studentErrors.program_interest && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{studentErrors.program_interest}</div>}
              </div>
            </div>

            {/* เคยมางานหรือไม่ */}
            <div className="flex flex-col mb-7">
              <label className="font-semibold text-[16.5px] text-[var(--text-h)] mb-4 text-left">ท่านเคยมางาน SIRIRAJ OPEN HOUSE หรือไม่ :</label>
              <div className="flex flex-wrap gap-x-6 gap-y-4 items-center">
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="attended_before" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="เคย" checked={studentFormData.attended_before === 'เคย'} onChange={handleStudentChange} /> เคย
                </label>
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="attended_before" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="ไม่เคย" checked={studentFormData.attended_before === 'ไม่เคย'} onChange={handleStudentChange} /> ไม่เคย
                </label>
                {studentErrors.attended_before && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{studentErrors.attended_before}</div>}
              </div>
            </div>

            {/* ช่องทางที่ได้รับข่าวสาร */}
            <div className="flex flex-col mb-7">
              <label className="font-semibold text-[16.5px] text-[var(--text-h)] mb-4 text-left">ท่านได้รับข่าวสารงาน SIRIRAJ OPEN HOUSE จากที่ใด :</label>
              <div className="flex flex-col gap-3 flex-1">
                <div className="flex flex-wrap gap-x-6 gap-y-4 items-center">
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="source_channel" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="INSTAGRAM" checked={studentFormData.source_channel === 'INSTAGRAM'} onChange={handleStudentChange} /> INSTAGRAM
                  </label>
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="source_channel" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="FACEBOOK" checked={studentFormData.source_channel === 'FACEBOOK'} onChange={handleStudentChange} /> FACEBOOK
                  </label>
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="source_channel" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="WEBSITE" checked={studentFormData.source_channel === 'WEBSITE'} onChange={handleStudentChange} /> WEBSITE
                  </label>
                </div>
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="source_channel" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="อื่นๆ" checked={studentFormData.source_channel === 'อื่นๆ'} onChange={handleStudentChange} /> อื่นๆ
                  </label>
                  <input type="text" name="other_source" className="flex-1 px-4 py-2.5 text-base border border-[#d1d5db] rounded-[10px] bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none box-border transition-all focus:border-[#0A3797]" value={studentFormData.other_source} onChange={handleStudentChange} placeholder="ระบุช่องทางอื่นๆ" />
                </div>
                {studentErrors.source_channel && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{studentErrors.source_channel}</div>}
              </div>
            </div>

            <button type="submit" className="bg-[#0A3797] hover:bg-[#082d7c] text-white border-none py-3.5 px-7 text-[16.5px] font-semibold rounded-[10px] cursor-pointer w-full shadow-[0_4px_12px_rgba(10,55,151,0.2)] transition-all hover:translate-y-[-1px] hover:shadow-[0_6px_16px_rgba(10,55,151,0.3)] mt-5">ลงทะเบียน</button>
          </form>
        </div>
      )}

      {/* 🔹 ฟอร์มสำหรับผู้ปกครอง */}
      {role === 'parent' && (
        <div>
          <button type="button" className="bg-transparent border border-[var(--border)] text-[var(--text)] py-2 px-[18px] rounded-lg cursor-pointer font-medium text-[15px] transition-all hover:bg-[var(--code-bg)] hover:text-[var(--text-h)] hover:border-[var(--text)] mb-5" onClick={() => { setRole(null); setParentErrors({}); }}>ย้อนกลับ</button>
          <h2 className="text-center text-3xl font-semibold mb-8 text-[var(--text-h)]">ลงทะเบียนสำหรับผู้ปกครอง</h2>
          <form className="flex flex-col" onSubmit={handleParentSubmit}>
            {/* อีเมล */}
            <div className="flex items-center mb-6 gap-4 flex-wrap">
              <label className="w-[160px] font-medium text-[var(--text-h)] text-[16.5px] text-left">อีเมล :</label>
              <div className="flex-1 min-w-[250px] flex flex-col">
                <input type="email" name="email" className="w-full px-[18px] py-3 text-base border border-[#d1d5db] rounded-[10px] bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none box-border transition-all focus:border-[#0A3797] focus:shadow-[0_4px_12px_rgba(10,55,151,0.2)]" value={parentFormData.email} onChange={handleParentChange} />
                {parentErrors.email && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{parentErrors.email}</div>}
              </div>
            </div>

            {/* คำนำหน้า */}
            <div className="flex items-center mb-6 gap-4 flex-wrap">
              <label className="w-[160px] font-medium text-[var(--text-h)] text-[16.5px] text-left">คำนำหน้า :</label>
              <div className="flex flex-wrap gap-x-6 gap-y-4 items-center">
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="title" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="นาย" checked={parentFormData.title === 'นาย'} onChange={handleParentChange} /> นาย
                </label>
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="title" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="นาง" checked={parentFormData.title === 'นาง'} onChange={handleParentChange} /> นาง
                </label>
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="title" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="นางสาว" checked={parentFormData.title === 'นางสาว'} onChange={handleParentChange} /> นางสาว
                </label>
                {parentErrors.title && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{parentErrors.title}</div>}
              </div>
            </div>

            {/* ชื่อจริง */}
            <div className="flex items-center mb-6 gap-4 flex-wrap">
              <label className="w-[160px] font-medium text-[var(--text-h)] text-[16.5px] text-left">ชื่อจริง :</label>
              <div className="flex-1 min-w-[250px] flex flex-col">
                <input type="text" name="firstname" className="w-full px-[18px] py-3 text-base border border-[#d1d5db] rounded-[10px] bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none box-border transition-all focus:border-[#0A3797] focus:shadow-[0_4px_12px_rgba(10,55,151,0.2)]" value={parentFormData.firstname} onChange={handleParentChange} />
                {parentErrors.firstname && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{parentErrors.firstname}</div>}
              </div>
            </div>

            {/* นามสกุล */}
            <div className="flex items-center mb-6 gap-4 flex-wrap">
              <label className="w-[160px] font-medium text-[var(--text-h)] text-[16.5px] text-left">นามสกุล :</label>
              <div className="flex-1 min-w-[250px] flex flex-col">
                <input type="text" name="lastname" className="w-full px-[18px] py-3 text-base border border-[#d1d5db] rounded-[10px] bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none box-border transition-all focus:border-[#0A3797] focus:shadow-[0_4px_12px_rgba(10,55,151,0.2)]" value={parentFormData.lastname} onChange={handleParentChange} />
                {parentErrors.lastname && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{parentErrors.lastname}</div>}
              </div>
            </div>

            {/* จังหวัด */}
            <div className="flex items-center mb-6 gap-4 flex-wrap">
              <label className="w-[160px] font-medium text-[var(--text-h)] text-[16.5px] text-left">จังหวัด :</label>
              <div className="flex-1 min-w-[250px] flex flex-col">
                <select name="province" className="w-full px-[18px] py-3 text-base border border-[#d1d5db] rounded-[10px] bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none box-border transition-all focus:border-[#0A3797] focus:shadow-[0_4px_12px_rgba(10,55,151,0.2)]" value={parentFormData.province} onChange={handleParentChange}>
                  <option value="">-- กรุณาเลือกจังหวัด --</option>
                  {provinces.map((province, index) => (
                    <option key={index} value={province}>
                      {province}
                    </option>
                  ))}
                </select>
                {parentErrors.province && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{parentErrors.province}</div>}
              </div>
            </div>

            {/* เคยมางานหรือไม่ */}
            <div className="flex flex-col mb-7">
              <label className="font-semibold text-[16.5px] text-[var(--text-h)] mb-4 text-left">ท่านเคยมางาน SIRIRAJ OPEN HOUSE หรือไม่ :</label>
              <div className="flex flex-wrap gap-x-6 gap-y-4 items-center">
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="attended_before" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="เคย" checked={parentFormData.attended_before === 'เคย'} onChange={handleParentChange} /> เคย
                </label>
                <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                  <input type="radio" name="attended_before" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="ไม่เคย" checked={parentFormData.attended_before === 'ไม่เคย'} onChange={handleParentChange} /> ไม่เคย
                </label>
                {parentErrors.attended_before && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{parentErrors.attended_before}</div>}
              </div>
            </div>

            {/* ช่องทางที่ได้รับข่าวสาร */}
            <div className="flex flex-col mb-7">
              <label className="font-semibold text-[16.5px] text-[var(--text-h)] mb-4 text-left">ท่านได้รับข่าวสารงาน SIRIRAJ OPEN HOUSE จากที่ใด :</label>
              <div className="flex flex-col gap-3 flex-1">
                <div className="flex flex-wrap gap-x-6 gap-y-4 items-center">
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="source_channel" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="INSTAGRAM" checked={parentFormData.source_channel === 'INSTAGRAM'} onChange={handleParentChange} /> INSTAGRAM
                  </label>
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="source_channel" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="FACEBOOK" checked={parentFormData.source_channel === 'FACEBOOK'} onChange={handleParentChange} /> FACEBOOK
                  </label>
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="source_channel" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="WEBSITE" checked={parentFormData.source_channel === 'WEBSITE'} onChange={handleParentChange} /> WEBSITE
                  </label>
                </div>
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center cursor-pointer text-base text-[var(--text-h)] font-medium select-none">
                    <input type="radio" name="source_channel" className="relative w-6 h-6 rounded-full border border-[#d1d5db] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.12)] appearance-none cursor-pointer flex items-center justify-center after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-[#0A3797] after:scale-0 after:transition-transform after:duration-200 checked:after:scale-100 checked:border-[#0A3797] mr-2" value="อื่นๆ" checked={parentFormData.source_channel === 'อื่นๆ'} onChange={handleParentChange} /> อื่นๆ
                  </label>
                  <input type="text" name="other_source" className="flex-1 px-4 py-2.5 text-base border border-[#d1d5db] rounded-[10px] bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] outline-none box-border transition-all focus:border-[#0A3797]" value={parentFormData.other_source} onChange={handleParentChange} placeholder="ระบุช่องทางอื่นๆ" />
                </div>
                {parentErrors.source_channel && <div className="text-red-600 text-sm mt-1.5 font-medium text-left" style={{ color: 'red' }}>{parentErrors.source_channel}</div>}
              </div>
            </div>

            <button type="submit" className="bg-[#0A3797] hover:bg-[#082d7c] text-white border-none py-3.5 px-7 text-[16.5px] font-semibold rounded-[10px] cursor-pointer w-full shadow-[0_4px_12px_rgba(10,55,151,0.2)] transition-all hover:translate-y-[-1px] hover:shadow-[0_6px_16px_rgba(10,55,151,0.3)] mt-5">ลงทะเบียน</button>
          </form>
        </div>
      )}
      </div>
      )}

    </div>
  );
}

export default App;