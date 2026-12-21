// ===========================================================================
// rv32i.js — Gerçek RV32I komut kodlaması, küçük assembler, kod çözücü ve
// beş aşamalı pipeline benzetimcisi (tarayıcı ve Node doğrulaması için saf JS)
// ===========================================================================

export const OPCODES = {
  LUI: 0x37, AUIPC: 0x17, JAL: 0x6f, JALR: 0x67,
  BRANCH: 0x63, LOAD: 0x03, STORE: 0x23,
  OP_IMM: 0x13, OP: 0x33, FENCE: 0x0f, SYSTEM: 0x73,
};

const R_OPS = {
  add: [0x00, 0], sub: [0x20, 0], sll: [0x00, 1], slt: [0x00, 2], sltu: [0x00, 3],
  xor: [0x00, 4], srl: [0x00, 5], sra: [0x20, 5], or: [0x00, 6], and: [0x00, 7],
};
const I_ALU = { addi: 0, slti: 2, sltiu: 3, xori: 4, ori: 6, andi: 7 };
const LOADS = { lb: 0, lh: 1, lw: 2, lbu: 4, lhu: 5 };
const STORES = { sb: 0, sh: 1, sw: 2 };
const BRANCHES = { beq: 0, bne: 1, blt: 4, bge: 5, bltu: 6, bgeu: 7 };

export function encodeR(funct7, rs2, rs1, funct3, rd, opcode = OPCODES.OP) {
  return (((funct7 & 0x7f) << 25) | ((rs2 & 31) << 20) | ((rs1 & 31) << 15) | ((funct3 & 7) << 12) | ((rd & 31) << 7) | (opcode & 0x7f)) >>> 0;
}
export function encodeI(imm, rs1, funct3, rd, opcode = OPCODES.OP_IMM) {
  return ((((imm & 0xfff) << 20) | ((rs1 & 31) << 15) | ((funct3 & 7) << 12) | ((rd & 31) << 7) | (opcode & 0x7f)) >>> 0);
}
export function encodeS(imm, rs2, rs1, funct3 = 2, opcode = OPCODES.STORE) {
  const u = imm & 0xfff;
  return ((((u >> 5) & 0x7f) << 25 | ((rs2 & 31) << 20) | ((rs1 & 31) << 15) | ((funct3 & 7) << 12) | ((u & 0x1f) << 7) | (opcode & 0x7f)) >>> 0);
}
export function encodeB(imm, rs2, rs1, funct3, opcode = OPCODES.BRANCH) {
  const u = imm & 0x1fff;
  return (((((u >> 12) & 1) << 31) | (((u >> 5) & 0x3f) << 25) | ((rs2 & 31) << 20) | ((rs1 & 31) << 15) | ((funct3 & 7) << 12) | (((u >> 1) & 0xf) << 8) | (((u >> 11) & 1) << 7) | (opcode & 0x7f)) >>> 0);
}
export function encodeU(imm20, rd, opcode) {
  return ((((imm20 & 0xfffff) << 12) | ((rd & 31) << 7) | (opcode & 0x7f)) >>> 0);
}
export function encodeJ(imm, rd, opcode = OPCODES.JAL) {
  const u = imm & 0x1fffff;
  return (((((u >> 20) & 1) << 31) | (((u >> 1) & 0x3ff) << 21) | (((u >> 11) & 1) << 20) | (((u >> 12) & 0xff) << 12) | ((rd & 31) << 7) | (opcode & 0x7f)) >>> 0);
}

function sext(v, bits) {
  const m = 1 << (bits - 1);
  return ((v & ((1 << bits) - 1)) ^ m) - m;
}

export function regNum(s) {
  const m = /^x(\d+)$/i.exec(String(s).trim());
  if (!m) throw new Error(`Geçersiz yazmaç: ${s}`);
  const n = Number(m[1]);
  if (n < 0 || n > 31) throw new Error(`Yazmaç aralık dışı: ${s}`);
  return n;
}

