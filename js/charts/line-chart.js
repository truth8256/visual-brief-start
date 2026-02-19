/* ============================================================
   charts/line-chart.js — 시계열 추이 선형 차트 (ECharts)
   슬라이드 타입: line
   ============================================================ */

const LineChart = (() => {

  /**
   * @param {string} containerId
   * @param {Object} data
   *   dates:  ['2025.01', '2025.02', ...]
   *   series: [{name, data: [47.3, 48.1, ...], color?}]
   *   unit:   '%'
   *   yMin:   y축 최소값 (선택)
   *   yMax:   y축 최대값 (선택)
   */
  function render(containerId, data) {
    const chart = ChartUtils.init(containerId);
    const unit  = data.unit || '%';

    const seriesList = data.series.map((s, i) => {
      const color = s.color || ColorMap.VIZ_PALETTE[i % ColorMap.VIZ_PALETTE.length];
      return {
        name: s.name,
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 10,
        lineStyle: { color, width: 4 },
        itemStyle: { color },
        areaStyle: {
          color: {
            type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: ColorMap.withAlpha(color, 0.3) },
              { offset: 1, color: ColorMap.withAlpha(color, 0.02) },
            ],
          },
        },
        emphasis: {
          focus: 'series',
          lineStyle: { width: 5 },
          symbolSize: 14,
        },
        data: s.data,
        connectNulls: false,
      };
    });

    const option = {
      animation: true,
      animationDuration: 1800,
      animationEasing: 'cubicOut',

      tooltip: {
        trigger: 'axis',
        backgroundColor: '#161b22',
        borderColor: '#30363d',
        borderWidth: 1,
        textStyle: { color: '#f0f6fc', fontSize: 20, fontFamily: "'Pretendard Variable', sans-serif" },
        formatter: params => {
          const header = `<div style="margin-bottom:8px;color:#8b949e">${params[0].axisValue}</div>`;
          const rows = params.map(p =>
            `<div style="display:flex;justify-content:space-between;gap:24px">
              <span>${p.marker}${p.seriesName}</span>
              <b style="font-family:Roboto Mono">${p.value !== null ? p.value.toFixed(1) + unit : '–'}</b>
            </div>`
          ).join('');
          return header + rows;
        },
        axisPointer: {
          type: 'line',
          lineStyle: { color: 'rgba(88,166,255,0.4)', type: 'dashed', width: 1 },
        },
      },

      legend: {
        bottom: 0,
        icon: 'circle',
        itemWidth: 12,
        itemHeight: 12,
        itemGap: 32,
        textStyle: { color: '#f0f6fc', fontSize: 22, fontFamily: "'Pretendard Variable', sans-serif" },
      },

      grid: { top: 40, right: 40, bottom: 80, left: 80 },

      xAxis: {
        type: 'category',
        data: data.dates,
        boundaryGap: false,
        axisLine: { lineStyle: { color: 'rgba(48,54,61,0.6)' } },
        axisTick: { show: false },
        axisLabel: {
          color: '#8b949e',
          fontSize: 19,
          fontFamily: "'Roboto Mono', monospace",
          margin: 16,
          interval: Math.max(0, Math.floor(data.dates.length / 8) - 1),
        },
      },

      yAxis: {
        type: 'value',
        min: data.yMin ?? null,
        max: data.yMax ?? null,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: '#8b949e',
          fontSize: 18,
          fontFamily: "'Roboto Mono', monospace",
          formatter: v => `${v}${unit}`,
        },
        splitLine: {
          lineStyle: { color: 'rgba(48,54,61,0.5)', type: 'dashed', width: 1 },
        },
      },

      series: seriesList,
    };

    chart.setOption(option);
    return chart;
  }

  return { render };
})();

window.LineChart = LineChart;
