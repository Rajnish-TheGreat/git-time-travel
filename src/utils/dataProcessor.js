// Process GitHub data for time travel visualization

import { format, parseISO, differenceInDays } from 'date-fns';

export const processRepoData = (data) => {
  const { repoInfo, commits, contributors, languages } = data;

  // Timeline data - commits over time
  const timeline = processTimeline(commits);
  
  // Contributor insights
  const topContributors = contributors.slice(0, 10).map(c => ({
    name: c.login,
    avatar: c.avatar_url,
    contributions: c.contributions,
  }));

  // Language breakdown
  const totalBytes = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0);
  const languageData = Object.entries(languages)
    .map(([name, bytes]) => ({
      name,
      percentage: Math.round((bytes / totalBytes) * 100),
      bytes,
    }))
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 5);

  // Commit activity by day of week
  const dayActivity = analyzeDayActivity(commits);

  // Commit activity by hour
  const hourActivity = analyzeHourActivity(commits);

  // Growth metrics
  const growth = analyzeGrowth(commits, repoInfo);

  // Hot files (most frequently changed)
  const hotFiles = analyzeHotFiles(commits);

  return {
    repo: {
      name: repoInfo.name,
      fullName: repoInfo.full_name,
      description: repoInfo.description,
      stars: repoInfo.stargazers_count,
      forks: repoInfo.forks_count,
      createdAt: repoInfo.created_at,
      updatedAt: repoInfo.updated_at,
    },
    timeline,
    topContributors,
    languageData,
    dayActivity,
    hourActivity,
    growth,
    hotFiles,
    stats: {
      totalCommits: commits.length,
      totalContributors: contributors.length,
      daysOld: differenceInDays(new Date(), parseISO(repoInfo.created_at)),
    },
  };
};

// Process timeline data
const processTimeline = (commits) => {
  const timelineMap = new Map();

  commits.forEach(commit => {
    const date = format(parseISO(commit.commit.author.date), 'yyyy-MM-dd');
    if (!timelineMap.has(date)) {
      timelineMap.set(date, {
        date,
        commits: 0,
        authors: new Set(),
      });
    }
    const day = timelineMap.get(date);
    day.commits++;
    day.authors.add(commit.commit.author.name);
  });

  return Array.from(timelineMap.values())
    .map(day => ({
      date: day.date,
      commits: day.commits,
      authors: day.authors.size,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
};

// Analyze day of week activity
const analyzeDayActivity = (commits) => {
  const days = {
    Sunday: 0,
    Monday: 0,
    Tuesday: 0,
    Wednesday: 0,
    Thursday: 0,
    Friday: 0,
    Saturday: 0,
  };

  const dayNames = Object.keys(days);
  
  commits.forEach(commit => {
    const date = parseISO(commit.commit.author.date);
    const dayName = dayNames[date.getDay()];
    days[dayName]++;
  });

  return Object.entries(days).map(([day, count]) => ({
    day,
    count,
  }));
};

// Analyze hour of day activity
const analyzeHourActivity = (commits) => {
  const hours = Array(24).fill(0);

  commits.forEach(commit => {
    const date = parseISO(commit.commit.author.date);
    const hour = date.getHours();
    hours[hour]++;
  });

  return hours.map((count, hour) => ({
    hour,
    count,
  }));
};

// Analyze repository growth
const analyzeGrowth = (commits, repoInfo) => {
  if (commits.length === 0) return null;

  const firstCommit = commits[commits.length - 1];
  const lastCommit = commits[0];
  
  const startDate = parseISO(firstCommit.commit.author.date);
  const endDate = parseISO(lastCommit.commit.author.date);
  const daysActive = differenceInDays(endDate, startDate) || 1;

  const avgCommitsPerDay = (commits.length / daysActive).toFixed(2);

  // Group commits by month for growth chart
  const monthlyCommits = new Map();
  
  commits.forEach(commit => {
    const month = format(parseISO(commit.commit.author.date), 'yyyy-MM');
    monthlyCommits.set(month, (monthlyCommits.get(month) || 0) + 1);
  });

  const growthData = Array.from(monthlyCommits.entries())
    .map(([month, commits]) => ({
      month,
      commits,
    }))
    .sort((a, b) => a.month.localeCompare(b.month));

  return {
    firstCommitDate: format(startDate, 'MMM dd, yyyy'),
    lastCommitDate: format(endDate, 'MMM dd, yyyy'),
    daysActive,
    avgCommitsPerDay,
    growthData,
  };
};

// Analyze most changed files
const analyzeHotFiles = (commits) => {
  const fileChanges = new Map();

  commits.slice(0, 100).forEach(commit => {
    // Note: We'd need to fetch individual commits for file details
    // For now, we'll estimate based on commit messages
    const message = commit.commit.message.toLowerCase();
    
    // Extract potential file names from commit messages
    const filePatterns = message.match(/[\w-]+\.(js|ts|jsx|tsx|py|java|go|rb|php|css|html)/gi);
    if (filePatterns) {
      filePatterns.forEach(file => {
        fileChanges.set(file, (fileChanges.get(file) || 0) + 1);
      });
    }
  });

  return Array.from(fileChanges.entries())
    .map(([file, changes]) => ({
      file,
      changes,
    }))
    .sort((a, b) => b.changes - a.changes)
    .slice(0, 10);
};
