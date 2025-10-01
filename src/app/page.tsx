import Link from 'next/link';
import Image from 'next/image';
import { CalendarIcon, UserIcon } from '@heroicons/react/24/outline';
import { readAllArticles } from '@/lib/articles';
import { formatDate, formatDateShort } from '@/lib/utils';

export default async function Home() {
  const articles = await readAllArticles();
  const published = articles.filter(a => a.status === 'published');
  const featuredArticle = published.find(article => article.featured);
  const regularArticles = published.filter(article => !article.featured);
  const categoriesMap = new Map<string, number>();
  for (const a of published) {
    if (a.category) {
      categoriesMap.set(a.category, (categoriesMap.get(a.category) || 0) + 1);
    }
  }
  const categories = Array.from(categoriesMap.entries()).map(([name, count]) => ({
    name,
    count,
    color:
      name === 'Sejarah Nasional' ? 'bg-red-100 text-red-800' :
      name === 'Sejarah Daerah' ? 'bg-blue-100 text-blue-800' :
      name === 'Tokoh Sejarah' ? 'bg-green-100 text-green-800' :
      'bg-purple-100 text-purple-800',
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-900 to-amber-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Portal Sejarah Indonesia
            </h1>
            <p className="text-xl md:text-2xl text-amber-200 mb-8 max-w-3xl mx-auto">
              Mengungkap Masa Lalu, Membangun Masa Depan
            </p>
            <p className="text-lg text-amber-100 max-w-2xl mx-auto">
              Jelajahi kekayaan sejarah Indonesia melalui artikel dan berita yang mendalam, 
              akurat, dan mudah dipahami.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Featured Article */}
            {featuredArticle && (
              <section className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Artikel Utama</h2>
                <article className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="aspect-w-16 aspect-h-9">
                    <Image
                      src={featuredArticle.imageUrl || '/api/placeholder/600/400'}
                      alt={featuredArticle.title}
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                        {featuredArticle.category}
                      </span>
                      <span className="text-gray-500 text-sm">Featured</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      <Link href={`/artikel/${featuredArticle.id}`} className="hover:text-amber-600 transition-colors">
                        {featuredArticle.title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {featuredArticle.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <UserIcon className="h-4 w-4 mr-1" />
                          {featuredArticle.author}
                        </div>
                        <div className="flex items-center">
                          <CalendarIcon className="h-4 w-4 mr-1" />
                          {formatDate(featuredArticle.publishedAt)}
                        </div>
                      </div>
                      <Link
                        href={`/artikel/${featuredArticle.id}`}
                        className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors"
                      >
                        Baca Selengkapnya
                      </Link>
                    </div>
                  </div>
                </article>
              </section>
            )}

            {/* Recent Articles */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Artikel Terbaru</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {regularArticles.map((article) => (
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
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          article.category === 'Sejarah Nasional' ? 'bg-red-100 text-red-800' :
                          article.category === 'Sejarah Daerah' ? 'bg-blue-100 text-blue-800' :
                          article.category === 'Tokoh Sejarah' ? 'bg-green-100 text-green-800' :
                          'bg-purple-100 text-purple-800'
                        }`}>
                          {article.category}
                        </span>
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
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Categories */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Kategori</h3>
              <div className="space-y-3">
                {categories.map((category) => (
                  <Link
                    key={category.name}
                    href={`/kategori/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-medium text-gray-700">{category.name}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${category.color}`}>
                      {category.count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* About */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Tentang Portal</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Portal Sejarah Indonesia adalah platform media online yang didedikasikan 
                untuk melestarikan dan menyebarluaskan pengetahuan sejarah Indonesia.
              </p>
              <Link
                href="/tentang"
                className="text-amber-600 hover:text-amber-700 font-medium text-sm"
              >
                Pelajari lebih lanjut →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}