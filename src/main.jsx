import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Camera, CodeXml, Moon, Sun } from 'lucide-react'
import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar'
import { Badge } from './components/ui/badge'
import { Button } from './components/ui/button'
import { Card } from './components/ui/card'
import { profile, projects, socials } from './portfolio'
import './styles.css'

const asset = (path) => import.meta.env.BASE_URL + path

function ExternalLink(props) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.querySelector('meta[name="theme-color"]').content = dark ? '#181a19' : '#f5f5f0'
  }, [dark])

  useEffect(() => {
    const preference = matchMedia('(prefers-color-scheme: dark)')
    function followSystem(event) {
      try {
        if (localStorage.getItem('aman-theme')) return
      } catch {}
      setDark(event.matches)
    }
    preference.addEventListener('change', followSystem)
    return () => preference.removeEventListener('change', followSystem)
  }, [])

  function toggleTheme() {
    setDark(!dark)
    try { localStorage.setItem('aman-theme', dark ? 'light' : 'dark') } catch {}
  }

  const label = dark ? 'Switch to light theme' : 'Switch to dark theme'
  return (
    <Button type="button" variant="outline" size="icon" aria-label={label} title={label} onClick={toggleTheme}>
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </Button>
  )
}

function SocialIcon({ icon }) {
  const marks = { x: '𝕏', medium: 'M', linkedin: 'in' }
  return (
    <span aria-hidden="true" className={`social-icon social-icon-${icon}`}>
      {icon === 'instagram' ? <Camera size={16} /> : marks[icon]}
    </span>
  )
}

function App() {
  const reduced = useReducedMotion()
  const reveal = {
    hidden: { opacity: 0, y: 8 },
    visible: (order = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : 0.28, delay: reduced ? 0 : order * 0.045 },
    }),
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="page">
        <header className="utility">
          <span className="site-mark"><CodeXml size={17} aria-hidden="true" />{profile.domain}</span>
          <ThemeToggle />
        </header>

        <main className="layout">
          <motion.div className="profile" initial={reduced ? false : "hidden"} animate="visible">
            <motion.div className="identity" variants={reveal}>
              <Avatar className="portrait">
                <AvatarImage src={asset(profile.photo)} alt={profile.name} />
                <AvatarFallback>AG</AvatarFallback>
              </Avatar>
              <div>
                <h1>{profile.name}</h1>
                <Badge variant="secondary" className="role-badge">{profile.role}</Badge>
              </div>
            </motion.div>

            <motion.p className="intro" variants={reveal} custom={1}>I’m <strong>{profile.name}</strong>, an Android developer. I turn everyday ideas into apps people can download and use.</motion.p>

            <motion.section className="about" aria-labelledby="about-heading" variants={reveal} custom={2}>
              <h2 id="about-heading" className="label">About</h2>
              <p>My projects usually start with something I’d like to make easier. That’s taken me in a few directions, from making Google Fonts easier to browse to building an economic calendar and a utility for saving statuses. I publish my apps on <ExternalLink href={profile.store}>Google Play</ExternalLink>, write about what I’m learning on <ExternalLink href={socials[1].url}>Medium</ExternalLink>, and share what I’m building on <ExternalLink href={socials[0].url}>X</ExternalLink>.</p>
            </motion.section>

            <motion.section className="socials" aria-labelledby="social-heading" variants={reveal} custom={3}>
              <h2 id="social-heading" className="label">Socials</h2>
              <ul>
                {socials.map(({ name, handle, url, icon }) => (
                  <li key={name}>
                    <ExternalLink href={url} className="social-link">
                      <SocialIcon icon={icon} />
                      <span className="social-name">{name}</span>
                      <span className="social-handle">{handle}</span>
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </motion.section>
          </motion.div>

          <motion.section className="projects" aria-labelledby="projects-heading" initial={reduced ? false : "hidden"} animate="visible" variants={reveal} custom={1}>
            <h2 id="projects-heading" className="projects-heading">Projects</h2>
            <ul>
              {projects.map(({ name, id, image, category }) => (
                <motion.li key={id} whileHover={reduced ? undefined : { y: -2 }} transition={{ duration: 0.16 }}>
                  <Card>
                    <ExternalLink className="project-link" href={`https://play.google.com/store/apps/details?id=${id}`}>
                      <img className="app-icon" src={asset(image)} width="52" height="52" alt="" />
                      <span className="project-text">
                        <strong>{name}</strong>
                        <span className="project-meta">{category}<Badge variant="secondary">Google Play</Badge></span>
                      </span>
                    </ExternalLink>
                  </Card>
                </motion.li>
              ))}
            </ul>
            <Button variant="outline" asChild><ExternalLink href={profile.store}>View developer profile</ExternalLink></Button>
          </motion.section>
        </main>

        <footer className="label">
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </footer>
      </div>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')).render(<App />)
