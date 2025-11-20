import './style.css'

const experienceList = [
  {
    title: 'AI 연구 인턴',
    org: 'SNU AI Lab',
    period: '2024.03 - 2024.12',
    summary: '대규모 언어 모델 경량화 연구 및 데이터 파이프라인 구축'
  },
  {
    title: 'UX/UI 디자이너',
    org: 'Bloom Studio',
    period: '2023.06 - 2023.12',
    summary: '모바일 앱 디자인 시스템 개편 및 프로토타이핑'
  },
  {
    title: '해커톤 멘토',
    org: 'Campus Creators',
    period: '2022.09',
    summary: '팀 빌딩, 아이디어 검증, 피치덱 작성 코칭'
  }
]

const experienceHTML = experienceList
  .map(
    ({ title, org, period, summary }) => `
      <article class="experience-card">
        <div class="experience-header">
          <h3>${title}</h3>
          <span class="experience-period">${period}</span>
        </div>
        <p class="experience-org">${org}</p>
        <p class="experience-summary">${summary}</p>
      </article>
    `
  )
  .join('')

document.querySelector('#app').innerHTML = `
  <div class="profile-page">
    <div class="floating-bubble bubble-1"></div>
    <div class="floating-bubble bubble-2"></div>
    <div class="floating-bubble bubble-3"></div>

    <section class="hero-card">
      <div class="hero-avatar" aria-hidden="true">🙂</div>
      <div>
        <p class="hero-greeting">안녕하세요,</p>
        <h1 class="hero-name">당신의 이름을 여기에 입력하세요.</h1>
        <p class="hero-role">AI/디자인을 사랑하는 크리에이터</p>
      </div>
    </section>

    <section class="intro-card">
      <h2>한눈에 보는 나</h2>
      <p>
        따뜻한 사용자 경험을 만드는 데 진심인 사람입니다. 데이터와 감성을 함께
        다루며, 팀과의 협업 속에서 빠르게 배우고 성장해요. 좋아하는 색은 파스텔
        옐로우, 취미는 드로잉과 커피 탐방!
      </p>
      <div class="tag-list">
        <span class="tag">#AI융합학과</span>
        <span class="tag">#DesignThinking</span>
        <span class="tag">#SideProjects</span>
      </div>
    </section>

    <section class="experience-section">
      <div class="section-heading">
        <h2>활동 & 경력</h2>
        <p>조금 더 자세히 기록하고 싶은 경험을 여기에 채워주세요.</p>
      </div>
      <div class="experience-grid">
        ${experienceHTML}
      </div>
    </section>
  </div>
`
