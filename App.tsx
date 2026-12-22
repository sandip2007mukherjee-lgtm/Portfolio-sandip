 import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Camera, Code2, Clapperboard, Instagram, Github, Menu, X, ArrowUp, Sparkles } from 'lucide-react'
import { profile, hero, marquee, about, projects, skills, journey } from './content'

function App() {
  const [loaded, setLoaded] = useState(false)
  const [menu, setMenu] = useState(false)
  const [secret, setSecret] = useState(false)
  const [typed, setTyped] = useState('')
  const { scrollYProgress } = useScroll()
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1500)
    const onKey = (e: KeyboardEvent) => {
      if (e.key.length === 1) {
        const next = (typed + e.key.toLowerCase()).slice(-6)
        setTyped(next)
        if (next.includes('create')) setSecret(true)
      }
      if (e.key === 'Escape') setSecret(false)
    }
    window.addEventListener('keydown', onKey)
    return () => { clearTimeout(timer); window.removeEventListener('keydown', onKey) }
  }, [typed])

  const closeMenu = () => setMenu(false)
  const share = async () => {
    const data = { title: `${profile.name} — Portfolio`, text: 'Explore my creative portfolio.', url: window.location.href }
    try {
      if (navigator.share) await navigator.share(data)
      else { await navigator.clipboard.writeText(window.location.href); alert('Portfolio link copied!') }
    } catch { /* share dismissed */ }
  }

  return <div className="site-shell">
    <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
    <div className={`preloader ${loaded ? 'out' : ''}`}><div className="pre-kicker">{profile.handle} PRESENTS</div><div className="pre-name">SANDIP<span>.</span></div><div className="pre-line"><i /></div><div className="pre-count">001 — 100</div></div>
    <header className="header">
      <a className="brand" href="#top">{profile.logo}<span>✦</span></a>
      <nav className={menu ? 'nav open' : 'nav'}>
        {['ABOUT','PROJECTS','SKILLS','JOURNEY','CONTACT'].map(n => <a key={n} href={`#${n.toLowerCase()}`} onClick={closeMenu}>{n}</a>)}
      </nav>
      <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero section-pad">
        <div className="hero-noise" />
        <div className="hero-orbit"><div className="orbit-inner">SM</div><span>CREATIVE MIND · VISUAL STORIES · DIGITAL IDEAS ·</span></div>
        <div className="hero-content">
          <motion.div initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:1.55}} className="eyebrow"><span className="eyebrow-line"/> INDEPENDENT CREATIVE PORTFOLIO</motion.div>
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:1.7,duration:1}}>{hero.lines.map((l,i)=><span className={i===0?'silver':i===1?'green':'deep'} key={l}>{l}</span>)}</motion.h1>
          <motion.div className="hero-tags" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2}}>{hero.tags.join('  ·  ')}</motion.div>
          <motion.p className="hero-copy" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2.1}}>{hero.description}</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:2.2}}>
            <a className="btn primary" href="#projects">EXPLORE MY WORK <ArrowUpRight size={16}/></a>
            <a className="btn ghost" href="#contact">LET’S TALK <ArrowUpRight size={16}/></a>
          </motion.div>
        </div>
        <div className="hero-person">
          <div className="person-placeholder"><div className="silhouette"><div className="head"/><div className="body"/></div><span>YOUR CINEMATIC WALKING VIDEO</span></div>
          <div className="hero-vignette"/>
        </div>
        <div className="hero-bottom"><div className="hero-quote"><b>“</b><p>{hero.quote}</p><span className="signature">{profile.firstName}</span></div><div className="scroll-hint"><span>SCROLL TO EXPLORE</span><i/></div><div className="hero-index">PORTFOLIO / 2026</div></div>
      </section>

      <section className="marquee" aria-label="Creative disciplines"><div>{[...marquee,...marquee].map((w,i)=><span key={i}>{w}<b>✦</b></span>)}</div><div className="marquee second">{[...marquee,...marquee].reverse().map((w,i)=><span key={i}>{w}<b>✦</b></span>)}</div></section>

      <section className="about section-pad" id="about">
        <div className="section-label"><i/> 01 / ABOUT ME</div>
        <div className="about-grid">
          <div><h2>{about.title.map((t,i)=><span className={i===0?'silver':i===1?'green':'deep'} key={t}>{t}</span>)}</h2>
            {about.paragraphs.map(p=><p className="body-copy" key={p}>{p}</p>)}
            <div className="stats">{about.stats.map(s=><div className="stat" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div>
          </div>
          <div className="access-wrap"><div className="access-card"><div className="access-image"><div className="photo-placeholder"><Camera size={38}/><span>ADD YOUR PORTRAIT</span></div></div><div className="access-info"><span>ACCESS PASS · ALL AREAS</span><strong>{profile.name}</strong><small>{profile.role}</small><em>{profile.firstName}</em><label>{profile.handle}</label></div><div className="card-glint"/></div><div className="card-caption">VISUAL CREATOR / WEST BENGAL, INDIA</div></div>
        </div>
      </section>

      <section className="projects section-pad" id="projects">
        <div className="section-label"><i/> 02 / SELECTED BUILDS</div>
        <div className="section-heading"><h2><span className="silver">IDEAS INTO</span><span className="green">EXPERIENCES.</span></h2><p>A selection of creative work, experiments and digital product concepts.</p></div>
        <div className="project-list">{projects.map((p,i)=><motion.article className="project-card" key={p.title} initial={{opacity:0,y:50}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.7,delay:i*.08}}>
          <div className="project-info"><div className="project-kicker"><i/> {p.kicker}</div><h3>{p.title}</h3><p>{p.description}</p><div className="chips">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-metric"><span>{p.metric.label}</span><strong>{p.metric.value}</strong></div><a className="project-link" href={p.link} target="_blank" rel="noreferrer">{p.linkLabel} <ArrowUpRight size={16}/></a><div className="project-status">{p.status}</div></div>
          <div className={`project-visual visual-${p.visual}`}><div className="visual-grid"/><div className="visual-icon">{p.visual==='photo'?<Camera size={52}/>:p.visual==='portal'?<Code2 size={52}/>:p.visual==='gps'?<Sparkles size={52}/>:<Clapperboard size={52}/>}</div><div className="visual-word">{p.visual==='photo'?'FRAME / FEEL':p.visual==='portal'?'UNIT / CONNECT':p.visual==='gps'?'SORT / DISCOVER':'CREATE / CONVERT'}</div><span className="live-dot">● FEATURED</span></div>
        </motion.article>)}</div>
      </section>

      <section className="skills section-pad" id="skills">
        <div className="section-label"><i/> 03 / THE ARSENAL</div><div className="section-heading"><h2><span className="silver">TOOLS OF</span><span className="green">THE TRADE.</span></h2><p>What I use, practise and continue to explore.</p></div>
        <div className="skill-grid">{skills.map((s,i)=><motion.div className="skill-card" key={s.title} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><span className="skill-badge">{s.badge}</span><h3>{s.title}</h3><p>{s.text}</p><div className="chips">{s.tools.map(t=><span key={t}>{t}</span>)}</div><div className="skill-status"><span>STATUS</span><b>{s.status}</b></div></motion.div>)}</div>
      </section>

      <section className="journey section-pad" id="journey"><div className="section-label"><i/> 04 / THE JOURNEY</div><div className="section-heading"><h2><span className="silver">ALWAYS</span><span className="green">IN PROGRESS.</span></h2><p>A path shaped by learning, making and showing up.</p></div><div className="timeline">{journey.map((j,i)=><motion.div className={`timeline-item ${i%2?'right':''}`} key={j.title} initial={{opacity:0,x:i%2?30:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}><div className="timeline-dot"/><div className="timeline-content"><span>{j.period}</span><h3>{j.title}</h3><b>{j.org}</b><p>{j.text}</p></div></motion.div>)}</div></section>

      <section className="contact section-pad" id="contact"><div className="section-label"><i/> 05 / SAY HELLO</div><div className="contact-inner"><p className="contact-kicker">HAVE AN IDEA IN MIND?</p><h2><span className="silver">LET’S MAKE</span><span className="green">SOMETHING.</span></h2><p className="contact-copy">For photography, creative collaborations or conversations about digital projects.</p><div className="contact-actions"><a className="btn primary" href={profile.instagram} target="_blank" rel="noreferrer">DM ME ON INSTAGRAM <ArrowUpRight size={16}/></a><button className="btn ghost" onClick={share}>SHARE THIS PORTFOLIO ✦</button></div><div className="social-grid"><a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram/><strong>INSTAGRAM</strong><span>{profile.handle}</span><ArrowUpRight/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github/><strong>GITHUB</strong><span>github.com/sandip2007mukherjee</span><ArrowUpRight/></a><a href="#top"><Camera/><strong>PHOTOGRAPHY</strong><span>Sandip Photography</span><ArrowUpRight/></a></div></div></section>
    </main>
    <footer><a className="brand" href="#top">{profile.logo}<span>✦</span></a><span>© 2026 {profile.name} · MADE WITH INTENTION</span><a href="#top" className="back-top">BACK TO TOP <ArrowUp size={14}/></a></footer>
    {secret && <div className="secret-overlay" onClick={()=>setSecret(false)}><div className="secret-card" onClick={e=>e.stopPropagation()}><button onClick={()=>setSecret(false)} className="secret-close"><X/></button><span>✦ SECRET UNLOCKED ✦</span><h2>KEEP<br/><em>CREATING.</em></h2><p>The best work often starts with one curious idea.</p><button className="btn primary" onClick={()=>setSecret(false)}>BACK TO THE PORTFOLIO</button></div></div>}
    <div className="ambient-cursor"/>
  </div>
}
export default App
