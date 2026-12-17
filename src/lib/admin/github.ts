const API = 'https://api.github.com';

export function githubRepo() { return (process.env.GITHUB_REPO || '').trim(); }
export function githubBranch() { return (process.env.GITHUB_BRANCH || 'main').trim(); }
export function githubToken() { return (process.env.GITHUB_TOKEN || '').trim(); }
export function githubConfigured() { return Boolean(githubToken() && githubRepo()); }

export function missingGithubEnv() {
  const missing: string[] = [];
  if (!githubToken()) missing.push('GITHUB_TOKEN');
  if (!githubRepo()) missing.push('GITHUB_REPO');
  return missing;
}

/** Where the committed image is served from, once it is in the repository. */
export function githubRawUrl(filePath: string) {
  return `https://raw.githubusercontent.com/${githubRepo()}/${githubBranch()}/${filePath}`;
}

function headers() {
  if (!githubConfigured()) throw new Error(`Project storage is set to GitHub but ${missingGithubEnv().join(' and ')} ${missingGithubEnv().length > 1 ? 'are' : 'is'} missing. Add ${missingGithubEnv().join(' and ')} to the environment and try again.`);
  return { Authorization: `Bearer ${githubToken()}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json' };
}

async function readSha(filePath: string) {
  const response = await fetch(`${API}/repos/${githubRepo()}/contents/${filePath}?ref=${githubBranch()}`, { headers: headers(), cache: 'no-store' });
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`GitHub read failed for ${filePath}: ${response.status} ${await response.text()}`);
  const body = (await response.json()) as { sha?: string };
  return body.sha;
}

export async function githubReadText(filePath: string): Promise<string | undefined> {
  const response = await fetch(`https://raw.githubusercontent.com/${githubRepo()}/${githubBranch()}/${filePath}?t=${Date.now()}`, { headers: { Authorization: `Bearer ${githubToken()}` }, cache: 'no-store' });
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`GitHub read failed for ${filePath}: ${response.status}`);
  return response.text();
}

export async function githubWrite(filePath: string, bytes: Buffer | string, message: string) {
  const sha = await readSha(filePath);
  const content = (typeof bytes === 'string' ? Buffer.from(bytes, 'utf8') : bytes).toString('base64');
  const response = await fetch(`${API}/repos/${githubRepo()}/contents/${filePath}`, {
    method: 'PUT',
    headers: headers(),
    body: JSON.stringify({ message, content, branch: githubBranch(), ...(sha ? { sha } : {}) }),
  });
  if (!response.ok) throw new Error(`GitHub write failed for ${filePath}: ${response.status} ${await response.text()}`);
  return response.json() as Promise<{ commit?: { sha?: string } }>;
}
