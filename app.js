/* FinNote — Giao diện Fintech, 4 Ô chuyển mục & Bảng màu nến chuẩn sàn VN */
const $ = (s) => document.querySelector(s);
const state = {
  tab: 'modules',
  q: '',
  module: 'all',
  pillar: 'all',
  alpha: 'all',
  group: 'all',
  candleGroup: 'all',
  candleSignal: 'all'
};

/* ---------- Tiện ích ---------- */
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const match = (...fields) => !state.q || fields.some((f) => norm(String(f)).includes(norm(state.q)));
const hl = (text) => {
  if (!state.q) return text;
  const esc = state.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.replace(new RegExp(`(${esc})`, 'gi'), '<mark>$1</mark>');
};
const chips = (el, items, current, onPick) => {
  if (!el) return;
  el.innerHTML = [['all', 'Tất cả'], ...items.map((i) => Array.isArray(i) ? i : [i, i])]
    .map(([v, l]) => `<button class="chip ${current === v ? 'active' : ''}" data-v="${v}">${l}</button>`).join('');
  el.querySelectorAll('.chip').forEach((b) => (b.onclick = () => onPick(b.dataset.v)));
};
const setEmpty = (n) => $('#emptyState').classList.toggle('hidden', n > 0);

/* ---------- Hero Banner: 4 Ô chuyển mục chính & Spotlight ---------- */
function scrollToMainSmooth() {
  requestAnimationFrame(() => {
    const mainEl = $('#mainContent');
    if (!mainEl) return;
    // Trừ sẵn 112px (chiều cao của Header + thanh 4 mục khi mở) để không bị lệch nhịp
    const targetY = mainEl.getBoundingClientRect().top + window.scrollY - 112;
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  });
}

function initHero() {
  const totalLessons = LEARNING_MODULES.reduce((sum, m) => sum + m.lessons.length, 0);
  const stats = [
    { tab: 'modules', title: '1. Kiến thức', badge: `${totalLessons} bài học`, sub: `${LEARNING_MODULES.length} chuyên đề nền tảng` },
    { tab: 'glossary', title: '2. Từ điển thuật ngữ', badge: `${GLOSSARY_TERMS.length} thuật ngữ`, sub: 'Vĩ mô – Tiền tệ – Tỷ giá' },
    { tab: 'ratios', title: '3. Chỉ số & Công thức', badge: `${FINANCIAL_RATIOS.length} chỉ số`, sub: 'Công thức & ví dụ thực tế' },
    { tab: 'candles', title: '4. Mô hình Nến Nhật', badge: `${CANDLESTICK_PATTERNS.length} mô hình`, sub: 'Biểu đồ OHLC trực quan' }
  ];

  $('#quickStats').innerHTML = stats.map((s) => `
    <button type="button" data-tab="${s.tab}"
      class="stat-tab note-card card-hover !p-4 text-left flex flex-col justify-between group cursor-pointer">
      <div class="flex items-center justify-between gap-2 mb-1.5">
        <span class="badge">${s.badge}</span>
        <span class="text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-transform">→</span>
      </div>
      <p class="font-serif font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-snug">${s.title}</p>
      <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${s.sub}</p>
    </button>
  `).join('');

  // Chọn ngẫu nhiên 1 chỉ số hoặc 1 mô hình nến nổi bật hôm nay
  const pickRatio = Math.random() < 0.5 && FINANCIAL_RATIOS.length > 0;
  if (pickRatio) {
    const idx = Math.floor(Math.random() * FINANCIAL_RATIOS.length);
    const r = FINANCIAL_RATIOS[idx];
    $('#spotlightCard').innerHTML = `
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">✦ Tiêu điểm hôm nay</span>
        <span class="badge">${r.group}</span>
      </div>
      <h3 class="font-serif text-xl font-bold mb-1">${r.name}</h3>
      <p class="text-xs italic text-slate-500 mb-2.5">${r.fullName || ''}</p>
      <div class="formula-dark mb-3 text-xs">${r.formula}</div>
      <p class="text-sm text-slate-600 dark:text-slate-300 mb-3">${r.meaning}</p>
      <button type="button" onclick="openRatioModal(${idx})" class="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
        Xem phân tích chi tiết &amp; ví dụ →
      </button>
    `;
  } else {
    const idx = Math.floor(Math.random() * CANDLESTICK_PATTERNS.length);
    const p = CANDLESTICK_PATTERNS[idx];
    $('#spotlightCard').innerHTML = `
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">✦ Mô hình nến hôm nay</span>
        <span class="badge badge-${p.signal}">${p.signalLabel}</span>
      </div>
      <div class="flex items-center gap-3 mb-2.5">
        <div class="w-24 h-20 rounded-lg border border-slate-200 bg-white grid place-items-center shrink-0">
          ${buildCandleSVGMarkup(p, 88, 72)}
        </div>
        <div>
          <h3 class="font-serif text-lg font-bold leading-snug">${p.name}</h3>
          <p class="text-xs italic text-slate-500">${p.english}</p>
          <span class="badge mt-1.5">${p.group}</span>
        </div>
      </div>
      <p class="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 mb-3">${p.psychology}</p>
      <button type="button" onclick="openCandleModal(${idx})" class="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
        Phóng to biểu đồ &amp; ý tưởng giao dịch →
      </button>
    `;
  }

  // Gắn sự kiện từ khóa hot, 4 ô chuyển mục & link dưới Footer
  document.querySelectorAll('.hot-tag').forEach((btn) => {
    btn.onclick = () => syncSearchInput(btn.textContent.trim());
  });
  document.querySelectorAll('.stat-tab').forEach((btn) => {
    btn.onclick = () => {
      switchTab(btn.dataset.tab);
      scrollToMainSmooth();
    };
  });
  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.onclick = () => {
      switchTab(btn.dataset.jump);
      $('#mainContent')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  });
}

