export interface GithubStats {
  stars: number;
  forks: number;
  lastUpdated: string;
}

export async function getGithubStats(url: string): Promise<GithubStats | null> {
  if (!url || !url.includes("github.com")) return null;
  
  try {
    const parts = url.split("github.com/")[1];
    if (!parts) return null;
    
    // Handles https://github.com/owner/repo or with trailing paths
    const [owner, repo] = parts.split("/");
    if (!owner || !repo) return null;

    // Use Next.js fetch with static export
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: process.env.GITHUB_TOKEN ? {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`
      } : {}
    });

    if (!res.ok) return null;

    const data = await res.json();
    
    return {
      stars: data.stargazers_count,
      forks: data.forks_count,
      lastUpdated: data.pushed_at || data.updated_at,
    };
  } catch (error) {
    console.error("Failed to fetch Github stats for", url, error);
    return null;
  }
}
