import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Tentang Saya</p>
            <h2 className="text-3xl md:text-5xl mb-6 text-neutral-100">About Me</h2>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-block"
            >
              <span className="glass-card-subtle text-orange-500 border-orange-500/30 px-4 py-2 rounded-full text-sm">
                Marketplace & Social Media
              </span>
            </motion.div>
          </motion.div>

          {/* Right: Content in Glass Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="bento-item bento-hover-glow group relative overflow-hidden">
              {/* Background gradient blob */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-amber-500/5 rounded-full blur-3xl" />
              
              <div className="relative z-10 space-y-4">
                <p className="text-neutral-300 text-lg leading-relaxed">
                  Hai, saya <span className="text-orange-500">Albasith Bahlefi Syahbahar</span>. Saya seorang Digital Marketing Specialist yang berfokus pada strategi konten, iklan marketplace, dan kampanye kreatif untuk mengembangkan brand.
                </p>
                
                <p className="text-neutral-300 text-lg leading-relaxed">
                  Berpengalaman di e-commerce dan media sosial, saya senang memadukan AI dan kreativitas untuk menciptakan strategi yang inovatif, relevan, dan efisien dalam meningkatkan performa bisnis.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