/* ---------- Tab 1: Chuyên đề ---------- */
function renderModules() {
  chips($('#moduleFilter'), LEARNING_MODULES.map((m) => m.name), state.module, (v) => { state.module = v; renderModules(); });
  const visibleModules = LEARNING_MODULES.filter((m) => state.module === 'all' || m.name === state.module);

  const tocEl = $('#moduleToc');
  if (tocEl) {
    tocEl.innerHTML = visibleModules.map((m, i) => `
      <div class="mb-2">
        <a href="#mod-sec-${i}" class="toc-link font-semibold text-slate-800 dark:text-slate-200">${m.name}</a>
        <div class="pl-3 mt-0.5 space-y-0.5 border-l border-emerald-100 dark:border-line ml-2">
          ${m.lessons.map((l, j) => `<a href="#lesson-${i}-${j}" class="toc-link !text-xs !py-1">${l.title}</a>`).join('')}
        </div>
      </div>
    `).join('');
  }

  let count = 0;
  $('#moduleList').innerHTML = visibleModules.map((m, i) => {
    const lessons = m.lessons.filter((l) => match(m.name, l.title, l.summary, l.practicalNote, ...l.keyPoints));
    count += lessons.length;
    if (!lessons.length) return '';
    return `
      <div id="mod-sec-${i}" class="scroll-mt-20">
        <div class="flex items-center gap-3 mb-4 pb-2 border-b border-emerald-100 dark:border-line">
          <span class="w-7 h-7 rounded-lg bg-emerald-600 text-white text-xs font-bold grid place-items-center shrink-0">0${i + 1}</span>
          <h3 class="font-serif text-xl sm:text-2xl font-bold text-emerald-800 dark:text-emerald-400">${m.name}</h3>
        </div>
        <div class="space-y-4">
          ${lessons.map((l, j) => `
            <article id="lesson-${i}-${j}" class="note-card card-hover prose-note scroll-mt-20">
              <h4 class="font-semibold text-lg mb-1.5 text-slate-900 dark:text-white">${hl(l.title)}</h4>
              <p class="text-slate-600 dark:text-slate-300 mb-3">${hl(l.summary)}</p>
              <ul class="list-disc pl-5 mb-3.5 space-y-1.5 text-sm sm:text-base">${l.keyPoints.map((k) => `<li>${hl(k)}</li>`).join('')}</ul>
              <div class="practical text-sm"><strong>Lưu ý thực tế:</strong> ${hl(l.practicalNote)}</div>
            </article>`).join('')}
        </div>
      </div>`;
  }).join('');
  setEmpty(count);
}

