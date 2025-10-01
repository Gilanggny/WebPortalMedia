import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo dan Deskripsi */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <span className="text-amber-900 font-bold text-xl">S</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Portal Sejarah Indonesia</h3>
                <p className="text-gray-400 text-sm">Mengungkap Masa Lalu, Membangun Masa Depan</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Portal media online yang didedikasikan untuk melestarikan dan menyebarluaskan 
              pengetahuan sejarah Indonesia. Kami berkomitmen untuk menyajikan berita dan artikel 
              sejarah yang akurat, mendalam, dan mudah dipahami.
            </p>
          </div>

          {/* Kategori */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kategori</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/kategori/sejarah-nasional" className="text-gray-400 hover:text-white transition-colors">
                  Sejarah Nasional
                </Link>
              </li>
              <li>
                <Link href="/kategori/sejarah-daerah" className="text-gray-400 hover:text-white transition-colors">
                  Sejarah Daerah
                </Link>
              </li>
              <li>
                <Link href="/kategori/tokoh-sejarah" className="text-gray-400 hover:text-white transition-colors">
                  Tokoh Sejarah
                </Link>
              </li>
              <li>
                <Link href="/kategori/artefak" className="text-gray-400 hover:text-white transition-colors">
                  Artefak & Peninggalan
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">
                <span className="font-medium text-white">Email:</span> info@portalsejarah.id
              </li>
              <li className="text-gray-400">
                <span className="font-medium text-white">Telepon:</span> +62 21 1234 5678
              </li>
              <li className="text-gray-400">
                <span className="font-medium text-white">Alamat:</span> Jakarta, Indonesia
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Portal Sejarah Indonesia. Semua hak dilindungi.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/tentang" className="text-gray-400 hover:text-white text-sm">
                Tentang Kami
              </Link>
              <Link href="/kebijakan" className="text-gray-400 hover:text-white text-sm">
                Kebijakan Privasi
              </Link>
              <Link href="/syarat" className="text-gray-400 hover:text-white text-sm">
                Syarat & Ketentuan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
