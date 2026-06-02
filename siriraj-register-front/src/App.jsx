import React, { useState } from 'react';
import axios from 'axios';
import { provinces } from './provinces';
import SuccessPage from './success';

function App() {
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
    <div style={{ padding: '20px' }}>

      {/* 🔹 หน้าแรก: เลือกประเภทการลงทะเบียน */}
      {role === null && (
        <div>
          <h2>ลงทะเบียนเข้าร่วมงาน</h2>
          <button type="button" onClick={() => { setRole('student'); setStudentErrors({}); }}>นักเรียน</button>
          <br /><br />
          <button type="button" onClick={() => { setRole('parent'); setParentErrors({}); }}>ผู้ปกครอง</button>
        </div>
      )}

      {/* 🔹 หน้าลงทะเบียนเสร็จสิ้น */}
      {role === 'success' && (
        <SuccessPage onGoBack={() => setRole(null)} />
      )}

      {/* 🔹 ฟอร์มสำหรับนักเรียน */}
      {role === 'student' && (
        <div>
          <button type="button" onClick={() => { setRole(null); setStudentErrors({}); }}>ย้อนกลับ</button>
          <h2>ลงทะเบียนสำหรับนักเรียน</h2>
          <form onSubmit={handleStudentSubmit}>
            {/* เบอร์โทรศัพท์ */}
            <div>
              <label>เบอร์โทรศัพท์: </label>
              <input type="text" name="phone" value={studentFormData.phone} onChange={handleStudentChange} />
              {studentErrors.phone && <span style={{ color: 'red' }}> *{studentErrors.phone}</span>}
            </div>

            {/* คำนำหน้า */}
            <div>
              <label>คำนำหน้า: </label>
              <input type="radio" name="title" value="นาย" checked={studentFormData.title === 'นาย'} onChange={handleStudentChange} /> นาย
              <input type="radio" name="title" value="นางสาว" checked={studentFormData.title === 'นางสาว'} onChange={handleStudentChange} /> นางสาว
              <input type="radio" name="title" value="ด.ช." checked={studentFormData.title === 'ด.ช.'} onChange={handleStudentChange} /> ด.ช.
              <input type="radio" name="title" value="ด.ญ." checked={studentFormData.title === 'ด.ญ.'} onChange={handleStudentChange} /> ด.ญ.
              {studentErrors.title && <span style={{ color: 'red' }}> *{studentErrors.title}</span>}
            </div>

            {/* ชื่อ-นามสกุลไทย */}
            <div>
              <label>ชื่อ-นามสกุลไทย: </label>
              <input type="text" name="fullname_th" value={studentFormData.fullname_th} onChange={handleStudentChange} />
              {studentErrors.fullname_th && <span style={{ color: 'red' }}> *{studentErrors.fullname_th}</span>}
            </div>

            {/* ชื่อ-นามสกุลอังกฤษ */}
            <div>
              <label>ชื่อ-นามสกุลอังกฤษ: </label>
              <input type="text" name="fullname_en" value={studentFormData.fullname_en} onChange={handleStudentChange} />
              {studentErrors.fullname_en && <span style={{ color: 'red' }}> *{studentErrors.fullname_en}</span>}
            </div>

            {/* ระดับชั้น */}
            <div>
              <label>ระดับชั้น: </label>
              <input type="radio" name="education_level" value="ม.ต้น" checked={studentFormData.education_level === 'ม.ต้น'} onChange={handleStudentChange} /> ม.ต้น
              <input type="radio" name="education_level" value="ม.4" checked={studentFormData.education_level === 'ม.4'} onChange={handleStudentChange} /> ม.4
              <input type="radio" name="education_level" value="ม.5" checked={studentFormData.education_level === 'ม.5'} onChange={handleStudentChange} /> ม.5
              <input type="radio" name="education_level" value="ม.6" checked={studentFormData.education_level === 'ม.6'} onChange={handleStudentChange} /> ม.6
              <br />
              <input type="radio" name="education_level" value="อื่นๆ" checked={studentFormData.education_level === 'อื่นๆ'} onChange={handleStudentChange} /> อื่นๆ
              <input type="text" name="other_education" value={studentFormData.other_education} onChange={handleStudentChange} placeholder="ระบุระดับชั้น" />
              {studentErrors.education_level && <span style={{ color: 'red' }}> *{studentErrors.education_level}</span>}
              {studentErrors.other_education && <span style={{ color: 'red' }}> *{studentErrors.other_education}</span>}
            </div>

            {/* โรงเรียน */}
            <div>
              <label>โรงเรียน: </label>
              <input type="text" name="school_name" value={studentFormData.school_name} onChange={handleStudentChange} />
              {studentErrors.school_name && <span style={{ color: 'red' }}> *{studentErrors.school_name}</span>}
            </div>

            {/* จังหวัด */}
            <div>
              <label>จังหวัด: </label>
              <select name="province" value={studentFormData.province} onChange={handleStudentChange}>
                <option value="">-- กรุณาเลือกจังหวัด --</option>
                {provinces.map((province, index) => (
                  <option key={index} value={province}>
                    {province}
                  </option>
                ))}
              </select>
              {studentErrors.province && <span style={{ color: 'red' }}> *{studentErrors.province}</span>}
            </div>

            {/* หลักสูตรที่สนใจ */}
            <div>
              <label>ท่านสนใจเข้าศึกษาในหลักสูตรใด: </label><br />
              <input type="radio" name="program_interest" value="แพทยศาสตรบัณฑิต" checked={studentFormData.program_interest === 'แพทยศาสตรบัณฑิต'} onChange={handleStudentChange} /> แพทยศาสตรบัณฑิต<br />
              <input type="radio" name="program_interest" value="แพทย์แผนไทยประยุกต์บัณฑิต" checked={studentFormData.program_interest === 'แพทย์แผนไทยประยุกต์บัณฑิต'} onChange={handleStudentChange} /> แพทย์แผนไทยประยุกต์บัณฑิต<br />
              <input type="radio" name="program_interest" value="วิทยาศาสตรบัณฑิต สาขากายอุปกรณ์" checked={studentFormData.program_interest === 'วิทยาศาสตรบัณฑิต สาขากายอุปกรณ์'} onChange={handleStudentChange} /> วิทยาศาสตรบัณฑิต สาขากายอุปกรณ์<br />
              <input type="radio" name="program_interest" value="เทคโนโลยีบัณฑิต สาขาวิชาเทคโนโลยีการศึกษาแพทยศาสตร์" checked={studentFormData.program_interest === 'เทคโนโลยีบัณฑิต สาขาวิชาเทคโนโลยีการศึกษาแพทยศาสตร์'} onChange={handleStudentChange} /> เทคโนโลยีบัณฑิต สาขาวิชาเทคโนโลยีการศึกษาแพทยศาสตร์<br />
              <input type="radio" name="program_interest" value="ประกาศนียบัตรผู้ช่วยพยาบาล" checked={studentFormData.program_interest === 'ประกาศนียบัตรผู้ช่วยพยาบาล'} onChange={handleStudentChange} /> ประกาศนียบัตรผู้ช่วยพยาบาล<br />
              <input type="radio" name="program_interest" value="ไม่แน่ใจ" checked={studentFormData.program_interest === 'ไม่แน่ใจ'} onChange={handleStudentChange} /> ไม่แน่ใจ<br />
              {studentErrors.program_interest && <span style={{ color: 'red' }}> *{studentErrors.program_interest}</span>}
            </div>

            {/* เคยมางานหรือไม่ */}
            <div>
              <label>ท่านเคยมางาน SIRIRAJ OPEN HOUSE หรือไม่: </label>
              <input type="radio" name="attended_before" value="เคย" checked={studentFormData.attended_before === 'เคย'} onChange={handleStudentChange} /> เคย
              <input type="radio" name="attended_before" value="ไม่เคย" checked={studentFormData.attended_before === 'ไม่เคย'} onChange={handleStudentChange} /> ไม่เคย
              {studentErrors.attended_before && <span style={{ color: 'red' }}> *{studentErrors.attended_before}</span>}
            </div>

            {/* ช่องทางที่ได้รับข่าวสาร */}
            <div>
              <label>ท่านได้รับข่าวสารงาน SIRIRAJ OPEN HOUSE จากที่ใด: </label>
              <input type="radio" name="source_channel" value="INSTAGRAM" checked={studentFormData.source_channel === 'INSTAGRAM'} onChange={handleStudentChange} /> INSTAGRAM
              <input type="radio" name="source_channel" value="FACEBOOK" checked={studentFormData.source_channel === 'FACEBOOK'} onChange={handleStudentChange} /> FACEBOOK
              <input type="radio" name="source_channel" value="WEBSITE" checked={studentFormData.source_channel === 'WEBSITE'} onChange={handleStudentChange} /> WEBSITE
              <br />
              <input type="radio" name="source_channel" value="อื่นๆ" checked={studentFormData.source_channel === 'อื่นๆ'} onChange={handleStudentChange} /> อื่นๆ
              <input type="text" name="other_source" value={studentFormData.other_source} onChange={handleStudentChange} placeholder="ระบุช่องทางอื่นๆ" />
              {studentErrors.source_channel && <span style={{ color: 'red' }}> *{studentErrors.source_channel}</span>}
            </div>

            <br />
            <button type="submit">ลงทะเบียน</button>
          </form>
        </div>
      )}

      {/* 🔹 ฟอร์มสำหรับผู้ปกครอง */}
      {role === 'parent' && (
        <div>
          <button type="button" onClick={() => { setRole(null); setParentErrors({}); }}>ย้อนกลับ</button>
          <h2>ลงทะเบียนสำหรับผู้ปกครอง</h2>
          <form onSubmit={handleParentSubmit}>
            {/* อีเมล */}
            <div>
              <label>อีเมล: </label>
              <input type="email" name="email" value={parentFormData.email} onChange={handleParentChange} />
              {parentErrors.email && <span style={{ color: 'red' }}> *{parentErrors.email}</span>}
            </div>

            {/* คำนำหน้า */}
            <div>
              <label>คำนำหน้า: </label>
              <input type="radio" name="title" value="นาย" checked={parentFormData.title === 'นาย'} onChange={handleParentChange} /> นาย
              <input type="radio" name="title" value="นาง" checked={parentFormData.title === 'นาง'} onChange={handleParentChange} /> นาง
              <input type="radio" name="title" value="นางสาว" checked={parentFormData.title === 'นางสาว'} onChange={handleParentChange} /> นางสาว
              {parentErrors.title && <span style={{ color: 'red' }}> *{parentErrors.title}</span>}
            </div>

            {/* ชื่อจริง */}
            <div>
              <label>ชื่อจริง: </label>
              <input type="text" name="firstname" value={parentFormData.firstname} onChange={handleParentChange} />
              {parentErrors.firstname && <span style={{ color: 'red' }}> *{parentErrors.firstname}</span>}
            </div>

            {/* นามสกุล */}
            <div>
              <label>นามสกุล: </label>
              <input type="text" name="lastname" value={parentFormData.lastname} onChange={handleParentChange} />
              {parentErrors.lastname && <span style={{ color: 'red' }}> *{parentErrors.lastname}</span>}
            </div>

            {/* จังหวัด */}
            <div>
              <label>จังหวัด: </label>
              <select name="province" value={parentFormData.province} onChange={handleParentChange}>
                <option value="">-- กรุณาเลือกจังหวัด --</option>
                {provinces.map((province, index) => (
                  <option key={index} value={province}>
                    {province}
                  </option>
                ))}
              </select>
              {parentErrors.province && <span style={{ color: 'red' }}> *{parentErrors.province}</span>}
            </div>

            {/* เคยมางานหรือไม่ */}
            <div>
              <label>ท่านเคยมางาน SIRIRAJ OPEN HOUSE หรือไม่: </label>
              <input type="radio" name="attended_before" value="เคย" checked={parentFormData.attended_before === 'เคย'} onChange={handleParentChange} /> เคย
              <input type="radio" name="attended_before" value="ไม่เคย" checked={parentFormData.attended_before === 'ไม่เคย'} onChange={handleParentChange} /> ไม่เคย
              {parentErrors.attended_before && <span style={{ color: 'red' }}> *{parentErrors.attended_before}</span>}
            </div>

            {/* ช่องทางที่ได้รับข่าวสาร */}
            <div>
              <label>ท่านได้รับข่าวสารงาน SIRIRAJ OPEN HOUSE จากที่ใด: </label>
              <input type="radio" name="source_channel" value="INSTAGRAM" checked={parentFormData.source_channel === 'INSTAGRAM'} onChange={handleParentChange} /> INSTAGRAM
              <input type="radio" name="source_channel" value="FACEBOOK" checked={parentFormData.source_channel === 'FACEBOOK'} onChange={handleParentChange} /> FACEBOOK
              <input type="radio" name="source_channel" value="WEBSITE" checked={parentFormData.source_channel === 'WEBSITE'} onChange={handleParentChange} /> WEBSITE
              <br></br>
              <input type="radio" name="source_channel" value="อื่นๆ" checked={parentFormData.source_channel === 'อื่นๆ'} onChange={handleParentChange} /> อื่นๆ
              <input type="text" name="other_source" value={parentFormData.other_source} onChange={handleParentChange} placeholder="ระบุช่องทางอื่นๆ" />
              {parentErrors.source_channel && <span style={{ color: 'red' }}> *{parentErrors.source_channel}</span>}
            </div>

            <br />
            <button type="submit">ลงทะเบียน</button>
          </form>
        </div>
      )}

    </div>
  );
}

export default App;