export function decode(word) {
  const w = word >>> 0;
  const opcode = w & 0x7f;
  const rd = (w >>> 7) & 31;
  const funct3 = (w >>> 12) & 7;
  const rs1 = (w >>> 15) & 31;
  const rs2 = (w >>> 20) & 31;
  const funct7 = (w >>> 25) & 0x7f;
  const Iimm = sext(w >>> 20, 12);
  const Simm = sext(((w >>> 25) << 5) | ((w >>> 7) & 0x1f), 12);
  const Bimm = sext((((w >>> 31) & 1) << 12) | (((w >>> 7) & 1) << 11) | (((w >>> 25) & 0x3f) << 5) | (((w >>> 8) & 0xf) << 1), 13);
  const Jimm = sext((((w >>> 31) & 1) << 20) | (((w >>> 12) & 0xff) << 12) | (((w >>> 20) & 1) << 11) | (((w >>> 21) & 0x3ff) << 1), 21);
  const Uimm = (w & 0xfffff000) >>> 0;

  const base = { word: w, opcode, rd, funct3, rs1, rs2, funct7, rs1Name: `x${rs1}`, rs2Name: `x${rs2}`, rdName: `x${rd}`, usesRs1: false, usesRs2: false, writesRd: false, memRead: false, memWrite: false, isBranch: false, isJump: false, format: '?', mnemonic: '?', asm: `0x${w.toString(16).padStart(8, '0')}` };

  if (opcode === OPCODES.LUI) return { ...base, format: 'U', mnemonic: 'lui', imm: sext((w >>> 12) << 12, 32), imm20: w >>> 12, writesRd: true, asm: `lui x${rd}, 0x${(w >>> 12).toString(16)}` };
  if (opcode === OPCODES.AUIPC) return { ...base, format: 'U', mnemonic: 'auipc', imm: sext((w >>> 12) << 12, 32), imm20: w >>> 12, writesRd: true, asm: `auipc x${rd}, 0x${(w >>> 12).toString(16)}` };
  if (opcode === OPCODES.JAL) return { ...base, format: 'J', mnemonic: 'jal', imm: Jimm, writesRd: true, isJump: true, asm: `jal x${rd}, ${Jimm}` };
  if (opcode === OPCODES.JALR) return { ...base, format: 'I', mnemonic: 'jalr', imm: Iimm, usesRs1: true, writesRd: true, isJump: true, asm: `jalr x${rd}, ${Iimm}(x${rs1})` };
  if (opcode === OPCODES.BRANCH) {
    const nm = Object.keys(BRANCHES).find((k) => BRANCHES[k] === funct3) || 'branch';
    return { ...base, format: 'B', mnemonic: nm, imm: Bimm, usesRs1: true, usesRs2: true, isBranch: true, asm: `${nm} x${rs1}, x${rs2}, ${Bimm}` };
  }
  if (opcode === OPCODES.LOAD) {
    const nm = Object.keys(LOADS).find((k) => LOADS[k] === funct3) || 'lw';
    return { ...base, format: 'I', mnemonic: nm, imm: Iimm, usesRs1: true, writesRd: true, memRead: true, asm: `${nm} x${rd}, ${Iimm}(x${rs1})` };
  }
  if (opcode === OPCODES.STORE) {
    const nm = Object.keys(STORES).find((k) => STORES[k] === funct3) || 'sw';
    return { ...base, format: 'S', mnemonic: nm, imm: Simm, usesRs1: true, usesRs2: true, memWrite: true, asm: `${nm} x${rs2}, ${Simm}(x${rs1})` };
  }
  if (opcode === OPCODES.OP_IMM) {
    if (funct3 === 1) {
      const shamt = (w >>> 20) & 31;
      const arith = (w >>> 30) & 1;
      const nm = arith ? 'srai' : 'srli';
      return { ...base, format: 'I', mnemonic: nm, imm: shamt, shamt, funct7: arith ? 0x20 : 0, usesRs1: true, writesRd: true, asm: `${nm} x${rd}, x${rs1}, ${shamt}` };
    }
    if (funct3 === 5) {
      const shamt = (w >>> 20) & 31;
      return { ...base, format: 'I', mnemonic: 'slli', imm: shamt, shamt, funct7: 0, usesRs1: true, writesRd: true, asm: `slli x${rd}, x${rs1}, ${shamt}` };
    }
    const nm = Object.keys(I_ALU).find((k) => I_ALU[k] === funct3) || 'addi';
    return { ...base, format: 'I', mnemonic: nm, imm: Iimm, usesRs1: true, writesRd: true, asm: `${nm} x${rd}, x${rs1}, ${Iimm}` };
  }
  if (opcode === OPCODES.OP) {
    const nm = Object.keys(R_OPS).find((k) => R_OPS[k][0] === funct7 && R_OPS[k][1] === funct3);
    if (nm) return { ...base, format: 'R', mnemonic: nm, imm: 0, usesRs1: true, usesRs2: true, writesRd: true, asm: `${nm} x${rd}, x${rs1}, x${rs2}` };
    return { ...base, asm: `bilinmeyen 0x${w.toString(16).padStart(8, '0')}` };
  }
  if (opcode === OPCODES.SYSTEM) return { ...base, format: 'I', mnemonic: w === 0x00000073 ? 'ecall' : 'system', imm: Iimm, asm: w === 0x00000073 ? 'ecall' : `system 0x${w.toString(16)}` };
  if (opcode === OPCODES.FENCE) return { ...base, format: 'I', mnemonic: 'fence', imm: Iimm, asm: 'fence' };
  return base;
}

