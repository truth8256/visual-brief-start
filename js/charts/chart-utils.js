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
   * 데이터 유효성 검증 (강제 규칙: 항목 5개 이하, 시리즈 3개 이하)
   */
  function validateData(arr, limit) {
    if (!Array.isArray(arr)) return arr;
    if (arr.length > limit) {
      console.warn(`[ChartUtils] 차트 데이터 렌더링 초과 제한: 최대 ${limit}개까지만 허용되며 초과분은 무시됩니다. (입력: ${arr.length}개)`);
      return arr.slice(0, limit);
    }
    return arr;
  }

  /**
   * 슬라이드 전환 시 모든 차트 resize (비활성화)
   */
  function resizeAll() {
    // ECharts 반응형 동작 차단 및 크기 고정 원칙을 위해 아무것도 하지 않음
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
    fontFamily: "'Pretendard Variable', 'Pretendard', sans-serif",
    color: '#6b7280',
    fontSize: 28, // 28px (최소) 이상으로 상향
  };

  const LABEL_STYLE = {
    fontFamily: "'Pretendard Variable', 'Pretendard', sans-serif",
    fontWeight: '600',
    fontSize: 32, // 차트 라벨 최소 32px
  };

  const TITLE_STYLE = {
    fontFamily: "'Pretendard Variable', 'Pretendard', sans-serif",
    fontWeight: '700',
    fontSize: 48,
    color: '#111827',
  };

  /* ── 공통 그리드 옵션 ── */
  function gridOption({ top = 20, right = 120, bottom = 40, left = 260 } = {}) {
    return { top, right, bottom, left, containLabel: false };
  }

  /* ── 공통 툴팁 ── */
  function tooltipOption(formatter) {
    return {
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#d1d5db',
      borderWidth: 1,
      textStyle: { color: '#111827', fontSize: 32, fontFamily: "'Pretendard Variable', 'Pretendard', sans-serif" },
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
          fill: '#6b7280',
          fontSize: 28, // 출처 텍스트 최소 28px 기준
          fontFamily: "'Pretendard Variable', 'Pretendard', sans-serif",
        },
      }],
    };
  }

  return {
    init, resizeAll, dispose, disposeAll, validateData,
    TEXT_STYLE, LABEL_STYLE, TITLE_STYLE,
    gridOption, tooltipOption, ANIMATION_DEFAULTS, sourceGraphic,
  };
})();

window.ChartUtils = ChartUtils;
