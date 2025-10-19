import { Briefcase, Users, Award, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export function Stats() {
  const stats = [
    {
      icon: Briefcase,
      value: '4+',
      label: 'Years Experience',
      description: 'Digital Marketing',
    },
    {
      icon: Users,
      value: '50+',
      label: 'Campaigns Managed',
      description: 'E-commerce & Social',
    },
    {
      icon: TrendingUp,
      value: '200%',
      label: 'Avg. Growth',
      description: 'Sales Increase',
    },
    {
      icon: Award,
      value: '3',
      label: 'Major Projects',
      description: 'Successfully Delivered',
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="bento-item text-center relative overflow-hidden group">
                  {/* Background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-3xl md:text-4xl bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </div>
                    <div className="text-neutral-100 text-sm mb-1">{stat.label}</div>
                    <div className="text-xs text-neutral-500">{stat.description}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
