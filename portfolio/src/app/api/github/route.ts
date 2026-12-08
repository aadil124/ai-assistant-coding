import { NextResponse } from 'next/server';
import { fallbackRepos, GitHubRepo } from '@/utils/fallbackData';

export async function GET() {
  try {
    const res = await fetch(
      'https://api.github.com/users/aadil124/repos?sort=updated&per_page=6&type=owner',
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4000),
      }
    );

    if (res.ok) {
      const data = (await res.json()) as Array<{
        name: string;
        description: string | null;
        html_url: string;
        stargazers_count: number;
        language: string | null;
        updated_at: string;
      }>;

      if (Array.isArray(data) && data.length > 0) {
        const repos: GitHubRepo[] = data.slice(0, 6).map((repo) => ({
          name: repo.name,
          description: repo.description || 'Repository on GitHub.',
          html_url: repo.html_url,
          stargazers_count: repo.stargazers_count ?? 0,
          language: repo.language || 'JavaScript',
          updated_at: repo.updated_at,
        }));
        return NextResponse.json(repos);
      }
    }
  } catch {
    // Fall back to curated deployments if GitHub API is unreachable or rate-limited
  }

  return NextResponse.json(fallbackRepos);
}
