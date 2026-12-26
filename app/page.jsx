import {
  FiArrowDown,
  FiArrowUpRight,
  FiMapPin,
  FiFileText,
} from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { github, linkedin, resume, base, home } from '@/utils/profile'
import { contributions } from '@/utils/contributions.mjs'
import snapshot from '@/utils/merged.json'
import Contributions from './components/Contributions'
import Projects from './components/Projects'
import Portrait from './components/Portrait'
import Contact from './components/Contact'

export const metadata = { alternates: { canonical: home + '/' } }
export default async function Page() {
  const items = await contributions(snapshot)
  return (
    <>
      <section className="wrap hero">
        <div className="hero-copy">
          <div className="available">
            <i />
            Available for work
          </div>
          <h1>
            Peter Adel<span>.</span>
          </h1>
          <p className="role">AI Engineer &amp; Python Developer</p>
          <p className="pitch">
            I build AI assistants, APIs and automations that take repetitive
            work off your team’s hands.
          </p>
          <div className="actions">
            <a className="pill primary" href="#projects">
              View work <FiArrowDown />
            </a>
            <a
              className="pill outline"
              href={resume}
              target="_blank"
              rel="noreferrer"
            >
              <FiFileText /> View CV
            </a>
          </div>
          <div className="socials">
            <a aria-label="GitHub profile" href={github}>
              <FaGithub />
            </a>
            <a aria-label="LinkedIn profile" href={linkedin}>
              <FaLinkedin />
            </a>
            <span>
              <FiMapPin /> Cairo, Egypt
            </span>
          </div>
        </div>
        <Portrait />
      </section>
      <Projects />
      <Contributions items={items} />
      <section className="section wrap about" id="about">
        <div>
          <h2>
            About me<span>.</span>
          </h2>
          <p>
            I’m Peter, a computer science student in Cairo. I like building
            tools that give people control over what an AI assistant can see and
            do.
          </p>
          <p id="experience">
            My background in freelance web development and data analytics helps
            me take an idea from a messy spreadsheet or a manual process to a
            working API and interface.
          </p>
          <a className="link" id="certificates" href={base + '/certificates/'}>
            View credentials <FiArrowUpRight />
          </a>
        </div>
        <div className="facts">
          <div id="skills">
            <h3>What I can help with</h3>
            <p>
              AI integrations, workflow automation, Python APIs and Android
              voice interfaces.
            </p>
          </div>
          <div>
            <h3>Tools I use</h3>
            <p>
              Python, FastAPI, SQL, Docker, Kotlin, PyTorch, scikit-learn and
              GitHub Actions.
            </p>
          </div>
          <div id="education">
            <h3>Education</h3>
            <p>
              Computer Science and Information Systems, City of Culture and
              Science. Expected graduation in 2027.
            </p>
          </div>
        </div>
      </section>
      <Contact />
    </>
  )
}
