/* ============================================================
   utils/color-map.js — 정당 · 카테고리 색상 매핑
   ============================================================ */

const ColorMap = (() => {

  /* ── 정당 색상 ── */
  const PARTY = {
    '더불어민주당':  '#0067B9',
    '민주당':        '#0067B9',
    '국민의힘':      '#E61E2B',
    '국힘':          '#E61E2B',
    '조국혁신당':    '#0ABF53',
    '혁신당':        '#0ABF53',
    '개혁신당':      '#FF7C00',
    '정의당':        '#FFCC00',
    '기본소득당':    '#00C3B5',
    '시대전환':      '#7B68EE',
    '무소속':        '#6e7681',
    '기타':          '#6e7681',
    '없음':          '#484f58',
    '모름/무응답':   '#484f58',
  };

  /* ── 데이터 시각화 기본 팔레트 ── */
  const VIZ_PALETTE = [
    '#58a6ff', // blue
    '#f78166', // red-orange
    '#3fb950', // green
    '#d2a8ff', // purple
    '#ffa657', // orange
    '#79c0ff', // light-blue
    '#ff7b72', // red
    '#56d364', // light-green
    '#e3b341', // yellow
    '#f0883e', // dark-orange
  ];

  /* ── 긍정/부정/중립 ── */
  const SENTIMENT = {
    '긍정':    '#3fb950',
    '긍정적':  '#3fb950',
    '매우 긍정': '#2ea043',
    '부정':    '#f78166',
    '부정적':  '#f78166',
    '매우 부정': '#da3633',
    '중립':    '#8b949e',
    '보통':    '#8b949e',
    '모름':    '#484f58',
  };

  /* ── 성별 ── */
  const GENDER = {
    '남성': '#58a6ff',
    '여성': '#f78166',
  };

  /* ── 연령대 ── */
  const AGE = {
    '18-29세': '#58a6ff',
    '20대':    '#58a6ff',
    '30대':    '#79c0ff',
    '40대':    '#3fb950',
    '50대':    '#ffa657',
    '60대':    '#f78166',
    '70대 이상': '#d2a8ff',
    '70대+':   '#d2a8ff',
  };

  /* ── 지역 ── */
  const REGION = {
    '서울':   '#58a6ff',
    '인천/경기': '#79c0ff',
    '대전/세종/충청': '#3fb950',
    '광주/전라': '#56d364',
    '대구/경북': '#f78166',
    '부산/울산/경남': '#ffa657',
    '강원/제주': '#d2a8ff',
  };

  /**
   * 레이블로 색상 자동 검색
   * @param {string} label
   * @param {number} [fallbackIndex] - 없으면 팔레트 순서
   * @returns {string} hex color
   */
  function get(label, fallbackIndex = 0) {
    const key = String(label).trim();
    return (
      PARTY[key] ||
      SENTIMENT[key] ||
      GENDER[key] ||
      AGE[key] ||
      REGION[key] ||
      VIZ_PALETTE[fallbackIndex % VIZ_PALETTE.length]
    );
  }

  /**
   * 배열의 각 항목에 색상 할당
   * @param {Array<{label: string, color?: string}>} items
   * @returns {string[]} colors
   */
  function mapColors(items) {
    return items.map((item, i) => item.color || get(item.label, i));
  }

  /**
   * 헥스 색상에 투명도 추가 (rgba)
   * @param {string} hex - '#0067B9'
   * @param {number} alpha - 0~1
   */
  function withAlpha(hex, alpha = 0.2) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  /**
   * 그라데이션 생성 (ECharts linearGradient 형식)
   * @param {string} hex - 기준 색상
   * @param {number} opacity - 끝 투명도
   */
  function gradient(hex, opacity = 0.15) {
    return {
      type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
      colorStops: [
        { offset: 0, color: hex },
        { offset: 1, color: withAlpha(hex, opacity) },
      ],
    };
  }

  return { PARTY, VIZ_PALETTE, SENTIMENT, GENDER, AGE, REGION, get, mapColors, withAlpha, gradient };
})();

window.ColorMap = ColorMap;
