import fs from 'node:fs/promises';
import path from 'node:path';

const OWNER = process.env.GH_OWNER || 'ahmed-essam-88';
const REPO = process.env.GH_REPO || 'suqna';
const TOKEN = process.env.GH_TOKEN_STORE || process.env.GH_DATA_TOKEN || '';
const BRANCH = process.env.GH_BRANCH || 'main';

const localPath = (file) => path.join(process.cwd(), 'data', file);

async function ghGet(file) {
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/data/${file}?ref=${BRANCH}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${TOKEN}`, Accept: 'application/vnd.github+json' },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`github read ${file}: ${res.status}`);
  const json = await res.json();
  return { content: Buffer.from(json.content, 'base64').toString('utf8'), sha: json.sha };
}

export async function readJSON(file) {
  if (TOKEN) {
    try {
      const { content } = await ghGet(file);
      return JSON.parse(content);
    } catch (err) {
      console.warn('[store] falling back to bundled data:', err.message);
    }
  }
  return JSON.parse(await fs.readFile(localPath(file), 'utf8'));
}

export async function writeJSON(file, data, message) {
  const content = JSON.stringify(data, null, 2);
  if (!TOKEN) {
    await fs.writeFile(localPath(file), content);
    return;
  }
  let sha;
  try {
    sha = (await ghGet(file)).sha;
  } catch {}
  const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/contents/data/${file}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: message || `update ${file}`,
      content: Buffer.from(content).toString('base64'),
      branch: BRANCH,
      ...(sha ? { sha } : {}),
    }),
  });
  if (!res.ok) throw new Error(`github write ${file}: ${res.status} ${(await res.text()).slice(0, 160)}`);
}

export const getProducts = () => readJSON('products.json');
export const getOrders = () => readJSON('orders.json');
export const saveProducts = (list, msg) => writeJSON('products.json', list, msg);
export const saveOrders = (list, msg) => writeJSON('orders.json', list, msg);

export async function findProduct(slug) {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) || null;
}
