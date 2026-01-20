// GitHub API service for Git Time Travel

const GITHUB_API_BASE = 'https://api.github.com';

// Parse GitHub URL to extract owner and repo
export const parseGitHubUrl = (url) => {
  try {
    // Handle various GitHub URL formats
    const patterns = [
      /github\.com\/([^\/]+)\/([^\/]+)/,
      /^([^\/]+)\/([^\/]+)$/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) {
        return {
          owner: match[1],
          repo: match[2].replace(/\.git$/, ''),
        };
      }
    }
    return null;
  } catch (error) {
    return null;
  }
};

// Fetch repository information
export const fetchRepoInfo = async (owner, repo) => {
  const response = await fetch(`${GITHUB_API_BASE}/repos/${owner}/${repo}`);
  if (!response.ok) {
    throw new Error('Repository not found');
  }
  return response.json();
};

// Fetch commit history (paginated)
export const fetchCommits = async (owner, repo, page = 1, perPage = 100) => {
  const response = await fetch(
    `${GITHUB_API_BASE}/repos/${owner}/${repo}/commits?per_page=${perPage}&page=${page}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch commits');
  }
  return response.json();
};

// Fetch all commits (up to 500 for performance)
export const fetchAllCommits = async (owner, repo) => {
  const commits = [];
  const maxPages = 5; // 500 commits total
  
  for (let page = 1; page <= maxPages; page++) {
    const pageCommits = await fetchCommits(owner, repo, page, 100);
    if (pageCommits.length === 0) break;
    commits.push(...pageCommits);
    if (pageCommits.length < 100) break; // Last page
  }
  
  return commits;
};

// Fetch repository statistics
export const fetchRepoStats = async (owner, repo) => {
  const response = await fetch(`${GITHUB_API_BASE}/repos/${owner}/${repo}/stats/participation`);
  if (!response.ok) {
    return null;
  }
  return response.json();
};

// Fetch contributors
export const fetchContributors = async (owner, repo) => {
  const response = await fetch(`${GITHUB_API_BASE}/repos/${owner}/${repo}/contributors?per_page=100`);
  if (!response.ok) {
    return [];
  }
  return response.json();
};

// Fetch languages
export const fetchLanguages = async (owner, repo) => {
  const response = await fetch(`${GITHUB_API_BASE}/repos/${owner}/${repo}/languages`);
  if (!response.ok) {
    return {};
  }
  return response.json();
};

// Fetch complete repository data
export const fetchCompleteRepoData = async (url) => {
  const parsed = parseGitHubUrl(url);
  if (!parsed) {
    throw new Error('Invalid GitHub URL');
  }

  const { owner, repo } = parsed;

  try {
    const [repoInfo, commits, contributors, languages] = await Promise.all([
      fetchRepoInfo(owner, repo),
      fetchAllCommits(owner, repo),
      fetchContributors(owner, repo),
      fetchLanguages(owner, repo),
    ]);

    // Get stats (may return 202 if not cached)
    const stats = await fetchRepoStats(owner, repo);

    return {
      repoInfo,
      commits,
      contributors,
      languages,
      stats,
      owner,
      repo,
    };
  } catch (error) {
    throw error;
  }
};
