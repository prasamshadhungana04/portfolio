const fs = require('fs');

const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" width="1200" height="850">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#f8fafc"/>
    </linearGradient>
    <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#6366f1"/>
      <stop offset="100%" stop-color="#8b5cf6"/>
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="50%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
    <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="10" stdDeviation="15" flood-opacity="0.15"/>
    </filter>
  </defs>

  <!-- Background Card -->
  <rect width="1200" height="850" fill="url(#bgGrad)" rx="20"/>
  
  <!-- Outer Gold Border -->
  <rect x="30" y="30" width="1140" height="790" fill="none" stroke="url(#goldGrad)" stroke-width="6" rx="12"/>
  <rect x="42" y="42" width="1116" height="766" fill="none" stroke="#e2e8f0" stroke-width="2" rx="8"/>

  <!-- Top Accent Bar -->
  <path d="M 50 50 Q 600 80 1150 50 L 1150 70 Q 600 100 50 70 Z" fill="url(#primaryGrad)" opacity="0.85"/>

  <!-- Company Logo Header -->
  <circle cx="600" cy="140" r="45" fill="url(#primaryGrad)"/>
  <text x="600" y="148" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#ffffff" text-anchor="middle">MA</text>
  
  <text x="600" y="215" font-family="'Helvetica Neue', Arial, sans-serif" font-size="34" font-weight="bold" fill="#0f172a" text-anchor="middle" letter-spacing="2">MOTIONAGE PVT. LTD.</text>
  <text x="600" y="240" font-family="Arial, sans-serif" font-size="16" fill="#64748b" text-anchor="middle" letter-spacing="1">KATHMANDU, NEPAL • WEB &amp; SOFTWARE SOLUTIONS</text>

  <!-- Certificate Title -->
  <text x="600" y="310" font-family="'Times New Roman', Georgia, serif" font-size="42" font-weight="bold" fill="#6366f1" text-anchor="middle" letter-spacing="1">EXPERIENCE CERTIFICATE</text>
  <line x1="400" y1="325" x2="800" y2="325" stroke="url(#goldGrad)" stroke-width="3"/>

  <!-- Certificate Body -->
  <text x="600" y="375" font-family="Arial, sans-serif" font-size="20" fill="#475569" text-anchor="middle">This is to certify that</text>
  
  <text x="600" y="425" font-family="'Helvetica Neue', Arial, sans-serif" font-size="38" font-weight="bold" fill="#0f172a" text-anchor="middle">PRASAMSHA DHUNGANA</text>
  <line x1="300" y1="440" x2="900" y2="440" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6 4"/>

  <text x="600" y="485" font-family="Arial, sans-serif" font-size="18" fill="#334155" text-anchor="middle">has successfully worked as a <tspan font-weight="bold" fill="#6366f1">Full Stack Developer (React.js &amp; Node.js)</tspan> at MotionAge Pvt. Ltd.</text>
  <text x="600" y="515" font-family="Arial, sans-serif" font-size="18" fill="#334155" text-anchor="middle">during the tenure from <tspan font-weight="bold">June 20, 2025</tspan> to <tspan font-weight="bold">August 25, 2026</tspan>.</text>

  <text x="600" y="565" font-family="Arial, sans-serif" font-size="16" fill="#64748b" text-anchor="middle">During this tenure, Prasamsha demonstrated exceptional technical skills, dedication, and professional excellence in</text>
  <text x="600" y="590" font-family="Arial, sans-serif" font-size="16" fill="#64748b" text-anchor="middle">building RESTful APIs, modern frontend interfaces, backend architecture, and database integrations.</text>

  <!-- Gold Seal -->
  <g transform="translate(600, 690)">
    <circle cx="0" cy="0" r="50" fill="url(#goldGrad)" filter="url(#shadow)"/>
    <circle cx="0" cy="0" r="42" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="4 2"/>
    <text x="0" y="-8" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">OFFICIAL</text>
    <text x="0" y="8" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#ffffff" text-anchor="middle">SEAL</text>
    <text x="0" y="22" font-family="Arial, sans-serif" font-size="10" fill="#ffffff" text-anchor="middle">VERIFIED</text>
  </g>

  <!-- Signatures -->
  <g transform="translate(200, 710)">
    <line x1="0" y1="0" x2="220" y2="0" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="110" y="25" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#1e293b" text-anchor="middle">Authorized Signatory</text>
    <text x="110" y="45" font-family="Arial, sans-serif" font-size="14" fill="#64748b" text-anchor="middle">MotionAge Pvt. Ltd.</text>
  </g>

  <g transform="translate(780, 710)">
    <line x1="0" y1="0" x2="220" y2="0" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="110" y="25" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#1e293b" text-anchor="middle">Managing Director</text>
    <text x="110" y="45" font-family="Arial, sans-serif" font-size="14" fill="#64748b" text-anchor="middle">MotionAge Pvt. Ltd.</text>
  </g>
</svg>`;

fs.writeFileSync('public/MotionAge_Certificate.svg', svgContent);
console.log('Successfully created MotionAge_Certificate.svg');
