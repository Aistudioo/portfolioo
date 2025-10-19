import { GraduationCap, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Pendidikan</p>
          <h2 className="text-3xl md:text-5xl mb-6 text-neutral-100">Education & Certifications</h2>
          <p className="text-neutral-400 max-w-2xl">Background pendidikan di bidang Teknik Informatika dengan fokus pada digital marketing dan teknologi.</p>
        </motion.div>

        <div className="mt-12 space-y-6">
          {/* Education Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* University */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="card"
            >
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-500/10 to-orange-600/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-lg text-neutral-100">Institut Teknologi Adhi Tama Surabaya</h3>
                  <p className="text-orange-500 text-sm mt-1">Teknik Informatika</p>
                  <p className="text-neutral-500 text-sm mt-2">2015 - 2019/2020 Ganjil</p>
                </div>
              </div>
            </motion.div>

            {/* Vocational School */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="card"
            >
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-500/10 to-orange-600/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-lg text-neutral-100">SMK Plus Melati Samarinda</h3>
                  <p className="text-orange-500 text-sm mt-1">Teknik Komputer dan Jaringan</p>
                  <p className="text-neutral-500 text-sm mt-2">Lulus 2013</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="card"
          >
            <h3 className="text-lg text-neutral-100 mb-4">Certifications</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-neutral-100">Fundamentals of Digital Marketing</p>
                  <p className="text-neutral-500 text-sm">Google Digital Garage</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-neutral-100">Social Media Marketing</p>
                  <p className="text-neutral-500 text-sm">Meta Blueprint</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
