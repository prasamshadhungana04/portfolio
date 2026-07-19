const fs = require('fs');

function extractPdfImages() {
  const buf = fs.readFileSync('public/motionage-experience-certificate.pdf');
  const str = buf.toString('binary');
  
  // Find streams with DCTDecode (JPEG) or FlateDecode
  const streamRegex = /\/Subtype\s*\/Image[\s\S]*?stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let match;
  let count = 0;
  
  while ((match = streamRegex.exec(str)) !== null) {
    count++;
    const header = match[0].slice(0, 300);
    const imgData = Buffer.from(match[1], 'binary');
    console.log(`Image ${count}: length=${imgData.length}, header sample=${header.slice(0, 100).replace(/\r?\n/g, ' ')}`);
    
    if (header.includes('DCTDecode')) {
      fs.writeFileSync(`public/pdf_extracted_img_${count}.jpg`, imgData);
      console.log(`Saved public/pdf_extracted_img_${count}.jpg`);
    } else {
      fs.writeFileSync(`public/pdf_extracted_img_${count}.bin`, imgData);
    }
  }
}

extractPdfImages();
