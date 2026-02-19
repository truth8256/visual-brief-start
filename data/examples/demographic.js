/* ============================================================
   data/examples/demographic.js
   인구통계 교차분석 예시
   ============================================================ */

const EXAMPLE_DEMOGRAPHIC = {
  title: '인구통계 교차분석',
  theme: 'dark-blue',
  slides: [
    {
      id: 'demo-01',
      type: 'title',
      data: {
        eyebrow:  '세대·성별 분석',
        title:    '인구통계별 정당 지지율',
        subtitle: '한국갤럽 2025년 2월 월간집계 기반 교차분석',
        date:     '2025.02',
      },
    },
    {
      id: 'demo-02',
      type: 'cross-tab',
      data: {
        label:       '성별 분석',
        title:       '성별 정당 지지율',
        unit:        '%',
        orientation: 'vertical',
        source:      '한국갤럽 | 2025.02 | n=1,002',
        categories:  ['남성', '여성'],
        series: [
          { name: '더불어민주당', data: [44.8, 49.7] },
          { name: '국민의힘',    data: [41.2, 35.1] },
          { name: '조국혁신당',  data: [11.8, 13.0] },
          { name: '기타/없음',   data: [ 2.2,  2.2] },
        ],
      },
    },
    {
      id: 'demo-03',
      type: 'cross-tab',
      data: {
        label:       '연령 분석',
        title:       '연령대별 정당 지지율',
        unit:        '%',
        orientation: 'horizontal',
        source:      '한국갤럽 | 2025.02 | n=1,002',
        categories:  ['20대', '30대', '40대', '50대', '60대+'],
        series: [
          { name: '더불어민주당', data: [52.1, 54.3, 48.7, 43.2, 38.5] },
          { name: '국민의힘',    data: [28.4, 29.1, 36.2, 44.8, 52.3] },
          { name: '조국혁신당',  data: [14.2, 12.4, 11.8, 10.1,  7.2] },
          { name: '기타/없음',   data: [ 5.3,  4.2,  3.3,  1.9,  2.0] },
        ],
      },
    },
    {
      id: 'demo-04',
      type: 'bar-v',
      data: {
        label:  '지역별',
        title:  '지역별 민주당 지지율',
        unit:   '%',
        source: '한국갤럽 | 2025.02 | n=1,002',
        items: [
          { label: '광주/전라',       value: 71.4, color: '#0067B9' },
          { label: '서울',            value: 51.2, color: '#3a8ad4' },
          { label: '인천/경기',       value: 49.8, color: '#58a6ff' },
          { label: '대전/충청',       value: 46.1, color: '#79c0ff' },
          { label: '강원/제주',       value: 42.3, color: '#9eceff' },
          { label: '부산/울산/경남',  value: 35.6, color: '#bee3ff' },
          { label: '대구/경북',       value: 28.9, color: '#ddf0ff' },
        ],
      },
    },
    {
      id: 'demo-05',
      type: 'multi-compare',
      data: {
        label:  '갤럽 vs. 리얼미터',
        title:  '연령별 정당 지지율 — 기관 비교',
        left: {
          title:  '한국갤럽 (20~40대)',
          unit:   '%',
          source: '2025.02 | n=1,002',
          items: [
            { label: '더불어민주당', value: 52.1 },
            { label: '국민의힘',    value: 29.8 },
            { label: '조국혁신당',  value: 12.7 },
          ],
        },
        right: {
          title:  '리얼미터 (20~40대)',
          unit:   '%',
          source: '2025.02 | n=1,004',
          items: [
            { label: '더불어민주당', value: 49.4 },
            { label: '국민의힘',    value: 28.3 },
            { label: '조국혁신당',  value: 13.4 },
          ],
        },
      },
    },
  ],
};
