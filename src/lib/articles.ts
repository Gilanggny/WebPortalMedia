import { promises as fs } from 'fs';
import path from 'path';

export interface ArticleRecord {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  featured: boolean;
  status: 'draft' | 'published';
  imageUrl?: string;
  publishedAt: string; // ISO date
  views?: number;
}

const dataDir = path.join(process.cwd(), 'data');
const dataFile = path.join(dataDir, 'articles.json');

async function ensureDataFile(): Promise<void> {
  try {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.access(dataFile);
  } catch {
    const seed: ArticleRecord[] = [];
    await fs.writeFile(dataFile, JSON.stringify(seed, null, 2), 'utf-8');
  }
}

export async function readAllArticles(): Promise<ArticleRecord[]> {
  await ensureDataFile();
  const raw = await fs.readFile(dataFile, 'utf-8');
  const list = JSON.parse(raw) as ArticleRecord[];
  return list.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export async function readArticleById(id: number): Promise<ArticleRecord | undefined> {
  const list = await readAllArticles();
  return list.find(a => a.id === id);
}

export async function createArticle(input: Omit<ArticleRecord, 'id' | 'views'>): Promise<ArticleRecord> {
  const list = await readAllArticles();
  const nextId = list.length ? Math.max(...list.map(a => a.id)) + 1 : 1;
  const record: ArticleRecord = { id: nextId, views: 0, ...input };
  list.push(record);
  await fs.writeFile(dataFile, JSON.stringify(list, null, 2), 'utf-8');
  return record;
}

export async function updateArticle(id: number, patch: Partial<ArticleRecord>): Promise<ArticleRecord | undefined> {
  const list = await readAllArticles();
  const idx = list.findIndex(a => a.id === id);
  if (idx === -1) return undefined;
  const updated: ArticleRecord = { ...list[idx], ...patch, id };
  list[idx] = updated;
  await fs.writeFile(dataFile, JSON.stringify(list, null, 2), 'utf-8');
  return updated;
}

export async function deleteArticle(id: number): Promise<boolean> {
  const list = await readAllArticles();
  const filtered = list.filter(a => a.id !== id);
  const changed = filtered.length !== list.length;
  if (changed) {
    await fs.writeFile(dataFile, JSON.stringify(filtered, null, 2), 'utf-8');
  }
  return changed;
}


