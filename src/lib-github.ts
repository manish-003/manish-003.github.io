// Runs at build time only. Fails soft so a GitHub outage never breaks the build.
export interface RepoStat { name: string; description: string; stars: number; url: string; }

export async function pinnedRepos(user: string, names: string[]): Promise<RepoStat[]> {
  const out: RepoStat[] = [];
  for (const name of names) {
    try {
      const res = await fetch(`https://api.github.com/repos/${user}/${name}`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) continue;
      const r = await res.json();
      out.push({ name: r.name, description: r.description ?? '', stars: r.stargazers_count, url: r.html_url });
    } catch {
      continue;
    }
  }
  return out;
}
