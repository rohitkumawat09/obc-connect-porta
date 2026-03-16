

import React, { useRef } from "react";
import html2canvas from "html2canvas";

import logo from "../assets/logo.png";

// Props: userData = { memberName, fatherName, mobile, district, state, residenceAddress, image, pan, membershipFee, receiptNumber }
export default function MemberIdCard({ userData, onDownload }) {
  const cardRef = useRef(null);
    console.log("User Data:", userData);

  const handleDownload = async () => {
     console.log("Download button clicked");
    console.log("User Data for ID Card:", userData);
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { backgroundColor: null, useCORS: true });
    const link = document.createElement("a");
    link.download = `${userData.memberName}_IDCard.png`;
    
    link.href = canvas.toDataURL();
    link.click();
    if (onDownload) onDownload();
  };
  

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Hindi:ital@0;1&family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');



        .id-card-page::before {
          content: '';
          position: fixed;
          inset: 0;
          background:
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 60px,
              rgba(232,119,34,0.03) 60px,
              rgba(232,119,34,0.03) 61px
            );
          pointer-events: none;
          z-index: 3
          ;
        }

        .page-title {
          font-family: 'Playfair Display', serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #b85e10;
          margin-bottom: 28px;
          opacity: 0.7;
          z-index: 1;
          position: relative;
        }

        /* --- CARD WRAPPER --- */
        .card-shell {
          position: relative;
          z-index: 1;
          width: 360px;
          border-radius: 20px;
          background: #ffffff;
          box-shadow:
            0 0 0 1px rgba(232,119,34,0.15),
            0 8px 32px rgba(180, 80, 0, 0.18),
            0 2px 8px rgba(0,0,0,0.08),
            inset 0 1px 0 rgba(255,255,255,0.9);
          overflow: hidden;
        }

        /* Corner decorations */
        .card-shell::before,
        .card-shell::after {
          content: '';
          position: absolute;
          width: 60px;
          height: 60px;
          border-color: rgba(232,119,34,0.3);
          border-style: solid;
          z-index: 10;
          pointer-events: none;
        }
        .card-shell::before {
          top: 10px; left: 10px;
          border-width: 2px 0 0 2px;
          border-radius: 4px 0 0 0;
        }
        .card-shell::after {
          bottom: 10px; right: 10px;
          border-width: 0 2px 2px 0;
          border-radius: 0 0 4px 0;
        }

        // /* --- WATERMARK --- */
        // .watermark {
        //   position: absolute;
        //   top: 50%; left: 50%;
        //   width: 75%;
        //   height: 75%;
        //   transform: translate(-50%, -50%);
        //   opacity: 0.10;
        //   z-index: 0;
        //   pointer-events: none;
        //   object-fit: contain;
        // }

        /* WATERMARK */