/* ---------- Tab 2: Từ điển ---------- */
function renderGlossary() {
  chips($('#glossaryFilter'), GLOSSARY_PILLARS, state.pillar, (v) => { state.pillar = v; renderGlossary(); });

  const letters = [...new Set(GLOSSARY_TERMS.map((t) => norm(t.term.trim())[0]?.toUpperCase()).filter(Boolean))].sort();
  const alphaEl = $('#glossaryAlpha');
  if (alphaEl) {
    alphaEl.innerHTML = ['all', ...letters].map((ch) => `
      <button type="button" data-alpha="${ch}" class="alpha-btn ${state.alpha === ch ? 'active' : ''}">
        ${ch === 'all' ? 'A–Z' : ch}
      </button>
    `).join('');
    alphaEl.querySelectorAll('.alpha-btn').forEach((b) => {
      b.onclick = () => { state.alpha = b.dataset.alpha; renderGlossary(); };
    });
  }

  const list = GLOSSARY_TERMS.filter((t) => {
    const firstChar = norm(t.term.trim())[0]?.toUpperCase();
    return (state.pillar === 'all' || t.pillar === state.pillar) &&
      (state.alpha === 'all' || firstChar === state.alpha) &&
      match(t.term, t.english, t.definition, t.marketImpact);
  });

  $('#glossaryList').innerHTML = list.map((t) => `
    <article class="note-card card-hover grid md:grid-cols-12 gap-4 items-start">
      <div class="md:col-span-4 md:border-r md:border-emerald-100 md:dark:border-line md:pr-4">
        <span class="badge mb-2">${t.pillar}</span>
        <h3 class="font-serif font-bold text-lg text-slate-900 dark:text-white">${hl(t.term)}</h3>
        <p class="text-xs italic text-slate-500 mt-0.5">${hl(t.english)}</p>
      </div>
      <div class="md:col-span-8 space-y-2.5">
        <p class="text-sm sm:text-base leading-relaxed">${hl(t.definition)}</p>
        <div class="practical text-sm"><strong>Tác động thị trường:</strong> ${hl(t.marketImpact)}</div>
      </div>
    </article>`).join('');
  setEmpty(list.length);
}

/* ---------- Tab 3: Chỉ số & Công thức ---------- */
function getRatioLevel(r) {
  if (r.level) return r.level;
  const advKeys = ['WACC', 'CFO/LNST', 'NIM', 'NPL', 'EV/EBITDA', 'FCFF', 'CAR', 'LLCR'];
  return advKeys.some((k) => r.name.toUpperCase().includes(k)) ? 'Nâng cao' : 'Cơ bản';
}

