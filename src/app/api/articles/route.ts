import { NextResponse } from 'next/server';
import { readAllArticles, createArticle } from '@/lib/articles';

export async function GET() {
  const articles = await readAllArticles();
  return NextResponse.json({ data: articles });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const required = ['title','excerpt','content','author','category','publishedAt'];
    for (const key of required) {
      if (!body[key]) {
        return NextResponse.json({ error: `Missing field: ${key}` }, { status: 400 });
      }
    }

    const created = await createArticle({
      title: body.title,
      excerpt: body.excerpt,
      content: body.content,
      author: body.author,
      category: body.category,
      tags: (body.tags ?? '').toString().split(',').map((s: string) => s.trim()).filter(Boolean),
      featured: Boolean(body.featured),
      status: (body.status === 'published' ? 'published' : 'draft'),
      imageUrl: body.imageUrl || '',
      publishedAt: body.publishedAt,
    });
    return NextResponse.json({ data: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
}


