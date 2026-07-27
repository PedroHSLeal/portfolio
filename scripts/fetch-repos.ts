/**
 * Build-time GitHub repo fetcher.
 *
 * Usage:
 *   GITHUB_USERNAME=youruser bun run fetch-repos
 *   GITHUB_TOKEN=ghp_... (optional, raises rate limit + allows private-ish metadata)
 *
 * Behavior:
 * - Writes src/data/repos.json with your top public repos (by stars, recently active).
 * - If GITHUB_USERNAME is unset or the fetch fails, keeps the existing repos.json
 *   (or writes placeholders if none exists) and exits 0 so builds never break.
 */
import { mkdirSync, existsSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'repos.json')
const REPO_COUNT = 6

const username = process.env.GITHUB_USERNAME
const token = process.env.GITHUB_TOKEN

interface GitHubRepo {
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  topics?: string[]
  pushed_at: string
  fork: boolean
  archived: boolean
}

const placeholder = {
  fetchedAt: null,
  repos: [
    {
      name: 'example-project',
      description: 'Placeholder repo — set GITHUB_USERNAME and run `bun run fetch-repos`.',
      url: 'https://github.com/yourusername/example-project',
      homepage: null,
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      topics: [],
      updatedAt: new Date().toISOString(),
    },
  ],
}

function keepExisting(reason: string): void {
  if (!existsSync(OUT)) {
    mkdirSync(dirname(OUT), { recursive: true })
    writeFileSync(OUT, JSON.stringify(placeholder, null, 2) + '\n')
    console.log(`[fetch-repos] ${reason}. Wrote placeholder repos.json.`)
  } else {
    console.log(`[fetch-repos] ${reason}. Keeping existing repos.json.`)
  }
}

async function main(): Promise<void> {
  if (!username) {
    keepExisting('GITHUB_USERNAME not set')
    return
  }

  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'portfolio-fetch-repos',
    }
    if (token) headers.Authorization = `Bearer ${token}`

    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed&type=owner`,
      { headers },
    )
    if (!res.ok) throw new Error(`GitHub API responded ${res.status}`)

    const data = (await res.json()) as GitHubRepo[]
    const repos = data
      .filter((r) => !r.fork && !r.archived)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, REPO_COUNT)
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        homepage: r.homepage || null,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        topics: r.topics ?? [],
        updatedAt: r.pushed_at,
      }))

    mkdirSync(dirname(OUT), { recursive: true })
    writeFileSync(
      OUT,
      JSON.stringify({ fetchedAt: new Date().toISOString(), repos }, null, 2) + '\n',
    )
    console.log(`[fetch-repos] Wrote ${repos.length} repos for ${username}.`)
  } catch (err) {
    keepExisting(`Fetch failed: ${err instanceof Error ? err.message : String(err)}`)
  }
}

await main()
