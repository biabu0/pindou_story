// 拼豆物语 - 音效生成器
// 运行: node tools/generate_audio.js
// 生成WAV格式音效到 assets/audio/

const fs = require('fs');
const path = require('path');

const SAMPLE_RATE = 44100;
const outDir = path.join(__dirname, '..', 'assets', 'audio');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

function writeWav(filename, samples) {
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = SAMPLE_RATE * numChannels * bitsPerSample / 8;
  const blockAlign = numChannels * bitsPerSample / 8;
  const dataSize = samples.length * blockAlign;
  const buffer = Buffer.alloc(44 + dataSize);

  // WAV header
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.floor(s * 32767), 44 + i * 2);
  }

  fs.writeFileSync(path.join(outDir, filename), buffer);
  console.log('  ✓ ' + filename);
}

function sine(freq, duration, amp) {
  const len = Math.floor(SAMPLE_RATE * duration);
  const samples = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    samples[i] = Math.sin(2 * Math.PI * freq * t) * (amp || 0.5);
    // 指数衰减
    samples[i] *= Math.exp(-t * 15);
  }
  return samples;
}

function mix(...arrays) {
  const len = Math.max(...arrays.map(a => a.length));
  const result = new Float32Array(len);
  for (const arr of arrays) {
    for (let i = 0; i < arr.length; i++) result[i] += arr[i];
  }
  return result;
}

function silence(duration) {
  return new Float32Array(Math.floor(SAMPLE_RATE * duration));
}

function delayed(arr, delaySec) {
  const pad = Math.floor(SAMPLE_RATE * delaySec);
  const result = new Float32Array(pad + arr.length);
  result.set(arr, pad);
  return result;
}

console.log('生成音效文件到 ' + outDir + '...\n');

// 1. 放置豆子 - 清脆嗒声
writeWav('bead_place.wav', sine(1200, 0.06, 0.3));

// 2. 移除豆子 - 低沉噗声
writeWav('bead_remove.wav', sine(400, 0.06, 0.2));

// 3. 按钮点击 - 柔和嘀声
writeWav('click.wav', mix(sine(600, 0.04, 0.15), sine(800, 0.04, 0.1)));

// 4. 提交熨烫 - 滑过声
{
  const noise = new Float32Array(Math.floor(SAMPLE_RATE * 0.3));
  for (let i = 0; i < noise.length; i++) {
    noise[i] = (Math.random() * 2 - 1) * 0.15 * Math.exp(-(i / SAMPLE_RATE) * 8);
  }
  writeWav('submit.wav', noise);
}

// 5. 金币 - 叮叮两声
writeWav('coin.wav', mix(
  sine(988, 0.08, 0.2),
  delayed(sine(1319, 0.08, 0.2), 0.06)
));

// 6. 3星评分 - 上升三音阶
writeWav('score3.wav', mix(
  sine(523, 0.18, 0.3),
  delayed(sine(659, 0.18, 0.3), 0.15),
  delayed(sine(784, 0.25, 0.3), 0.3)
));

// 7. 2星评分 - 上升两音
writeWav('score2.wav', mix(
  sine(523, 0.18, 0.3),
  delayed(sine(659, 0.18, 0.3), 0.15)
));

// 8. 1星评分 - 单音
writeWav('score1.wav', sine(523, 0.2, 0.3));

// 9. 0星评分 - 下降
writeWav('score0.wav', sine(300, 0.3, 0.1));

// 10. 查漏/纠错提示
writeWav('hint.wav', mix(sine(440, 0.06, 0.2), delayed(sine(660, 0.06, 0.2), 0.04)));

// 11. 菜单背景音乐（简单八音盒循环 8秒）
{
  const melody = [523,587,659,784,659,587,523,440,494,523,587,659,523,494,440,392];
  let music = new Float32Array(0);
  melody.forEach((freq, i) => {
    music = mix(music, delayed(sine(freq, 0.45, 0.08), i * 0.5));
  });
  writeWav('menu_bgm.wav', music);
}

// 12. 制作界面背景（安静和弦 8秒）
{
  const chord1 = mix(sine(262,4,0.02), sine(330,4,0.02), sine(392,4,0.02));
  const chord2 = mix(sine(220,4,0.02), sine(330,4,0.02), sine(392,4,0.02));
  writeWav('craft_bgm.wav', mix(chord1, delayed(chord2, 4)));
}

console.log('\n✅ 12个音效文件生成完成！');
console.log('位置: assets/audio/');