function openRatioModal(idx) {
  const r = FINANCIAL_RATIOS[idx];
  if (!r) return;
  let modal = $('#ratioModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'ratioModal';
    modal.className = 'fixed inset-0 z-50 bg-black/65 backdrop-blur-sm hidden items-center justify-center p-4';
    modal.innerHTML = `
      <div class="note-card max-w-2xl w-full relative shadow-2xl max-h-[90vh] overflow-y-auto">
        <button id="closeRatioModal" aria-label="Đóng"
          class="absolute top-3 right-3 w-8 h-8 rounded-lg border border-emerald-100 dark:border-line hover:bg-emerald-50 dark:hover:bg-emerald-950/40">✕</button>
        <div id="ratioModalBody"></div>
      </div>`;
    document.body.appendChild(modal);
    modal.onclick = (e) => { if (e.target === modal || e.target.id === 'closeRatioModal') modal.classList.add('hidden'); };
  }

  const level = getRatioLevel(r);
  $('#ratioModalBody').innerHTML = `
    <div class="flex flex-wrap items-center gap-1.5 mb-2">
      <span class="badge">${r.group}</span>
      <span class="badge ${level === 'Nâng cao' ? 'badge-level-adv' : ''}">${level}</span>
    </div>
    <h3 class="font-serif text-2xl font-bold pr-8">${r.name}</h3>
    <p class="text-sm italic text-slate-500 mb-3">${r.fullName || ''}</p>
    <div class="formula-dark mb-4">
      <span class="text-slate-400 text-xs block mb-0.5">CÔNG THỨC TÍNH</span>
      ${r.formula}
    </div>
    <div class="space-y-3 text-sm leading-relaxed">
      <div>
        <p class="font-semibold text-emerald-700 dark:text-emerald-400 mb-0.5">Bản chất &amp; Ý nghĩa phân tích:</p>
        <div>${r.detail || r.meaning}</div>
      </div>
      ${r.benchmark ? `
      <div>
        <p class="font-semibold text-emerald-700 dark:text-emerald-400 mb-0.5">Ngưỡng tham chiếu trên thực tế:</p>
        <p>${r.benchmark}</p>
      </div>` : ''}
      ${r.example ? `
      <div class="practical">
        <p class="font-semibold mb-0.5">Ví dụ minh họa:</p>
        <p>${r.example}</p>
      </div>` : ''}
    </div>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function renderRatios() {
  chips($('#ratioFilter'), RATIO_GROUPS, state.group, (v) => { state.group = v; renderRatios(); });
  const list = FINANCIAL_RATIOS
    .map((r, rawIdx) => ({ ...r, rawIdx }))
    .filter((r) => (state.group === 'all' || r.group === state.group) && match(r.name, r.fullName || '', r.formula, r.meaning, r.detail || ''));

  $('#ratioList').innerHTML = list.map((r) => {
    const level = getRatioLevel(r);
    return `
      <article onclick="openRatioModal(${r.rawIdx})" role="button" tabindex="0"
        onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openRatioModal(${r.rawIdx})}"
        class="note-card card-hover cursor-pointer flex flex-col justify-between">
        <div>
          <div class="flex flex-wrap items-center gap-1.5 mb-2.5">
            <span class="badge">${r.group}</span>
            <span class="badge ${level === 'Nâng cao' ? 'badge-level-adv' : ''}">${level}</span>
          </div>
          <h3 class="font-serif font-bold text-xl mb-1">${hl(r.name)}</h3>
          ${r.fullName ? `<p class="text-xs italic text-slate-500 mb-3 line-clamp-1">${hl(r.fullName)}</p>` : ''}
          <div class="formula-dark mb-3">${hl(r.formula)}</div>
          <p class="text-sm sm:text-base text-slate-700 dark:text-slate-300 mb-3">${hl(r.meaning)}</p>
        </div>
        <p class="text-xs font-semibold text-emerald-700 dark:text-emerald-400 pt-2 border-t border-emerald-100/70 dark:border-line">
          Xem phân tích &amp; ví dụ thực tế
        </p>
      </article>`;
  }).join('');
  setEmpty(list.length);
}

/* ---------- Tab 4: Mô hình Nến Nhật (Màu chuẩn sàn VN trên nền trắng trơn) ---------- */
function getCandleColor(p, c) {
  const eng = (p.english || '').toLowerCase();
  const isCeilingPattern = eng.includes('marubozu') || eng.includes('bullish kicker') || eng.includes('bullish belt hold');
  const isFloorPattern = eng.includes('marubozu') || eng.includes('bearish kicker') || eng.includes('bearish belt hold');

  // Nến Doji / thân siêu mỏng (Mở cửa ≈ Đóng cửa): lấy màu theo tín hiệu của mô hình
  if (Math.abs(c.c - c.o) <= 1.5) {
    if (p.signal === 'bullish' || eng.includes('dragonfly')) return '#16A34A'; // Xanh lá (Tăng)
    if (p.signal === 'bearish' || eng.includes('gravestone')) return '#DC2626'; // Đỏ (Giảm)
    return '#D97706'; // Vàng tham chiếu (Lưỡng lự / Doji cân bằng)
  }

  const isBull = c.c < c.o;
  if (!c.ghost) {
    if (c.ceiling || (isBull && isCeilingPattern)) return '#9333EA'; // Tím (Giá trần)
    if (c.floor || (!isBull && isFloorPattern)) return '#0284C7';   // Xanh da trời (Giá sàn)
  }

  return isBull ? '#16A34A' : '#DC2626'; // Xanh lá (Tăng) & Đỏ (Giảm)
}

function buildCandleSVGMarkup(p, width = 200, height = 124) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" class="w-full h-full object-contain rounded-lg">`;
  }

  const lead = p.trend === 'down'
    ? [{ o: 14, h: 10, l: 38, c: 34, ghost: true }, { o: 32, h: 28, l: 58, c: 54, ghost: true }]
    : p.trend === 'up'
      ? [{ o: 88, h: 62, l: 92, c: 66, ghost: true }, { o: 68, h: 42, l: 72, c: 46, ghost: true }]
      : [];

  const all = [...lead, ...p.candles];
  const n = all.length;
  const w = 148, h = 104;
  const step = w / (n + 1);
  const bodyW = Math.min(14, Math.max(7.5, step * 0.54));

  let levelLine = '';
  if (p.level === 'support') {
    const maxL = Math.max(...p.candles.map((c) => c.l));
    levelLine = `<line x1="8" y1="${Math.min(97, maxL + 2)}" x2="${w - 8}" y2="${Math.min(97, maxL + 2)}" stroke="#16A34A" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.85" />`;
  } else if (p.level === 'resistance') {
    const minH = Math.min(...p.candles.map((c) => c.h));
    levelLine = `<line x1="8" y1="${Math.max(7, minH - 2)}" x2="${w - 8}" y2="${Math.max(7, minH - 2)}" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.85" />`;
  }

  let highlightBox = '';
  if (lead.length > 0) {
    const startX = step * (lead.length + 0.45);
    const endX = step * (n + 0.55);
    const minY = Math.max(4, Math.min(...p.candles.map((c) => c.h)) - 5);
    const maxY = Math.min(100, Math.max(...p.candles.map((c) => c.l)) + 5);
    highlightBox = `<rect x="${startX}" y="${minY}" width="${endX - startX}" height="${maxY - minY}" rx="4" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1" />`;
  }

  const shapes = all.map((c, idx) => {
    const cx = step * (idx + 1);
    const color = getCandleColor(p, c);
    const top = Math.min(c.o, c.c);
    const bodyH = Math.max(2.8, Math.abs(c.c - c.o));
    const opacity = c.ghost ? '0.45' : '1';

    return `
      <g opacity="${opacity}">
        <line x1="${cx}" y1="${c.h}" x2="${cx}" y2="${c.l}" stroke="${color}" stroke-width="2" stroke-linecap="round" />
        <rect x="${cx - bodyW / 2}" y="${top}" width="${bodyW}" height="${bodyH}" rx="1.5" fill="${color}" />
      </g>
    `;
  }).join('');

  return `<svg viewBox="0 0 ${w} ${h}" width="${width}" height="${height}">${levelLine}${highlightBox}${shapes}</svg>`;
}

