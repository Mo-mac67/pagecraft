import { Octokit } from '@octokit/rest';
import type { Site } from '@/types/site';
import { generateSite } from '@/render/generateSite';

export interface PublishResult { url: string; repoUrl: string }
export type Progress = (msg: string) => void;

export async function getUser(token: string) {
  const octokit = new Octokit({ auth: token });
  const { data } = await octokit.rest.users.getAuthenticated();
  return { login: data.login, octokit };
}

async function ensureRepo(octokit: Octokit, owner: string, repo: string, log: Progress) {
  try {
    const { data } = await octokit.rest.repos.get({ owner, repo });
    return data.default_branch || 'main';
  } catch {
    log('Creating repository…');
    const { data } = await octokit.rest.repos.createForAuthenticatedUser({
      name: repo, auto_init: true, private: false,
      description: 'Website built with Pagecraft',
    });
    // give GitHub a moment to create the initial commit
    await sleep(1500);
    return data.default_branch || 'main';
  }
}

export async function publishSite(
  token: string,
  repo: string,
  rawSite: Site,
  log: Progress = () => {},
): Promise<PublishResult> {
  const octokit = new Octokit({ auth: token });
  const { data: me } = await octokit.rest.users.getAuthenticated();
  const owner = me.login;

  const branch = await ensureRepo(octokit, owner, repo, log);

  // build the static site with the correct base path for project pages
  const site: Site = JSON.parse(JSON.stringify(rawSite));
  site.meta.basePath = site.meta.customDomain ? '/' : `/${repo}/`;
  log('Building static site…');
  const files = generateSite(site);

  // base commit/tree
  log('Reading repository…');
  const ref = await octokit.rest.git.getRef({ owner, repo, ref: `heads/${branch}` });
  const baseCommitSha = ref.data.object.sha;
  const baseCommit = await octokit.rest.git.getCommit({ owner, repo, commit_sha: baseCommitSha });

  // build tree entries (create blobs for binary files)
  log(`Uploading ${files.length} files…`);
  const tree: { path: string; mode: '100644'; type: 'blob'; sha?: string; content?: string }[] = [];
  for (const f of files) {
    if (f.base64 != null) {
      const blob = await octokit.rest.git.createBlob({ owner, repo, content: f.base64, encoding: 'base64' });
      tree.push({ path: f.path, mode: '100644', type: 'blob', sha: blob.data.sha });
    } else {
      tree.push({ path: f.path, mode: '100644', type: 'blob', content: f.text ?? '' });
    }
  }

  log('Committing…');
  const newTree = await octokit.rest.git.createTree({ owner, repo, base_tree: baseCommit.data.tree.sha, tree });
  const commit = await octokit.rest.git.createCommit({
    owner, repo, message: `Publish site (${new Date().toISOString()})`,
    tree: newTree.data.sha, parents: [baseCommitSha],
  });
  await octokit.rest.git.updateRef({ owner, repo, ref: `heads/${branch}`, sha: commit.data.sha });

  // enable GitHub Pages (ignore if already enabled)
  log('Enabling GitHub Pages…');
  try {
    await octokit.request('POST /repos/{owner}/{repo}/pages', {
      owner, repo, source: { branch, path: '/' },
    });
  } catch (e: any) {
    if (e?.status !== 409 && e?.status !== 422) {
      // 409/422 = already enabled; anything else, try to continue
      console.warn('Pages enable warning:', e?.status);
    }
  }

  let url = site.meta.customDomain ? `https://${site.meta.customDomain}/` : `https://${owner}.github.io/${repo}/`;
  try {
    await sleep(1200);
    const pages = await octokit.request('GET /repos/{owner}/{repo}/pages', { owner, repo });
    if (pages.data?.html_url) url = pages.data.html_url;
  } catch { /* not ready yet — fall back to computed URL */ }

  return { url, repoUrl: `https://github.com/${owner}/${repo}` };
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
