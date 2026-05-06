const BASE_URL = 'https://api.github.com';

// Note: GitHub API has rate limits. For high-volume apps, an API key/token
// would be added here via Authorization header.
const headers = {
  Accept: 'application/vnd.github.v3+json',
};

export async function fetchUser(username) {
  const response = await fetch(`${BASE_URL}/users/${username}`, { headers });
  
  if (response.status === 404) {
    throw new Error('User not found');
  }
  
  if (!response.ok) {
    throw new Error('Failed to fetch user data');
  }
  
  return response.json();
}

export async function fetchRepos(username) {
  // Fetching up to 100 recent repos for analysis
  const response = await fetch(`${BASE_URL}/users/${username}/repos?per_page=100&sort=updated`, { headers });
  
  if (!response.ok) {
    throw new Error('Failed to fetch repositories');
  }
  
  return response.json();
}
