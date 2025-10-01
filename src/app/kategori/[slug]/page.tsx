import Link from 'next/link';
import Image from 'next/image';
import { CalendarIcon, UserIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { readAllArticles } from '@/lib/articles';
import { formatDateShort } from '@/lib/utils';

const categoryInfo = {
  'sejarah-nasional': {
    name: 'Sejarah Nasional',
    description: 'Artikel dan berita tentang sejarah nasional Indonesia, dari masa kerajaan hingga kemerdekaan.',
    color: 'bg-red-100 text-red-800'
  },
  'sejarah-daerah': {
    name: 'Sejarah Daerah',
    description: 'Kisah sejarah dari berbagai daerah di Indonesia yang kaya akan budaya dan tradisi.',
    color: 'bg-blue-100 text-blue-800'
  },
  'tokoh-sejarah': {
    name: 'Tokoh Sejarah',
    description: 'Biografi dan kontribusi tokoh-tokoh penting dalam sejarah Indonesia.',
    color: 'bg-green-100 text-green-800'
  },
  'artefak': {
    name: 'Artefak',
    description: 'Peninggalan sejarah dan artefak yang menjadi bukti peradaban masa lalu.',
    color: 'bg-purple-100 text-purple-800'
  }
};

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  
  // Pengecekan keamanan untuk slug
  if (!slug || typeof slug !== 'string') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
          <p className="text-gray-600 mb-8">Kategori tidak ditemukan</p>
          <Link
            href="/"
            className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }
  
  const category = categoryInfo[slug as keyof typeof categoryInfo];
  
  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
          <p className="text-gray-600 mb-8">Kategori tidak ditemukan</p>
          <Link
            href="/"
            className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  const all = await readAllArticles();
  const categoryArticles = all.filter(article => article.category === category.name && article.status === 'published');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center text-amber-600 hover:text-amber-700 mb-6 transition-colors"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Kembali ke Beranda
        </Link>

        {/* Category Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <span className={`px-4 py-2 rounded-full text-sm font-medium ${category.color}`}>
              {category.name}
            </span>
            <span className="text-gray-500 text-sm">
              {categoryArticles.length} artikel
            </span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {category.name}
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            {category.description}
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryArticles.map((article) => (
                <article key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-w-16 aspect-h-9">
                    <Image
                      src={article.imageUrl || '/api/placeholder/600/400'}
                      alt={article.title}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover"
                    />
                  </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${category.color}`}>
                    {article.category}
                  </span>
                  {article.featured && (
                    <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs font-medium">
                      Featured
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                  <Link href={`/artikel/${article.id}`} className="hover:text-amber-600 transition-colors">
                    {article.title}
                  </Link>
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center">
                        <UserIcon className="h-4 w-4 mr-1" />
                        {article.author}
                      </div>
                      <div className="flex items-center">
                        <CalendarIcon className="h-4 w-4 mr-1" />
                        {formatDateShort(article.publishedAt)}
                      </div>
                    </div>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {categoryArticles.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Belum ada artikel
            </h3>
            <p className="text-gray-600 mb-6">
              Belum ada artikel dalam kategori {category.name}. Silakan kembali lagi nanti.
            </p>
            <Link
              href="/"
              className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors"
            >
              Lihat Artikel Lainnya
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
