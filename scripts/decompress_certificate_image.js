const fs = require('fs');
const zlib = require('zlib');

function decompressImages() {
  const pdfBuf = fs.readFileSync('public/motionage-experience-certificate.pdf');
  
  // Find objects with Subtype /Image
  const pdfStr = pdfBuf.toString('binary');
  
  // Let's find object streams for images
  // We know object 130 or image 3 has size 1086x1448
  // Let's search for stream offsets
  let searchIdx = 0;
  let imgIndex = 0;
  
  while ((searchIdx = pdfStr.indexOf('/Subtype /Image', searchIdx)) !== -1) {
    imgIndex++;
    const objStart = pdfStr.lastIndexOf('obj', searchIdx);
    const streamStart = pdfStr.indexOf('stream', searchIdx) + 6;
    let streamEnd = pdfStr.indexOf('endstream', streamStart);
    
    // Skip newline after stream
    if (pdfBuf[streamStart] === 13 && pdfBuf[streamStart + 1] === 10) {
      // \r\n
      var rawStream = pdfBuf.slice(streamStart + 2, streamEnd);
    } else if (pdfBuf[streamStart] === 10) {
      // \n
      var rawStream = pdfBuf.slice(streamStart + 1, streamEnd);
    } else {
      var rawStream = pdfBuf.slice(streamStart, streamEnd);
    }

    // Header info
    const header = pdfStr.slice(objStart, streamStart);
    const wMatch = header.match(/\/Width\s+(\d+)/);
    const hMatch = header.match(/\/Height\s+(\d+)/);
    const width = wMatch ? parseInt(wMatch[1]) : 0;
    const height = hMatch ? parseInt(hMatch[1]) : 0;

    console.log(`Image ${imgIndex}: Width=${width}, Height=${height}, Raw stream size=${rawStream.length}`);

    try {
      const decompressed = zlib.inflateSync(rawStream);
      console.log(`  Successfully inflated! Decompressed size=${decompressed.length}`);
      
      // If RGB (3 bytes per pixel) or RGBA (4 bytes per pixel)
      // Save raw buffer or PNG
      fs.writeFileSync(`public/img_${imgIndex}_${width}x${height}.raw`, decompressed);
    } catch (e) {
      console.log(`  Inflate failed: ${e.message}`);
    }

    searchIdx += 15;
  }
}

decompressImages();
