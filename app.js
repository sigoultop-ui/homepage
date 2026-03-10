/* ============================================================
   ISA 10년 투자 플래너 — app.js
   ============================================================ */

// ── 상수 ────────────────────────────────────────────────────
const STORAGE_KEY = 'isa-checklist-v1';
const TAX_CAP = 300;       // 세액공제 1회 한도 (만 원)
const TAX_RATE = 0.165;    // 절세 계산용 세율

// ── Phase 데이터 ─────────────────────────────────────────────
const PHASES = {
  1: {
    title: 'Phase 1 — 기반 구축기 (2026~2028)',
    subtitle: '1차 ISA 운용 & 2028년 말 연금저축 이전',
    goal: '안정적 적립 + 포트폴리오 구성 학습 + 연금저축 이전 준비',
    portfolio: [
      { label: '예금·RP', pct: 30, color: '#78909c' },
      { label: '국내 채권형 ETF', pct: 30, color: '#42a5f5' },
      { label: '국내 배당 ETF', pct: 20, color: '#66bb6a' },
      { label: '글로벌 ETF (S&P500 등)', pct: 20, color: '#ffa726' },
    ],
    actions: [
      { text: 'ISA 계좌 개설 (중개형)', important: false },
      { text: '연금저축펀드 계좌 사전 개설', important: false },
      { text: '월 자동이체 설정 (50만 원~)', important: false },
      { text: '손익 통산 전략 이해 및 적용', important: false },
      { text: '2028년 10월: 이전 절차 사전 준비', important: true },
      { text: '2028년 12월: ISA 만기 → 연금저축 이전 (60일 이내)', important: true },
    ],
  },
  2: {
    title: 'Phase 2 — 성장 집중기 (2029~2031)',
    subtitle: '2차 ISA 운용 & 2031년 말 연금저축 추가 이전',
    goal: '2차 ISA 재가입 후 수익률 극대화 + 연금저축 병행 운용',
    portfolio: [
      { label: '국내외 주식 ETF', pct: 50, color: '#ef5350' },
      { label: '채권·혼합형', pct: 30, color: '#42a5f5' },
      { label: '테마 ETF (AI·반도체 등)', pct: 10, color: '#ab47bc' },
      { label: '예금·안전자산', pct: 10, color: '#78909c' },
    ],
    actions: [
      { text: '2029년 1월: 2차 ISA 재가입', important: true },
      { text: '반기별 포트폴리오 리밸런싱', important: false },
      { text: 'ISA 납입 한도 최대화 (연 2,000만 원)', important: false },
      { text: '연금저축 포트폴리오 점검 (1차 이전분)', important: false },
      { text: '2031년 10월: 2차 이전 절차 사전 준비', important: true },
      { text: '2031년 12월: 2차 ISA 만기 → 연금저축 이전', important: true },
    ],
  },
  3: {
    title: 'Phase 3 — 자산 보존·확대기 (2032~2035)',
    subtitle: '3차 ISA 운용 & 2035년 말 최종 연금저축 이전',
    goal: '안정 운용 + 연금저축 누적 극대화 + 연금 수령 준비',
    portfolio: [
      { label: '배당·인컴형 ETF', pct: 40, color: '#66bb6a' },
      { label: '채권형 자산', pct: 35, color: '#42a5f5' },
      { label: '주식 ETF', pct: 15, color: '#ffa726' },
      { label: '현금성 자산', pct: 10, color: '#78909c' },
    ],
    actions: [
      { text: '2032년 1월: 3차 ISA 재가입', important: true },
      { text: '안정형으로 포트폴리오 전환', important: false },
      { text: '연금저축 수령 시나리오 시뮬레이션', important: false },
      { text: '2035년 10월: 3차 이전 절차 사전 준비', important: true },
      { text: '2035년 12월: 3차 ISA 만기 → 연금저축 최종 이전', important: true },
      { text: '연금 수령 시기·방법 결정 (55세 이후)', important: false },
    ],
  },
};

