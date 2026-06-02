import React from 'react';

function SuccessPage({ onGoBack }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-5 font-sans">
      {/* วงกลมเครื่องหมายถูกสีเขียวแบบ Premium */}
      <div className="w-[90px] h-[90px] rounded-full bg-[#e6f4ea] flex items-center justify-center mb-6 text-[#137333] shadow-[0_4px_10px_rgba(19,115,51,0.15)]">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h2 className="text-3xl font-semibold text-[var(--text-h)] mb-8">
        ลงทะเบียนสำเร็จเรียบร้อย!
      </h2>

      <button
        type="button"
        onClick={onGoBack}
        className="bg-[#0A3797] hover:bg-[#082d7c] text-white border-none py-3 px-7 text-base font-medium rounded-lg cursor-pointer shadow-[0_4px_12px_rgba(10,55,151,0.2)] transition-all hover:translate-y-[-2px] hover:shadow-[0_6px_16px_rgba(10,55,151,0.3)] hover:opacity-90"
      >
        กลับไปหน้าเลือกประเภทการลงทะเบียน
      </button>
    </div>
  );
}

export default SuccessPage;
