'use client';

import Link from 'next/link';
import { HomeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-amber-600">404</h1>
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">
            Halaman Tidak Ditemukan
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
            Maaf, halaman yang Anda cari tidak ditemukan. Mungkin artikel telah dipindahkan atau dihapus.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
          >
            <HomeIcon className="h-5 w-5 mr-2" />
            Kembali ke Beranda
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Kembali
          </button>
        </div>
        
        <div className="mt-12">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Mungkin Anda mencari:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
            <Link
              href="/kategori/sejarah-nasional"
              className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-left"
            >
              <h4 className="font-semibold text-gray-900">Sejarah Nasional</h4>
              <p className="text-sm text-gray-600">Artikel tentang sejarah nasional Indonesia</p>
            </Link>
            <Link
              href="/kategori/tokoh-sejarah"
              className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-left"
            >
              <h4 className="font-semibold text-gray-900">Tokoh Sejarah</h4>
              <p className="text-sm text-gray-600">Biografi tokoh-tokoh penting</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
