import { motion } from 'motion/react';

export function Resume() {
  const experiences = [
    {
      title: 'HECYS ID (Toko Shopee)',
      role: 'Leader Tim',
      period: 'Mar 2023 – Mei 2025',
      responsibilities: [
        'Memimpin dan mengelola tim operasional harian toko online',
        'Bertanggung jawab atas rekrutmen, absensi, dan penggajian karyawan',
        'Mengelola dan mengoptimalkan Shopee Ads untuk meningkatkan penjualan',
        'Memastikan ketersediaan stok produk dan kelancaran distribusi produk',
        'Berkoordinasi dengan admin untuk menjaga performa toko',
        'Melakukan analisis performa kampanye untuk efisiensi biaya iklan',
      ],
    },
    {
      title: 'Wahyu Redjo Online',
      role: 'Digital Marketing',
      period: 'Jul 2022 – Mar 2023',
      responsibilities: [
        
        'Handle tim produksi dan bekerja sama dengan tim sales online untuk merencanakan dan mengarahkan konten.',
        'Menangani event promosi online, mulai dari perancangan konsep, pembuatan materi visual, hingga pelaksanaan dan eksekusi, serta berkolaborasi dengan brand lain untuk memperluas jangkauan dan dampak promosi.',
        'Handling customer feedback dan pelayanan, jika ada peran dalam quality control layanan.',
        'Merancang dan mengeksekusi strategi Marketplace Ads serta social media campaign demi meningkatkan konversi penjualan perusahaan.',
        'Mengelola website dan media sosial perusahaan untuk meningkatkan visibilitas brand',
        'Bertanggung jawab atas distribusi dan pengaturan stok souvenir untuk event offline di setiap toko dan kebutuhan toko online, memastikan perhitungan, pencatatan, serta alokasi barang berjalan efisien pada tiap event dan kanal penjualan.',
        'Melakukan riset konten dan analisis kompetitor untuk pengembangan strategi digital',
        'Menyusun laporan performa serta KPI tim produksi sebagai dasar evaluasi mingguan, lalu memberikan arahan untuk peningkatan kinerja ke depannya.',
      ],
    },
    {
      title: 'Mitra Sinergi Sukses',
      role: 'SPV Marketing',
      period: 'Nov 2020 – Jan 2023',
      responsibilities: [
        'Membuat dan mengelola website dan media sosial perusahaan untuk memperkuat identitas dan visibilitas brand',
        'Mengkoordinasi tim marketing untuk memastikan setiap tugas berjalan efektif, efisien, dan sesuai target perusahaan.',
        'Menyusun serta menjalankan Facebook Ads, Google Ads, dan kampanye konten digital guna meningkatkan jangkauan dan engagement',
        'Membuat materi promosi dan desain visual untuk mendukung berbagai aktivitas pemasaran online',
        'Mendukung tim HR dan marketing dalam proses rekrutmen digital serta publikasi lowongan kerja di luar negeri untuk memperluas tim dan jaringan perusahaan.',
        'Melakukan perawatan sistem serta troubleshooting IT demi menjaga kelancaran operasional perusahaan sehari-hari.',
        'Menganalisis performa konten dan interaksi audiens sebagai dasar pengembangan strategi digital berikutnya',
      ],
    },
  ];

  return (
    <section id="resume" className="py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Pengalaman Kerja</p>
          <h2 className="text-3xl md:text-5xl mb-6 text-neutral-100">Professional Experience</h2>
          <p className="text-neutral-400 max-w-2xl">Pengalaman 4+ tahun dalam mengelola kampanye digital, marketplace strategy, dan team leadership.</p>
        </motion.div>

        <div className="mt-12 relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-neutral-800"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 md:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-8 top-1 w-4 h-4 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full -translate-x-[7px] ring-4 ring-neutral-950"></div>

                <div className="bento-item bento-hover-glow group relative overflow-hidden">
                  {/* Background gradient */}
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-amber-500/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                  
                  <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl text-neutral-100">{exp.title}</h3>
                      <p className="text-orange-500 mt-1">{exp.role}</p>
                    </div>
                    <span className="text-sm text-neutral-500 mt-2 md:mt-0">{exp.period}</span>
                  </div>
                  <ul className="space-y-2 text-neutral-300">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="text-orange-500 mt-1.5 flex-shrink-0">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
