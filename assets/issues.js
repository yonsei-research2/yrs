/* 샘플 A·B·C 공통 데이터. index.html에서 가져옴 */
const GH = 'https://yonsei-research2.github.io/';
const LG = 'https://yonsei.kr.libguides.com/';

/* 새 양식(GitHub) 호: 큰 카드 */
const YRS_NEW = [
  { no: 6, label: 'Snapshot #6 · Horizon Europe', pub: '2026.12.',
    title: 'Korea in Horizon Europe',
    cover: 'assets/cover_yrs06.jpg',
    subtitle: '넓어진 유럽 연구 무대, 2028년을 향한 준비는 지금부터',
    desc: '한국의 준회원국 가입으로 확대된 유럽 공동연구의 기회! EU 최대 연구지원 프로그램인 Horizon Europe의 주요 내용과 우리나라의 참여 현황을 살펴봅니다.',
    stats: [['한국 참여 과제', '66개'], ['EU 지원금', '2,068만 유로'], ['참여 한국 대학', '25곳']],
    links: [['요약 보기', GH + 'yrs/06/'], ['세부 페이지', GH + 'yrs/06/detail.html']] },
];
const TT_NEW = [
  { no: 5, label: 'Top Topics #5 · TC.242', pub: '2026.12.',
    title: 'Innovative Electrocatalysts for Energy Conversion Applications',
    cover: GH + 'yrs-toptopics/posters/YRS_TopTopics_05.png',
    desc: '에너지 저장·변환을 위한 고성능 전기촉매 개발을 중심으로, 산소·수소 발생 및 산소 환원 반응, 전극 소재와 촉매 구조 재구성, 아연이온전지 등 관련 연구 동향을 소개합니다.',
    stats: [['논문', '61,739'], ['FWCI', '2.17'], ['PP', '99.935']],
    links: [['보기', GH + 'yrs-toptopics/no.5/']] },
  { no: 4, label: 'Top Topics #4 · TC.431', pub: '2026.11.',
    title: 'Blockchain Applications in Energy and Security Systems',
    desc: '블록체인 기술을 에너지 거래 및 보안·추적 시스템에 응용하는 연구를 중심으로, 사용자 인증과 암호화폐 시장 분석까지 포괄하는 주제',
    stats: [['논문', '63,837'], ['FWCI', '1.38'], ['PP', '99.084']],
    meta: ['분석기간 2021–2025', '추출일 2026.11.09'],
    links: [['보기', GH + 'yrs-toptopics/no.4/'], ['LibGuides', LG + 'YRS-TOPTOPIC4', 'lg']] },
];

/* pub: 데이터 추출·분석 시점(연·월) */
/* 지난 호(LibGuides): 작은 카드. 제목은 LibGuides 가이드 제목 그대로 */
const YRS_OLD = [
  { no: 5, pub: '2026.09.', title: '한눈에 보는 연세대학교 연구현황 2025', url: LG + 'yrs5' },
  { no: 4, pub: '2026.06.', title: 'Artificial Intelligence in SSCI & AHCI', pre: '한눈에 살펴보는 연구동향', url: LG + 'yrs4' },
  { no: 3, pub: '2025.06.', title: 'K-Culture', pre: '한눈에 살펴보는 연구동향', url: LG + 'k-culture' },
  { no: 2, pub: '2024.12.', title: 'Quantum Computer', pre: '한눈에 살펴보는 연구동향', url: LG + 'yrs2' },
  { no: 1, pub: '2024.06.', title: '한눈에 살펴보는 연세대학교 연구현황 2023', url: LG + 'yrs1' },
];
const TT_OLD = [
  { no: 3, pub: '2026.08.', tc: 'TC.80', title: 'Gut Microbiota and Its Role in Health', url: LG + 'YRS-TOPTOPIC3',
    stats: [['논문', '69,781'], ['FWCI', '1.58'], ['PP', '99.281']], meta: ['분석기간 2021–2025', '추출일 2026.08.11'] },
  { no: 2, pub: '2026.05.', tc: 'TC.5', title: 'Machine Learning Techniques in Sentiment Analysis', url: LG + 'YRS-TOPTOPIC2',
    stats: [['논문', '123,761'], ['FWCI', '1.65'], ['PP', '99.738']], meta: ['분석기간 2022–2025', '추출일 2026.05.06'] },
  { no: 1, pub: '2026.01.', tc: 'TC.0', title: 'Image Segmentation, Deep Neural Networks and Object Detection', url: LG + 'YRS-TOPTOPIC1',
    stats: [['논문', '369,543'], ['FWCI', '1.72'], ['PP', '100.000']], meta: ['분석기간 2022–2025', '추출일 2026.01.26'] },
];