.watermark {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 70%;
  transform: translate(-50%, -50%);
  opacity: 0.1; /* पहले 0.10 था */
  z-index: 1; /* 0 से 1 कर दिया */
  pointer-events: none;
  object-fit: contain;
}

        /* --- HEADER --- */
        .card-header {
          background: linear-gradient(135deg, #e87722 0%, #d4621a 50%, #c05510 100%);
          padding: 20px 16px 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        .card-header::before {
          content: '';
          position: absolute;
          top: -30px; right: -30px;
          width: 120px; height: 120px;
          border-radius: 50%;
          background: rgba(255,255,255,0.07);
        }
        .card-header::after {
          content: '';
          position: absolute;
          bottom: -20px; left: -20px;
          width: 80px; height: 80px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
        }

        .header-logo-ring {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          padding: 3px;
          background: linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,220,160,0.6));
          box-shadow: 0 4px 16px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.3);
          margin-bottom: 10px;
          z-index: 1;
        }
        .header-logo-ring img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          background: white;
        }

        .header-title {
          font-family: 'Tiro Devanagari Hindi', serif;
          font-size: 16px;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.08em;
          text-shadow: 0 1px 4px rgba(0,0,0,0.3);
          z-index: 1;
        }
        .header-subtitle {
          font-size: 10px;
          color: rgba(255,255,255,0.75);
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-top: 2px;
          z-index: 1;
        }

        /* Scallop wave at bottom of header */
        .header-wave {
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          overflow: hidden;
          line-height: 0;
          z-index: 2;
        }

        /* --- PHOTO SECTION --- */
        .photo-section {
          display: flex;
          justify-content: center;
          margin-top: -24px;
          position: relative;
          z-index: 3;
        }
        .photo-ring {
          width: 88px;
          height: 88px;
          border-radius: 12px;
          padding: 3px;
          background: linear-gradient(135deg, #e87722, #ffb366, #e87722);
          box-shadow: 0 6px 20px rgba(232,119,34,0.4), 0 2px 8px rgba(0,0,0,0.15);
        }
        .photo-ring img {
          width: 100%;
          height: 100%;
          border-radius: 9px;
          object-fit: cover;
          background: #f0e0cc;
          display: block;
        }

        /* --- MEMBER NAME BLOCK --- */
        .member-name {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 900;
          color: #1a1a2e;
          text-align: center;
          margin-top: 10px;
          letter-spacing: 0.01em;
          line-height: 1.1;
        }
        .father-name {
          font-size: 12px;
          color: #888;
          text-align: center;
          margin-top: 3px;
          font-family: 'Tiro Devanagari Hindi', serif;
        }

        /* --- DIVIDER --- */
        .ornamental-divider {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 12px 24px;
        }
        .ornamental-divider span {
          flex: 1;
          height: 1px;
          background: linear-gradient(to right, transparent, #e8772244, transparent);
        }
        .ornamental-divider i {
          width: 6px;
          height: 6px;
          background: #e87722;
          transform: rotate(45deg);
          border-radius: 1px;
          opacity: 0.6;
        }

        /* --- INFO GRID --- */
        .info-grid {
          padding: 0 20px 16px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px 12px;
          position: relative;
          z-index: 1;
        }

        .info-item {
          background: #fdf6f0;
          border: 1px solid rgba(232,119,34,0.12);
          border-radius: 8px;
          padding: 7px 10px;
        }
        .info-item.full-width {
          grid-column: 1 / -1;
        }
        .info-label {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #e87722;
          margin-bottom: 2px;
          font-family: 'DM Sans', sans-serif;
        }
        .info-value {
          font-size: 12px;
          font-weight: 500;
          color: #1a1a2e;
          line-height: 1.3;
          font-family: 'Tiro Devanagari Hindi', serif;
        }

        /* Highlighted receipt / fee row */
        .info-item.highlight {
          background: linear-gradient(135deg, #fff4eb, #fde8d0);
          border-color: rgba(232,119,34,0.3);
        }
        .info-item.highlight .info-value {
          color: #c05510;
          font-weight: 700;
        }

        /* --- FOOTER --- */
        .card-footer {
          background: linear-gradient(90deg, #c05510 0%, #e87722 50%, #c05510 100%);
          padding: 9px 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          position: relative;
          overflow: hidden;
        }
        .card-footer::before {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            90deg,
            transparent,
            transparent 20px,
            rgba(255,255,255,0.04) 20px,
            rgba(255,255,255,0.04) 21px
          );
        }
        .footer-dot {
          width: 5px;
          height: 5px;
          background: rgba(255,255,255,0.5);
          border-radius: 50%;
        }
        .footer-text {
          font-size: 11px;
          font-weight: 600;
          color: white;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          font-family: 'DM Sans', sans-serif;
          z-index: 1;
          text-shadow: 0 1px 3px rgba(0,0,0,0.2);
        }

        .id-card-page{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  min-height: 100vh;
  background: #f5f5f5;
}

.page-title{
  text-align: center;
}

.page-title h1{
  font-family: 'DM Sans', sans-serif;
  font-size: 28px;
  font-weight: 700;
  color: #c95d1a;
  letter-spacing: 0.05em;
  margin: 0;
}
        /* --- DOWNLOAD BUTTON --- */
.download-btn {
  margin: -2px auto 60px auto; /* top auto bottom */
  position: relative;
  z-index: 10;

  padding: 13px 36px;
  background: linear-gradient(135deg, #e87722, #d4621a);
  color: white;

  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.08em;

  border: none;
  border-radius: 50px;
  cursor: pointer;

  box-shadow:
    0 4px 16px rgba(232,119,34,0.45),
    0 1px 4px rgba(0,0,0,0.1),
    inset 0 1px 0 rgba(255,255,255,0.2);

  transition: all 0.2s ease;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  width: fit-content;
}

.download-btn:hover {
  background: linear-gradient(135deg, #ff9933, #e87722);
  transform: translateY(-2px);

  box-shadow:
    0 8px 24px rgba(232,119,34,0.5),
    0 2px 8px rgba(0,0,0,0.12),
    inset 0 1px 0 rgba(255,255,255,0.25);
}

.download-btn:active {
  transform: translateY(0);
  box-shadow: 0 3px 10px rgba(232,119,34,0.35);
}

.download-btn svg {
  width: 16px;
  height: 16px;
}
      `}</style>

      <div className="id-card-page">
        <div className="page-title"><h1>OBC महासभा — सदस्यता पहचान पत्र</h1>
            
        
            </div> 
                <button onClick={handleDownload} className="download-btn">
          <svg fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 4v11" />
          </svg>
          Download as PNG
        </button>

        <div ref={cardRef} className="card-shell">
          <img src={logo} alt="Watermark" className="watermark" />

          {/* Header */}
          <div className="card-header">
            <div className="header-logo-ring">
              <img src={logo} alt="Logo" />
            </div>
            <div className="header-title">OBC महासभा सदस्य ID</div>
            <div className="header-subtitle">Membership Identity Card</div>
            {/* SVG Wave */}
            <div className="header-wave">
              <svg viewBox="0 0 360 28" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 28 }}>
                <path d="M0,14 C60,28 120,0 180,14 C240,28 300,0 360,14 L360,28 L0,28 Z" fill="#ffffff" />
              </svg>
            </div>
          </div>

          {/* Photo */}
          <div className="photo-section">
            <div className="photo-ring">
              <img src={userData.image} alt="Member" />
            </div>
          </div>

          {/* Name */}
          <div className="member-name">{userData.memberName}</div>
          <div className="father-name">पिता: {userData.fatherName}</div>

          {/* Divider */}
          <div className="ornamental-divider">
            <span /><i /><i /><i /><span />
          </div>

          {/* Info Grid */}
          <div className="info-grid">
            <div className="info-item">
              <div className="info-label">मोबाइल</div>
              <div className="info-value">{userData.mobile}</div>
            </div>
            <div className="info-item">
              <div className="info-label">PAN</div>
              <div className="info-value">{userData.pan}</div>
            </div>
                <div className="info-item">
              <div className="info-label">राज्य</div>
              <div className="info-value">{userData.state}</div>
            </div>
            <div className="info-item">
              <div className="info-label">जिला</div>
              <div className="info-value">{userData.district}</div>
            </div>
        
            <div className="info-item full-width">
              <div className="info-label">पता</div>
              <div className="info-value">{userData.residenceAddress}</div>
            </div>
            {/* <div className="info-item highlight">
              <div className="info-label">सदस्यता शुल्क</div>
              <div className="info-value">₹{userData.membershipFee}</div>
            </div>
            <div className="info-item highlight">
              <div className="info-label">रसीद नंबर</div>
              <div className="info-value">{userData.receiptNumber}</div>
            </div> */}
            <div className="info-item highlight">
  <div className="info-label">Membership ID</div>
  <div className="info-value">{userData.membershipId}</div>
</div>
          </div>

          {/* Footer */}
          <div className="card-footer">
            <div className="footer-dot" />
            <div className="footer-text">OBC महासभा — obcmahasabha.co.in</div>
            <div className="footer-dot" />
          </div>
        </div>

        {/* Download Button */}
       
      </div>
    </>
  );
}