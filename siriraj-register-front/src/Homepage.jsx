import React from 'react';

function Homepage({ onGoToLogin, onGoToRegister, onGoToDetails }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] bg-[#3b6fc4] w-full rounded-3xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.15)] select-none">
      {/* Central Card Container */}
      <div className="w-full max-w-[420px] bg-[#D4DFFA] rounded-[32px] py-16 px-8 flex flex-col items-center gap-8 shadow-[0_8px_24px_rgba(0,0,0,0.1)]">
        
        {/* Button 1: เข้าสู่ระบบ */}
        <button
          type="button"
          onClick={onGoToLogin}
          className="w-full max-w-[290px] bg-[#6366F1] hover:bg-[#4F46E5] text-white text-[22px] font-medium py-3.5 px-6 rounded-full transition-all duration-200 transform hover:scale-[1.03] active:scale-[0.98] shadow-[0_6px_16px_rgba(99,102,241,0.3)] text-center cursor-pointer border-none outline-none"
        >
          เข้าสู่ระบบ
        </button>

        {/* Button 2: ลงทะเบียนเข้างาน */}
        <button
          type="button"
          onClick={onGoToRegister}
          className="w-full max-w-[290px] bg-[#FDBF47] hover:bg-[#E5AB3A] text-white text-[22px] font-medium py-3.5 px-6 rounded-full transition-all duration-200 transform hover:scale-[1.03] active:scale-[0.98] shadow-[0_6px_16px_rgba(253,191,71,0.3)] text-center cursor-pointer border-none outline-none"
        >
          ลงทะเบียนเข้างาน
        </button>

        {/* Button 3: รายละเอียดภายในงาน */}
        <button
          type="button"
          onClick={onGoToDetails}
          className="w-full max-w-[290px] bg-[#59B183] hover:bg-[#479E71] text-white text-[22px] font-medium py-3.5 px-6 rounded-full transition-all duration-200 transform hover:scale-[1.03] active:scale-[0.98] shadow-[0_6px_16px_rgba(89,177,131,0.3)] text-center cursor-pointer border-none outline-none"
        >
          รายละเอียดภายในงาน
        </button>

      </div>
    </div>
  );
}

export default Homepage;