/* 호별 색: 호수 → 색. 새 호를 내면 한 줄 추가 */
/* 색은 호마다가 아니라 시리즈마다 하나씩 */
/* 화면에 보이는 시리즈 이름. 안에서 쓰는 이름(Snapshot)은 그대로 둠 */
const SHOW = { 'Snapshot': 'Spotlight' };
const col = kind => (kind === 'Snapshot' ? '#003377' : '#4b7413');
const tag = s => { const [a, ...r] = s.split(' · '); return `<span class="tag"><i>${esc(a)}</i>${esc(r.join(' · '))}</span>`; };
/* 제목 밑에 보이는 키워드(3개씩) */
const YRS_W = {
  6: ['Horizon Europe', '준회원국', '유럽 공동연구'],
  5: ['연세대학교', 'QS 세계대학평가', '2025년 연구실적'],
  4: ['Ethical & Trustworthy AI', 'Machine Learning', 'Large Language Model'],
  3: ['Hallyu', 'K-pop', 'K-drama'],
  2: ['Quantum Dot', 'Quantum Optics', 'Quantum Entanglement'],
  1: ['연세대학교', '연구 현황', '2023년'],
};
const TT_W = {
  5: ['Oxygen Evolution', 'Electrocatalyst', 'Hydrogen Evolution Reaction'],
  4: ['Blockchain', 'Smart Contract', 'Cryptocurrency'],
  3: ['Intestine Flora', 'Gut Microbiota', 'Microbiome'],
  2: ['Large Language Model', 'Computational Linguistics', 'Knowledge Graph'],
  1: ['Artificial Intelligence', 'Federated Machine Learning', 'Object Detection'],
};
const kws = (kind, no) => { const w = (kind === 'Snapshot' ? YRS_W : TT_W)[no] || []; return w.length ? `<span class="kws">${w.map(x => `<span>${esc(x)}</span>`).join('')}</span>` : ''; };

