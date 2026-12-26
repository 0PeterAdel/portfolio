import { query } from '@/utils/contributions.mjs'

const projects = {
  'mozilla-ai/any-llm': [
    'Mozilla AI',
    'Enabled structured response streaming for supported Groq models.',
  ],
  'huggingface/huggingface_hub': [
    'Hugging Face',
    'Fixed the Hub guide’s example for fetching discussion details.',
  ],
  'github/advisory-database': [
    'GitHub Advisory Database',
    'Added a missing Python package and its affected versions.',
  ],
  'CrossGL/crosstl': [
    'CrossTL',
    'Fixed shader parsing and code generation and expanded test coverage.',
  ],
  'alltheplaces/alltheplaces': [
    'All The Places',
    'Corrected location categories, duplicate records and timeouts.',
  ],
  'PXDiv/Div-Acer-Manager-Max': [
    'Div Acer Manager Max',
    'Added laptop lighting controls and fixed keyboard color reporting.',
  ],
  'PXDiv/Div-Linuwu-Sense': [
    'Div Linuwu Sense',
    'Added Linux driver support for Predator logo and light bar controls.',
  ],
}

const ALL_MERGED_URL =
  'https://github.com/search?type=pullrequests&q=' + encodeURIComponent(query)
const ALL_OPEN_URL =
  'https://github.com/search?type=pullrequests&q=' +
  encodeURIComponent(query.replace('is:merged', 'is:open'))
export default function Contributions({ items: contributions }) {
  const names = Object.keys(projects)
  const repos = [
    ...new Set([
      ...names.filter((n) => contributions.some((i) => i.repo === n)),
      ...contributions.map((i) => i.repo),
    ]),
  ]
  const groups = repos.map((repo) => ({
    repo,
    label: projects[repo]?.[0] || repo.split('/')[1],
    description: projects[repo]?.[1],
    prs: contributions
      .filter((i) => i.repo === repo)
      .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt))
      .map((pr) => ({
        ...pr,
        url: 'https://github.com/' + repo + '/pull/' + pr.number,
      })),
  }))
  return (
    <section
      id="open-source"
      aria-labelledby="open-source-title"
      className="relative my-12 lg:my-24 scroll-mt-24"
    >
      <div className="flex items-center justify-start relative mb-8">
        <h2
          id="open-source-title"
          className="bg-[#1a1443] z-10 text-white px-5 py-3 text-xl rounded-md"
        >
          OPEN SOURCE CONTRIBUTIONS
        </h2>
        <span className="h-[2px] flex-1 bg-[#1a1443]" aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-7">
        <div>
          <p className="text-[#16f2b3] text-lg font-semibold">
            {contributions.length} merged pull requests across {groups.length}{' '}
            external projects
          </p>
          <p className="text-gray-400 text-sm mt-1">
            Accepted upstream contributions, verified against GitHub. Personal
            and team repositories are excluded.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
        {groups.map(({ repo, label, description, prs }) => (
          <article
            key={repo}
            className="repo rounded-xl border border-[#25213b] bg-gradient-to-br from-[#101630] to-[#0a0d27] p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
              <div>
                <a
                  href={'https://github.com/' + repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#16f2b3] font-semibold hover:underline"
                >
                  {label}
                </a>
                <p className="text-xs text-gray-400 mt-1 break-all">{repo}</p>
              </div>
              <span className="rounded-full border border-emerald-700/50 bg-emerald-950/30 px-3 py-1 text-xs text-emerald-300">
                {prs.length} merged {prs.length === 1 ? 'PR' : 'PRs'}
              </span>
            </div>
            {description && (
              <p className="text-sm text-gray-300 mb-4">{description}</p>
            )}
            <details open={prs.length === 1}>
              <summary className="cursor-pointer mb-3 text-sm text-violet-300 hover:text-white">
                {prs.length === 1
                  ? 'Pull request'
                  : 'View all ' + prs.length + ' pull requests'}
              </summary>
              <ul className="space-y-2">
                {prs.map((pr) => (
                  <li key={pr.url}>
                    <a
                      href={pr.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-3 rounded-lg border border-[#25213b] px-3 py-2.5 text-sm text-gray-200 hover:border-violet-500 hover:bg-[#181535] transition-colors"
                    >
                      <span className="text-pink-400 whitespace-nowrap font-medium">
                        #{pr.number}
                      </span>
                      <span className="min-w-0 break-words">{pr.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap gap-4 mt-6 text-sm">
        <a
          href={ALL_MERGED_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#16f2b3] hover:underline"
        >
          View all merged PRs on GitHub
        </a>
        <a
          href={ALL_OPEN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-violet-300 hover:underline"
        >
          View work currently in review
        </a>
      </div>
    </section>
  )
}
