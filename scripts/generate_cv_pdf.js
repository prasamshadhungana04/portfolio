const fs = require('fs');

function escapePdfText(str) {
  return str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function buildPdf() {
  const page1Ops = [];
  const page2Ops = [];

  function addText(ops, text, x, y, font = 'F1', size = 10, color = [0.1, 0.15, 0.25]) {
    ops.push(`${color.join(' ')} rg`);
    ops.push(`BT /${font} ${size} Tf ${x} ${y} Td (${escapePdfText(text)}) Tj ET`);
  }

  function addLine(ops, x1, y1, x2, y2, width = 1, color = [0.8, 0.85, 0.9]) {
    ops.push(`${color.join(' ')} RG ${width} w ${x1} ${y1} m ${x2} ${y2} l S`);
  }

  function addRect(ops, x, y, w, h, color = [0.95, 0.96, 0.98]) {
    ops.push(`${color.join(' ')} rg ${x} ${y} ${w} ${h} re f`);
  }

  // --- PAGE 1 CONTENT ---
  // Header Sidebar / Top Banner
  addRect(page1Ops, 0, 0, 595, 842, [1, 1, 1]);
  addRect(page1Ops, 0, 0, 185, 842, [0.12, 0.17, 0.25]); // Dark blue sidebar

  // Sidebar Text (White)
  addText(page1Ops, "PRASAMSHA", 20, 780, 'F2', 18, [1, 1, 1]);
  addText(page1Ops, "DHUNGANA", 20, 758, 'F2', 18, [0.93, 0.45, 0.2]);
  addText(page1Ops, "WEB DEVELOPER", 20, 736, 'F2', 10, [0.7, 0.8, 0.95]);

  addText(page1Ops, "LOCATION", 20, 690, 'F2', 9, [0.93, 0.45, 0.2]);
  addText(page1Ops, "Kathmandu, Nepal", 20, 675, 'F1', 9, [0.9, 0.9, 0.95]);

  addText(page1Ops, "EMAIL", 20, 645, 'F2', 9, [0.93, 0.45, 0.2]);
  addText(page1Ops, "prasamshadhungana04@", 20, 630, 'F1', 8, [0.9, 0.9, 0.95]);
  addText(page1Ops, "gmail.com", 20, 618, 'F1', 8, [0.9, 0.9, 0.95]);

  addText(page1Ops, "CONTACT", 20, 588, 'F2', 9, [0.93, 0.45, 0.2]);
  addText(page1Ops, "+976-7987404", 20, 573, 'F1', 9, [0.9, 0.9, 0.95]);

  addText(page1Ops, "TECHNICAL EXPERTISE", 20, 530, 'F2', 9, [0.93, 0.45, 0.2]);
  const skills = ["HTML5 / CSS3", "JavaScript (ES6+)", "React.js / Next.js", "Node.js & Express", "UI/UX Design", "Database Management", "Blogging & Writing"];
  skills.forEach((sk, i) => {
    addText(page1Ops, `* ${sk}`, 20, 510 - i * 16, 'F1', 8.5, [0.9, 0.93, 0.98]);
  });

  addText(page1Ops, "LANGUAGES", 20, 380, 'F2', 9, [0.93, 0.45, 0.2]);
  addText(page1Ops, "* Nepali (Native)", 20, 362, 'F1', 8.5, [0.9, 0.93, 0.98]);
  addText(page1Ops, "* English (Fluent)", 20, 346, 'F1', 8.5, [0.9, 0.93, 0.98]);

  addText(page1Ops, "INTERESTS", 20, 310, 'F2', 9, [0.93, 0.45, 0.2]);
  const interests = ["Public Speaking", "Poetry & Creative", "Sports (Futsal/Cricket)", "Event Hosting (MC)"];
  interests.forEach((it, i) => {
    addText(page1Ops, `* ${it}`, 20, 292 - i * 16, 'F1', 8.5, [0.9, 0.93, 0.98]);
  });

  addText(page1Ops, "EDUCATION", 20, 210, 'F2', 9, [0.93, 0.45, 0.2]);
  addText(page1Ops, "Bachelor of IT (BIT)", 20, 194, 'F2', 8.5, [1, 1, 1]);
  addText(page1Ops, "Himalayan Whitehouse", 20, 180, 'F1', 8, [0.8, 0.85, 0.95]);
  addText(page1Ops, "2022 - 2026 (Ongoing)", 20, 168, 'F1', 7.5, [0.7, 0.75, 0.85]);

  addText(page1Ops, "+2 Science (Physics)", 20, 142, 'F2', 8.5, [1, 1, 1]);
  addText(page1Ops, "KIST College & S.S", 20, 128, 'F1', 8, [0.8, 0.85, 0.95]);
  addText(page1Ops, "2020 - 2022", 20, 116, 'F1', 7.5, [0.7, 0.75, 0.85]);

  // Main Content Column (X: 205 to 570)
  addText(page1Ops, "Professional Summary", 205, 780, 'F2', 15, [0.12, 0.17, 0.25]);
  addLine(page1Ops, 205, 770, 565, 770, 1.5, [0.93, 0.45, 0.2]);

  const summary = [
    "Bachelor of Information Technology student and Web Developer with hands-on experience",
    "designing and developing responsive, user-centric web applications. Passionate about creating",
    "scalable, high-performance digital experiences using modern web technologies, UI/UX design,",
    "interactive interfaces, API integration, and collaborative software development practices."
  ];
  summary.forEach((line, i) => {
    addText(page1Ops, line, 205, 750 - i * 14, 'F1', 9.5, [0.3, 0.35, 0.4]);
  });

  addText(page1Ops, "Technical Projects", 205, 675, 'F2', 14, [0.12, 0.17, 0.25]);
  addLine(page1Ops, 205, 665, 565, 665, 1, [0.8, 0.85, 0.9]);

  const projects = [
    {
      title: "Everest Taekwondo School Management System (USA)",
      role: "Frontend Developer & QA",
      points: [
        "Collaborated on architectural design of multi-role system for students, parents, coaches.",
        "Developed & optimized frontend interface to ensure seamless user navigation & responsiveness.",
        "Assisted in scalable database design for attendance tracking, belt rankings, & billing."
      ]
    },
    {
      title: "IOFTC Nepal Official Website",
      role: "Web Developer",
      points: [
        "Developed high-performance platform for International Open Friendship Taekwondo Championships.",
        "Integrated global user registration modules and dynamic event update features."
      ]
    },
    {
      title: "Sita Ram Dairy (E-COMMERCE)",
      role: "Website Developer",
      points: [
        "Developed e-commerce website with 100% client satisfaction."
      ]
    },
    {
      title: "Arunodaya Distillery",
      role: "Website Developer",
      points: [
        "Frontend designed for a liquor shop & distillery showcase."
      ]
    },
    {
      title: "Motion Age Official Website",
      role: "Website Developer",
      points: [
        "Developed responsive website for emerging IT company."
      ]
    }
  ];

  let currentY = 645;
  projects.forEach((p) => {
    addText(page1Ops, p.title, 205, currentY, 'F2', 10.5, [0.93, 0.45, 0.2]);
    currentY -= 14;
    addText(page1Ops, p.role, 205, currentY, 'F2', 8.5, [0.5, 0.55, 0.65]);
    currentY -= 14;
    p.points.forEach((pt) => {
      addText(page1Ops, `- ${pt}`, 205, currentY, 'F1', 8.5, [0.25, 0.3, 0.35]);
      currentY -= 13;
    });
    currentY -= 6;
  });

  // --- PAGE 2 CONTENT ---
  addRect(page2Ops, 0, 0, 595, 842, [1, 1, 1]);
  addRect(page2Ops, 0, 0, 185, 842, [0.12, 0.17, 0.25]);

  addText(page2Ops, "EXPERIENCES", 20, 780, 'F2', 12, [0.93, 0.45, 0.2]);

  addText(page2Ops, "1. Freelancing", 20, 755, 'F2', 9.5, [1, 1, 1]);
  addText(page2Ops, "Web Developer", 20, 742, 'F1', 8.5, [0.85, 0.9, 0.95]);
  addText(page2Ops, "1+ Years Working Exp.", 20, 730, 'F1', 8, [0.7, 0.75, 0.85]);

  addText(page2Ops, "2. Motion Age", 20, 700, 'F2', 9.5, [1, 1, 1]);
  addText(page2Ops, "Full-Time Web Developer", 20, 687, 'F1', 8.5, [0.85, 0.9, 0.95]);
  addText(page2Ops, "1 Year Working Exp.", 20, 675, 'F1', 8, [0.7, 0.75, 0.85]);

  addText(page2Ops, "3. Varda Creatives", 20, 645, 'F2', 9.5, [1, 1, 1]);
  addText(page2Ops, "Web Development Intern", 20, 632, 'F1', 8.5, [0.85, 0.9, 0.95]);
  addText(page2Ops, "3-Month Internship", 20, 620, 'F1', 8, [0.7, 0.75, 0.85]);

  addText(page2Ops, "TRAINING", 20, 575, 'F2', 12, [0.93, 0.45, 0.2]);
  addText(page2Ops, "* Photoshop Design", 20, 555, 'F1', 8.5, [0.9, 0.93, 0.98]);
  addText(page2Ops, "  Great Learning Academy", 20, 542, 'F1', 8, [0.7, 0.75, 0.85]);

  // Page 2 Main Column
  addText(page2Ops, "Technical Projects (Continued)", 205, 780, 'F2', 14, [0.12, 0.17, 0.25]);
  addLine(page2Ops, 205, 770, 565, 770, 1, [0.8, 0.85, 0.9]);

  const p2Projects = [
    {
      title: "Gas Detection & Alarming System",
      role: "Software Developer",
      points: ["Built a real-time safety monitoring application featuring automated alerting mechanisms."]
    },
    {
      title: "AI-based Book Recommendation System",
      role: "Software Developer",
      points: ["Developed intelligent recommendation engine using machine learning algorithms."]
    },
    {
      title: "Perunce Bakery Shop (E-commerce)",
      role: "Frontend Developer",
      points: ["Designed & deployed responsive web interface for local inventory & digital sales."]
    },
    {
      title: "Tick-tac-toe Game",
      role: "Game Developer",
      points: ["Intelligent game development with score tracking."]
    }
  ];

  let cY2 = 750;
  p2Projects.forEach((p) => {
    addText(page2Ops, p.title, 205, cY2, 'F2', 10, [0.93, 0.45, 0.2]);
    cY2 -= 14;
    addText(page2Ops, p.role, 205, cY2, 'F2', 8.5, [0.5, 0.55, 0.65]);
    cY2 -= 14;
    p.points.forEach((pt) => {
      addText(page2Ops, `- ${pt}`, 205, cY2, 'F1', 8.5, [0.25, 0.3, 0.35]);
      cY2 -= 13;
    });
    cY2 -= 8;
  });

  addText(page2Ops, "Communication & Leadership", 205, cY2, 'F2', 14, [0.12, 0.17, 0.25]);
  cY2 -= 10;
  addLine(page2Ops, 205, cY2, 565, cY2, 1, [0.8, 0.85, 0.9]);
  cY2 -= 18;

  addText(page2Ops, "Host & Professional Presenter", 205, cY2, 'F2', 10, [0.93, 0.45, 0.2]);
  cY2 -= 14;
  const leadPoints = [
    "Acted as Master of Ceremony for high-profile school & college events (Silver Jubilee, Parents' Day).",
    "Delivered motivational speeches and represented student body in official college forums.",
    "Volunteered as college staff and event coordinator for annual sports competitions."
  ];
  leadPoints.forEach((lp) => {
    addText(page2Ops, `- ${lp}`, 205, cY2, 'F1', 8.5, [0.25, 0.3, 0.35]);
    cY2 -= 13;
  });

  cY2 -= 10;
  addText(page2Ops, "Awards & Honors", 205, cY2, 'F2', 14, [0.12, 0.17, 0.25]);
  cY2 -= 10;
  addLine(page2Ops, 205, cY2, 565, cY2, 1, [0.8, 0.85, 0.9]);
  cY2 -= 18;

  const awards = [
    "Best Anchor - Awarded for excellence in event hosting and professional public speaking.",
    "Design Kathmandu Contest Award - Recognition from Nepal Academy of Science & Tech (NAST).",
    "3rd Position (National) - Nationwide Poetry Competition.",
    "Winner (Sports) - Recognized in Cricket, Futsal, and Football tournaments."
  ];
  awards.forEach((aw) => {
    addText(page2Ops, `* ${aw}`, 205, cY2, 'F1', 8.5, [0.25, 0.3, 0.35]);
    cY2 -= 14;
  });

  // Assemble PDF Objects
  const stream1 = page1Ops.join('\n');
  const stream2 = page2Ops.join('\n');

  let pdf = `%PDF-1.4\n`;
  const offsets = [];

  function appendObj(id, content) {
    offsets[id] = pdf.length;
    pdf += `${id} 0 obj\n${content}\nendobj\n`;
  }

  appendObj(1, `<</Type /Catalog /Pages 2 0 R>>`);
  appendObj(2, `<</Type /Pages /Kids [3 0 R 4 0 R] /Count 2>>`);
  appendObj(3, `<</Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources <</Font <</F1 5 0 R /F2 6 0 R>>>> /Contents 7 0 R>>`);
  appendObj(4, `<</Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources <</Font <</F1 5 0 R /F2 6 0 R>>>> /Contents 8 0 R>>`);
  appendObj(5, `<</Type /Font /Subtype /Type1 /BaseFont /Helvetica>>`);
  appendObj(6, `<</Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold>>`);
  appendObj(7, `<</Length ${Buffer.byteLength(stream1)}>>\nstream\n${stream1}\nendstream`);
  appendObj(8, `<</Length ${Buffer.byteLength(stream2)}>>\nstream\n${stream2}\nendstream`);

  const xrefOffset = pdf.length;
  pdf += `xref\n0 9\n0000000000 65535 f \n`;
  for (let i = 1; i <= 8; i++) {
    pdf += String(offsets[i]).padStart(10, '0') + ` 00000 n \n`;
  }
  pdf += `trailer\n<</Size 9 /Root 1 0 R>>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  fs.writeFileSync('public/prasamsha.pdf', pdf);
  console.log('Successfully generated clean valid 2-page CV PDF at public/prasamsha.pdf (Size:', pdf.length, 'bytes)');
}

buildPdf();
