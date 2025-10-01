import { NextResponse } from 'next/server';
import { readArticleById, updateArticle, deleteArticle } from '@/lib/articles';

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const articleId = Number(id);
  const article = await readArticleById(articleId);
  if (!article) return NextResponse.json({ error: 'Not Found' }, { status: 404 });
  return NextResponse.json({ data: article });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const articleId = Number(id);
  const body = await request.json();
  const updated = await updateArticle(articleId, {
    title: body.title,
    excerpt: body.excerpt,
    content: body.content,
    author: body.author,
    category: body.category,
    tags: (body.tags ?? '').toString().split(',').map((s: string) => s.trim()).filter(Boolean),
    featured: Boolean(body.featured),
    status: (body.status === 'published' ? 'published' : 'draft'),
    imageUrl: body.imageUrl,
    publishedAt: body.publishedAt,
  });
  if (!updated) return NextResponse.json({ error: 'Not Found' }, { status: 404 });
  return NextResponse.json({ data: updated });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const articleId = Number(id);
  const ok = await deleteArticle(articleId);
  if (!ok) return NextResponse.json({ error: 'Not Found' }, { status: 404 });
  return NextResponse.json({ success: true });
}


