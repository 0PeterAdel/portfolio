export const query =
  'is:pr is:merged is:public author:0PeterAdel -user:0PeterAdel -org:Shift-Core'
export function parseMerged(result) {
  if (
    !result ||
    result.incomplete_results ||
    !result.items?.length ||
    result.total_count !== result.items.length
  )
    return []
  const unique = new Map()
  for (const issue of result.items) {
    const m = issue.html_url?.match(
      /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/pull\/(\d+)$/,
    )
    if (
      !m ||
      ['0peteradel', 'shift-core'].includes(m[1].toLowerCase()) ||
      issue.user?.login?.toLowerCase() !== '0peteradel' ||
      !issue.pull_request?.merged_at
    )
      continue
    unique.set(issue.html_url, {
      repo: m[1] + '/' + m[2],
      number: Number(m[3]),
      title: issue.title,
      mergedAt: issue.pull_request.merged_at,
    })
  }
  return [...unique.values()]
}
export async function contributions(fallback) {
  try {
    const res = await fetch(
      'https://api.github.com/search/issues?q=' +
        encodeURIComponent(query) +
        '&per_page=100',
      {
        headers: { Accept: 'application/vnd.github+json' },
        signal: AbortSignal.timeout(4500),
        ...(process.env.NEXT_PUBLIC_BASE
          ? { cache: 'force-cache' }
          : { next: { revalidate: 3600 } }),
      },
    )
    if (res.ok) {
      const items = parseMerged(await res.json())
      if (items.length >= fallback.length) return items
    }
  } catch {
    /* A complete snapshot is rendered even when GitHub is unavailable. */
  }
  return fallback
}
