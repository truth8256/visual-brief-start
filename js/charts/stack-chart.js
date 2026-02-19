/* ============================================================
   charts/stack-chart.js — 세대/성별 교차 스택 막대 (ECharts)
   슬라이드 타입: cross-tab
   ============================================================ */

const StackChart = (() => {

  /**
   * 100% 스택 가로 막대 (세대/성별 교차분석)
   * @param {string} containerId
   * @param {Object} data
   *   categories: ['20대', '30대', '40대', '50대', '60대+']
   *   series: [
   *     { name: '더불어민주당', data: [55, 52, 48, 41, 38], color: '...' },
   *     { name: '국민의힘',    data: [30, 33, 38, 47, 52], color: '...' },
   *   ]
   *   unit: '%'
   *   orientation: 'horizontal' | 'vertical'  (기본: horizontal)
   */
  function render(containerId, data) {
    const chart = ChartUtils.init(containerId);
    const unit  = data.unit || '%';
    const isHorizontal = (data.orientation || 'horizontal') === 'horizontal';

    const seriesList = data.series.map((s, i) => {
      const color = s.color || ColorMap.VIZ_PALETTE[i % ColorMap.VIZ_PALETTE.length];
      return {
        name: s.name,
        type: 'bar',
        stack: 'total',
        data: s.data,
        itemStyle: { color },
        label: {
          show: true,
          position: 'inside',
          ...ChartUtils.LABEL_STYLE,
          fontSize: 20,
          color: '#fff',
          formatter: params => params.value >= 6 ? `${params.value.toFixed(1)}${unit}` : '',
        },
        emphasis: { focus: 'series' },
      };
    });

    const categoryAxis = {
      type: 'category',
      data: data.categories,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: '#f0f6fc',
        fontSize: 24,
        fontFamily: "'Pretendard Variable', sans-serif",
        fontWeight: '600',
      },
    };

    const valueAxis = {
      type: 'value',
      max: 100,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: '#8b949e',
        fontSize: 18,
        fontFamily: "'Roboto Mono', monospace",
        formatter: v => `${v}${unit}`,
      },
      splitLine: {
        lineStyle: { color: 'rgba(48,54,61,0.4)', type: 'dashed' },
      },
    };

    const option = {
      ...ChartUtils.ANIMATION_DEFAULTS,
      animationDuration: 1000,

      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: '#161b22',
        borderColor: '#30363d',
        borderWidth: 1,
        textStyle: { color: '#f0f6fc', fontSize: 20, fontFamily: "'Pretendard Variable', sans-serif" },
        formatter: params => {
          const header = `<div style="margin-bottom:8px;color:#8b949e">${params[0].axisValue}</div>`;
          const rows = params.map(p =>
            `<div style="display:flex;justify-content:space-between;gap:24px">
              <span>${p.marker}${p.seriesName}</span>
              <b style="font-family:Roboto Mono">${p.value?.toFixed(1)}${unit}</b>
            </div>`
          ).join('');
          return header + rows;
        },
      },

      legend: {
        bottom: 0,
        icon: 'circle',
        itemWidth: 12,
        itemHeight: 12,
        itemGap: 28,
        textStyle: { color: '#f0f6fc', fontSize: 21, fontFamily: "'Pretendard Variable', sans-serif" },
      },

      grid: isHorizontal
        ? { top: 20, right: 60, bottom: 80, left: 100 }
        : { top: 20, right: 40, bottom: 80, left: 80 },

      xAxis: isHorizontal ? valueAxis : { ...categoryAxis, axisTick: { show: false } },
      yAxis: isHorizontal ? { ...categoryAxis, inverse: true } : valueAxis,
      series: seriesList,
    };

    chart.setOption(option);
    return chart;
  }

  return { render };
})();

window.StackChart = StackChart;