/* 검색용 유사어(화면에는 안 보임). 쉼표로 구분, 새 호를 내면 한 줄 추가 */
const YRS_K = {
  6: '호라이즌 유럽, 호라이즌 유로프, 호라이즌, 유럽연합, 유럽, EU, 한국, 대한민국, 준회원국, 국제협력, 국제공동연구, 공동연구, 연구비, 연구지원, 펀딩, 과제, 프로젝트, R&D, funding, grant, project, collaboration, association, CORDIS, ERC, MSCA, Pillar',
  5: '연세대, 연세대학교, 연구성과, 연구실적, 연구력, 논문, 대학, 현황, 통계, 2025년, Yonsei University, research performance, research output, publications',
  4: '인공지능, 에이아이, AI, 생성형 AI, 챗지피티, ChatGPT, LLM, 머신러닝, 기계학습, 딥러닝, machine learning, 사회과학, 인문학, 예술, 인문사회, 융합연구, social science, arts, humanities, WoS, Web of Science',
  3: 'K컬처, 케이컬처, K-컬처, K문화, 한류, 한국문화, 문화, 케이팝, K팝, K-pop, 드라마, K-drama, 콘텐츠, 한국학, Hallyu, Korean Wave, Korean culture',
  2: '퀀텀, 퀀텀컴퓨터, 퀀텀컴퓨팅, 양자, 양자컴퓨터, 양자컴퓨팅, 양자기술, 양자정보, 큐비트, 컴퓨터, quantum computing, quantum technology, qubit',
  1: '연세대, 연세대학교, 연구성과, 연구실적, 연구력, 논문, 대학, 현황, 통계, 2023년, Yonsei University, research performance, research output, publications',
};
const TT_K = {
  5: '전기촉매, 촉매, 전극촉매, 전기화학, 에너지, 에너지 변환, 에너지 전환, 에너지 저장, 수소, 수전해, 물분해, 산소발생반응, 수소발생반응, 산소환원반응, 연료전지, 배터리, 이차전지, 아연이온전지, 신소재, electrocatalysis, catalyst, electrochemistry, hydrogen, water splitting, HER, OER, ORR, fuel cell, battery, zinc-ion',
  4: '블록체인, 블럭체인, 분산원장, 암호화폐, 가상화폐, 가상자산, 비트코인, 스마트 계약, 에너지, 에너지 거래, 전력, 스마트그리드, 보안, 정보보호, 인증, 사물인터넷, distributed ledger, cryptocurrency, bitcoin, smart contract, energy trading, smart grid, cybersecurity, authentication, IoT',
  3: '장내미생물, 장내 미생물, 미생물, 마이크로바이옴, 마이크로바이오타, 장내세균, 유산균, 프로바이오틱스, 프리바이오틱스, 장건강, 건강, 대사, 비만, 면역, 의학, microbiome, gut bacteria, intestinal, probiotics, prebiotics, obesity, metabolism',
  2: '머신러닝, 기계학습, 감성분석, 감정분석, 오피니언 마이닝, 자연어처리, 텍스트마이닝, 텍스트 분석, 언어모델, 거대언어모델, 인공지능, 소셜미디어, 가짜뉴스, 허위정보, 딥러닝, AI, NLP, LLM, natural language processing, text mining, opinion mining, language model, deep learning, social media, misinformation, artificial intelligence',
  1: '이미지 분할, 영상 분할, 이미지, 영상, 영상처리, 이미지 분석, 심층신경망, 신경망, 인공신경망, 객체탐지, 객체검출, 객체인식, 물체인식, 사물인식, 컴퓨터비전, 컴퓨터 비전, 딥러닝, 머신러닝, 인공지능, 자율주행, AI, CNN, DNN, computer vision, deep learning, machine learning, image processing, object recognition, artificial intelligence, federated learning',
};

/* 검색: 띄어 쓴 단어가 모두 들어 있으면 찾음. 대소문자·띄어쓰기·하이픈 무시.
   AI처럼 짧은 영문은 단어 첫머리만 봄(blockchAIn에 걸리지 않게) */
const flat = s => s.normalize('NFC').toLowerCase().replace(/[\s\-·,]+/g, '');
function matcher(i, kind) {
  const src = [i.title, i.pre, i.subtitle, i.desc, i.label, i.tc, `${kind} #${i.no}`, `${SHOW[kind] || kind} #${i.no}`, (kind === 'Snapshot' ? YRS_K : TT_K)[i.no], ((kind === 'Snapshot' ? YRS_W : TT_W)[i.no] || []).join(', ')].filter(Boolean).join(', ').normalize('NFC').toLowerCase();
  const packed = src.split(',').map(flat).join('|');
  const one = w => /^[a-z0-9]{1,3}$/.test(w) ? new RegExp('(^|[^a-z0-9])' + w).test(src) : packed.includes(w);
  return q => {
    const s = q.normalize('NFC').toLowerCase().replace(/[ㄱ-ㅎㅏ-ㅣ]+$/, '').trim(); /* 입력 중인 낱자는 무시 */
    if (!s) return true;
    return one(flat(s)) || s.split(/[\s,]+/).map(flat).filter(Boolean).every(one);
  };
}
const latest = (a, b) => b.no - a.no; /* 최신 호가 위로 */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const card = i => `
  <article class="card" style="--c:${col(i.label.split(' #')[0], i.no)}">
    <div class="no">${tag(i.label)}${i.pub ? `<span class="pub">${esc(i.pub)}</span>` : ''}</div>
    <h3><a href="${esc(i.links[0][1])}">${esc(i.title)}</a></h3>
    ${kws(i.label.split(' #')[0], i.no)}
    ${i.subtitle ? `<p class="subt">${esc(i.subtitle)}</p>` : ''}
    ${i.desc ? `<p>${esc(i.desc)}</p>` : ''}
    <div class="low${i.cover ? ' has' : ''}"><div class="lowl">
    ${i.stats ? `<div class="stats">${i.stats.map(s => `<span><b>${esc(s[1])}</b>${esc(s[0])}</span>`).join('')}</div>` : ''}
    ${i.meta ? `<div class="meta">${i.meta.map(m => `<span>${esc(m)}</span>`).join('')}</div>` : ''}
    <div class="go">${i.links.map(l => `<a href="${esc(l[1])}"${l[2] ? ` class="${l[2]}" target="_blank" rel="noopener"` : ''}>${esc(l[0])}</a>`).join('')}</div>
    </div>${i.cover ? `<img class="cover" src="${esc(i.cover)}" alt="${esc(i.title)} 뉴스레터 표지">` : ''}</div>
  </article>`;