// ── 체크리스트 데이터 ────────────────────────────────────────
const CHECKLIST_DATA = [
  {
    year: '2026년 (1년차) — 1차 ISA 개시',
    items: [
      { id: 'c1', text: 'ISA 계좌 개설 (중개형)', important: false },
      { id: 'c2', text: '연금저축펀드 계좌 사전 개설', important: false },
      { id: 'c3', text: '월 자동이체 설정 (최소 50만 원)', important: false },
      { id: 'c4', text: '초기 포트폴리오 구성 (ETF 4~5종)', important: false },
      { id: 'c5', text: '투자 일지 기록 시작', important: false },
    ],
  },
  {
    year: '2027~2028년 — 1차 ISA 만기 준비',
    items: [
      { id: 'c6', text: '반기 리밸런싱 2회/년', important: false },
      { id: 'c7', text: '포트폴리오 성과 분석', important: false },
      { id: 'c8', text: '2028년 10월: 연금저축 이전 절차 사전 준비', important: true },
      { id: 'c9', text: '2028년 12월: ISA 만기 → 연금저축 이전 신청 (60일 이내)', important: true },
      { id: 'c10', text: '2029년 연말정산: 이전 세액공제 신청 (약 198만 원)', important: true },
    ],
  },
  {
    year: '2029~2031년 — 2차 ISA & 연금저축 병행',
    items: [
      { id: 'c11', text: '2029년 1월: 2차 ISA 재가입 (납입 한도 초기화)', important: true },
      { id: 'c12', text: '납입액 증액 (월 100만 원 목표)', important: false },
      { id: 'c13', text: '테마 ETF 추가 편입', important: false },
      { id: 'c14', text: '연금저축 내 포트폴리오 점검', important: false },
      { id: 'c15', text: '2031년 10월: 2차 연금저축 이전 절차 사전 준비', important: true },
      { id: 'c16', text: '2031년 12월: 2차 ISA 만기 → 연금저축 이전 신청', important: true },
      { id: 'c17', text: '2032년 연말정산: 이전 세액공제 신청 (최대 300만 원)', important: true },
    ],
  },
  {
    year: '2032~2034년 — 3차 ISA & 연금저축 안정 운용',
    items: [
      { id: 'c18', text: '2032년 1월: 3차 ISA 재가입', important: true },
      { id: 'c19', text: '안정형으로 포트폴리오 전환', important: false },
      { id: 'c20', text: '연금저축 수령 시나리오 시뮬레이션', important: false },
      { id: 'c21', text: '납입액 증액 (월 150만 원 목표)', important: false },
    ],
  },
  {
    year: '2035년 (10년차) — 최종 전환 및 연금 준비',
    items: [
      { id: 'c22', text: '목표 자산 달성 여부 확인', important: false },
      { id: 'c23', text: '2035년 10월: 3차 연금저축 이전 절차 사전 준비', important: true },
      { id: 'c24', text: '2035년 12월: 3차 ISA 만기 → 연금저축 최종 이전', important: true },
      { id: 'c25', text: '연말정산: 마지막 이전 세액공제 신청 (최대 300만 원)', important: true },
      { id: 'c26', text: '연금 수령 시기·방법 결정 (55세 이후)', important: false },
      { id: 'c27', text: '차기 투자 전략 수립', important: false },
    ],
  },
];

// ── 유틸 ──────────────────────────────────────────────────────
const fmtWon = (val) => {
  if (val >= 10000) return (val / 10000).toFixed(1).replace(/\.0$/, '') + '억 원';
  return Math.round(val).toLocaleString() + '만 원';
};

/** 미래가치 계산 (월 납입, 월 복리) */
function calcFV(monthlyPmt, annualRate, months) {
  const r = annualRate / 12;
  if (r === 0) return monthlyPmt * months;
  return monthlyPmt * ((Math.pow(1 + r, months) - 1) / r);
}

// ── 시뮬레이터 ───────────────────────────────────────────────
let growthChart = null;

function initSimulator() {
  const pmt1El = document.getElementById('pmt1');
  const pmt2El = document.getElementById('pmt2');
  const pmt3El = document.getElementById('pmt3');

  [pmt1El, pmt2El, pmt3El].forEach((el, i) => {
    el.addEventListener('input', () => {
      document.getElementById(`pmt${i + 1}-val`).textContent = el.value + '만 원';
      runSimulator();
    });
  });

  document.querySelectorAll('.rate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.rate-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      runSimulator();
    });
  });

  runSimulator();
}

function getRate() {
  return parseFloat(document.querySelector('.rate-btn.active').dataset.rate);
}

