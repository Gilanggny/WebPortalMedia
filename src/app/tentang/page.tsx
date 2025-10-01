import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeftIcon, UsersIcon, BookOpenIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

export default function TentangPage() {
  const team = [
    {
      name: "Dr. Ahmad Sejarawan",
      role: "Editor in Chief",
      description: "Ahli sejarah Indonesia dengan pengalaman 20 tahun dalam penelitian historiografi.",
      image: "/api/placeholder/150/150"
    },
    {
      name: "Prof. Siti Historian",
      role: "Senior Editor",
      description: "Profesor sejarah yang fokus pada sejarah kerajaan-kerajaan Nusantara.",
      image: "/api/placeholder/150/150"
    },
    {
      name: "Dr. Maya Arkeolog",
      role: "Arkeolog Senior",
      description: "Spesialis arkeologi Indonesia dengan fokus pada peninggalan candi dan artefak.",
      image: "/api/placeholder/150/150"
    }
  ];

  const values = [
    {
      icon: <BookOpenIcon className="h-8 w-8 text-amber-600" />,
      title: "Akurasi Sejarah",
      description: "Kami berkomitmen menyajikan informasi sejarah yang akurat dan dapat dipertanggungjawabkan."
    },
    {
      icon: <UsersIcon className="h-8 w-8 text-amber-600" />,
      title: "Aksesibilitas",
      description: "Membuat sejarah Indonesia mudah dipahami dan diakses oleh semua kalangan."
    },
    {
      icon: <GlobeAltIcon className="h-8 w-8 text-amber-600" />,
      title: "Pelestarian Budaya",
      description: "Melestarikan dan mempromosikan kekayaan sejarah dan budaya Indonesia."
    }
  ];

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

        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Tentang Portal Sejarah Indonesia
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Portal media online yang didedikasikan untuk melestarikan dan menyebarluaskan 
            pengetahuan sejarah Indonesia dengan pendekatan yang modern dan mudah dipahami.
          </p>
        </div>

        {/* Mission Section */}
        <section className="mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Misi Kami</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Cerita Kami</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Portal Sejarah Indonesia lahir dari keprihatinan terhadap semakin berkurangnya 
                  minat generasi muda terhadap sejarah bangsa. Kami percaya bahwa memahami masa lalu 
                  adalah kunci untuk membangun masa depan yang lebih baik.
                </p>
                <p>
                  Didirikan pada tahun 2024, portal ini menghadirkan konten sejarah yang akurat, 
                  mendalam, namun tetap mudah dipahami. Kami bekerja sama dengan para ahli sejarah, 
                  arkeolog, dan peneliti terkemuka untuk memastikan kualitas konten yang kami sajikan.
                </p>
                <p>
                  Dengan teknologi modern dan pendekatan yang kreatif, kami berusaha membuat 
                  pembelajaran sejarah menjadi pengalaman yang menyenangkan dan menginspirasi.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg p-8">
              <div className="text-center">
                <div className="w-32 h-32 bg-amber-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">S</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Portal Sejarah Indonesia
                </h3>
                <p className="text-gray-700">
                  Mengungkap Masa Lalu, Membangun Masa Depan
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Tim Kami</h2>
            <p className="text-lg text-gray-600">
              Para ahli dan profesional yang berdedikasi untuk melestarikan sejarah Indonesia
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={96}
                  height={96}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-amber-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
            <p className="text-lg text-gray-600">
              Kami selalu terbuka untuk saran, kritik, dan kolaborasi
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-amber-600 text-2xl">📧</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-600">info@portalsejarah.id</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-amber-600 text-2xl">📱</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Telepon</h3>
              <p className="text-gray-600">+62 21 1234 5678</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-amber-600 text-2xl">📍</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Alamat</h3>
              <p className="text-gray-600">Jakarta, Indonesia</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