const arc = (i, kind) => `
  <a class="arc" style="--c:${col(kind, i.no)}" href="${esc(i.url || i.links[0][1])}" target="_blank" rel="noopener">
    ${tag(`${kind} #${i.no}`)}
    <span class="tx"><b>${esc(i.title)}</b>${kws(kind, i.no)}</span>
    ${(i.url || i.links[0][1]).startsWith(LG) ? '<span class="lgb">LibGuides</span>' : ''}
    ${i.pub ? `<span class="apub">${esc(i.pub)}</span>` : ''}
  </a>`;


/* 포스터 그림(LibGuides·GitHub에 올라 있는 파일). 없는 호는 제목 표지로 대신함 */
const CF = 'https://d329ms1y997xa5.cloudfront.net/accounts/';
const POSTER = {
  'Snapshot 6': 'assets/cover_yrs06_long.jpg',
  'Snapshot 5': CF + '122732/images/YRS_5_한눈에_살펴보는_연세대학교_연구_현황.v3.jpg',
  'Snapshot 4': CF + '122732/images/YRS_4.jpg',
  'Snapshot 3': CF + '122732/images/_YRS_3_Korean_Culture.jpg',
  'Snapshot 2': CF + '122732/images/YRS_2_Quantum_Computer.jpg',
  'Snapshot 1': CF + '122732/images/YRS_1_한눈에_살펴보는_연세대학교_연구_현황_v1.jpg',
  'Top Topics 1': 'assets/poster_toptopics_01.jpg',
  'Top Topics 5': GH + 'yrs-toptopics/posters/YRS_TopTopics_05.png',
  'Top Topics 4': CF + '222047/images/1._최신_토픽서비스_포스터_blockchain_261112_v.4.png',
  'Top Topics 3': CF + '222047/images/1._최신_토픽서비스_포스터_Gut_Microbiota_260824_v.4.jpg',
  'Top Topics 2': CF + '222047/images/1._최신_토픽서비스_포스터_Machine_learning_260520_최종_.jpg',
};
const prep = (kind, list) => list.map(i => ({
  ...i, kind, name: `${SHOW[kind] || kind} #${i.no}`, date: i.pub, href: i.url || i.links[0][1], color: col(kind, i.no),
  kw: (kind === 'Snapshot' ? YRS_W : TT_W)[i.no] || [], poster: POSTER[`${kind} ${i.no}`], test: matcher(i, kind),
  lg: (i.url || i.links[0][1]).startsWith(LG),
}));
/* 최신순. 같은 달이면 연구동향 먼저 */
const ALL = [...prep('Snapshot', [...YRS_NEW, ...YRS_OLD]), ...prep('Top Topics', [...TT_NEW, ...TT_OLD])]
  .sort((x, y) => y.date.localeCompare(x.date) || x.kind.localeCompare(y.kind));
const newest = kind => ALL.filter(i => i.kind === kind).sort(latest)[0];
const pic = i => i.poster
  ? `<img src="${esc(encodeURI(i.poster))}" alt="${esc(i.name)} 포스터" loading="lazy">`
  : `<span class="typo" style="background:${i.color}"><small>${esc(i.name)}</small><b>${esc(i.title)}</b></span>`;
const badge = i => i.lg ? '<span class="lgb">LibGuides</span>' : '';
const btns = i => i.links.map((l, n) => `<a class="btn${n ? ' sub' : ''}" href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join('');
const nums = i => i.stats ? `<dl class="nums">${i.stats.map(s => `<div><dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd></div>`).join('')}</dl>` : '';