function runSimulator() {
  const pmt1 = parseFloat(document.getElementById('pmt1').value);
  const pmt2 = parseFloat(document.getElementById('pmt2').value);
  const pmt3 = parseFloat(document.getElementById('pmt3').value);
  const rate = getRate();

  // 각 ISA 만기 자산
  const fv1 = calcFV(pmt1, rate, 36);   // 1차 3년
  const fv2 = calcFV(pmt2, rate, 36);   // 2차 3년
  const fv3 = calcFV(pmt3, rate, 48);   // 3차 4년

  // 연금저축 내 이전분 성장 (이전 이후 계속 운용)
  const grow1 = fv1 * Math.pow(1 + rate, 7);   // 2028 → 2035 (7년)
  const grow2 = fv2 * Math.pow(1 + rate, 4);   // 2031 → 2035 (4년)
  const total = grow1 + grow2 + fv3;

  document.getElementById('res1').textContent = fmtWon(fv1);
  document.getElementById('res2').textContent = fmtWon(fv2);
  document.getElementById('res3').textContent = fmtWon(fv3);
  document.getElementById('res-total').textContent = fmtWon(total);

  renderGrowthChart(pmt1, pmt2, pmt3, rate);
}

function renderGrowthChart(pmt1, pmt2, pmt3, rate) {
  const labels = [];
  const isaData = [];
  const pensionData = [];

  // 연도별 자산 계산
  const years = Array.from({ length: 10 }, (_, i) => 2026 + i);

  let pensionAcc = 0;

  years.forEach((yr, idx) => {
    labels.push(yr + '년');
    const month = (idx + 1) * 12;

    let isaVal = 0;
    let p = 0;

    if (yr <= 2028) {
      p = pmt1;
      isaVal = calcFV(p, rate, (yr - 2026 + 1) * 12);
      if (yr === 2028) pensionAcc = isaVal;
    } else if (yr <= 2031) {
      p = pmt2;
      const m2 = (yr - 2029 + 1) * 12;
      isaVal = calcFV(p, rate, m2);
      if (yr === 2031) pensionAcc = pensionAcc * Math.pow(1 + rate, 3) + isaVal;
      else pensionAcc = pensionAcc * Math.pow(1 + rate, 1);
    } else {
      p = pmt3;
      const m3 = (yr - 2032 + 1) * 12;
      isaVal = calcFV(p, rate, m3);
      if (yr === 2035) pensionAcc = pensionAcc * Math.pow(1 + rate, 4) + isaVal;
      else pensionAcc = pensionAcc * Math.pow(1 + rate, 1);
    }

    isaData.push(Math.round(isaVal));
    pensionData.push(Math.round(pensionAcc));
  });

  const ctx = document.getElementById('growthChart').getContext('2d');

  if (growthChart) growthChart.destroy();

  growthChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'ISA 잔고',
          data: isaData,
          borderColor: '#2e8b57',
          backgroundColor: 'rgba(46,139,87,0.08)',
          fill: true,
          tension: 0.3,
          pointRadius: 4,
        },
        {
          label: '연금저축 누적',
          data: pensionData,
          borderColor: '#ff6b35',
          backgroundColor: 'rgba(255,107,53,0.08)',
          fill: true,
          tension: 0.3,
          pointRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      interaction: { intersect: false, mode: 'index' },
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          callbacks: {
            label: ctx => ' ' + ctx.dataset.label + ': ' + fmtWon(ctx.raw),
          },
        },
      },
      scales: {
        y: {
          ticks: {
            callback: v => fmtWon(v),
            font: { size: 11 },
          },
          grid: { color: 'rgba(0,0,0,0.05)' },
        },
        x: { grid: { display: false } },
      },
    },
  });
}

// ── 세액공제 계산기 ──────────────────────────────────────────
function initTaxCalculator() {
  ['tax1', 'tax2', 'tax3'].forEach(id => {
    document.getElementById(id).addEventListener('input', calcTax);
  });
  calcTax();
}

function calcTax() {
  const inputs = [
    parseFloat(document.getElementById('tax1').value) || 0,
    parseFloat(document.getElementById('tax2').value) || 0,
    parseFloat(document.getElementById('tax3').value) || 0,
  ];

  const deductions = inputs.map(v => Math.min(v * 0.1, TAX_CAP));
  const savings = deductions.map(d => Math.round(d * TAX_RATE * 10) / 10);

  const ids = ['td1', 'td2', 'td3'];
  const sids = ['ts1', 'ts2', 'ts4'];

  ids.forEach((id, i) => {
    document.getElementById(id).textContent = deductions[i].toFixed(1) + '만 원';
    document.getElementById(sids[i]).textContent = savings[i].toFixed(1) + '만 원';
  });

  const totalD = deductions.reduce((a, b) => a + b, 0);
  const totalS = savings.reduce((a, b) => a + b, 0);
  document.getElementById('td-total').textContent = Math.round(totalD) + '만 원';
  document.getElementById('ts-total').textContent = Math.round(totalS * 10) / 10 + '만 원';
}

