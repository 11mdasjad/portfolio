const { createCanvas } = require('@napi-rs/canvas');
const fs = require('fs');
const path = require('path');

const width = 1920;
const height = 1080;
const frames = 60;
const outDir = path.join(__dirname, '../public/frames');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

for (let i = 1; i <= frames; i++) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#050510'; // deep navy/black
  ctx.fillRect(0, 0, width, height);
  
  const progress = i / frames;
  const cx = width / 2;
  const cy = height / 2;
  
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(progress * Math.PI * 2);
  
  // Electric Blue
  ctx.strokeStyle = `rgba(0, 212, 255, ${0.3 + Math.sin(progress * Math.PI) * 0.3})`;
  ctx.lineWidth = 4;
  for (let j = 0; j < 30; j++) {
    const angle = (j / 30) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(
      Math.cos(angle) * 500, Math.sin(angle) * 500 * Math.sin(progress * Math.PI),
      Math.cos(angle * progress) * 800, Math.sin(angle) * 800,
      Math.cos(angle) * 1200, Math.sin(angle) * 1200
    );
    ctx.stroke();
  }
  
  // Neon Orange
  ctx.strokeStyle = `rgba(255, 106, 0, ${0.4 + Math.cos(progress * Math.PI) * 0.4})`;
  ctx.lineWidth = 2;
  for (let j = 0; j < 15; j++) {
    ctx.beginPath();
    ctx.arc(0, 0, 100 + j * 60 + Math.sin(progress * Math.PI) * 100, 0, Math.PI * 2);
    ctx.stroke();
  }
  
  // Particles
  ctx.fillStyle = '#ffffff';
  for (let p = 0; p < 100; p++) {
    const r = (p * 452) % 1000;
    const theta = (p * 32) % (Math.PI * 2) + progress * Math.PI;
    const x = Math.cos(theta) * r;
    const y = Math.sin(theta) * r;
    ctx.beginPath();
    ctx.arc(x, y, (p % 3) + 1, 0, Math.PI * 2);
    ctx.fill();
  }
  
  ctx.restore();
  
  const buffer = canvas.toBuffer('image/webp');
  const filename = `${String(i).padStart(4, '0')}.webp`;
  fs.writeFileSync(path.join(outDir, filename), buffer);
  console.log(`Generated ${filename}`);
}
