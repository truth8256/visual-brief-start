/* ============================================================
   data/examples/approval-rating.js
   대통령 지지율 · 정당 지지율 예시
   사용법: data.js의 PRESENTATION_CONFIG.slides에 복붙
   ============================================================ */

const EXAMPLE_APPROVAL = {
  title: '대통령 지지율 분석',
  theme: 'dark-blue',
  slides: [
    {
      id: 'approval-01',
      type: 'big-number',
      data: {
        label:    '한국갤럽 주간',
        title:    '대통령 직무 긍정률',
        value:    24.1,
        unit:     '%',
        sublabel: '2025년 2월 3주 기준',
        diff:     -1.2,
        source:   '한국갤럽 | 2025.02.10~14 | n=1,002',
      },
    },
    {
      id: 'approval-02',
      type: 'donut',
      data: {
        label:  '직무 평가',
        title:  '대통령 직무 긍부정 평가',
        unit:   '%',
        source: '한국갤럽 | 2025.02.17 | n=1,002',
        items: [
          { label: '긍정',        value: 24.1, color: '#3fb950' },
          { label: '부정',        value: 67.3, color: '#f78166' },
          { label: '모름/무응답', value:  8.6, color: '#484f58' },
        ],
      },
    },
    {
      id: 'approval-03',
      type: 'line',
      data: {
        label:  '월간 추이',
        title:  '대통령 직무 긍정률 추이',
        unit:   '%',
        yMin:   15,
        yMax:   50,
        source: '한국갤럽 월간집계',
        dates:  ['24.07', '24.08', '24.09', '24.10', '24.11', '24.12', '25.01', '25.02'],
        series: [
          {
            name:  '긍정',
            data:  [29.8, 28.4, 27.1, 26.3, 24.8, 23.5, 24.8, 24.1],
            color: '#3fb950',
          },
          {
            name:  '부정',
            data:  [60.2, 62.1, 63.4, 64.8, 66.3, 67.8, 66.9, 67.3],
            color: '#f78166',
          },
        ],
      },
    },
  ],
};
