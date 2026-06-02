import React from 'react';

function SuccessPage({ onGoBack }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      textAlign: 'center',
      padding: '20px',
      fontFamily: 'var(--sans)'
    }}>
      {/* วงกลมเครื่องหมายถูกสีเขียวแบบ Premium */}
      <div style={{
        width: '90px',
        height: '90px',
        borderRadius: '50%',
        backgroundColor: '#e6f4ea',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '24px',
        color: '#137333',
        boxShadow: '0 4px 10px rgba(19, 115, 51, 0.15)'
      }}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h2 style={{
        fontSize: '28px',
        color: 'var(--text-h)',
        marginBottom: '12px',
        fontWeight: '600'
      }}>
        ลงทะเบียนสำเร็จเรียบร้อย!
      </h2>

     

      <button
        type="button"
        onClick={onGoBack}
        style={{
          padding: '12px 28px',
          fontSize: '16px',
          fontWeight: '500',
          color: '#fff',
          backgroundColor: '#0A3797',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          boxShadow: 'var(--shadow)',
          transition: 'all 0.2s ease-in-out',
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.opacity = '0.9';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.opacity = '1';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        กลับไปหน้าเลือกประเภทการลงทะเบียน
      </button>
    </div>
  );
}

export default SuccessPage;
