import { useState } from 'react'
import { profile, featuredCampaign, campaigns, campaignSummary, techStack, monthlyCommits, phases, domains, highlights } from './data.js'

function Hero() {
  return (
    <header className="hero">
      <div className="container">
        <div className="hero-brand">
          <img src="/orda-icon.png" alt="오르다 앱 아이콘" className="hero-appicon" />
          <span className="hero-badge">{profile.role}</span>
        </div>
        <h1>
          {profile.title}
          <br />
          <span className="accent">개발 히스토리</span>
        </h1>
        <p className="subtitle">{profile.subtitle}</p>
        <p className="meta">{profile.period} · 아이나비시스템즈 orda-stamp 백엔드</p>
        <div className="stat-row">
          {profile.stats.map((s) => (
            <div className="stat-tile" key={s.label}>
              <div>
                <span className="value">{s.value}</span>
                <span className="unit">{s.unit}</span>
              </div>
              <div className="label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}

function Campaigns() {
  return (
    <section>
      <div className="container">
        <h2 className="section-title">실서비스 운영 사례</h2>
        <p className="section-desc">{campaignSummary} · 상용 DB 집계</p>
        <figure className="featured-campaign">
          <img src={featuredCampaign.img} alt={featuredCampaign.campaign} />
          <figcaption>
            <span className="fc-org">{featuredCampaign.org}</span>
            <span className="fc-name">{featuredCampaign.campaign}</span>
            <span className="fc-desc">{featuredCampaign.desc}</span>
          </figcaption>
        </figure>
        <div className="campaign-grid">
          {campaigns.map((c) => (
            <div className="campaign-card" key={c.org}>
              <img src={c.img} alt={c.campaign} loading="lazy" />
              <div className="campaign-card-body">
                <span className="c-name">{c.org}</span>
                <span className="c-detail">{c.campaign}</span>
                <span className="c-joins">누적 참여 {c.joins}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section>
      <div className="container">
        <h2 className="section-title">프로젝트 소개</h2>
        <p className="section-desc">아이나비 스탬프 '오르다(ORDA)' — 위치 기반 아웃도어 플랫폼 (iOS · Android)</p>
        <div className="about-grid">
          <div className="about-card">
            <h3>🗺️ 어떤 서비스인가</h3>
            <p>
              지자체 · 기관과 함께 스탬프 투어를 운영하는 위치 기반 앱으로 시작해,
              걸음 · 거리 미션과 운동 기록, 등산 경로 안내, 참가비를 걸고 도전하는
              생존미션까지 확장된 아웃도어 플랫폼입니다. 화성시 · 경기관광공사 ·
              국립세종수목원 등이 실제 투어와 미션을 운영하고 있습니다.
            </p>
          </div>
          <div className="about-card">
            <h3>💪 맡은 역할</h3>
            <ul>
              <li>앱 API 서버(Kotlin · Spring Boot) 전담 — DB 설계부터 구현 · 배포 · 운영까지</li>
              <li>외부 연동 주도: PG(헥토파이낸셜) · PASS · SMS · FCM · 경로 탐색 서버</li>
              <li>DDL 형상 관리 · 인덱스 설계 · AWS 인프라 운영 및 장애 대응</li>
              <li>앱 서버 어드민(푸시 · 배너 · 앱버전 · 사용자 검색) 직접 구축</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function TechStack() {
  return (
    <section>
      <div className="container">
        <h2 className="section-title">기술 스택</h2>
        <p className="section-desc">서비스를 만들며 실제로 다룬 기술들</p>
        <div className="stack-list">
          {techStack.map((t) => (
            <span className="stack-chip" key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function CommitChart() {
  const [hover, setHover] = useState(null) // { index, x, y }

  const W = 900
  const H = 260
  const PAD = { top: 16, right: 8, bottom: 40, left: 40 }
  const plotW = W - PAD.left - PAD.right
  const plotH = H - PAD.top - PAD.bottom
  const max = 120 // 축 상한 (최대값 110)
  const n = monthlyCommits.length
  const gap = 6
  const barW = (plotW - gap * (n - 1)) / n

  const yTicks = [0, 30, 60, 90, 120]

  return (
    <section>
      <div className="container">
        <h2 className="section-title">월별 커밋 활동</h2>
        <p className="section-desc">
          2025.02 — 2026.08 · 총 1,199건 (author: hjkim) · 막대에 마우스를 올려보세요
        </p>
        <div className="chart-card">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            style={{ width: '100%', minWidth: 640, display: 'block' }}
            role="img"
            aria-label="월별 커밋 수 막대 차트"
          >
            {/* 그리드 + Y축 라벨 */}
            {yTicks.map((t) => {
              const y = PAD.top + plotH - (t / max) * plotH
              return (
                <g key={t}>
                  <line
                    x1={PAD.left} x2={W - PAD.right} y1={y} y2={y}
                    stroke="var(--border)" strokeWidth="1"
                    strokeDasharray={t === 0 ? 'none' : '3 4'}
                  />
                  <text
                    x={PAD.left - 8} y={y + 4} textAnchor="end"
                    fontSize="11" fill="var(--ink-muted)"
                  >
                    {t}
                  </text>
                </g>
              )
            })}
            {/* 막대 */}
            {monthlyCommits.map((d, i) => {
              const h = (d.count / max) * plotH
              const x = PAD.left + i * (barW + gap)
              const y = PAD.top + plotH - h
              const isHover = hover?.index === i
              return (
                <g key={d.month}>
                  <rect
                    x={x} y={y} width={barW} height={h}
                    rx="4" ry="4"
                    fill={isHover ? 'var(--accent)' : 'var(--accent-dim)'}
                    opacity={hover === null || isHover ? 1 : 0.45}
                  />
                  {/* 베이스라인 쪽은 각지게 */}
                  <rect
                    x={x} y={PAD.top + plotH - Math.min(h, 4)} width={barW}
                    height={Math.min(h, 4)}
                    fill={isHover ? 'var(--accent)' : 'var(--accent-dim)'}
                    opacity={hover === null || isHover ? 1 : 0.45}
                  />
                  {/* 히트 영역 (막대보다 넓게) */}
                  <rect
                    x={x - gap / 2} y={PAD.top} width={barW + gap} height={plotH}
                    fill="transparent"
                    onMouseMove={(e) => setHover({ index: i, x: e.clientX, y: e.clientY })}
                    onMouseLeave={() => setHover(null)}
                  />
                  {/* X축 라벨: 분기별 표시 */}
                  {(d.month.endsWith('-02') || d.month.endsWith('-05') ||
                    d.month.endsWith('-08') || d.month.endsWith('-11')) && (
                    <text
                      x={x + barW / 2} y={H - 12} textAnchor="middle"
                      fontSize="11" fill="var(--ink-muted)"
                    >
                      {d.month.replace('-', '.')}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
          {hover && (
            <div
              className="chart-tooltip"
              style={{ left: hover.x + 14, top: hover.y - 44 }}
            >
              <div className="t-month">{monthlyCommits[hover.index].month.replace('-', '년 ')}월</div>
              <div className="t-value">커밋 {monthlyCommits[hover.index].count}건</div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function Timeline() {
  return (
    <section>
      <div className="container">
        <h2 className="section-title">히스토리 타임라인</h2>
        <p className="section-desc">커밋 로그 1,262건과 Jira 이슈 231건을 {phases.length}개 시기로 정리</p>
        <div className="timeline">
          {phases.map((p) => (
            <article className="phase" key={p.period}>
              <div className="phase-dot">{p.emoji}</div>
              <div className="phase-period">{p.period}</div>
              <h3>{p.title}</h3>
              <p className="summary">{p.summary}</p>
              <ul>
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="phase-tags">
                {p.tags.map((t) => (
                  <span className="jira-tag" key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureCatalog() {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState('domain') // 'domain' | 'chrono'
  const total = domains.reduce((sum, d) => sum + d.features.length, 0)

  // 시간순 뷰: 전 도메인 기능을 월 단위로 그룹핑
  const byMonth = {}
  domains.forEach((d, di) => {
    d.features.forEach((f) => {
      if (!byMonth[f.date]) byMonth[f.date] = []
      byMonth[f.date].push({ ...f, domain: d.name, emoji: d.emoji, order: di })
    })
  })
  // 같은 달 안에서는 도메인(대구분) 순서로 묶어서 표시
  Object.values(byMonth).forEach((list) => list.sort((a, b) => a.order - b.order))
  const months = Object.keys(byMonth).sort()

  return (
    <section>
      <div className="container">
        <h2 className="section-title">부록 — 기능 카탈로그</h2>
        <p className="section-desc">
          직접 설계 · 개발한 기능 전체 목록 ({domains.length}개 도메인 · {total}개 기능)
        </p>
        <div className="catalog-summary">
          {domains.map((d) => (
            <span className="catalog-pill" key={d.name}>
              {d.emoji} {d.name} <b>{d.features.length}</b>
            </span>
          ))}
          <button className="catalog-toggle" onClick={() => setOpen(!open)}>
            {open ? '접기 ▲' : '전체 펼쳐보기 ▼'}
          </button>
        </div>

        {open && (
          <div className="view-toggle" role="tablist">
            <button
              role="tab"
              aria-selected={view === 'domain'}
              className={view === 'domain' ? 'is-active' : ''}
              onClick={() => setView('domain')}
            >
              도메인별
            </button>
            <button
              role="tab"
              aria-selected={view === 'chrono'}
              className={view === 'chrono' ? 'is-active' : ''}
              onClick={() => setView('chrono')}
            >
              추가한 순서대로
            </button>
          </div>
        )}

        {open && (view === 'domain' ? (
          <div className="domain-grid">
            {domains.map((d) => (
              <article className="domain-card" key={d.name}>
                <header>
                  <span className="emoji">{d.emoji}</span>
                  <h3>{d.name}</h3>
                  <span className="count">{d.features.length}</span>
                </header>
                <ul>
                  {d.features.map((f) => (
                    <li key={f.text}>
                      {f.text}
                      <span className="feat-date">{f.date}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ) : (
          <div className="chrono">
            {months.map((m) => (
              <div className="chrono-month" key={m}>
                <div className="chrono-label">
                  <span className="ym">{m}</span>
                  <span className="cnt">{byMonth[m].length}개</span>
                </div>
                <ul className="chrono-list">
                  {byMonth[m].map((f) => (
                    <li key={f.text}>
                      <span className="chrono-domain">{f.emoji} {f.domain}</span>
                      <span>{f.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

function Highlights() {
  return (
    <section>
      <div className="container">
        <h2 className="section-title">핵심 성과</h2>
        <p className="section-desc">숫자로 보는 19개월</p>
        <div className="highlight-grid">
          {highlights.map((h) => (
            <div className="highlight-card" key={h.title}>
              <div className="metric">{h.metric}</div>
              <h3>{h.title}</h3>
              <p>{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Campaigns />
        <About />
        <Highlights />
        <CommitChart />
        <Timeline />
        <TechStack />
        <FeatureCatalog />
      </main>
      <footer>
        <img src="/orda-logo.png" alt="아이나비 스탬프 오르다" className="footer-logo" />
        <p className="footer-owner">김희정 · 백엔드 개발 · developer.heejeong@gmail.com</p>
        <p>
          2025.02 — 2026.08 · 데이터 출처: git 커밋 로그 1,262건 · Jira ORDA 이슈 231건 · 상용 DB 집계
        </p>
      </footer>
    </>
  )
}
