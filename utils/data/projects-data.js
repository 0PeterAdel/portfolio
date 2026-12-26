import { github } from '../profile'
export const projectsData = [
  {
    id: 'air',
    role: 'Android developer',
    name: 'AirPilot',
    stack: 'Kotlin, Gemini Live, ONNX',
    description:
      'Control Android apps by voice, use Arabic or English wake phrases and replay saved routines offline. Seven releases with over 150 APK downloads.',
    url: github + '/airpilot',
    demo: 'https://0peteradel.github.io/airpilot/',
  },
  {
    id: 'free',
    role: 'Python developer',
    name: 'FreeMCP',
    stack: 'Python, MCP, OAuth',
    description:
      'Connect ChatGPT, Claude or Gemini to your computer. Review commands before they run and choose which files each assistant can access.',
    url: github + '/free-device-to-mcp',
    demo: 'https://0peteradel.github.io/free-device-to-mcp/',
  },
  {
    id: 'fire',
    role: 'Machine learning developer',
    name: 'AI Firewall',
    stack: 'scikit-learn, MLflow, FastAPI',
    description:
      'A prompt injection classifier with a web demo and prediction API. I compared nine configurations and tested the selected model on 662 independent prompts.',
    url: github + '/AI_Firewall',
  },
  {
    id: 'shift',
    role: 'Backend developer, AI/Data API',
    name: 'ShiftCore Mission Control',
    stack: 'FastAPI, Pydantic',
    description:
      'For this team dashboard, I built the authenticated API that turns sprint metrics into repeatable weekly reports without sending data to an external AI provider.',
    url: 'https://github.com/Shift-Core/ShiftCore-Mission-Control/tree/main/services/ai',
  },
].map((project, i) => ({
  ...project,
  id: i + 1,
  tools: project.stack.split(', '),
  github: project.url,
}))