// ── Phase 탭 ─────────────────────────────────────────────────
let phaseCharts = {};

function initPhaseTabs() {
  document.querySelectorAll('.phase-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.phase-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderPhase(parseInt(tab.dataset.phase));
    });
  });
  renderPhase(1);
}

function renderPhase(num) {
  const d = PHASES[num];
  const container = document.getElementById('phase-content');

  container.innerHTML = `
    <div class="phase-content-inner">
      <div>
        <div class="phase-title">${d.title}</div>
        <div class="phase-goal">${d.goal}</div>
        <ul class="portfolio-list">
          ${d.portfolio.map(p => `
            <li class="portfolio-item">
              <span style="color:${p.color};font-weight:600;">${p.label}</span>
              <div class="portfolio-bar-wrap">
                <div class="portfolio-bar" style="width:${p.pct}%;background:${p.color};"></div>
              </div>
              <span class="portfolio-pct">${p.pct}%</span>
            </li>`).join('')}
        </ul>
        <div class="phase-actions">
          <h4>주요 실행 항목</h4>
          <ul>
            ${d.actions.map(a => `
              <li class="${a.important ? 'important' : ''}">${a.text}</li>`).join('')}
          </ul>
        </div>
      </div>
      <div>
        <canvas id="phaseChart${num}" width="220" height="220"></canvas>
      </div>
    </div>
  `;

  // 기존 차트 파괴
  if (phaseCharts[num]) phaseCharts[num].destroy();

  const ctx = document.getElementById(`phaseChart${num}`).getContext('2d');
  phaseCharts[num] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: d.portfolio.map(p => p.label),
      datasets: [{
        data: d.portfolio.map(p => p.pct),
        backgroundColor: d.portfolio.map(p => p.color),
        borderWidth: 2,
        borderColor: '#fff',
      }],
    },
    options: {
      responsive: false,
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 10 } },
        tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.raw}%` } },
      },
    },
  });
}

// ── 체크리스트 ───────────────────────────────────────────────
function loadChecked() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}

function saveChecked(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function initChecklist() {
  const state = loadChecked();
  const container = document.getElementById('checklist-container');
  container.innerHTML = '';

  CHECKLIST_DATA.forEach(group => {
    const section = document.createElement('div');
    section.className = 'checklist-year';
    section.innerHTML = `<div class="checklist-year-title">${group.year}</div>`;

    group.items.forEach(item => {
      const div = document.createElement('div');
      div.className = 'checklist-item' +
        (item.important ? ' important-item' : '') +
        (state[item.id] ? ' checked' : '');
      div.innerHTML = `
        <input type="checkbox" id="${item.id}" ${state[item.id] ? 'checked' : ''}>
        <label for="${item.id}">${item.text}</label>
      `;
      div.querySelector('input').addEventListener('change', e => {
        const s = loadChecked();
        s[item.id] = e.target.checked;
        saveChecked(s);
        div.classList.toggle('checked', e.target.checked);
        updateProgress();
      });
      section.appendChild(div);
    });

    container.appendChild(section);
  });

  updateProgress();
}

function updateProgress() {
  const state = loadChecked();
  const allItems = CHECKLIST_DATA.flatMap(g => g.items);
  const total = allItems.length;
  const done = allItems.filter(i => state[i.id]).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  document.getElementById('progress-pct').textContent = `${done} / ${total} (${pct}%)`;
  document.getElementById('progress-fill').style.width = pct + '%';
}

// ── 스티키 네비게이션 ────────────────────────────────────────
function initStickyNav() {
  const hero = document.getElementById('hero');
  const nav  = document.getElementById('sticky-nav');
  const obs  = new IntersectionObserver(
    ([entry]) => nav.classList.toggle('visible', !entry.isIntersecting),
    { threshold: 0.1 }
  );
  obs.observe(hero);
}

// ── 초기화 ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initStickyNav();
  initSimulator();
  initTaxCalculator();
  initPhaseTabs();
  initChecklist();
});
