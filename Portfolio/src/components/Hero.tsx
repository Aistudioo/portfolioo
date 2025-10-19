import { Phone, Mail, Download, Linkedin, Github, Instagram } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 min-h-screen flex items-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-1/2 -right-1/2 w-96 h-96 bg-gradient-to-r from-amber-500/10 to-orange-600/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-1/2 -left-1/2 w-96 h-96 bg-gradient-to-r from-amber-500/10 to-orange-600/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-8 w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl md:text-7xl leading-tight mb-4"
              >
                <span className="text-neutral-100">Albasith</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xl md:text-2xl bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent mb-6"
              >
                Digital Marketing Specialist
              </motion.p>
            </div>

            <div className="text-neutral-300 text-lg leading-relaxed space-y-4">
              <p>
                Dunia digital berubah setiap hari, dan saya memastikan setiap brand yang saya tangani mampu bergerak cepat mengikuti arahnya. Dengan perpaduan AI, strategi digital, dan kreativitas, saya membantu brand tumbuh melalui pendekatan yang efisien, berkelanjutan, dan berdampak nyata bagi pertumbuhan bisnis.
              </p>
              <p className="text-orange-500">
                Specialized in: Marketplace Strategy, Social Media Growth, and Data-Driven Campaigns.
              </p>
            </div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <a href="#contact" className="btn-primary">
                <Phone className="w-5 h-5" />
                Hire Me
              </a>
              <a href="/assets/resume.pdf" download className="btn-secondary">
                <Download className="w-5 h-5" />
                Download Resume
              </a>
            </motion.div>

            {/* Contact Cards - Glassmorphism */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              <motion.div 
                whileHover={{ scale: 1.02, y: -2 }}
                className="flex items-center gap-3 glass-card-subtle p-4 hover:border-orange-500/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 bg-gradient-to-r from-amber-500/20 to-orange-600/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500 uppercase tracking-wide">Phone</p>
                  <a href="tel:+6281249801812" className="text-sm text-neutral-200 hover:text-orange-500 transition-colors">
                    +62 812-4980-1812
                  </a>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02, y: -2 }}
                className="flex items-center gap-3 glass-card-subtle p-4 hover:border-orange-500/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 bg-gradient-to-r from-amber-500/20 to-orange-600/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500 uppercase tracking-wide">Email</p>
                  <a href="mailto:hello@albasith.com" className="text-sm text-neutral-200 hover:text-orange-500 transition-colors">
                    hello@albasith.com
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Social Links - Glassmorphism */}
            <div className="flex items-center gap-3 pt-4">
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="https://linkedin.com/in/username"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 glass-card-subtle hover:bg-orange-500/10 hover:border-orange-500/50 rounded-xl flex items-center justify-center transition-all duration-300 group"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-neutral-400 group-hover:text-orange-500 transition-colors" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="https://github.com/username"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 glass-card-subtle hover:bg-orange-500/10 hover:border-orange-500/50 rounded-xl flex items-center justify-center transition-all duration-300 group"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-neutral-400 group-hover:text-orange-500 transition-colors" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="https://instagram.com/albasithabs"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 glass-card-subtle hover:bg-orange-500/10 hover:border-orange-500/50 rounded-xl flex items-center justify-center transition-all duration-300 group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-neutral-400 group-hover:text-orange-500 transition-colors" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="https://threads.net/@ingfo.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 glass-card-subtle hover:bg-orange-500/10 hover:border-orange-500/50 rounded-xl flex items-center justify-center transition-all duration-300 group"
                aria-label="Threads"
              >
                <svg className="w-5 h-5 text-neutral-400 group-hover:text-orange-500 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.055 7.164 1.43 1.781 3.631 2.695 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 013.02.142l-.126 1.974c-.738-.152-1.533-.228-2.363-.228-.97.055-1.8.344-2.335.817-.464.41-.697.979-.656 1.605.027.422.23.797.588 1.087.437.355 1.077.546 1.798.534 1.095-.058 1.961-.547 2.577-1.453.537-.79.833-1.94.833-3.233v-.931c-2.742-.615-5.344.208-6.97 2.205l-1.477-1.3c1.97-2.42 5.082-3.455 8.45-2.8.146-.032.298-.048.452-.048h.05c1.525.02 2.865.578 3.78 1.574.88.958 1.42 2.31 1.545 3.89.06.75.03 1.496-.09 2.216.376.515.71 1.096.986 1.74 1.085 2.53.66 5.345-1.18 7.294-1.708 1.81-3.926 2.656-6.987 2.677z"/>
                </svg>
              </motion.a>
            </div>
          </motion.div>

          {/* Right: Profile Photo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative">
              {/* Animated neon glow effect */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full blur-2xl"
              />
              {/* Photo container */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-600/20 p-2">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDU4NjA4N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Profile photo"
                  className="w-full h-full rounded-full object-cover border-4 border-orange-500/50"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
