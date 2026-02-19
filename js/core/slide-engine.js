/* ============================================================
   core/slide-engine.js
   슬라이드 전환 · data.js 파싱 · 11종 렌더러
   ============================================================ */

const SlideEngine = (() => {

  /* ── 상태 ── */
  let _slides      = [];
  let _current     = 0;
  let _frozen      = false;
  let _blackout    = false;
  let _chartCache  = {};          // id → echarts instance

  /* ── DOM 참조 ── */
  let _container, _hud, _blackoutEl, _freezeIndicator;

  /* ─────────────────────────────────────────
     초기화
  ───────────────────────────────────────── */
  function init(config) {
    _container       = document.getElementById('slide-container');
    _hud             = document.getElementById('slide-hud');
    _blackoutEl      = document.getElementById('slide-blackout');
    _freezeIndicator = document.getElementById('slide-freeze-indicator');

    if (!_container) { console.error('[SlideEngine] #slide-container 없음'); return; }
    if (!config || !config.slides?.length) { console.error('[SlideEngine] 슬라이드 데이터 없음'); return; }

    _slides = config.slides;

    // 테마 적용
    if (config.theme) document.body.dataset.theme = config.theme;

    // 스케일 조정
    _applyScale();
    window.addEventListener('resize', _applyScale);

    // 슬라이드 렌더링
    _renderAll();

    // 첫 슬라이드 표시
    _activate(0, false);

    // 키보드 연동
    if (window.KeyboardNav) KeyboardNav.init(publicAPI);

    console.log(`[SlideEngine] ${_slides.length}개 슬라이드 준비 완료`);
  }

  /* ── CSS Scale (1920×1080 → 현재 창 크기) ── */
  function _applyScale() {
    if (!_container) return;
    const scaleX = window.innerWidth  / 1920;
    const scaleY = window.innerHeight / 1080;
    const scale  = Math.min(scaleX, scaleY);
    // transform-origin: top left 기준으로 정확한 중앙 배치
    _container.style.transformOrigin = 'top left';
    _container.style.transform = `scale(${scale})`;
    const offsetX = (window.innerWidth  - 1920 * scale) / 2;
    const offsetY = (window.innerHeight - 1080 * scale) / 2;
    _container.style.left = `${offsetX}px`;
    _container.style.top  = `${offsetY}px`;
    _container.style.position = 'absolute';
  }

  /* ── 전체 슬라이드 DOM 렌더링 ── */
  function _renderAll() {
    _container.innerHTML = '';
    _slides.forEach((slide, idx) => {
      const el = _buildSlide(slide, idx);
      _container.appendChild(el);
    });
  }

  /* ── 슬라이드 DOM 생성 (타입 디스패치) ── */
  function _buildSlide(slide, idx) {
    const el = document.createElement('div');
    el.className = 'slide';
    el.dataset.idx  = idx;
    el.dataset.type = slide.type;
    el.dataset.id   = slide.id || `slide-${idx}`;

    const renderer = RENDERERS[slide.type];
    if (renderer) {
      el.innerHTML = renderer(slide, idx);
    } else {
      el.innerHTML = `<div style="color:#f78166;padding:40px;font-size:32px">
        Unknown slide type: <b>${slide.type}</b></div>`;
    }
    return el;
  }

  /* ─────────────────────────────────────────
     슬라이드 렌더러 11종
  ───────────────────────────────────────── */
  const RENDERERS = {

    /* 1. title ─────────────────────────────── */
    title(slide) {
      const d = slide.data;
      return `
        <div class="slide-body" style="flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:32px;padding:100px 120px;">
          ${d.eyebrow ? `<div class="slide-badge anim-seq" data-anim="animate-in">${d.eyebrow}</div>` : ''}
          <h1 class="text-display-1 anim-seq" data-anim="animate-in" style="margin-top:16px">${d.title}</h1>
          ${d.subtitle ? `<p class="text-body-large anim-seq" data-anim="animate-in" style="color:var(--text-secondary);max-width:1400px">${d.subtitle}</p>` : ''}
          ${d.date ? `<div class="text-caption anim-seq" data-anim="animate-in" style="margin-top:16px">${d.date}</div>` : ''}
        </div>`;
    },

    /* 2. keyword ───────────────────────────── */
    keyword(slide) {
      const d = slide.data;
      return `
        <div class="slide-header">
          ${d.label ? `<div class="slide-badge">${d.label}</div>` : '<div></div>'}
        </div>
        <div class="slide-body" style="flex-direction:column;justify-content:center;align-items:flex-start;gap:28px;padding-left:100px;padding-right:100px;">
          <div class="text-keyword" data-anim="animate-keyword" style="line-height:1.3;max-width:1600px">${d.keyword}</div>
          ${d.context ? `<p class="text-body-large anim-seq" style="color:var(--text-secondary);max-width:1200px">${d.context}</p>` : ''}
        </div>
        ${d.source ? `<div class="slide-footer"><span class="slide-source-text">${d.source}</span></div>` : ''}`;
    },

    /* 3. big-number ────────────────────────── */
    'big-number'(slide) {
      const d = slide.data;
      return `
        <div class="slide-header">
          <div class="slide-title-bar">
            ${d.label ? `<div class="text-label">${d.label}</div>` : ''}
            <h2 class="text-headline-1">${d.title}</h2>
          </div>
          ${d.badge ? `<div class="slide-badge">${d.badge}</div>` : ''}
        </div>
        <div class="slide-body" style="flex-direction:column;justify-content:center;align-items:center;gap:20px;">
          <div class="text-big-number" data-anim="animate-number-pop" style="color:var(--text-accent)"
               data-countup="${d.value}" data-suffix="${d.unit || ''}">${d.value}${d.unit || ''}</div>
          ${d.sublabel ? `<p class="text-body-large anim-seq" style="color:var(--text-secondary)">${d.sublabel}</p>` : ''}
          ${d.diff ? `<div class="text-headline-3 anim-seq" style="color:${d.diff > 0 ? 'var(--accent-green)' : 'var(--accent-red)'}">${Format.diff(d.diff)}</div>` : ''}
        </div>
        ${d.source ? `<div class="slide-footer"><span class="slide-source-text">${d.source}</span></div>` : ''}`;
    },

    /* 4. bar-h ─────────────────────────────── */
    'bar-h'(slide, idx) {
      const d = slide.data;
      const chartId = `chart-bar-h-${idx}`;
      setTimeout(() => BarChart.renderHorizontal(chartId, d), 50);
      return `
        <div class="slide-header">
          <div class="slide-title-bar">
            ${d.label ? `<div class="text-label">${d.label}</div>` : ''}
            <h2 class="text-headline-1">${d.title}</h2>
          </div>
          ${d.badge ? `<div class="slide-badge">${d.badge}</div>` : ''}
        </div>
        <div class="slide-body">
          <div id="${chartId}" style="width:100%;height:100%;min-height:600px;"></div>
        </div>
        ${d.source ? `<div class="slide-footer"><span class="slide-source-text">${d.source}</span></div>` : ''}`;
    },

    /* 5. bar-v ─────────────────────────────── */
    'bar-v'(slide, idx) {
      const d = slide.data;
      const chartId = `chart-bar-v-${idx}`;
      setTimeout(() => BarChart.renderVertical(chartId, d), 50);
      return `
        <div class="slide-header">
          <div class="slide-title-bar">
            ${d.label ? `<div class="text-label">${d.label}</div>` : ''}
            <h2 class="text-headline-1">${d.title}</h2>
          </div>
          ${d.badge ? `<div class="slide-badge">${d.badge}</div>` : ''}
        </div>
        <div class="slide-body">
          <div id="${chartId}" style="width:100%;height:100%;min-height:600px;"></div>
        </div>
        ${d.source ? `<div class="slide-footer"><span class="slide-source-text">${d.source}</span></div>` : ''}`;
    },

    /* 6. donut ─────────────────────────────── */
    donut(slide, idx) {
      const d = slide.data;
      const chartId = `chart-donut-${idx}`;
      setTimeout(() => DonutChart.render(chartId, d), 50);
      return `
        <div class="slide-header">
          <div class="slide-title-bar">
            ${d.label ? `<div class="text-label">${d.label}</div>` : ''}
            <h2 class="text-headline-1">${d.title}</h2>
          </div>
          ${d.badge ? `<div class="slide-badge">${d.badge}</div>` : ''}
        </div>
        <div class="slide-body">
          <div id="${chartId}" style="width:100%;height:100%;min-height:600px;"></div>
        </div>
        ${d.source ? `<div class="slide-footer"><span class="slide-source-text">${d.source}</span></div>` : ''}`;
    },

    /* 7. line ──────────────────────────────── */
    line(slide, idx) {
      const d = slide.data;
      const chartId = `chart-line-${idx}`;
      setTimeout(() => LineChart.render(chartId, d), 50);
      return `
        <div class="slide-header">
          <div class="slide-title-bar">
            ${d.label ? `<div class="text-label">${d.label}</div>` : ''}
            <h2 class="text-headline-1">${d.title}</h2>
          </div>
          ${d.badge ? `<div class="slide-badge">${d.badge}</div>` : ''}
        </div>
        <div class="slide-body">
          <div id="${chartId}" style="width:100%;height:100%;min-height:600px;"></div>
        </div>
        ${d.source ? `<div class="slide-footer"><span class="slide-source-text">${d.source}</span></div>` : ''}`;
    },

    /* 8. versus ────────────────────────────── */
    versus(slide) {
      const d = slide.data;
      const a = d.a, b = d.b;
      const aColor = a.color || 'var(--accent-blue)';
      const bColor = b.color || 'var(--accent-red)';
      const totalA = parseFloat(a.value) || 0;
      const totalB = parseFloat(b.value) || 0;
      const winner = totalA > totalB ? 'a' : totalA < totalB ? 'b' : null;
      return `
        <div class="slide-header">
          <div class="slide-title-bar">
            ${d.label ? `<div class="text-label">${d.label}</div>` : ''}
            <h2 class="text-headline-1">${d.title}</h2>
          </div>
          ${d.badge ? `<div class="slide-badge">${d.badge}</div>` : ''}
        </div>
        <div class="slide-body" style="align-items:center;gap:0;padding:20px 60px 0;">
          <!-- A 후보 -->
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:24px;padding:40px;">
            ${a.image ? `<img src="${a.image}" style="width:200px;height:200px;border-radius:50%;object-fit:cover;border:4px solid ${aColor};">` : `<div style="width:200px;height:200px;border-radius:50%;background:${aColor}22;border:4px solid ${aColor};display:flex;align-items:center;justify-content:center;font-size:80px;font-weight:800;color:${aColor}">${a.name[0]}</div>`}
            <div class="text-headline-2" style="color:${aColor}">${a.name}</div>
            <div class="text-big-number-sm ${winner==='a'?'animate-number-pop':''}" style="color:${aColor}">${a.value}${d.unit||'%'}</div>
            ${a.sub ? `<div class="text-body" style="color:var(--text-secondary)">${a.sub}</div>` : ''}
            ${winner==='a' ? `<div class="slide-badge" style="background:${aColor}22;border-color:${aColor};color:${aColor}">▲ 우위</div>` : ''}
          </div>
          <!-- VS 구분선 -->
          <div style="display:flex;flex-direction:column;align-items:center;gap:16px;flex-shrink:0;width:120px;">
            <div class="animate-vs-line" style="width:2px;height:140px;background:var(--border-default);"></div>
            <div class="text-display-2" style="color:var(--text-muted)">VS</div>
            <div class="animate-vs-line" style="width:2px;height:140px;background:var(--border-default);"></div>
          </div>
          <!-- B 후보 -->
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:24px;padding:40px;">
            ${b.image ? `<img src="${b.image}" style="width:200px;height:200px;border-radius:50%;object-fit:cover;border:4px solid ${bColor};">` : `<div style="width:200px;height:200px;border-radius:50%;background:${bColor}22;border:4px solid ${bColor};display:flex;align-items:center;justify-content:center;font-size:80px;font-weight:800;color:${bColor}">${b.name[0]}</div>`}
            <div class="text-headline-2" style="color:${bColor}">${b.name}</div>
            <div class="text-big-number-sm ${winner==='b'?'animate-number-pop':''}" style="color:${bColor}">${b.value}${d.unit||'%'}</div>
            ${b.sub ? `<div class="text-body" style="color:var(--text-secondary)">${b.sub}</div>` : ''}
            ${winner==='b' ? `<div class="slide-badge" style="background:${bColor}22;border-color:${bColor};color:${bColor}">▲ 우위</div>` : ''}
          </div>
        </div>
        ${d.source ? `<div class="slide-footer"><span class="slide-source-text">${d.source}</span></div>` : ''}`;
    },

    /* 9. cross-tab ─────────────────────────── */
    'cross-tab'(slide, idx) {
      const d = slide.data;
      const chartId = `chart-cross-${idx}`;
      setTimeout(() => StackChart.render(chartId, d), 50);
      return `
        <div class="slide-header">
          <div class="slide-title-bar">
            ${d.label ? `<div class="text-label">${d.label}</div>` : ''}
            <h2 class="text-headline-1">${d.title}</h2>
          </div>
          ${d.badge ? `<div class="slide-badge">${d.badge}</div>` : ''}
        </div>
        <div class="slide-body">
          <div id="${chartId}" style="width:100%;height:100%;min-height:600px;"></div>
        </div>
        ${d.source ? `<div class="slide-footer"><span class="slide-source-text">${d.source}</span></div>` : ''}`;
    },

    /* 10. multi-compare ────────────────────── */
    'multi-compare'(slide, idx) {
      const d = slide.data;
      const idA = `chart-compare-a-${idx}`;
      const idB = `chart-compare-b-${idx}`;
      setTimeout(() => {
        BarChart.renderHorizontal(idA, d.left);
        BarChart.renderHorizontal(idB, d.right);
      }, 50);
      return `
        <div class="slide-header">
          <div class="slide-title-bar">
            ${d.label ? `<div class="text-label">${d.label}</div>` : ''}
            <h2 class="text-headline-1">${d.title}</h2>
          </div>
          ${d.badge ? `<div class="slide-badge">${d.badge}</div>` : ''}
        </div>
        <div class="slide-body" style="gap:2px;padding-top:16px;">
          <div style="flex:1;display:flex;flex-direction:column;gap:12px;">
            <div class="text-headline-3" style="color:var(--text-accent);text-align:center;padding:0 20px;">${d.left.title}</div>
            <div id="${idA}" style="flex:1;min-height:500px;"></div>
            ${d.left.source ? `<div class="text-caption" style="text-align:center">${d.left.source}</div>` : ''}
          </div>
          <div class="divider-v" style="margin:40px 0;"></div>
          <div style="flex:1;display:flex;flex-direction:column;gap:12px;">
            <div class="text-headline-3" style="color:var(--accent-orange);text-align:center;padding:0 20px;">${d.right.title}</div>
            <div id="${idB}" style="flex:1;min-height:500px;"></div>
            ${d.right.source ? `<div class="text-caption" style="text-align:center">${d.right.source}</div>` : ''}
          </div>
        </div>`;
    },

    /* 11. source ───────────────────────────── */
    source(slide) {
      const d = slide.data;
      const rows = d.items || [];
      return `
        <div class="slide-body" style="flex-direction:column;justify-content:center;align-items:center;gap:40px;">
          <h2 class="text-headline-1 anim-seq" style="text-align:center">${d.title || '조사 개요'}</h2>
          <div style="display:grid;grid-template-columns:repeat(${Math.min(rows.length, 2)},1fr);gap:32px;width:100%;max-width:1600px;padding:0 80px;">
            ${rows.map((row, i) => `
              <div class="card-elevated anim-seq" style="animation-delay:${i*100}ms;padding:40px 48px;display:flex;flex-direction:column;gap:16px;">
                ${row.org   ? `<div class="text-headline-2" style="color:var(--text-accent)">${row.org}</div>` : ''}
                ${row.period? `<div class="text-body"><span style="color:var(--text-secondary)">조사 기간  </span>${row.period}</div>` : ''}
                ${row.n     ? `<div class="text-body"><span style="color:var(--text-secondary)">표본 크기  </span>${Format.sampleSize(row.n)}</div>` : ''}
                ${row.method? `<div class="text-body"><span style="color:var(--text-secondary)">조사 방법  </span>${row.method}</div>` : ''}
                ${row.margin? `<div class="text-body"><span style="color:var(--text-secondary)">표본 오차  </span>${row.margin}</div>` : ''}
                ${row.note  ? `<div class="text-caption" style="margin-top:8px">${row.note}</div>` : ''}
              </div>`).join('')}
          </div>
          ${d.disclaimer ? `<p class="text-caption anim-seq" style="max-width:1400px;text-align:center;color:var(--text-muted)">${d.disclaimer}</p>` : ''}
        </div>`;
    },
  };

  /* ─────────────────────────────────────────
     슬라이드 전환
  ───────────────────────────────────────── */
  function _activate(idx, animate = true) {
    if (idx < 0 || idx >= _slides.length) return;
    if (_frozen) return;

    const slides = _container.querySelectorAll('.slide');

    // 이전 슬라이드 비활성화
    slides.forEach(s => s.classList.remove('is-active', 'entering-right', 'entering-left'));

    // 방향 계산
    const dir = idx >= _current ? 'entering-right' : 'entering-left';
    _current = idx;

    const target = slides[idx];
    if (!target) return;

    if (animate) target.classList.add(dir);
    target.classList.add('is-active');

    // 애니메이션 실행
    setTimeout(() => {
      if (window.AnimUtils) AnimUtils.runSlideAnimations(target);
      ChartUtils.resizeAll();
    }, 50);

    _updateHUD();
  }

  function _updateHUD() {
    if (_hud) _hud.textContent = `${_current + 1} / ${_slides.length}`;
  }

  /* ─────────────────────────────────────────
     Public API
  ───────────────────────────────────────── */
  const publicAPI = {
    init,

    next() { _activate(_current + 1); },
    prev() { _activate(_current - 1); },
    goTo(idx) { _activate(idx); },
    replay() {
      const el = _container.querySelectorAll('.slide')[_current];
      el?.classList.remove('is-active');
      void el?.offsetWidth;
      el?.classList.add('is-active');
      if (window.AnimUtils) AnimUtils.runSlideAnimations(el);
      ChartUtils.resizeAll();
    },

    toggleBlackout() {
      _blackout = !_blackout;
      _blackoutEl?.classList.toggle('is-active', _blackout);
    },
    toggleFreeze() {
      _frozen = !_frozen;
      _freezeIndicator?.classList.toggle('is-active', _frozen);
    },

    getTotal()   { return _slides.length; },
    getCurrent() { return _current; },
  };

  return publicAPI;
})();

window.SlideEngine = SlideEngine;
