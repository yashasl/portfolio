import { useEffect, useRef, useState } from 'react'
import photo from '../assets/yashas.webp'
import { Icon, GitHubIcon, LinkedInIcon } from '../icons.jsx'
import {
  profile, navLinks, stats, info, skillGroups, experience,
  project, achievements, education,
} from '../data.js'

const id = label => label.toLowerCase()

function SectionHead({ eyebrow, title, accent, text }) {
  return (
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title} <span className="hl">{accent}</span></h2>
      </div>
      {text && <p>{text}</p>}
    </div>
  )
}

/* ---------- Navbar ---------- */
export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      let cur = 'home'
      for (const l of navLinks) {
        const el = document.getElementById(id(l))
        if (el && el.getBoundingClientRect().top < 140) cur = id(l)
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <nav className="wrap">
        <a href="#home" className="logo">YASHAS<span>.</span></a>
        <ul className={`links${open ? ' open' : ''}`}>
          {navLinks.map(l => (
            <li key={l}>
              <a href={`#${id(l)}`} className={active === id(l) ? 'active' : ''} onClick={() => setOpen(false)}>{l}</a>
            </li>
          ))}
        </ul>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-y btn-sm nav-cta">
          <GitHubIcon width="16" height="16" /> GitHub
        </a>
        <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </nav>
    </header>
  )
}