function openCandleModal(idx) {
  const p = CANDLESTICK_PATTERNS[idx];
  if (!p) return;
  let modal = $('#candleModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'candleModal';
    modal.className = 'fixed inset-0 z-50 bg-black/65 backdrop-blur-sm hidden items-center justify-center p-4';
    modal.innerHTML = `
      <div class="note-card max-w-lg w-full relative shadow-2xl">
        <button id="closeCandleModal" class="absolute top-3 right-3 w-8 h-8 rounded-lg border border-emerald-100 dark:border-line hover:bg-emerald-50 dark:hover:bg-emerald-950/40">✕</button>
        <div id="candleModalBody"></div>
      </div>`;
    document.body.appendChild(modal);
    modal.onclick = (e) => { if (e.target === modal || e.target.id === 'closeCandleModal') modal.classList.add('hidden'); };
  }

  $('#candleModalBody').innerHTML = `
    <div class="flex flex-wrap items-center gap-1.5 mb-2">
      <span class="badge">${p.group}</span>
      <span class="badge badge-${p.signal}">${p.signalLabel}</span>
    </div>
    <h3 class="font-serif text-2xl font-bold">${p.name}</h3>
    <p class="text-sm italic text-slate-500 mb-4">${p.english}</p>
    <div class="w-full h-52 rounded-xl border border-slate-200 bg-white grid place-items-center mb-4 p-2">
      ${buildCandleSVGMarkup(p, 280, 190)}
    </div>
    <p class="text-sm mb-2"><strong>Tâm lý &amp; Nhận diện:</strong> ${p.psychology}</p>
    <p class="text-sm text-slate-600 dark:text-slate-300 mb-3"><strong>Bối cảnh xuất hiện:</strong> ${p.context}</p>
    <div class="practical text-sm"><strong>Ý tưởng giao dịch:</strong> ${p.tradeIdea}</div>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function renderCandles() {
  chips($('#candleGroupFilter'), CANDLE_GROUPS, state.candleGroup, (v) => { state.candleGroup = v; renderCandles(); });
  chips($('#candleSignalFilter'), [
    ['bullish', 'Tín hiệu Tăng'],
    ['bearish', 'Tín hiệu Giảm'],
    ['neutral', 'Lưỡng lự / Mạnh']
  ], state.candleSignal, (v) => { state.candleSignal = v; renderCandles(); });

  const list = CANDLESTICK_PATTERNS
    .map((p, rawIdx) => ({ ...p, rawIdx }))
    .filter((p) =>
      (state.candleGroup === 'all' || p.group === state.candleGroup) &&
      (state.candleSignal === 'all' || p.signal === state.candleSignal) &&
      match(p.name, p.english, p.group, p.signalLabel, p.psychology, p.context, p.tradeIdea)
    );

  $('#candleList').innerHTML = list.map((p) => `
    <article class="note-card card-hover flex flex-col justify-between">
      <div>
        <button type="button" onclick="openCandleModal(${p.rawIdx})" title="Bấm để phóng to hình minh họa"
          class="candle-banner-box mb-3.5 group cursor-zoom-in">
          ${buildCandleSVGMarkup(p, 210, 126)}
          <span class="absolute bottom-2 right-2 text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 opacity-85 group-hover:opacity-100">
            Phóng to ⤢
          </span>
        </button>

        <div class="flex flex-wrap items-center gap-1.5 mb-2">
          <span class="badge">${p.group}</span>
          <span class="badge badge-${p.signal}">${p.signalLabel}</span>
        </div>
        <h3 class="font-serif font-bold text-lg leading-snug">${hl(p.name)}</h3>
        <p class="text-xs italic text-slate-500 mb-2.5">${hl(p.english)}</p>
        <p class="text-sm mb-2"><strong>Tâm lý:</strong> ${hl(p.psychology)}</p>
        <p class="text-xs text-slate-600 dark:text-slate-300 mb-3"><strong>Bối cảnh:</strong> ${hl(p.context)}</p>
      </div>
      <div class="practical text-xs"><strong>Ý tưởng:</strong> ${hl(p.tradeIdea)}</div>
    </article>`).join('');
  setEmpty(list.length);
}

/* ---------- Điều phối tab, tìm kiếm toàn trang & Hero Banner ---------- */
function syncSearchInput(val) {
  state.q = val.trim();
  if ($('#headerSearch') && $('#headerSearch').value !== val) $('#headerSearch').value = val;
  if ($('#heroSearch') && $('#heroSearch').value !== val) $('#heroSearch').value = val;
  render();
}

function render() {
  let banner = $('#globalSearchBanner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'globalSearchBanner';
    banner.className = 'hidden flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-emerald-100 dark:border-line';
    $('main').insertBefore(banner, $('main').firstChild);
  }

  const filterIds = ['#moduleFilter', '#glossaryFilter', '#glossaryAlpha', '#ratioFilter', '#candleGroupFilter', '#candleSignalFilter'];

  if (!state.q) {
    banner.classList.add('hidden');
    $('#heroBanner')?.classList.remove('hidden');
    $('#moduleTocWrap')?.classList.remove('lg:hidden');
    $('#moduleList')?.classList.add('lg:col-span-8');
    $('#moduleList')?.classList.remove('lg:col-span-12');
    filterIds.forEach((id) => $(id)?.classList.remove('hidden'));
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.remove('mb-10');
      p.classList.toggle('hidden', p.id !== 'tab-' + state.tab);
    });
    ({
      modules: renderModules,
      glossary: renderGlossary,
      ratios: renderRatios,
      candles: renderCandles
    })[state.tab]();
    return;
  }

  // Khi đang tìm kiếm: thu gọn Hero Banner & quét toàn bộ 4 mục
  $('#heroBanner')?.classList.add('hidden');
  $('#moduleTocWrap')?.classList.add('lg:hidden');
  $('#moduleList')?.classList.remove('lg:col-span-8');
  $('#moduleList')?.classList.add('lg:col-span-12');
  filterIds.forEach((id) => $(id)?.classList.add('hidden'));

  const saved = {
    module: state.module,
    pillar: state.pillar,
    alpha: state.alpha,
    group: state.group,
    candleGroup: state.candleGroup,
    candleSignal: state.candleSignal
  };
  state.module = state.pillar = state.alpha = state.group = state.candleGroup = state.candleSignal = 'all';

  renderModules();
  renderGlossary();
  renderRatios();
  renderCandles();

  Object.assign(state, saved);

  const sections = [
    ['#tab-modules', '#moduleList'],
    ['#tab-glossary', '#glossaryList'],
    ['#tab-ratios', '#ratioList'],
    ['#tab-candles', '#candleList']
  ];

  let total = 0;
  sections.forEach(([panelId, listId]) => {
    const count = $(listId).querySelectorAll('article').length;
    total += count;
    $(panelId).classList.toggle('hidden', count === 0);
    $(panelId).classList.toggle('mb-10', count > 0);
  });

  banner.innerHTML = `
    <div>
      <h2 class="font-serif text-xl font-semibold">Kết quả tìm kiếm toàn trang</h2>
      <p class="text-sm text-slate-500 dark:text-slate-400">Tìm thấy <strong>${total}</strong> kết quả cho “${state.q}” trên tất cả các mục.</p>
    </div>
    <button type="button" id="clearSearchBtn" class="btn-ghost text-sm">✕ Xóa tìm kiếm</button>
  `;
  banner.classList.remove('hidden');
  $('#clearSearchBtn').onclick = () => syncSearchInput('');

  setEmpty(total);
}

function switchTab(tab) {
  state.tab = tab;
  document.querySelectorAll('.stat-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('hidden', p.id !== 'tab-' + tab));
  render();
}

function initTheme() {
  const btn = $('#themeToggle');
  const sync = () => (btn.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙');
  btn.onclick = () => {
    const dark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('finnote-theme', dark ? 'dark' : 'light');
    sync();
  };
  sync();
}

function switchTab(tab) {
  state.tab = tab;
  document.querySelectorAll('.stat-tab, .tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('hidden', p.id !== 'tab-' + tab));
  render();
}

function initStickyTabs() {
  const stickyNav = $('#stickyTabs');
  const quickStats = $('#quickStats');
  if (!stickyNav || !quickStats) return;

  const updateVisibility = () => {
    if (state.q) {
      stickyNav.classList.add('hidden');
      return;
    }
    // Khi đáy của 4 ô ở trên trôi qua thanh header (60px), hiện thanh 4 mục trên cùng
    const passedQuickStats = quickStats.getBoundingClientRect().bottom <= 60;
    stickyNav.classList.toggle('hidden', !passedQuickStats);
  };

stickyNav.querySelectorAll('.tab-btn').forEach((b) => {
    b.onclick = () => {
      switchTab(b.dataset.tab);
      scrollToMainSmooth();
    };
  });

  window.addEventListener('scroll', updateVisibility, { passive: true });
  updateVisibility();
}

document.addEventListener('DOMContentLoaded', () => {
  $('#headerSearch')?.addEventListener('input', (e) => syncSearchInput(e.target.value));
  $('#heroSearch')?.addEventListener('input', (e) => syncSearchInput(e.target.value));
  $('#brandLogo')?.addEventListener('click', (e) => {
    e.preventDefault();
    syncSearchInput('');
    switchTab('modules');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      const targetInput = $('#heroBanner')?.classList.contains('hidden') ? $('#headerSearch') : $('#heroSearch');
      targetInput?.focus();
    }
  });

  initTheme();
  initHero();
  initStickyTabs();
  switchTab('modules');
});