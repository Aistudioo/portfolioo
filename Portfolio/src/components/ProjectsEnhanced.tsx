import { ArrowRight, ExternalLink, Sparkles, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from './ui/badge';

export function ProjectsEnhanced() {
  const projects = [
    {
      title: 'Fluxio — Ad Studio',
      subtitle: 'Product Designer & Digital Marketing Strategist',
      year: '2025',
      description: 'AI-powered product photography & video ad generator yang membantu brand membuat konsep iklan otomatis dari deskripsi produk.',
      features: [
        'Upload produk → sistem AI membuat konsep iklan video otomatis',
        'Input deskripsi, target audiens, dan call to action',
        'Pilihan gaya narasi, gaya suara, serta format video',
        'Output berupa storyboard, narasi, dan voice-over otomatis',
      ],
      impact: [
        'Meningkatkan efisiensi tim kreatif hingga 4× lebih cepat',
        'Digunakan sebagai bagian dari AI Studio Suite',
      ],
      tags: ['Gemini AI', 'Tailwind CSS', 'Node.js', 'Google GenAI SDK'],
      link: 'https://keundangan.web.id',
      featured: true,
    },
    {
      title: 'Keundangan.web.id',
      subtitle: 'Undangan Digital Premium',
      year: '2024',
      description: 'Platform undangan digital premium dengan desain modern terinspirasi dari Spotify dan Netflix.',
      features: [
        'Template bergaya modern & cinematic',
        'RSVP realtime dan manajemen tamu otomatis',
        'Galeri foto/video, music background, countdown',
        'Sistem pemesanan dengan pembayaran digital',
      ],
      impact: [
        'Pengalaman undangan digital yang elegan dan berkelas',
        'Membantu pelanggan menghemat waktu & biaya',
        'Respons positif dari pengguna',
      ],
      tags: ['WordPress', 'Elementor', 'Meta Ads'],
      link: 'https://keundangan.web.id',
      featured: false,
    },
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Portfolio</p>
          <h2 className="text-3xl md:text-5xl mb-6 text-neutral-100">Featured Projects</h2>
          <p className="text-neutral-400 max-w-2xl">Koleksi project yang menggabungkan kreativitas, strategi, dan teknologi untuk menghasilkan dampak nyata.</p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto mt-12">
          {projects.map((project, index) => (
            <ProjectBentoCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectBentoCard({ project, index }: { project: any; index: number }) {
  // First project (Fluxio) spans 2 columns and is featured
  const isLarge = index === 0;
  const gridClass = isLarge 
    ? 'md:col-span-2 md:row-span-2' 
    : 'md:col-span-1';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`${gridClass} group`}
    >
      <div className={`${isLarge ? 'bento-item-featured' : 'bento-item'} bento-hover-glow h-full flex flex-col relative overflow-hidden`}>
        {/* Background gradient blob */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-orange-500/10 to-amber-500/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
        
        {/* Content */}
        <div className="relative z-10 flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                {project.featured && (
                  <div className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-amber-500/20 to-orange-600/20 border border-orange-500/30 rounded-full">
                    <Sparkles className="w-3 h-3 text-orange-500" />
                    <span className="text-xs text-orange-500">Featured</span>
                  </div>
                )}
                <Badge variant="secondary" className="bg-neutral-800/50 text-neutral-400 border-neutral-700/50">
                  {project.year}
                </Badge>
              </div>
              <h3 className={`${isLarge ? 'text-3xl' : 'text-xl'} text-neutral-100 group-hover:text-orange-500 transition-colors duration-300`}>
                {project.title}
              </h3>
              <p className={`${isLarge ? 'text-base' : 'text-sm'} text-orange-500/80 mt-1`}>
                {project.subtitle}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className={`${isLarge ? 'text-base' : 'text-sm'} text-neutral-300 leading-relaxed mb-4`}>
            {project.description}
          </p>

          {/* Features - only show on large cards */}
          {isLarge && project.features && (
            <div className="mb-4">
              <p className="text-sm text-neutral-100 mb-2 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-orange-500" />
                Fitur Utama:
              </p>
              <ul className="space-y-2 text-neutral-400 text-sm">
                {project.features.slice(0, 3).map((feature: string, idx: number) => (
                  <li key={idx} className="flex gap-2 items-start">
                    <span className="text-orange-500 mt-1 flex-shrink-0">→</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Impact */}
          {project.impact && (
            <div className="glass-card-subtle p-4 mb-4">
              <p className="text-sm text-neutral-100 mb-2">Impact:</p>
              <ul className="space-y-1.5 text-neutral-400 text-xs">
                {project.impact.map((item: string, idx: number) => (
                  <li key={idx} className="flex gap-2 items-start">
                    <span className="text-orange-500 flex-shrink-0">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-auto mb-4">
            {project.tags.map((tag: string, idx: number) => (
              <Badge
                key={idx}
                variant="outline"
                className="bg-gradient-to-r from-amber-500/10 to-orange-600/10 text-orange-400 border-orange-500/20 text-xs backdrop-blur-sm"
              >
                {tag}
              </Badge>
            ))}
          </div>

          {/* Link */}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-orange-500 hover:gap-3 transition-all text-sm group/link mt-auto"
            >
              <span>View project</span>
              <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
