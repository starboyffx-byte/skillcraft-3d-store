const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]]);

function rsGenerator(deg) {
  let g = [1];
  for (let i = 0; i < deg; i++) {
    const next = new Array(g.length + 1).fill(0);
    for (let j = 0; j < g.length; j++) {
      next[j] ^= g[j];
      next[j + 1] ^= gfMul(g[j], GF_EXP[i]);
    }
    g = next;
  }
  return g;
}

function rsRemainder(data, ecCount) {
  const gen = rsGenerator(ecCount);
  const res = data.concat(new Array(ecCount).fill(0));
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 1; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], coef);
    }
  }
  return res.slice(data.length);
}

const VERSIONS = [
  [1, 21, 19, 7], [2, 25, 34, 10], [3, 29, 55, 15], [4, 33, 80, 20],
  [5, 37, 108, 26], [6, 41, 136, 18], [7, 45, 156, 20], [8, 49, 194, 24],
  [9, 53, 232, 30], [10, 57, 274, 18]
];

function chooseVersion(byteLen) {
  for (const [v, sz, cap, ec] of VERSIONS) {
    const hdr = v >= 10 ? 2 : 1;
    if (byteLen + hdr + 1 <= cap) return { version: v, size: sz, dataCap: cap, ecPerBlock: ec };
  }
  return { version: 10, size: 57, dataCap: 274, ecPerBlock: 18 };
}

function buildMatrix(text) {
  const bytes = Array.from(new TextEncoder().encode(text));
  const { version, size, dataCap, ecPerBlock } = chooseVersion(bytes.length);
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  pushBits(4, 4);
  pushBits(bytes.length, version >= 10 ? 16 : 8);
  for (const b of bytes) pushBits(b, 8);
  for (let i = 0; i < 4 && bits.length < dataCap * 8; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
    codewords.push(val);
  }
  let padIdx = 0;
  while (codewords.length < dataCap) {
    codewords.push(padIdx % 2 === 0 ? 0xec : 0x11);
    padIdx++;
  }
  const blocks = version >= 6 ? (version >= 8 ? 4 : 2) : 1;
  const baseLen = Math.floor(codewords.length / blocks);
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let b = 0; b < blocks; b++) {
    const len = baseLen + (b >= blocks - (codewords.length % blocks) ? 1 : 0);
    const slice = codewords.slice(offset, offset + len);
    offset += len;
    dataBlocks.push(slice);
    ecBlocks.push(rsRemainder(slice, ecPerBlock));
  }
  const finalBytes = [];
  const maxD = Math.max(...dataBlocks.map((d) => d.length));
  for (let i = 0; i < maxD; i++) for (const b of dataBlocks) if (i < b.length) finalBytes.push(b[i]);
  for (let i = 0; i < ecPerBlock; i++) for (const e of ecBlocks) finalBytes.push(e[i]);

  const m = Array.from({ length: size }, () => new Array(size).fill(null));
  const setRes = (r, c, v) => {
    if (r >= 0 && r < size && c >= 0 && c < size) m[r][c] = v ? 1 : 0;
  };
  const placeFinder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        if (r === -1 || r === 7 || c === -1 || c === 7) setRes(r0 + r, c0 + c, 0);
        else {
          const on = r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
          setRes(r0 + r, c0 + c, on ? 1 : 0);
        }
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);
  for (let i = 8; i < size - 8; i++) {
    setRes(6, i, i % 2 === 0 ? 1 : 0);
    setRes(i, 6, i % 2 === 0 ? 1 : 0);
  }
  if (version >= 2) {
    const p = size - 7;
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        setRes(p + r, p + c, Math.max(Math.abs(r), Math.abs(c)) !== 1 ? 1 : 0);
      }
    }
  }
  const fmtReserve = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
  ];
  for (const [r, c] of fmtReserve) if (m[r][c] === null) m[r][c] = 0;
  for (let i = 0; i < 8; i++) {
    if (m[8][size - 1 - i] === null) m[8][size - 1 - i] = 0;
    if (m[size - 1 - i][8] === null) m[size - 1 - i][8] = 0;
  }
  m[size - 8][8] = 1;

  const isReserved = m.map((row) => row.map((v) => v !== null));
  const stream = [];
  for (const b of finalBytes) for (let i = 7; i >= 0; i--) stream.push((b >> i) & 1);
  let bitIdx = 0;
  let dir = -1;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < size; step++) {
      const r = dir === -1 ? size - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (!isReserved[r][c]) {
          const bit = bitIdx < stream.length ? stream[bitIdx++] : 0;
          const mask = (r + c) % 2 === 0 ? 1 : 0;
          m[r][c] = bit ^ mask;
        }
      }
    }
    dir = -dir;
  }
  let fmt = 0x5412;
  const fBits = [];
  for (let i = 14; i >= 0; i--) fBits.push((fmt >> i) & 1);
  for (let i = 0; i < 15; i++) {
    const [r, c] = fmtReserve[i];
    m[r][c] = fBits[i];
  }
  for (let i = 0; i < 7; i++) m[size - 1 - i][8] = fBits[i];
  for (let i = 7; i < 15; i++) m[8][size - 15 + i] = fBits[i];
  return m;
}

export function generateQrSvg(text, boxSize = 200) {
  const mat = buildMatrix(text);
  const n = mat.length;
  const quiet = 3;
  const total = n + quiet * 2;
  let d = "";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (mat[r][c]) d += `M${c + quiet},${r + quiet}h1v1h-1z`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${boxSize}" height="${boxSize}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${d}" fill="#0a090d"/></svg>`;
}
