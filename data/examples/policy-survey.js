/* ============================================================
   data/examples/policy-survey.js
   정책 여론조사 예시
   ============================================================ */

const EXAMPLE_POLICY = {
  title: '주요 정책 여론조사',
  theme: 'dark-blue',
  slides: [
    {
      id: 'policy-01',
      type: 'title',
      data: {
        eyebrow:  '정책 여론조사',
        title:    '주요 현안 국민 여론',
        subtitle: '2025년 2월 전국 성인 대상',
        date:     '2025.02',
      },
    },
    {
      id: 'policy-02',
      type: 'keyword',
      data: {
        label:   '핵심 수치',
        keyword: '국민 62.4%\n헌법재판소 판결 신뢰',
        context: '연령·지역 관계없이 과반이 사법기관 신뢰 표명',
        source:  '리얼미터 | 2025.02.10~11 | n=1,006',
      },
    },
    {
      id: 'policy-03',
      type: 'bar-h',
      data: {
        label:  '국민 의견',
        title:  '비상계엄 사태 대응 평가',
        unit:   '%',
        source: '리얼미터 | 2025.02.10~11 | n=1,006',
        items: [
          { label: '국회 탄핵 의결 잘됨',   value: 62.4, color: '#3fb950' },
          { label: '잘못됨',               value: 31.8, color: '#f78166' },
          { label: '모름/무응답',           value:  5.8, color: '#484f58' },
        ],
      },
    },
    {
      id: 'policy-04',
      type: 'cross-tab',
      data: {
        label:       '성별 교차',
        title:       '성별 · 연령별 탄핵 지지율',
        unit:        '%',
        orientation: 'horizontal',
        source:      '리얼미터 | 2025.02.10~11 | n=1,006',
        categories:  ['20대', '30대', '40대', '50대', '60대+'],
        series: [
          { name: '지지',    data: [74.1, 71.3, 64.8, 58.2, 48.9], color: '#3fb950' },
          { name: '반대',    data: [20.3, 23.4, 29.1, 37.4, 47.2], color: '#f78166' },
          { name: '모름',    data: [ 5.6,  5.3,  6.1,  4.4,  3.9], color: '#484f58' },
        ],
      },
    },
    {
      id: 'policy-05',
      type: 'source',
      data: {
        title: '조사 개요',
        items: [
          {
            org:    '리얼미터',
            period: '2025.02.10 ~ 02.11',
            n:      1006,
            method: 'ARS (자동응답)',
            margin: '±3.1%p (95% 신뢰수준)',
          },
        ],
      },
    },
  ],
};
