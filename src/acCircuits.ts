// AC / capacitor circuit problem generators ("Váltakozó áramú elektrotechnika").
// Same output shape as the DC generators in circuits.ts. Only types are imported
// from circuits.ts (circuits.ts imports this file at runtime).

import type {
  Circuit,
  CircuitFigure,
  CircuitNode,
  CircuitPoint,
  CircuitQuestion,
  CircuitResistor,
  CircuitSource,
  TopologyType
} from './circuits';

type CircuitData = Omit<Circuit, 'id' | 'typeId'>;
type ElementKind = 'R' | 'L' | 'C' | 'M';

interface ElementSpec {
  id: string;
  kind: ElementKind;
  label: string;
  value: number;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const TWO_PI = 2 * Math.PI;

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Round to a sensible number of decimals depending on magnitude
function nice(v: number): number {
  const a = Math.abs(v);
  const digits = a >= 1000 ? 1 : a >= 100 ? 1 : a >= 10 ? 2 : a >= 1 ? 3 : 4;
  const f = Math.pow(10, digits);
  return Math.round((v + Number.EPSILON) * f) / f;
}

// Short number for explanations
function s(v: number): string {
  return String(nice(v));
}

const deg = (rad: number) => (rad * 180) / Math.PI;

function question(key: string, prompt: string, answer: number, unit: string, explanation: string): CircuitQuestion {
  const a = nice(answer);
  return { key, prompt, answer: a, unit, tolerance: 0.02 * Math.abs(a) + 0.01 * Math.pow(10, -Math.max(0, Math.ceil(-Math.log10(Math.abs(a) || 1)))), explanation };
}

function acSource(U: number, f: number, x1: number, x2: number, y: number): CircuitSource {
  return { label: `U=${U}V, f=${f}Hz`, value: U, x1, y1: y, x2, y2: y, ac: true };
}

function dcSource(U: number, x1: number, x2: number, y: number): CircuitSource {
  return { label: `U=${U}V`, value: U, x1, y1: y, x2, y2: y };
}

function fmtL(mH: number): string {
  return `L=${mH}mH`;
}

function fmtC(uF: number): string {
  return uF < 1 ? `C=${Math.round(uF * 1000)}nF` : `C=${uF}µF`;
}

// ---------------------------------------------------------------------------
// Layout builders
// ---------------------------------------------------------------------------

// Elements in series on the top, source along the bottom.
function seriesLayout(elems: ElementSpec[], source: (x1: number, x2: number, y: number) => CircuitSource) {
  const n = elems.length;
  const x0 = 40, pitch = 110, y = 60, bottomY = 160;
  const nodes: CircuitNode[] = [];
  for (let i = 0; i <= n; i++) nodes.push({ id: `P${i}`, x: x0 + i * pitch, y });
  nodes.push({ id: 'Dend', x: x0 + n * pitch, y: bottomY });
  nodes.push({ id: 'Dstart', x: x0, y: bottomY });
  const resistors: CircuitResistor[] = elems.map((e, i) => ({
    id: e.id, label: e.label, value: e.value, kind: e.kind,
    x1: nodes[i].x, y1: y, x2: nodes[i + 1].x, y2: y
  }));
  const wires = [[`P${n}`, 'Dend'], ['Dstart', 'P0']];
  return {
    nodes, wires, resistors, points: [] as CircuitPoint[],
    source: source(x0, x0 + n * pitch, bottomY),
    viewBox: { w: 2 * x0 + n * pitch, h: 200 }
  };
}

// Elements side by side (parallel rows), source along the bottom.
function parallelLayout(elems: ElementSpec[], source: (x1: number, x2: number, y: number) => CircuitSource) {
  const leftX = 60, rightX = 300, topY = 45, step = 55;
  const ys = elems.map((_, i) => topY + i * step);
  const lastY = ys[ys.length - 1];
  const bottomY = lastY + 60;
  const nodes: CircuitNode[] = [];
  const wires: string[][] = [];
  const resistors: CircuitResistor[] = [];
  elems.forEach((e, i) => {
    nodes.push({ id: `L${i}`, x: leftX, y: ys[i] }, { id: `R${i}`, x: rightX, y: ys[i] });
    resistors.push({ id: e.id, label: e.label, value: e.value, kind: e.kind, x1: leftX + 40, y1: ys[i], x2: rightX - 40, y2: ys[i] });
    nodes.push({ id: `Ls${i}`, x: leftX + 40, y: ys[i] }, { id: `Re${i}`, x: rightX - 40, y: ys[i] });
    wires.push([`L${i}`, `Ls${i}`], [`Re${i}`, `R${i}`]);
    if (i > 0) wires.push([`L${i - 1}`, `L${i}`], [`R${i - 1}`, `R${i}`]);
  });
  nodes.push({ id: 'Lbot', x: leftX, y: bottomY }, { id: 'Rbot', x: rightX, y: bottomY });
  wires.push([`L${elems.length - 1}`, 'Lbot'], [`R${elems.length - 1}`, 'Rbot']);
  return {
    nodes, wires, resistors, points: [] as CircuitPoint[],
    source: source(leftX, rightX, bottomY),
    viewBox: { w: 360, h: bottomY + 40 }
  };
}

// First element in series with a parallel pair (e.g. C1 + (C2 || C3)).
function seriesParallelLayout(
  first: ElementSpec,
  pair: [ElementSpec, ElementSpec],
  source: (x1: number, x2: number, y: number) => CircuitSource
) {
  const aX = 40, bX = 150, cX = 300, midY = 90, topY = 50, botY = 130, bottomY = 190;
  const nodes: CircuitNode[] = [
    { id: 'A', x: aX, y: midY }, { id: 'B', x: bX, y: midY }, { id: 'C', x: cX, y: midY },
    { id: 'Btop', x: bX, y: topY }, { id: 'Bbot', x: bX, y: botY },
    { id: 'Ctop', x: cX, y: topY }, { id: 'Cbot', x: cX, y: botY },
    { id: 'S1s', x: bX + 35, y: topY }, { id: 'S1e', x: cX - 35, y: topY },
    { id: 'S2s', x: bX + 35, y: botY }, { id: 'S2e', x: cX - 35, y: botY },
    { id: 'A2', x: aX, y: bottomY }, { id: 'C2', x: cX, y: bottomY }
  ];
  const resistors: CircuitResistor[] = [
    { id: first.id, label: first.label, value: first.value, kind: first.kind, x1: aX, y1: midY, x2: bX, y2: midY },
    { id: pair[0].id, label: pair[0].label, value: pair[0].value, kind: pair[0].kind, x1: bX + 35, y1: topY, x2: cX - 35, y2: topY },
    { id: pair[1].id, label: pair[1].label, value: pair[1].value, kind: pair[1].kind, x1: bX + 35, y1: botY, x2: cX - 35, y2: botY }
  ];
  const wires = [
    ['Btop', 'B'], ['B', 'Bbot'], ['Btop', 'S1s'], ['Bbot', 'S2s'],
    ['S1e', 'Ctop'], ['S2e', 'Cbot'], ['Ctop', 'C'], ['C', 'Cbot'],
    ['Cbot', 'C2'], ['A2', 'A']
  ];
  return {
    nodes, wires, resistors, points: [] as CircuitPoint[],
    source: source(aX, cX, bottomY),
    viewBox: { w: 340, h: 230 }
  };
}

function finish(
  layout: ReturnType<typeof seriesLayout>,
  title: string,
  description: string,
  questions: CircuitQuestion[],
  figures?: CircuitFigure[]
): CircuitData {
  return { title, description, ...layout, questions, figures };
}

// ---------------------------------------------------------------------------
// Capacitor circuits (DC source, µF / V / µC)
// ---------------------------------------------------------------------------

const NICE_CAP = [1, 2.2, 4.7, 10, 22, 47, 100];
const NICE_CAP_SERIES = [2.2, 4.7, 10, 22, 47, 100];
const NICE_UDC = [12, 24, 48, 100, 230];

function capParallel(): CircuitData {
  const n = pick([2, 3]);
  const c = Array.from({ length: n }, () => pick(NICE_CAP));
  const U = pick(NICE_UDC);
  const Ce = c.reduce((a, b) => a + b, 0);
  const Q = Ce * U; // µC
  const Q1 = c[0] * U;
  const W = (Ce * U * U) / 2 / 1000; // mJ (µF·V² = µJ)
  const elems: ElementSpec[] = c.map((v, i) => ({ id: `C${i + 1}`, kind: 'C', label: `C${i + 1}=${v}µF`, value: v }));
  const layout = parallelLayout(elems, (x1, x2, y) => dcSource(U, x1, x2, y));
  const sum = c.join('+');
  return finish(layout, 'Kondenzátorok párhuzamosan',
    `${n} kondenzátor párhuzamosan kötve, U=${U}V egyenfeszültségű forrásra kapcsolva.`,
    [
      question('Ce', 'Mekkora az eredő kapacitás?', Ce, 'µF', `Párhuzamos kapcsolásnál a kapacitások összeadódnak: Ce = ${sum} = ${s(Ce)} µF.`),
      question('Q1', 'Mekkora töltés van a C1 kondenzátoron?', Q1, 'µC', `Párhuzamosan minden kondenzátoron U=${U} V van: Q1 = C1·U = ${c[0]}·${U} = ${s(Q1)} µC.`),
      question('Q', 'Mekkora az összes töltés?', Q, 'µC', `Q = Ce·U = ${s(Ce)}·${U} = ${s(Q)} µC (a töltések összeadódnak).`),
      question('W', 'Mekkora energiát tárol az egész kapcsolás?', W, 'mJ', `W = Ce·U²/2 = ${s(Ce)}·10⁻⁶·${U}²/2 = ${s(W)} mJ.`)
    ]);
}

function capSeries(): CircuitData {
  const c = [pick(NICE_CAP_SERIES), pick(NICE_CAP_SERIES)];
  const U = pick(NICE_UDC);
  const Ce = (c[0] * c[1]) / (c[0] + c[1]);
  const Q = Ce * U;
  const U1 = Q / c[0];
  const U2 = Q / c[1];
  const elems: ElementSpec[] = c.map((v, i) => ({ id: `C${i + 1}`, kind: 'C', label: `C${i + 1}=${v}µF`, value: v }));
  const layout = seriesLayout(elems, (x1, x2, y) => dcSource(U, x1, x2, y));
  return finish(layout, 'Kondenzátorok sorosan',
    `Két kondenzátor sorosan kötve, U=${U}V egyenfeszültségű forrásra kapcsolva.`,
    [
      question('Ce', 'Mekkora az eredő kapacitás?', Ce, 'µF', `Soros kapcsolás: Ce = C1·C2/(C1+C2) = ${c[0]}·${c[1]}/${c[0] + c[1]} = ${s(Ce)} µF.`),
      question('Q', 'Mekkora töltés van az egyes kondenzátorokon?', Q, 'µC', `Soros kapcsolásnál a töltés mindenhol azonos: Q = Ce·U = ${s(Ce)}·${U} = ${s(Q)} µC.`),
      question('U1', 'Mekkora feszültség esik C1-en?', U1, 'V', `U1 = Q/C1 = ${s(Q)}/${c[0]} = ${s(U1)} V.`),
      question('U2', 'Mekkora feszültség esik C2-n?', U2, 'V', `U2 = Q/C2 = ${s(Q)}/${c[1]} = ${s(U2)} V (U1+U2 = ${s(U1 + U2)} V = U).`)
    ]);
}

function capMixed(): CircuitData {
  const c1 = pick(NICE_CAP_SERIES);
  const c2 = pick(NICE_CAP);
  const c3 = pick(NICE_CAP);
  const U = pick(NICE_UDC);
  const Cp = c2 + c3;
  const Ce = (c1 * Cp) / (c1 + Cp);
  const Q = Ce * U;
  const U1 = Q / c1;
  const Up = Q / Cp;
  const Q2 = c2 * Up;
  const layout = seriesParallelLayout(
    { id: 'C1', kind: 'C', label: `C1=${c1}µF`, value: c1 },
    [{ id: 'C2', kind: 'C', label: `C2=${c2}µF`, value: c2 }, { id: 'C3', kind: 'C', label: `C3=${c3}µF`, value: c3 }],
    (x1, x2, y) => dcSource(U, x1, x2, y)
  );
  return finish(layout, 'Kondenzátorok vegyesen',
    `C1 sorosan, C2 és C3 párhuzamosan kötve, U=${U}V egyenfeszültségű forrásra kapcsolva.`,
    [
      question('Cp', 'Mekkora a párhuzamos C2‖C3 rész eredő kapacitása?', Cp, 'µF', `Cp = C2+C3 = ${c2}+${c3} = ${s(Cp)} µF.`),
      question('Ce', 'Mekkora a teljes eredő kapacitás?', Ce, 'µF', `C1 sorosan Cp-vel: Ce = C1·Cp/(C1+Cp) = ${c1}·${s(Cp)}/${s(c1 + Cp)} = ${s(Ce)} µF.`),
      question('Q', 'Mekkora töltés van C1-en?', Q, 'µC', `A soros ágban a töltés azonos: Q = Ce·U = ${s(Ce)}·${U} = ${s(Q)} µC.`),
      question('U1', 'Mekkora feszültség esik C1-en?', U1, 'V', `U1 = Q/C1 = ${s(Q)}/${c1} = ${s(U1)} V.`),
      question('Q2', 'Mekkora töltés van C2-n?', Q2, 'µC', `A párhuzamos részen Up = Q/Cp = ${s(Up)} V. Q2 = C2·Up = ${c2}·${s(Up)} = ${s(Q2)} µC.`)
    ]);
}

// ---------------------------------------------------------------------------
// AC series circuits
// ---------------------------------------------------------------------------

const NICE_UAC = [12, 24, 48, 100, 230];
const NICE_R_AC = [10, 22, 33, 47, 68, 100, 150, 220, 330, 470, 680, 1000];

const RL_PAIRS: Array<[number, number]> = [[100, 50], [200, 50], [320, 50], [500, 50], [20, 500], [50, 500], [10, 1000], [20, 1000]]; // [mH, Hz]
const RC_PAIRS: Array<[number, number]> = [[10, 50], [22, 50], [47, 50], [100, 50], [0.1, 1000], [0.47, 1000], [1, 1000], [10, 100]]; // [µF, Hz]

function pickR(x: number): number {
  const ok = NICE_R_AC.filter(r => r / x >= 0.25 && r / x <= 4);
  return pick(ok.length ? ok : NICE_R_AC);
}

function rlSeries(): CircuitData {
  const [Lm, f] = pick(RL_PAIRS);
  const XL = TWO_PI * f * Lm / 1000;
  const R = pickR(XL);
  const U = pick(NICE_UAC);
  const Z = Math.hypot(R, XL);
  const I = U / Z;
  const phi = deg(Math.atan2(XL, R));
  const UL = I * XL;
  const P = I * I * R;
  const layout = seriesLayout(
    [{ id: 'R', kind: 'R', label: `R=${R}Ω`, value: R }, { id: 'L', kind: 'L', label: fmtL(Lm), value: Lm }],
    (x1, x2, y) => acSource(U, f, x1, x2, y)
  );
  const figures: CircuitFigure[] = [
    { kind: 'triangle', title: 'Impedanciaháromszög', triangle: { base: R, height: XL, baseLabel: 'R', heightLabel: 'X_L', hypLabel: 'Z', angleLabel: 'φ' } },
    { kind: 'waveform', title: 'Feszültség és áram', waveform: { shiftDeg: -phi, firstLabel: 'u', secondLabel: 'i' } }
  ];
  return finish(layout, 'Soros RL kör',
    `R és L sorosan kötve, U=${U}V, f=${f}Hz váltakozó feszültségű forrásra kapcsolva.`,
    [
      question('XL', 'Mekkora a tekercs induktív reaktanciája?', XL, 'Ω', `X_L = 2π·f·L = 2π·${f}·${Lm / 1000} = ${s(XL)} Ω.`),
      question('Z', 'Mekkora a kör impedanciája?', Z, 'Ω', `Z = √(R² + X_L²) = √(${R}² + ${s(XL)}²) = ${s(Z)} Ω.`),
      question('I', 'Mekkora áram folyik a körben?', I, 'A', `I = U/Z = ${U}/${s(Z)} = ${s(I)} A.`),
      question('phi', 'Mekkora a fázisszög (az áram késése a feszültséghez képest)?', phi, '°', `tg φ = X_L/R = ${s(XL)}/${R} = ${s(XL / R)} ⇒ φ = ${s(phi)}°.`),
      question('UL', 'Mekkora feszültség esik a tekercsen?', UL, 'V', `U_L = I·X_L = ${s(I)}·${s(XL)} = ${s(UL)} V.`),
      question('P', 'Mekkora a hatásos teljesítmény?', P, 'W', `P = I²·R = ${s(I)}²·${R} = ${s(P)} W.`)
    ], figures);
}

function rcSeries(): CircuitData {
  const [Cu, f] = pick(RC_PAIRS);
  const XC = 1 / (TWO_PI * f * Cu * 1e-6);
  const R = pickR(XC);
  const U = pick(NICE_UAC);
  const Z = Math.hypot(R, XC);
  const I = U / Z;
  const phi = deg(Math.atan2(XC, R));
  const UC = I * XC;
  const fh = 1 / (TWO_PI * R * Cu * 1e-6);
  const layout = seriesLayout(
    [{ id: 'R', kind: 'R', label: `R=${R}Ω`, value: R }, { id: 'C', kind: 'C', label: fmtC(Cu), value: Cu }],
    (x1, x2, y) => acSource(U, f, x1, x2, y)
  );
  const figures: CircuitFigure[] = [
    { kind: 'triangle', title: 'Impedanciaháromszög', triangle: { base: R, height: -XC, baseLabel: 'R', heightLabel: 'X_C', hypLabel: 'Z', angleLabel: 'φ' } },
    { kind: 'waveform', title: 'Feszültség és áram', waveform: { shiftDeg: phi, firstLabel: 'u', secondLabel: 'i' } }
  ];
  return finish(layout, 'Soros RC kör',
    `R és C sorosan kötve, U=${U}V, f=${f}Hz váltakozó feszültségű forrásra kapcsolva.`,
    [
      question('XC', 'Mekkora a kondenzátor kapacitív reaktanciája?', XC, 'Ω', `X_C = 1/(2π·f·C) = 1/(2π·${f}·${Cu}·10⁻⁶) = ${s(XC)} Ω.`),
      question('Z', 'Mekkora a kör impedanciája?', Z, 'Ω', `Z = √(R² + X_C²) = √(${R}² + ${s(XC)}²) = ${s(Z)} Ω.`),
      question('I', 'Mekkora áram folyik a körben?', I, 'A', `I = U/Z = ${U}/${s(Z)} = ${s(I)} A.`),
      question('phi', 'Mekkora a fázisszög nagysága (az áram sietése a feszültséghez képest)?', phi, '°', `tg|φ| = X_C/R = ${s(XC)}/${R} = ${s(XC / R)} ⇒ |φ| = ${s(phi)}°.`),
      question('UC', 'Mekkora feszültség esik a kondenzátoron?', UC, 'V', `U_C = I·X_C = ${s(I)}·${s(XC)} = ${s(UC)} V.`),
      question('fh', 'Mekkora a kör határfrekvenciája?', fh, 'Hz', `f_h = 1/(2π·R·C) = 1/(2π·${R}·${Cu}·10⁻⁶) = ${s(fh)} Hz.`)
    ], figures);
}

function rlcSeries(): CircuitData {
  const Ls = [10, 20, 50, 100];
  const Cs = [0.1, 0.22, 0.47, 1, 2.2, 4.7];
  const fs = [100, 500, 1000, 2000];
  let Lm = 20, Cu = 1, f = 1000, XL = 0, XC = 0;
  for (let i = 0; i < 300; i++) {
    Lm = pick(Ls); Cu = pick(Cs); f = pick(fs);
    XL = TWO_PI * f * Lm / 1000;
    XC = 1 / (TWO_PI * f * Cu * 1e-6);
    const ok = Math.abs(XL - XC) / Math.max(XL, XC) > 0.2 && XL > 10 && XC > 10 && XL < 3000 && XC < 3000;
    if (ok) break;
  }
  const X = XL - XC;
  const R = pickR(Math.abs(X));
  const U = pick(NICE_UAC);
  const Z = Math.hypot(R, X);
  const I = U / Z;
  const phi = deg(Math.atan2(X, R)); // positive: inductive, current lags
  const f0 = 1 / (TWO_PI * Math.sqrt((Lm / 1000) * Cu * 1e-6));
  const UL = I * XL;
  const UC = I * XC;
  const layout = seriesLayout(
    [{ id: 'R', kind: 'R', label: `R=${R}Ω`, value: R }, { id: 'L', kind: 'L', label: fmtL(Lm), value: Lm }, { id: 'C', kind: 'C', label: fmtC(Cu), value: Cu }],
    (x1, x2, y) => acSource(U, f, x1, x2, y)
  );
  const UR = I * R;
  const figures: CircuitFigure[] = [
    {
      kind: 'phasor', title: 'Feszültség-vektorábra',
      phasor: {
        vectors: [
          { label: 'U_R', x: UR, y: 0, color: '#fbbf24' },
          { label: 'U_L', x: 0, y: UL, color: '#60a5fa' },
          { label: 'U_C', x: 0, y: -UC, color: '#f87171' },
          { label: 'U', x: UR, y: UL - UC, color: '#34d399', dashed: true }
        ]
      }
    },
    { kind: 'waveform', title: 'Feszültség és áram', waveform: { shiftDeg: -phi, firstLabel: 'u', secondLabel: 'i' } }
  ];
  return finish(layout, 'Soros RLC kör',
    `R, L és C sorosan kötve, U=${U}V, f=${f}Hz váltakozó feszültségű forrásra kapcsolva.`,
    [
      question('XL', 'Mekkora az induktív reaktancia?', XL, 'Ω', `X_L = 2π·f·L = 2π·${f}·${Lm / 1000} = ${s(XL)} Ω.`),
      question('XC', 'Mekkora a kapacitív reaktancia?', XC, 'Ω', `X_C = 1/(2π·f·C) = 1/(2π·${f}·${Cu}·10⁻⁶) = ${s(XC)} Ω.`),
      question('Z', 'Mekkora a kör impedanciája?', Z, 'Ω', `Z = √(R² + (X_L−X_C)²) = √(${R}² + (${s(XL)}−${s(XC)})²) = ${s(Z)} Ω.`),
      question('I', 'Mekkora áram folyik a körben?', I, 'A', `I = U/Z = ${U}/${s(Z)} = ${s(I)} A.`),
      question('phi', 'Mekkora a fázisszög nagysága?', Math.abs(phi), '°', `tg|φ| = |X_L−X_C|/R = ${s(Math.abs(X))}/${R} ⇒ |φ| = ${s(Math.abs(phi))}°. ${X > 0 ? 'Induktív jellegű (X_L > X_C), az áram késik.' : 'Kapacitív jellegű (X_C > X_L), az áram siet.'}`),
      question('f0', 'Mekkora a kör rezonanciafrekvenciája?', f0, 'Hz', `Thomson: f₀ = 1/(2π√(LC)) = 1/(2π√(${Lm / 1000}·${Cu}·10⁻⁶)) = ${s(f0)} Hz.`),
      question('UL', 'Mekkora feszültség esik a tekercsen?', UL, 'V', `U_L = I·X_L = ${s(I)}·${s(XL)} = ${s(UL)} V.`)
    ], figures);
}

// ---------------------------------------------------------------------------
// AC parallel circuits
// ---------------------------------------------------------------------------

function rlParallel(): CircuitData {
  const [Lm, f] = pick(RL_PAIRS);
  const XL = TWO_PI * f * Lm / 1000;
  const R = pickR(XL);
  const U = pick(NICE_UAC);
  const IR = U / R;
  const IL = U / XL;
  const I = Math.hypot(IR, IL);
  const Z = U / I;
  const phi = deg(Math.atan2(IL, IR));
  const layout = parallelLayout(
    [{ id: 'R', kind: 'R', label: `R=${R}Ω`, value: R }, { id: 'L', kind: 'L', label: fmtL(Lm), value: Lm }],
    (x1, x2, y) => acSource(U, f, x1, x2, y)
  );
  const figures: CircuitFigure[] = [
    {
      kind: 'phasor', title: 'Áram-vektorábra',
      phasor: {
        vectors: [
          { label: 'I_R', x: IR, y: 0, color: '#fbbf24' },
          { label: 'I_L', x: 0, y: -IL, color: '#60a5fa' },
          { label: 'I', x: IR, y: -IL, color: '#34d399', dashed: true }
        ]
      }
    }
  ];
  return finish(layout, 'Párhuzamos RL kör',
    `R és L párhuzamosan kötve, U=${U}V, f=${f}Hz váltakozó feszültségű forrásra kapcsolva.`,
    [
      question('XL', 'Mekkora az induktív reaktancia?', XL, 'Ω', `X_L = 2π·f·L = 2π·${f}·${Lm / 1000} = ${s(XL)} Ω.`),
      question('IR', 'Mekkora áram folyik az ellenálláson?', IR, 'A', `Párhuzamosan mindkét ágon U van: I_R = U/R = ${U}/${R} = ${s(IR)} A.`),
      question('IL', 'Mekkora áram folyik a tekercsen?', IL, 'A', `I_L = U/X_L = ${U}/${s(XL)} = ${s(IL)} A.`),
      question('I', 'Mekkora a főági (eredő) áram?', I, 'A', `Az ágáramok 90°-os fáziseltérésűek, vektorosan adódnak: I = √(I_R² + I_L²) = √(${s(IR)}² + ${s(IL)}²) = ${s(I)} A.`),
      question('Z', 'Mekkora az eredő impedancia?', Z, 'Ω', `Z = U/I = ${U}/${s(I)} = ${s(Z)} Ω (mindig kisebb a kisebb ágimpedanciánál).`),
      question('phi', 'Mekkora a fázisszög nagysága (az áram késése a feszültséghez képest)?', phi, '°', `tg φ = I_L/I_R = ${s(IL)}/${s(IR)} ⇒ φ = ${s(phi)}°.`)
    ], figures);
}

function rcParallel(): CircuitData {
  const [Cu, f] = pick(RC_PAIRS);
  const XC = 1 / (TWO_PI * f * Cu * 1e-6);
  const R = pickR(XC);
  const U = pick(NICE_UAC);
  const IR = U / R;
  const IC = U / XC;
  const I = Math.hypot(IR, IC);
  const Z = U / I;
  const phi = deg(Math.atan2(IC, IR));
  const layout = parallelLayout(
    [{ id: 'R', kind: 'R', label: `R=${R}Ω`, value: R }, { id: 'C', kind: 'C', label: fmtC(Cu), value: Cu }],
    (x1, x2, y) => acSource(U, f, x1, x2, y)
  );
  const figures: CircuitFigure[] = [
    {
      kind: 'phasor', title: 'Áram-vektorábra',
      phasor: {
        vectors: [
          { label: 'I_R', x: IR, y: 0, color: '#fbbf24' },
          { label: 'I_C', x: 0, y: IC, color: '#f87171' },
          { label: 'I', x: IR, y: IC, color: '#34d399', dashed: true }
        ]
      }
    }
  ];
  return finish(layout, 'Párhuzamos RC kör',
    `R és C párhuzamosan kötve, U=${U}V, f=${f}Hz váltakozó feszültségű forrásra kapcsolva.`,
    [
      question('XC', 'Mekkora a kapacitív reaktancia?', XC, 'Ω', `X_C = 1/(2π·f·C) = 1/(2π·${f}·${Cu}·10⁻⁶) = ${s(XC)} Ω.`),
      question('IR', 'Mekkora áram folyik az ellenálláson?', IR, 'A', `I_R = U/R = ${U}/${R} = ${s(IR)} A.`),
      question('IC', 'Mekkora áram folyik a kondenzátoron?', IC, 'A', `I_C = U/X_C = ${U}/${s(XC)} = ${s(IC)} A.`),
      question('I', 'Mekkora a főági (eredő) áram?', I, 'A', `I = √(I_R² + I_C²) = √(${s(IR)}² + ${s(IC)}²) = ${s(I)} A.`),
      question('Z', 'Mekkora az eredő impedancia?', Z, 'Ω', `Z = U/I = ${U}/${s(I)} = ${s(Z)} Ω.`),
      question('phi', 'Mekkora a fázisszög nagysága (az áram sietése a feszültséghez képest)?', phi, '°', `tg φ = I_C/I_R = ${s(IC)}/${s(IR)} ⇒ φ = ${s(phi)}°.`)
    ], figures);
}

// ---------------------------------------------------------------------------
// Power factor correction (motor + compensating capacitor)
// ---------------------------------------------------------------------------

function motorPowerFactor(): CircuitData {
  const U = 230, f = 50;
  const P = pick([1000, 1500, 2200, 3000, 4000, 5000]);
  const cos1 = pick([0.6, 0.65, 0.7, 0.75, 0.8]);
  const cos2 = pick([0.9, 0.95, 1]);
  const phi1 = Math.acos(cos1);
  const phi2 = Math.acos(cos2);
  const S1 = P / cos1;
  const Q1 = P * Math.tan(phi1);
  const I1 = S1 / U;
  const Q2 = P * Math.tan(phi2);
  const QC = Q1 - Q2;
  const C = (QC / (TWO_PI * f * U * U)) * 1e6; // µF
  const I2 = P / (U * cos2);
  const layout = parallelLayout(
    [{ id: 'M', kind: 'M', label: `P=${P}W, cosφ=${cos1}`, value: P }, { id: 'C', kind: 'C', label: 'C=?', value: 0 }],
    (x1, x2, y) => acSource(U, f, x1, x2, y)
  );
  const figures: CircuitFigure[] = [
    {
      kind: 'phasor', title: 'Teljesítményháromszög (javítás előtt és után)',
      phasor: {
        vectors: [
          { label: 'P', x: P, y: 0, color: '#fbbf24' },
          { label: 'Q', x: 0, y: Q1, from: { x: P, y: 0 }, color: '#60a5fa' },
          { label: 'S', x: P, y: Q1, color: '#34d399' },
          { label: 'S′', x: P, y: Q2, color: '#a78bfa', dashed: true },
          { label: 'Q_C', x: 0, y: -QC, from: { x: P, y: Q1 }, color: '#f87171', dashed: true }
        ]
      }
    }
  ];
  const target = cos2 === 1 ? '1' : String(cos2);
  return finish(layout, 'Fázisjavítás',
    `Motor (P=${P} W, cosφ=${cos1}) U=${U}V, f=${f}Hz hálózaton. A cosφ-t párhuzamos kondenzátorral ${target}-re javítjuk.`,
    [
      question('S', 'Mekkora a motor látszólagos teljesítménye?', S1, 'VA', `S = P/cosφ = ${P}/${cos1} = ${s(S1)} VA.`),
      question('Q', 'Mekkora a motor meddő teljesítménye a javítás előtt?', Q1, 'VAr', `Q = P·tg φ = ${P}·${s(Math.tan(phi1))} = ${s(Q1)} VAr (φ = ${s(deg(phi1))}°).`),
      question('I1', 'Mekkora áramot vesz fel a motor a javítás előtt?', I1, 'A', `I = S/U = ${s(S1)}/${U} = ${s(I1)} A.`),
      question('QC', 'Mekkora meddő teljesítményt kell a kondenzátornak kompenzálnia?', QC, 'VAr', `Q_C = P·(tg φ₁ − tg φ₂) = ${P}·(${s(Math.tan(phi1))} − ${s(Math.tan(phi2))}) = ${s(QC)} VAr.`),
      question('C', 'Mekkora kapacitású kondenzátor szükséges?', C, 'µF', `C = Q_C/(ω·U²) = ${s(QC)}/(${s(TWO_PI * f)}·${U}²) = ${s(C)} µF.`),
      question('I2', 'Mekkora lesz a hálózati áram a javítás után?', I2, 'A', `I = P/(U·cosφ₂) = ${P}/(${U}·${cos2}) = ${s(I2)} A.`)
    ], figures);
}

// ---------------------------------------------------------------------------
// Registry
// ---------------------------------------------------------------------------

export const AC_TOPOLOGY_TYPES: TopologyType[] = [
  { id: 'cap-parallel', title: 'Kondenzátorok párhuzamosan', generate: capParallel },
  { id: 'cap-series', title: 'Kondenzátorok sorosan', generate: capSeries },
  { id: 'cap-mixed', title: 'Kondenzátorok vegyesen', generate: capMixed },
  { id: 'rl-series', title: 'Soros RL kör', generate: rlSeries },
  { id: 'rc-series', title: 'Soros RC kör', generate: rcSeries },
  { id: 'rlc-series', title: 'Soros RLC kör', generate: rlcSeries },
  { id: 'rl-parallel', title: 'Párhuzamos RL kör', generate: rlParallel },
  { id: 'rc-parallel', title: 'Párhuzamos RC kör', generate: rcParallel },
  { id: 'motor-pf', title: 'Fázisjavítás (motor + kondenzátor)', generate: motorPowerFactor }
].map(t => ({ ...t, group: 'ac' as const }));
