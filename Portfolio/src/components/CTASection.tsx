import { motion } from 'motion/react';
import { Sparkles, Mail, Phone } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-orange-600/5 to-neutral-950" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-6 md:px-8 relative z-10"
      >
        <div className="bento-item-featured bento-hover-glow group relative overflow-hidden">
          {/* Large background gradient blob */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-orange-500/20 to-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-gradient-to-br from-amber-500/20 to-orange-500/10 rounded-full blur-3xl" />
          
          <div className="text-center space-y-6 relative z-10">
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full mx-auto"
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-3xl md:text-5xl mb-4 bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
                Ready to Work Together?
              </h2>
              <p className="text-neutral-300 text-lg max-w-2xl mx-auto">
                Mari wujudkan strategi digital marketing yang inovatif dan menguntungkan untuk brand Anda. Saya siap membantu meningkatkan performa bisnis Anda!
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
            >
              <a href="#contact" className="btn-primary text-lg px-8 py-4">
                <Mail className="w-5 h-5" />
                Let's Talk
              </a>
              <a href="https://wa.me/6281249801812" target="_blank" rel="noopener noreferrer" className="btn-secondary text-lg px-8 py-4">
                <Phone className="w-5 h-5" />
                WhatsApp Me
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-neutral-800"
            >
              <div>
                <div className="text-2xl md:text-3xl bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent mb-1">
                  4+
                </div>
                <div className="text-xs md:text-sm text-neutral-400">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent mb-1">
                  50+
                </div>
                <div className="text-xs md:text-sm text-neutral-400">Campaigns</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent mb-1">
                  200%
                </div>
                <div className="text-xs md:text-sm text-neutral-400">Avg. Growth</div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