export function disassemble(word) {
  return decode(word).asm;
}

/** İki geçişli küçük assembler: etiketli satırları 32 bit RV32I makine koduna çevirir. */
export function assemble(lines) {
  const labels = new Map();
  const items = [];
  let pc = 0;
  for (const raw of lines) {
    let line = String(raw).replace(/#.*$/, '').replace(/;.*$/, '').trim();
    if (!line) continue;
    const lm = /^([A-Za-z_]\w*):(.*)$/.exec(line);
    if (lm) { labels.set(lm[1], pc); line = lm[2].trim(); }
    if (!line) continue;
    items.push({ pc, line });
    pc += 4;
  }
  const out = [];
  for (const { pc: at, line } of items) {
    const parts = line.replace(/,/g, ' ').split(/\s+/).filter(Boolean);
    let mn = parts[0].toLowerCase();
    const args = parts.slice(1);
    let word;
    if (mn === '.word') word = Number(args[0]) >>> 0;
    else {
      if (mn === 'nop') { word = encodeI(0, 0, 0, 0); out.push({ pc: at, word, text: line }); continue; }
      if (mn === 'j') { mn = 'jal'; args.unshift('x0'); }
      if (mn in R_OPS) {
        const [f7, f3] = R_OPS[mn];
        word = encodeR(f7, regNum(args[2]), regNum(args[1]), f3, regNum(args[0]), OPCODES.OP);
      } else if (mn in I_ALU) {
        word = encodeI(Number(args[2]), regNum(args[1]), I_ALU[mn], regNum(args[0]), OPCODES.OP_IMM);
      } else if (mn === 'slli' || mn === 'srli' || mn === 'srai') {
        const f3 = mn === 'slli' ? 1 : 5;
        const f7 = mn === 'srai' ? 0x20 : 0;
        word = ((f7 << 25) | ((Number(args[2]) & 31) << 20) | (regNum(args[1]) << 15) | (f3 << 12) | (regNum(args[0]) << 7) | OPCODES.OP_IMM) >>> 0;
      } else if (mn === 'lui' || mn === 'auipc') {
        const imm20 = parseInt(args[1], 0) & 0xfffff;
        word = encodeU(imm20, regNum(args[0]), mn === 'lui' ? OPCODES.LUI : OPCODES.AUIPC);
      } else if (mn === 'jal') {
        const off = labels.has(args[1]) ? labels.get(args[1]) - at : Number(args[1]);
        word = encodeJ(off, regNum(args[0]), OPCODES.JAL);
      } else if (mn === 'jalr') {
        const m = /^(-?\d+)\((.+)\)$/.exec(args[1] || '');
        const imm = m ? Number(m[1]) : Number(args[1] || 0);
        const base = m ? regNum(m[2]) : regNum(args[2] || 'x1');
        word = encodeI(imm, base, 0, regNum(args[0]), OPCODES.JALR);
      } else if (mn in BRANCHES) {
        const off = labels.has(args[2]) ? labels.get(args[2]) - at : Number(args[2]);
        word = encodeB(off, regNum(args[1]), regNum(args[0]), BRANCHES[mn]);
      } else if (mn in LOADS) {
        const m = /^(-?\d+)\((.+)\)$/.exec(args[1]);
        word = encodeI(Number(m[1]), regNum(m[2]), LOADS[mn], regNum(args[0]), OPCODES.LOAD);
      } else if (mn in STORES) {
        const m = /^(-?\d+)\((.+)\)$/.exec(args[1]);
        word = encodeS(Number(m[1]), regNum(args[0]), regNum(m[2]), STORES[mn]);
      } else {
        throw new Error(`Bilinmeyen komut: ${line}`);
      }
    }
    out.push({ pc: at, word: word >>> 0, text: line });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Program ön ayarları — her biri gerçek RV32I komutlarıyla monte edilir
// ---------------------------------------------------------------------------
export const PROGRAMS = {
  sum10: {
    id: 'sum10',
    title: '1..10 Toplamı',
    desc: '1’den 10’a kadar sayıları toplar; sonucu (55 = 0x37) GPIO adresine yazar.',
    expect: 'x1 = 55 (0x37), MEM[0x100] = 55',
    lines: [
      'addi x1, x0, 0      # toplam',
      'addi x2, x0, 1      # sayac',
      'addi x3, x0, 11     # sinir',
      'loop: add x1, x1, x2',
      'addi x2, x2, 1',
      'blt x2, x3, loop',
      'sw x1, 256(x0)      # 0x100 = GPIO',
      'jal x0, 0           # dur',
    ],
    initMem: {},
  },
  loaduse: {
    id: 'loaduse',
    title: 'Load-Use',
    desc: 'Bellekten okunan değeri hemen kullanan komut: bir çevrimlik kabarcık ve ileri besleme.',
    expect: 'x2 = 40, x3 = 80, x4 = 85, MEM[0x100] = 85',
    lines: [
      'addi x1, x0, 40',
      'sw x1, 64(x0)       # MEM[0x40] = 40',
      'lw x2, 64(x0)',
      'add x3, x2, x2      # load-use → 1 kabarcık',
      'addi x4, x3, 5',
      'sw x4, 256(x0)',
      'jal x0, 0',
    ],
    initMem: {},
  },
  arraysum: {
    id: 'arraysum',
    title: 'Dizi Toplamı',
    desc: '0x20 adresindeki 5 elemanlı diziyi (3, 7, 11, 15, 19) döngüyle toplar.',
    expect: 'x3 = 55 (0x37), MEM[0x100] = 55',
    lines: [
      'addi x1, x0, 32     # ptr = 0x20',
      'addi x2, x0, 5      # n = 5',
      'addi x3, x0, 0      # toplam',
      'loop: lw x4, 0(x1)',
      'add x3, x3, x4',
      'addi x1, x1, 4',
      'addi x2, x2, -1',
      'bne x2, x0, loop',
      'sw x3, 256(x0)',
      'jal x0, 0',
    ],
    initMem: { 0x20: 3, 0x24: 7, 0x28: 11, 0x2c: 15, 0x30: 19 },
  },
  fib: {
    id: 'fib',
    title: 'Fibonacci',
    desc: '10 iterasyonda Fibonacci dizisinin 11. terimini hesaplar.',
    expect: 'x5 = 89 (0x59), MEM[0x100] = 89',
    lines: [
      'addi x1, x0, 0      # a = 0',
      'addi x2, x0, 1      # b = 1',
      'addi x3, x0, 0      # i = 0',
      'addi x4, x0, 10     # n = 10',
      'loop: add x5, x1, x2',
      'addi x1, x2, 0',
      'addi x2, x5, 0',
      'addi x3, x3, 1',
      'blt x3, x4, loop',
      'sw x5, 256(x0)',
      'jal x0, 0',
    ],
    initMem: {},
  },
};

export function assembleProgram(id) {
  const p = PROGRAMS[id] || PROGRAMS.sum10;
  const code = assemble(p.lines);
  return { ...p, code };
}

// ---------------------------------------------------------------------------
// Beş aşamalı pipeline benzetimcisi
// ---------------------------------------------------------------------------
const S32 = (v) => v | 0;
const U32 = (v) => v >>> 0;
const NOP = 0x00000013; // addi x0, x0, 0

export function createCPU(programId = 'sum10') {
  const prog = assembleProgram(programId);
  const imem = prog.code.map((c) => c.word);
  const mem = new Uint8Array(1024);
  for (const [addr, val] of Object.entries(prog.initMem || {})) {
    const a = Number(addr);
    mem[a] = val & 0xff; mem[a + 1] = (val >>> 8) & 0xff; mem[a + 2] = (val >>> 16) & 0xff; mem[a + 3] = (val >>> 24) & 0xff;
  }
  const regs = new Int32Array(32);
  const cpu = {
    program: prog, imem, mem, regs,
    pc: 0, cycle: 0, retired: 0,
    halted: false,
    ifid: null, idex: null, exmem: null, memwb: null,
    stalls: 0, forwards: 0, flushes: 0,
    last: null, log: [],
  };
  return cpu;
}

function readMemWord(mem, addr) {
  const a = addr & 0x3ff;
  return (mem[a] | (mem[(a + 1) & 0x3ff] << 8) | (mem[(a + 2) & 0x3ff] << 16) | (mem[(a + 3) & 0x3ff] << 24)) | 0;
}
function writeMemWord(mem, addr, val) {
  for (let i = 0; i < 4; i++) mem[(addr + i) & 0x3ff] = (val >>> (8 * i)) & 0xff;
}
function memLoad(mem, addr, funct3) {
  const a = addr & 0x3ff;
  if (funct3 === 2) return readMemWord(mem, a);
  if (funct3 === 0) return (mem[a] << 24) >> 24;
  if (funct3 === 4) return mem[a];
  if (funct3 === 1) return (((mem[a] | (mem[(a + 1) & 0x3ff] << 8)) << 16) >> 16);
  if (funct3 === 5) return mem[a] | (mem[(a + 1) & 0x3ff] << 8);
  return readMemWord(mem, a);
}
function memStore(mem, addr, funct3, val) {
  const a = addr & 0x3ff;
  if (funct3 === 2) { writeMemWord(mem, a, val); return; }
  if (funct3 === 1) { mem[a] = val & 0xff; mem[(a + 1) & 0x3ff] = (val >>> 8) & 0xff; return; }
  mem[a] = val & 0xff;
}

function aluCalc(d, a, b) {
  const f3 = d.funct3, f7 = d.funct7;
  switch (d.mnemonic) {
    case 'add': case 'addi': return S32(a + b);
    case 'sub': return S32(a - b);
    case 'sll': case 'slli': return S32(U32(a) << (b & 31));
    case 'slt': case 'slti': return S32(a) < S32(b) ? 1 : 0;
    case 'sltu': case 'sltiu': return U32(a) < U32(b) ? 1 : 0;
    case 'xor': case 'xori': return S32(a ^ b);
    case 'or': case 'ori': return S32(a | b);
    case 'and': case 'andi': return S32(a & b);
    case 'srl': case 'srli': return S32(U32(a) >>> (b & 31));
    case 'sra': case 'srai': return S32(a >> (b & 31));
  }
  // opcode tabanlı yedek (isim eşleşmezse)
  if (f3 === 0) return S32(f7 === 0x20 && d.opcode === OPCODES.OP ? a - b : a + b);
  return S32(a + b);
}

function branchTaken(d, a, b) {
  switch (d.funct3) {
    case 0: return a === b;
    case 1: return a !== b;
    case 4: return S32(a) < S32(b);
    case 5: return S32(a) >= S32(b);
    case 6: return U32(a) < U32(b);
    case 7: return U32(a) >= U32(b);
  }
  return false;
}

/**
 * Bir saat çevrimi ilerletir. Dönüş: bu çevrimde olan bitenlerin anlık görüntüsü.
 * Aşama sırası: WB → MEM → EX → ID → IF (aşamalar arası yazmaçlar korunur).
 */
export function stepCPU(cpu) {
  if (cpu.halted) return { cycle: cpu.cycle, halted: true };
  const events = { wb: null, mem: null, ex: null, id: null, if: null, forwards: [], stall: false, flush: false };
  const writes = [];

  // 1) WB — yazmaç dosyasına yaz
  const wbIn = cpu.memwb;
  if (wbIn && wbIn.valid) {
    if (wbIn.regWrite && wbIn.rd !== 0) {
      cpu.regs[wbIn.rd] = S32(wbIn.value);
      writes.push({ rd: wbIn.rd, value: S32(wbIn.value), pc: wbIn.pc });
    }
    cpu.retired++;
    events.wb = { pc: wbIn.pc, rd: wbIn.rd, value: S32(wbIn.value), regWrite: wbIn.regWrite, asm: wbIn.asm, isHalt: wbIn.isHalt };
    if (wbIn.isHalt) cpu.halted = true;
  }

  // 2) MEM — veri belleği
  let newMemWb = { valid: false };
  const exM = cpu.exmem;
  if (exM && exM.valid) {
    let value = exM.alu;
    if (exM.memRead) value = memLoad(cpu.mem, exM.alu, exM.funct3);
    if (exM.memWrite) memStore(cpu.mem, exM.alu, exM.funct3, exM.stData);
    newMemWb = {
      valid: true, pc: exM.pc, rd: exM.rd, regWrite: exM.regWrite, value: S32(value),
      memRead: exM.memRead, memWrite: exM.memWrite, asm: exM.asm, isHalt: exM.isHalt,
    };
    events.mem = { pc: exM.pc, asm: exM.asm, memRead: exM.memRead, memWrite: exM.memWrite, addr: U32(exM.alu), value: S32(value), rd: exM.rd };
  }

  // 3) EX — ALU, ileri besleme, dal çözümü
  let newExMem = { valid: false };
  let redirect = null;
  let exResultForForward = 0;
  const exD = cpu.idex;
  if (exD && exD.valid) {
    let a = exD.rs1Val, b = exD.rs2Val;
    const fwd = [];
    // EX/MEM ileri beslemesi (yükleme olmayan sonuçlar)
    if (exM && exM.valid && exM.regWrite && exM.rd !== 0 && !exM.memRead) {
      if (exD.usesRs1 && exD.rs1 === exM.rd) { a = exM.alu; fwd.push({ reg: exD.rs1, from: 'EX/MEM', to: 'EX' }); }
      if (exD.usesRs2 && exD.rs2 === exM.rd) { b = exM.alu; fwd.push({ reg: exD.rs2, from: 'EX/MEM', to: 'EX' }); }
    }
    // MEM/WB ileri beslemesi
    if (wbIn && wbIn.valid && wbIn.regWrite && wbIn.rd !== 0) {
      if (exD.usesRs1 && exD.rs1 === wbIn.rd) { a = wbIn.value; fwd.push({ reg: exD.rs1, from: 'MEM/WB', to: 'EX' }); }
      if (exD.usesRs2 && exD.rs2 === wbIn.rd) { b = wbIn.value; fwd.push({ reg: exD.rs2, from: 'MEM/WB', to: 'EX' }); }
    }
    if (fwd.length) { cpu.forwards += fwd.length; events.forwards.push(...fwd); }

    // I-tipi komutlarda (addi, yükleme, saklama adresi, jalr) ikinci işlenen hemen değerdir.
    // Yükleme/saklama için b, belleğe yazılacak veri (rs2) olarak kalır; adres için y = imm kullanılır.
    const immOp = exD.opcode === OPCODES.OP_IMM || exD.opcode === OPCODES.LOAD || exD.opcode === OPCODES.STORE || exD.opcode === OPCODES.JALR;
    const y = immOp ? exD.imm : b;
    let alu = 0;
    let taken = false, target = 0;
    if (exD.isJump) {
      taken = true;
      if (exD.mnemonic === 'jal') { alu = S32(exD.pc + 4); target = S32(exD.pc + exD.imm); }
      else { alu = S32(exD.pc + 4); target = S32((a + exD.imm) & ~1); }
    } else if (exD.isBranch) {
      taken = branchTaken(exD, a, b);
      alu = 0;
      target = S32(exD.pc + exD.imm);
    } else if (exD.mnemonic === 'lui') {
      alu = S32(exD.imm);
    } else if (exD.mnemonic === 'auipc') {
      alu = S32(exD.pc + exD.imm);
    } else {
      alu = aluCalc(exD, a, y);
    }
    exResultForForward = alu;
    newExMem = {
      valid: true, pc: exD.pc, rd: exD.rd, regWrite: exD.writesRd && exD.rd !== 0,
      memRead: exD.memRead, memWrite: exD.memWrite, funct3: exD.funct3,
      alu: S32(alu), stData: S32(b), asm: exD.asm,
      isHalt: exD.mnemonic === 'jal' && exD.rd === 0 && exD.imm === 0,
      aVal: S32(a), bVal: S32(b),
    };
    events.ex = { pc: exD.pc, asm: exD.asm, mnemonic: exD.mnemonic, alu: S32(alu), a: S32(a), b: S32(b), taken, target: taken ? target : 0, fwd };
    if (taken) redirect = target;
    // 4) Tehlike denetimi (ID aşamasındaki komut bu yüklemeyi hemen kullanıyor mu?)
    // Not: ID aşaması, mevcut EX'teki komutun yükleme olması durumunda durdurulur.
  } else {
    events.ex = null;
  }

  // 4) ID — kod çözme + tehlike algılama
  const ifD = cpu.ifid;
  let newIdex = { valid: false };
  let stall = false;
  let decodedId = null;
  if (ifD && ifD.valid) {
    decodedId = decode(ifD.instr);
    if (exD && exD.valid && exD.memRead && exD.rd !== 0 &&
        ((decodedId.usesRs1 && decodedId.rs1 === exD.rd) || (decodedId.usesRs2 && decodedId.rs2 === exD.rd))) {
      stall = true;
    }
  }
  if (stall) {
    cpu.stalls++;
    events.stall = true;
    newIdex = { valid: false };               // EX'e kabarcık girer
    events.id = { stall: true, asm: decodedId?.asm || '' };
  } else if (decodedId) {
    const rs1Val = decodedId.rs1 === 0 ? 0 : cpu.regs[decodedId.rs1];
    const rs2Val = decodedId.rs2 === 0 ? 0 : cpu.regs[decodedId.rs2];
    newIdex = { valid: true, ...decodedId, pc: ifD.pc, rs1Val, rs2Val };
    events.id = { pc: ifD.pc, asm: decodedId.asm, mnemonic: decodedId.mnemonic, stall: false };
  } else {
    events.id = null;
  }

  if (redirect !== null) {
    // Alınan dal / atlama: ID’deki yanlış yoldan getirilmiş komutu da kabarcığa çevir
    newIdex = { valid: false };
    events.id = { flushed: true };
  }

  // 5) IF — komut getirme
  let newIfid = { valid: false };
  let newPc = cpu.pc;
  if (redirect !== null) {
    cpu.flushes++;
    events.flush = true;
    newIfid = { valid: false };
    newPc = redirect;
  } else if (stall) {
    newIfid = ifD;                // mevcut komut ID'de bekler
    newPc = cpu.pc;               // PC donar
  } else if (!cpu.halted) {
    const idx = (cpu.pc >>> 2) % Math.max(1, cpu.imem.length);
    const word = cpu.pc >= 0 && idx < cpu.imem.length && cpu.pc < cpu.imem.length * 4 ? cpu.imem[idx] : NOP;
    newIfid = { valid: true, pc: cpu.pc, instr: word };
    newPc = S32(cpu.pc + 4);
    events.if = { pc: cpu.pc, instr: word, asm: disassemble(word) };
  }

  // Aşama yazmaçlarını güncelle
  cpu.memwb = newMemWb;
  cpu.exmem = newExMem;
  cpu.idex = newIdex;
  cpu.ifid = newIfid;
  cpu.pc = newPc;
  cpu.cycle++;
  events.cycle = cpu.cycle;
  events.halted = cpu.halted;
  events.pc = cpu.pc;
  events.writes = writes;
  cpu.last = events;
  if (cpu.log.length < 400) cpu.log.push(events);
  return events;
}

/** Programı duraya (jal x0, 0 emekliye ayrılana) kadar çalıştırır. */
export function runCPU(cpu, maxCycles = 300) {
  let guard = 0;
  while (!cpu.halted && guard++ < maxCycles) stepCPU(cpu);
  return cpu;
}

export function formatState(cpu) {
  const stage = (s, name) => s && s.valid ? { name, pc: s.pc, asm: s.asm || disassemble(s.instr || s.word || 0) } : { name, pc: null, asm: '—' };
  return {
    cycle: cpu.cycle, pc: cpu.pc, retired: cpu.retired, halted: cpu.halted,
    stalls: cpu.stalls, forwards: cpu.forwards, flushes: cpu.flushes,
    stages: [stage(cpu.ifid, 'IF'), stage(cpu.idex, 'ID'), stage(cpu.exmem, 'EX'), stage(cpu.memwb, 'MEM'), stage(null, 'WB')],
  };
}
