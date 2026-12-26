import { FiArrowUpRight, FiChevronDown, FiGitMerge } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa6'
import { query } from '@/utils/contributions.mjs'

const projects = {
  'mozilla-ai/any-llm': [
    'Mozilla AI',
    'Enabled structured response streaming for supported Groq models.',
    'moz',
    'm',
  ],
  'huggingface/huggingface_hub': [
    'Hugging Face',
    'Fixed the Hub guide’s example for fetching discussion details.',
    'hug',
    '🤗',
  ],
  'github/advisory-database': [
    'GitHub Advisory Database',
    'Added a missing Python package and its affected versions.',
    'git',
    <FaGithub key="git" />,
  ],
  'CrossGL/crosstl': [
    'CrossTL',
    'Fixed shader parsing and code generation and expanded test coverage.',
    'cross',
    'C',
  ],
  'alltheplaces/alltheplaces': [
    'All The Places',
    'Corrected location categories, duplicate records and timeouts.',
    'places',
    'A',
  ],
  'PXDiv/Div-Acer-Manager-Max': [
    'Div Acer Manager Max',
    'Added laptop lighting controls and fixed keyboard color reporting.',
    'px',
    'D',
  ],
  'PXDiv/Div-Linuwu-Sense': [
    'Div Linuwu Sense',
    'Added Linux driver support for Predator logo and light bar controls.',
    'px',
    'D',
  ],
}
function Group({ repo, items }) {
  const [name, desc, theme, symbol] = projects[repo] || [
    repo,
    items[0].title,
    'git',
    <FaGithub key="github" />,
  ]
  return (
    <details className="repo">
      <summary>
        <span aria-hidden="true" className={'avatar ' + theme}>
          {symbol}
        </span>
        <span className="repo-text">
          <strong>{name}</strong>
          <span>{desc}</span>
        </span>
        <span className="merged">
          <FiGitMerge />
          {items.length} merged
        </span>
        <FiChevronDown className="chev" />
      </summary>
      <ul>
        {items
          .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt))
          .map((pr) => (
            <li key={pr.number}>
              <a
                href={'https://github.com/' + repo + '/pull/' + pr.number}
                target="_blank"
                rel="noopener noreferrer"
              >
                <b>#{pr.number}</b>
                <span>{pr.title}</span>
                <time dateTime={pr.mergedAt}>{pr.mergedAt.slice(0, 10)}</time>
                <FiArrowUpRight />
              </a>
            </li>
          ))}
      </ul>
    </details>
  )
}
function Groups({ repos, items }) {
  return repos.map((repo) => (
    <Group
      key={repo}
      repo={repo}
      items={items.filter((i) => i.repo === repo)}
    />
  ))
}
export default function Contributions({ items }) {
  const names = Object.keys(projects)
  const repos = [
    ...new Set([
      ...names.filter((n) => items.some((i) => i.repo === n)),
      ...items.map((i) => i.repo),
    ]),
  ]
  return (
    <section id="open-source" className="section open">
      <div className="wrap">
        <div className="section-title">
          <h2>
            Open source contributions<span>.</span>
          </h2>
          <a
            className="link"
            href={
              'https://github.com/search?type=pullrequests&q=' +
              encodeURIComponent(query)
            }
          >
            GitHub <FiArrowUpRight />
          </a>
        </div>
        <p className="intro">
          <b>{items.length} pull requests</b> merged across{' '}
          <b>{repos.length} repositories</b>. Select a project to see the
          changes.
        </p>
        <div className="repos">
          <Groups repos={repos.slice(0, 4)} items={items} />
          {repos.length > 4 && (
            <details className="extra">
              <summary>
                <span>Show {repos.length - 4} more repositories</span>
                <span>Show fewer repositories</span>
                <FiChevronDown className="chev" />
              </summary>
              <Groups repos={repos.slice(4)} items={items} />
            </details>
          )}
        </div>
      </div>
    </section>
  )
}
