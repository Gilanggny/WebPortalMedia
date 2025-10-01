'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeftIcon, PhotoIcon, TagIcon } from '@heroicons/react/24/outline';
import { formatDate } from '@/lib/utils';

const categories = [
  "Sejarah Nasional",
  "Sejarah Daerah", 
  "Tokoh Sejarah",
  "Artefak"
];

export default function BuatArtikelPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    author: '',
    category: '',
    tags: '',
    featured: false,
    imageUrl: '',
    publishedAt: new Date().toISOString().split('T')[0],
    status: 'draft' as 'draft' | 'published'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        title: formData.title,
        excerpt: formData.excerpt,
        content: formData.content,
        author: formData.author,
        category: formData.category,
        tags: formData.tags,
        featured: formData.featured,
        imageUrl: formData.imageUrl,
        publishedAt: formData.publishedAt,
        status: formData.status,
      };
      const res = await fetch('/api/articles', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('Failed to create');
      router.push('/admin?success=artikel-berhasil-dibuat');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <div className="min-h-screen bg-zinc-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center text-amber-400 hover:text-amber-300 mb-4 transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Kembali
          </button>
          <h1 className="text-3xl font-bold text-zinc-100">Buat Artikel Baru</h1>
          <p className="text-zinc-400 mt-2">Tulis artikel sejarah yang menarik dan informatif</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <div className="bg-zinc-800 rounded-lg shadow-md p-6 border border-zinc-700">
            <h2 className="text-xl font-semibold text-zinc-100 mb-6">Informasi Dasar</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Judul Artikel *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-zinc-600 rounded-md bg-zinc-900 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="Masukkan judul artikel yang menarik..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Penulis *
                </label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-zinc-600 rounded-md bg-zinc-900 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="Nama penulis..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Kategori *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-zinc-600 rounded-md bg-zinc-900 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                >
                  <option value="">Pilih kategori...</option>
                  {categories.map((category) => (
                    <option key={category} value={category} className="bg-zinc-900 text-zinc-100">{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Tanggal Publikasi
                </label>
                <input
                  type="date"
                  name="publishedAt"
                  value={formData.publishedAt}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-zinc-600 rounded-md bg-zinc-900 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  URL Gambar
                </label>
                <div className="flex">
                  <input
                    type="url"
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-zinc-600 rounded-l-md bg-zinc-900 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="https://example.com/image.jpg"
                  />
                  <button
                    type="button"
                    className="px-3 py-2 bg-zinc-700 border border-l-0 border-zinc-600 rounded-r-md hover:bg-zinc-600 text-zinc-100 transition-colors"
                  >
                    <PhotoIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="bg-zinc-800 rounded-lg shadow-md p-6 border border-zinc-700">
            <h2 className="text-xl font-semibold text-zinc-100 mb-6">Konten Artikel</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Ringkasan Artikel *
              </label>
              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-zinc-600 rounded-md bg-zinc-900 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Tulis ringkasan singkat artikel (akan ditampilkan di halaman utama)..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Konten Lengkap *
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                rows={12}
                className="w-full px-3 py-2 border border-zinc-600 rounded-md bg-zinc-900 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Tulis konten artikel lengkap di sini. Anda dapat menggunakan HTML untuk formatting..."
                required
              />
              <p className="text-sm text-zinc-400 mt-2">
                💡 Tip: Gunakan HTML tags seperti &lt;h2&gt;, &lt;p&gt;, &lt;strong&gt; untuk formatting
              </p>
            </div>
          </div>

          {/* Tags and Settings */}
          <div className="bg-zinc-800 rounded-lg shadow-md p-6 border border-zinc-700">
            <h2 className="text-xl font-semibold text-zinc-100 mb-6">Pengaturan</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Status Artikel
                </label>
                <div className="flex items-center gap-4">
                  <label className="inline-flex items-center gap-2 text-zinc-200">
                    <input
                      type="radio"
                      name="status"
                      value="draft"
                      checked={formData.status === 'draft'}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-zinc-600 bg-zinc-900"
                    />
                    Draft
                  </label>
                  <label className="inline-flex items-center gap-2 text-zinc-200">
                    <input
                      type="radio"
                      name="status"
                      value="published"
                      checked={formData.status === 'published'}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-zinc-600 bg-zinc-900"
                    />
                    Published
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Tags
                </label>
                <div className="flex">
                  <TagIcon className="h-5 w-5 text-zinc-400 mt-2 mr-2" />
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-zinc-600 rounded-md bg-zinc-900 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="sejarah, kemerdekaan, indonesia (pisahkan dengan koma)"
                  />
                </div>
                <p className="text-sm text-zinc-400 mt-1">
                  Pisahkan tags dengan koma untuk memudahkan pencarian
                </p>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="featured"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-zinc-600 rounded bg-zinc-900"
                />
                <label htmlFor="featured" className="ml-2 block text-sm text-zinc-200">
                  Jadikan artikel utama (featured)
                </label>
              </div>
            </div>
          </div>

          {/* Preview */}
          {formData.title && formData.excerpt && (
            <div className="bg-zinc-800 rounded-lg shadow-md p-6 border border-zinc-700">
              <h2 className="text-xl font-semibold text-zinc-100 mb-6">Preview</h2>
              <div className="border border-zinc-700 rounded-lg p-4 bg-zinc-900">
                <h3 className="text-lg font-bold text-zinc-100 mb-2">{formData.title}</h3>
                    <p className="text-zinc-400 text-sm mb-2">Oleh: {formData.author}</p>
                    <p className="text-zinc-400 text-sm mb-2">Kategori: {formData.category}</p>
                    <p className="text-zinc-400 text-sm mb-3">Tanggal: {formatDate(formData.publishedAt)}</p>
                <p className="text-zinc-300">{formData.excerpt}</p>
                {formData.tags && (
                  <div className="mt-3">
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.split(',').map((tag, index) => (
                        <span
                          key={index}
                          className="bg-zinc-700 text-zinc-100 px-2 py-1 rounded-full text-xs"
                        >
                          #{tag.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Submit Buttons */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3 border border-zinc-700 rounded-md text-zinc-200 hover:bg-zinc-800 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-amber-600 text-white rounded-md hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Menyimpan...
                </>
              ) : (
                'Simpan Artikel'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