/* ---------- Hero ---------- */
function CountUp({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState((0).toFixed(decimals))

  useEffect(() => {
    const el = ref.current
    let raf
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = t => {
        const p = Math.min((t - t0) / 1200, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setShown((value * eased).toFixed(decimals) + (p === 1 ? suffix : ''))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [value, decimals, suffix])

  return <b ref={ref}>{shown}</b>
}

export function Hero() {
  return (
    <div className="hero" id="home">
      <div className="wrap">
        <div className="hero-grid">
          <div className="reveal">
            <span className="pill"><span className="dot" />Open to internships &amp; collaborations</span>
            <h1>Hi, I'm <span className="hl">{profile.firstName}</span></h1>
            <p className="role">
              {profile.roles.map((r, i) => (
                <span key={r}>{i > 0 && <span className="sep">|</span>}{r}</span>
              ))}
            </p>
            <p className="lead">{profile.lead}</p>
            <div className="cta">
              <a href="#project" className="btn btn-y">View My Project <Icon name="arrow" /></a>
              <a href="#contact" className="btn btn-o">Contact Me</a>
            </div>
            <div className="socials">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" stroke="#F5A800" /></a>
            </div>
          </div>

          <div className="portrait reveal">
            <div className="blob" />
            <div className="photo"><img src={photo} alt="Yashas L" width="900" height="1153" fetchPriority="high" /></div>
            <div className="float f1">
              <span className="ic"><Icon name="code" strokeWidth={2.2} /></span>
              <span>Turning ideas<small>into real applications</small></span>
            </div>
            <div className="float f2">
              <span className="ic"><Icon name="trophy" strokeWidth={2.2} /></span>
              <span>Hackathon winner<small>IEEE Signal Quest</small></span>
            </div>
          </div>
        </div>

        <div className="stats reveal">
          {stats.map(s => (
            <div className="stat" key={s.label}>
              <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- About ---------- */
export function About() {
  return (
    <section id="about">
      <div className="wrap about">
        <div className="reveal">
          <span className="eyebrow">About me</span>
          <h2>Get to know <span className="hl">me</span></h2>
          <p>{profile.about}</p>
          <a href="#experience" className="btn btn-y">See my experience <Icon name="arrow" /></a>
        </div>
        <div className="info reveal">
          {info.map(i => (
            <div className="info-item" key={i.label}>
              <span className="ic"><Icon name={i.icon} /></span>
              <div><small>{i.label}</small><b>{i.value}</b></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Skills ---------- */
export function Skills() {
  return (
    <section id="skills" className="tint">
      <div className="wrap">
        <SectionHead eyebrow="My skills" title="Technical" accent="Skills"
          text="The languages, frameworks and tools I use to build and ship, and keep learning more of." />
        <div className="skill-groups">
          {skillGroups.map(g => (
            <div className="group reveal" key={g.title}>
              <h3>{g.title}</h3>
              <div className="chips">
                {g.items.map(([name, mark, bg, fg]) => (
                  <span className="chip" key={name}>
                    <i style={{ background: bg, color: fg }}>{mark}</i>{name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Experience ---------- */
export function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <SectionHead eyebrow="Experience" title="Experience &" accent="Leadership"
          text="Where I've shipped real features with real teams." />
        <div className="timeline">
          {experience.map(x => (
            <article className="xp reveal" key={x.title}>
              <span className="ic"><Icon name={x.icon} /></span>
              <div>
                <h3>{x.title} {x.tag && <span className="tag">{x.tag}</span>}</h3>
                <p className="org">{x.org}</p>
                <ul>{x.points.map(p => <li key={p}>{p}</li>)}</ul>
                {x.links && (
                  <div className="mini-links">
                    {x.links.map(([label, href]) => (
                      <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                        <Icon name="external" strokeWidth={2.2} />{label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <span className="when">{x.when}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Project: SyncPad ---------- */
const demoLines = ['Agenda: merge offline edits', 'Agenda: CRDT demo for the club', 'Agenda: benchmark 100k chars']

function TypingLine() {
  const [text, setText] = useState('Agenda: ')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(demoLines[0])
      return
    }
    let line = 0, i = 8, deleting = false, timer
    const tick = () => {
      const s = demoLines[line]
      if (!deleting) {
        i++
        if (i === s.length) { deleting = true; setText(s); timer = setTimeout(tick, 1800); return }
      } else {
        i--
        if (i === 8) { deleting = false; line = (line + 1) % demoLines.length }
      }
      setText(s.slice(0, i))
      timer = setTimeout(tick, deleting ? 35 : 70)
    }
    timer = setTimeout(tick, 600)
    return () => clearTimeout(timer)
  }, [])

  return <span>{text}</span>
}

export function Project() {
  return (
    <section id="project" className="tint">
      <div className="wrap">
        <SectionHead eyebrow="Featured project" title="What I've" accent="Built"
          text="A real-time collaborative editor with no CRDT library: the merge algorithm is written from scratch." />

        <article className="project reveal">
          <div className="demo">
            <div className="demo-cap"><span className="dot" />Live: 3 people editing one document</div>
            <div className="win">
              <div className="win-bar">
                <i /><i /><i />
                <span className="users">
                  <b style={{ background: '#FFC21A' }}>A</b>
                  <b style={{ background: '#7DD3FC' }}>B</b>
                  <b style={{ background: '#86EFAC' }}>Y</b>
                </span>
              </div>
              <div className="editor">
                <span className="c"># meeting-notes.md</span><br />
                <TypingLine /><span className="caret a" data-n="Alice" /><br /><br />
                Ship the release on Friday.<span className="caret b" data-n="Bob" />
              </div>
            </div>
            <pre className="tree">{`        ROOT
          │
        A (a:1)          b:2 > a:2 → "ACB"
       ╱       ╲         on every replica,
  C (b:2)    B (a:2)     in any order.`}</pre>
          </div>

          <div className="p-body">
            <h3>{project.name}</h3>
            <p className="sub">{project.summary}</p>
            <ul className="feat">
              {project.features.map(([b, t]) => <li key={b}><span><b>{b}</b> {t}</span></li>)}
            </ul>
            <div className="p-metrics">
              {project.metrics.map(([v, l]) => <div key={l}><b>{v}</b><small>{l}</small></div>)}
            </div>
            <div className="stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-y">
              <GitHubIcon /> View Code
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

/* ---------- Achievements ---------- */
export function Achievements() {
  return (
    <section id="achievements">
      <div className="wrap">
        <SectionHead eyebrow="Achievements" title="Wins &" accent="Recognition"
          text="Building under pressure with a team and a deadline." />
        <div className="ach">
          {achievements.map(a => (
            <article className={`ach-card ${a.kind} reveal`} key={a.title}>
              <span className="rank">{a.rank}</span>
              <div className="medal"><Icon name={a.icon} strokeWidth={2.2} /></div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Education ---------- */
export function Education() {
  return (
    <section id="education" className="tint">
      <div className="wrap">
        <SectionHead eyebrow="Education" title="My" accent="Education" />
        <div className="edu">
          {education.map(e => (
            <div className="edu-row reveal" key={e.title}>
              <span className="ic"><Icon name={e.icon} /></span>
              <div><h3>{e.title}</h3><p>{e.place}</p></div>
              <div className="score"><b>{e.score}</b><small>{e.unit}</small></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Contact + Footer ---------- */
export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="cta-box reveal">
          <div>
            <h2>Let's Work <span className="together">Together</span></h2>
            <p>Looking for internships and open-source collaborations. If you're building something interesting, I'd like to hear about it.</p>
          </div>
          <div className="cta-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-dark"><Icon name="mail" />Send Email</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-o"><LinkedInIcon />Connect on LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="mono">Built with React &amp; Vite</span>
      </div>
    </footer>
  )
}
