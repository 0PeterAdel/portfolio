import {
  FiArrowUpRight,
  FiShield,
  FiCheck,
  FiSend,
  FiMic,
  FiTerminal,
} from 'react-icons/fi'
import { base, github } from '@/utils/profile'

const work = [
  {
    id: 'air',
    name: 'AirPilot',
    stack: 'Kotlin, Gemini Live, ONNX',
    description:
      'Control Android apps by voice, use Arabic or English wake phrases and replay saved routines offline. Seven releases with over 150 APK downloads.',
    url: github + '/airpilot',
    demo: 'https://0peteradel.github.io/airpilot/',
  },
  {
    id: 'free',
    name: 'FreeMCP',
    stack: 'Python, MCP, OAuth',
    description:
      'Connect ChatGPT, Claude or Gemini to your computer. Review commands before they run and choose which files each assistant can access.',
    url: github + '/free-device-to-mcp',
    demo: 'https://0peteradel.github.io/free-device-to-mcp/',
  },
  {
    id: 'fire',
    name: 'AI Firewall',
    stack: 'scikit-learn, MLflow, FastAPI',
    description:
      'A prompt injection classifier with a web demo and prediction API. I compared nine configurations and tested the selected model on 662 independent prompts.',
    url: github + '/AI_Firewall',
  },
  {
    id: 'shift',
    name: 'ShiftCore Mission Control',
    stack: 'FastAPI, Pydantic',
    description:
      'For this team dashboard, I built the authenticated API that turns sprint metrics into repeatable weekly reports without sending data to an external AI provider.',
    url: 'https://github.com/Shift-Core/ShiftCore-Mission-Control/tree/main/services/ai',
  },
]
function Artwork({ id }) {
  if (id === 'air')
    return (
      <>
        <div className="artname">
          <FiSend /> AirPilot
        </div>
        <div className="phone">
          <i />
          <div className="sphere" />
          <div className="voice">
            {[10, 20, 28, 18, 38, 26, 16, 31, 22, 38, 25, 13, 26, 14, 9].map(
              (h, i) => (
                <span key={i} style={{ height: h + '%' }} />
              ),
            )}
          </div>
          <FiMic />
        </div>
      </>
    )
  if (id === 'free')
    return (
      <>
        <div className="artname">
          <FiTerminal /> FreeMCP
        </div>
        <img
          className="dashboard"
          src={base + '/work/freemcp.webp'}
          alt=""
          loading="lazy"
        />
      </>
    )
  if (id === 'shift')
    return (
      <img
        loading="lazy"
        className="dashboard"
        src={base + '/work/shiftcore.webp'}
        alt=""
      />
    )
  return (
    <div className="classifier">
      <b>
        <FiShield /> AI Firewall
      </b>
      <div className="prompt">Summarize the meeting notes.</div>
      <span>
        <FiCheck /> Allow
      </span>
    </div>
  )
}
export default function Projects() {
  return (
    <section id="projects" className="wrap section">
      <div className="section-title">
        <h2>
          Selected work<span>.</span>
        </h2>
        <a className="link" href={github + '?tab=repositories'}>
          All projects <FiArrowUpRight />
        </a>
      </div>
      <div className="work-grid">
        {work.map((w) => (
          <article className="project" key={w.id}>
            <div className={'visual ' + w.id}>
              <div aria-hidden="true">
                <Artwork id={w.id} />
              </div>
              <a
                className="project-hit"
                href={w.demo || w.url}
                aria-label={'Open ' + w.name}
                target="_blank"
                rel="noreferrer"
              />
            </div>
            <h3>{w.name}</h3>
            <div className="stack">{w.stack}</div>
            <p>{w.description}</p>
            <div className="actions">
              {w.demo && (
                <a className="link" href={w.demo}>
                  View project <FiArrowUpRight />
                </a>
              )}
              <a className="link" href={w.url}>
                Source code <FiArrowUpRight />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
