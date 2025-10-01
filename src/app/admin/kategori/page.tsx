'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeftIcon, PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

// Data kategori contoh
const initialCategories = [
  { id: 1, name: 'Sejarah Nasional', description: 'Artikel tentang sejarah nasional Indonesia', articleCount: 15, color: 'bg-red-100 text-red-800' },
  { id: 2, name: 'Sejarah Daerah', description: 'Kisah sejarah dari berbagai daerah di Indonesia', articleCount: 4, color: 'bg-blue-100 text-blue-800' },
  { id: 3, name: 'Tokoh Sejarah', description: 'Biografi tokoh-tokoh penting dalam sejarah', articleCount: 3, color: 'bg-green-100 text-green-800' },
  { id: 4, name: 'Artefak', description: 'Peninggalan sejarah dan artefak bersejarah', articleCount: 2, color: 'bg-purple-100 text-purple-800' }
];

const colorOptions = [
  { name: 'Merah', value: 'bg-red-100 text-red-800' },
  { name: 'Biru', value: 'bg-blue-100 text-blue-800' },
  { name: 'Hijau', value: 'bg-green-100 text-green-800' },
  { name: 'Ungu', value: 'bg-purple-100 text-purple-800' },
  { name: 'Kuning', value: 'bg-yellow-100 text-yellow-800' },
  { name: 'Pink', value: 'bg-pink-100 text-pink-800' },
  { name: 'Indigo', value: 'bg-indigo-100 text-indigo-800' },
  { name: 'Gray', value: 'bg-gray-100 text-gray-800' }
];

export default function KategoriPage() {
  const router = useRouter();
  const [categories, setCategories] = useState(initialCategories);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: 'bg-red-100 text-red-800'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingCategory) {
      // Edit existing category
      setCategories(categories.map(cat => 
        cat.id === editingCategory 
          ? { ...cat, ...formData }
          : cat
      ));
      setEditingCategory(null);
    } else {
      // Add new category
      const newCategory = {
        id: Math.max(...categories.map(c => c.id)) + 1,
        ...formData,
        articleCount: 0
      };
      setCategories([...categories, newCategory]);
    }
    
    setFormData({ name: '', description: '', color: 'bg-red-100 text-red-800' });
    setShowAddForm(false);
  };

  const handleEdit = (category: typeof categories[0]) => {
    setFormData({
      name: category.name,
      description: category.description,
      color: category.color
    });
    setEditingCategory(category.id);
    setShowAddForm(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus kategori ini?')) {
      setCategories(categories.filter(cat => cat.id !== id));
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', description: '', color: 'bg-red-100 text-red-800' });
    setEditingCategory(null);
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center text-amber-600 hover:text-amber-700 mb-4 transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Kembali ke Admin
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Kelola Kategori</h1>
          <p className="text-gray-600 mt-2">Atur kategori artikel untuk mengorganisir konten</p>
        </div>

        {/* Action Bar */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Daftar Kategori</h2>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors flex items-center"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Tambah Kategori
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {categories.map((category) => (
            <div key={category.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${category.color}`}>
                    {category.name}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(category)}
                    className="text-amber-600 hover:text-amber-700"
                    title="Edit Kategori"
                  >
                    <PencilIcon className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(category.id)}
                    className="text-red-600 hover:text-red-700"
                    title="Hapus Kategori"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{category.description}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{category.articleCount} artikel</span>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                  ID: {category.id}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Add/Edit Form Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-2/3 lg:w-1/2 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    {editingCategory ? 'Edit Kategori' : 'Tambah Kategori Baru'}
                  </h3>
                  <button
                    onClick={handleCancel}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nama Kategori *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="Masukkan nama kategori..."
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Deskripsi
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="Deskripsi singkat tentang kategori..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Warna Kategori
                    </label>
                    <div className="grid grid-cols-4 gap-2 mt-2">
                      {colorOptions.map((color) => (
                        <button
                          key={color.value}
                          type="button"
                          onClick={() => setFormData({...formData, color: color.value})}
                          className={`p-3 rounded-lg border-2 ${
                            formData.color === color.value 
                              ? 'border-amber-500' 
                              : 'border-gray-200 hover:border-gray-300'
                          } ${color.value}`}
                        >
                          <span className="text-xs font-medium">{color.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700"
                    >
                      {editingCategory ? 'Update Kategori' : 'Tambah Kategori'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Statistics */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistik Kategori</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-900">{categories.length}</p>
              <p className="text-sm text-gray-500">Total Kategori</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-900">
                {categories.reduce((sum, cat) => sum + cat.articleCount, 0)}
              </p>
              <p className="text-sm text-gray-500">Total Artikel</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(categories.reduce((sum, cat) => sum + cat.articleCount, 0) / categories.length)}
              </p>
              <p className="text-sm text-gray-500">Rata-rata Artikel/Kategori</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
