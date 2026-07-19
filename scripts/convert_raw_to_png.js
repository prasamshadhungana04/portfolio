const fs = require('fs');
const zlib = require('zlib');

function crc32(buf) {
  let c;
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[n] = c;
  }
  c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  const crcVal = crc32(Buffer.concat([typeBuf, data]));
  crcBuf.writeUInt32BE(crcVal, 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function convertToPng() {
  const width = 1086;
  const height = 1448;
  const rgb = fs.readFileSync('public/img_3_1086x1448.raw');
  const alpha = fs.readFileSync('public/img_6_1086x1448.raw');

  console.log(`RGB length: ${rgb.length}, Alpha length: ${alpha.length}`);

  // Create scanline data: 1 byte filter (0) + 4 bytes per pixel (R, G, B, A)
  const lineLength = 1 + width * 4;
  const scanlines = Buffer.alloc(lineLength * height);

  for (let y = 0; y < height; y++) {
    const lineStart = y * lineLength;
    scanlines[lineStart] = 0; // Filter 0 (None)
    
    for (let x = 0; x < width; x++) {
      const srcRgbIdx = (y * width + x) * 3;
      const srcAlphaIdx = y * width + x;
      const dstIdx = lineStart + 1 + x * 4;

      scanlines[dstIdx] = rgb[srcRgbIdx];         // Red
      scanlines[dstIdx + 1] = rgb[srcRgbIdx + 1]; // Green
      scanlines[dstIdx + 2] = rgb[srcRgbIdx + 2]; // Blue
      scanlines[dstIdx + 3] = alpha[srcAlphaIdx]; // Alpha
    }
  }

  const compressedData = zlib.deflateSync(scanlines);

  // PNG Header
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // Bit depth
  ihdr[9] = 6; // Color type (RGBA)
  ihdr[10] = 0; // Compression
  ihdr[11] = 0; // Filter
  ihdr[12] = 0; // Interlace

  const ihdrChunk = makeChunk('IHDR', ihdr);
  const idatChunk = makeChunk('IDAT', compressedData);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  const pngBuffer = Buffer.concat([sig, ihdrChunk, idatChunk, iendChunk]);

  fs.writeFileSync('public/MotionAge_Certificate.png', pngBuffer);
  console.log(`Successfully created real extracted certificate PNG at public/MotionAge_Certificate.png (${pngBuffer.length} bytes)`);

  // Clean up raw temp files
  try {
    fs.readdirSync('public').forEach(f => {
      if (f.endsWith('.raw') || f.endsWith('.bin') || f.endsWith('.jpg')) {
        fs.unlinkSync(`public/${f}`);
      }
    });
  } catch (e) {}
}

convertToPng();
