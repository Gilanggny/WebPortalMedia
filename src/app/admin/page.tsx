'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PlusIcon, PencilIcon, TrashIcon, EyeIcon } from '@heroicons/react/24/outline';
import { ArticleRecord } from '@/lib/articles';
import { useEffect } from 'react';
import { formatDateAdmin } from '@/lib/utils';

interface AdminArticleRow {
  id: number;
  title: string;
  author: string;
  category: string;
  publishedAt: string;
  status?: 'published' | 'draft' | 'archived';
  views?: number;
}

const categories = [
  "Sejarah Nasional",
  "Sejarah Daerah", 
  "Tokoh Sejarah",
  "Artefak"
];

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showNewArticleForm, setShowNewArticleForm] = useState(false);
  const [rows, setRows] = useState<AdminArticleRow[]>([]);
  const [newArticle, setNewArticle] = useState({
    title: '',
    content: '',
    author: '',
    category: '',
    tags: '',
    featured: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: newArticle.title,
      excerpt: newArticle.content.slice(0, 180),
      content: newArticle.content,
      author: newArticle.author,
      category: newArticle.category,
      tags: newArticle.tags,
      featured: newArticle.featured,
      publishedAt: new Date().toISOString().split('T')[0],
    };
    const res = await fetch('/api/articles', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (res.ok) {
      await loadRows();
      setShowNewArticleForm(false);
      setNewArticle({ title: '', content: '', author: '', category: '', tags: '', featured: false });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'archived':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const loadRows = async () => {
    const res = await fetch('/api/articles');
    const json = await res.json();
    const data = (json.data || []) as ArticleRecord[];
    const mapped: AdminArticleRow[] = data.map(it => ({
      id: it.id,
      title: it.title,
      author: it.author,
      category: it.category,
      publishedAt: it.publishedAt,
      status: it.status || (it.featured ? 'published' : 'draft'),
      views: it.views ?? 0,
    }));
    setRows(mapped);
  };

  useEffect(() => {
    loadRows();
  }, []);

  const totalArticles = rows.length;
  const totalPublished = rows.filter(r => r.status === 'published').length;
  const totalDraft = rows.filter(r => r.status === 'draft').length;
  const totalViews = rows.reduce((sum, r) => sum + (r.views || 0), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Panel Admin</h1>
          <p className="text-gray-600 mt-2">Kelola artikel dan konten portal sejarah</p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'dashboard', name: 'Dashboard' },
              { id: 'articles', name: 'Artikel' },
              { id: 'categories', name: 'Kategori', href: '/admin/kategori' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => tab.href ? router.push(tab.href) : setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-amber-500 text-amber-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <span className="text-blue-600 font-bold">📰</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Artikel</p>
                  <p className="text-2xl font-bold text-gray-900">{totalArticles}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <span className="text-green-600 font-bold">✅</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Dipublikasi</p>
                  <p className="text-2xl font-bold text-gray-900">{totalPublished}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <span className="text-yellow-600 font-bold">📝</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Draft</p>
                  <p className="text-2xl font-bold text-gray-900">{totalDraft}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <span className="text-purple-600 font-bold">👁️</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Views</p>
                  <p className="text-2xl font-bold text-gray-900">{totalViews.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Articles Tab */}
        {activeTab === 'articles' && (
          <div>
            {/* Action Bar */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Kelola Artikel</h2>
              <div className="flex space-x-3">
                <button
                  onClick={() => router.push('/admin/buat-artikel')}
                  className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors flex items-center"
                >
                  <PlusIcon className="h-5 w-5 mr-2" />
                  Buat Artikel Baru
                </button>
                <button
                  onClick={() => setShowNewArticleForm(true)}
                  className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center"
                >
                  <PlusIcon className="h-5 w-5 mr-2" />
                  Quick Add
                </button>
              </div>
            </div>

            {/* Articles Table */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Judul
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Kategori
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Views
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tanggal
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {rows.map((article) => (
                    <tr key={article.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 max-w-xs truncate">
                          {article.title}
                        </div>
                        <div className="text-sm text-gray-500">{article.author}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {article.category}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(article.status || 'draft')}`}>
                          {article.status || 'draft'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {(article.views || 0).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDateAdmin(article.publishedAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          {article.status === 'draft' ? (
                            <button
                              onClick={async () => {
                                const res = await fetch(`/api/articles/${article.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'published' }) });
                                if (res.ok) await loadRows();
                              }}
                              className="text-green-600 hover:text-green-800"
                              title="Publish"
                            >
                              Publish
                            </button>
                          ) : (
                            <button
                              onClick={async () => {
                                const res = await fetch(`/api/articles/${article.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'draft' }) });
                                if (res.ok) await loadRows();
                              }}
                              className="text-yellow-700 hover:text-yellow-900"
                              title="Unpublish"
                            >
                              Unpublish
                            </button>
                          )}
                          <button 
                            onClick={() => router.push(`/artikel/${article.id}`)}
                            className="text-blue-600 hover:text-blue-900"
                            title="Lihat Artikel"
                          >
                            <EyeIcon className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => router.push(`/admin/edit-artikel/${article.id}`)}
                            className="text-amber-600 hover:text-amber-900"
                            title="Edit Artikel"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={async () => {
                              if (confirm('Apakah Anda yakin ingin menghapus artikel ini?')) {
                                const res = await fetch(`/api/articles/${article.id}`, { method: 'DELETE' });
                                if (res.ok) {
                                  await loadRows();
                                }
                              }
                            }}
                            className="text-red-600 hover:text-red-900"
                            title="Hapus Artikel"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* New Article Modal */}
        {showNewArticleForm && (
          <div className="fixed inset-0 bg-black/70 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border border-zinc-700 w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-zinc-900">
              <div className="mt-3">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-zinc-100">Artikel Baru</h3>
                  <button
                    onClick={() => setShowNewArticleForm(false)}
                    className="text-zinc-400 hover:text-zinc-200"
                  >
                    ✕
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-1">
                      Judul Artikel
                    </label>
                    <input
                      type="text"
                      value={newArticle.title}
                      onChange={(e) => setNewArticle({...newArticle, title: e.target.value})}
                      className="w-full px-3 py-2 border border-zinc-600 rounded-md bg-zinc-800 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="Masukkan judul artikel..."
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-1">
                      Penulis
                    </label>
                    <input
                      type="text"
                      value={newArticle.author}
                      onChange={(e) => setNewArticle({...newArticle, author: e.target.value})}
                      className="w-full px-3 py-2 border border-zinc-600 rounded-md bg-zinc-800 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="Nama penulis..."
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-1">
                      Kategori
                    </label>
                    <select
                      value={newArticle.category}
                      onChange={(e) => setNewArticle({...newArticle, category: e.target.value})}
                      className="w-full px-3 py-2 border border-zinc-600 rounded-md bg-zinc-800 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    >
                      <option value="" className="bg-zinc-800 text-zinc-100">Pilih kategori...</option>
                      {categories.map((category) => (
                        <option key={category} value={category} className="bg-zinc-800 text-zinc-100">{category}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-1">
                      Konten Artikel
                    </label>
                    <textarea
                      value={newArticle.content}
                      onChange={(e) => setNewArticle({...newArticle, content: e.target.value})}
                      rows={8}
                      className="w-full px-3 py-2 border border-zinc-600 rounded-md bg-zinc-800 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="Tulis konten artikel di sini..."
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-1">
                      Tags (pisahkan dengan koma)
                    </label>
                    <input
                      type="text"
                      value={newArticle.tags}
                      onChange={(e) => setNewArticle({...newArticle, tags: e.target.value})}
                      className="w-full px-3 py-2 border border-zinc-600 rounded-md bg-zinc-800 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="sejarah, kemerdekaan, indonesia"
                    />
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={newArticle.featured}
                      onChange={(e) => setNewArticle({...newArticle, featured: e.target.checked})}
                      className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-zinc-600 rounded bg-zinc-900"
                    />
                    <label htmlFor="featured" className="ml-2 block text-sm text-zinc-200">
                      Jadikan artikel utama
                    </label>
                  </div>
                  
                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowNewArticleForm(false)}
                      className="px-4 py-2 border border-zinc-700 rounded-md text-zinc-200 hover:bg-zinc-800"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700"
                    >
                      Simpan Artikel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
