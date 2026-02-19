/* ============================================================
   charts/chart-utils.js — ECharts 공통 유틸
   ============================================================ */

const ChartUtils = (() => {

  /* ECharts 인스턴스 레지스트리 (resize/dispose 관리) */
  const registry = new Map();

  /**
   * ECharts 인스턴스 생성 또는 재사용
   * @param {string|HTMLElement} target - id 또는 DOM 요소
   * @returns {echarts.ECharts}
   */
  function init(target) {
    const el = typeof target === 'string' ? document.getElementById(target) : target;
    if (!el) throw new Error(`Chart target not found: ${target}`);

    // 이미 존재하면 반환
    if (registry.has(el)) return registry.get(el);

    const chart = echarts.init(el, null, { renderer: 'canvas' });
    registry.set(el, chart);
    return chart;
  }

  /**
   * 슬라이드 전환 시 모든 차트 resize
   */
  function resizeAll() {
    registry.forEach(chart => {
      if (!chart.isDisposed()) chart.resize();
    });
  }

  /**
   * 특정 요소의 차트 dispose
   */
  function dispose(target) {
    const el = typeof target === 'string' ? document.getElementById(target) : target;
    if (el && registry.has(el)) {
      const chart = registry.get(el);
      if (!chart.isDisposed()) chart.dispose();
      registry.delete(el);
    }
  }

  /**
   * 전체 dispose
   */
  function disposeAll() {
    registry.forEach(chart => { if (!chart.isDisposed()) chart.dispose(); });
    registry.clear();
  }

  /* ── 공통 텍스트 스타일 ── */
  const TEXT_STYLE = {
    fontFamily: "'Roboto Mono', 'Pretendard Variable', sans-serif",
    color: '#8b949e',
    fontSize: 20,
  };

  const LABEL_STYLE = {
    fontFamily: "'Roboto Mono', 'Pretendard Variable', sans-serif",
    fontWeight: '600',
    fontSize: 22,
  };

  const TITLE_STYLE = {
    fontFamily: "'Pretendard Variable', 'Pretendard', sans-serif",
    fontWeight: '700',
    fontSize: 28,
    color: '#f0f6fc',
  };

  /* ── 공통 그리드 옵션 ── */
  function gridOption({ top = 20, right = 120, bottom = 40, left = 260 } = {}) {
    return { top, right, bottom, left, containLabel: false };
  }

  /* ── 공통 툴팁 ── */
  function tooltipOption(formatter) {
    return {
      trigger: 'item',
      backgroundColor: '#161b22',
      borderColor: '#30363d',
      borderWidth: 1,
      textStyle: { color: '#f0f6fc', fontSize: 20, fontFamily: "'Pretendard Variable', sans-serif" },
      formatter,
    };
  }

  /* ── 애니메이션 기본값 ── */
  const ANIMATION_DEFAULTS = {
    animation: true,
    animationDuration: 900,
    animationEasing: 'cubicOut',
    animationDelay: idx => idx * 120,
  };

  /* ── 출처 워터마크 (차트 하단) ── */
  function sourceGraphic(text) {
    return {
      type: 'group',
      bottom: 0,
      right: 0,
      children: [{
        type: 'text',
        style: {
          text,
          fill: '#484f58',
          fontSize: 18,
          fontFamily: "'Roboto Mono', monospace",
        },
      }],
    };
  }

  return {
    init, resizeAll, dispose, disposeAll,
    TEXT_STYLE, LABEL_STYLE, TITLE_STYLE,
    gridOption, tooltipOption, ANIMATION_DEFAULTS, sourceGraphic,
  };
})();

window.ChartUtils = ChartUtils;
