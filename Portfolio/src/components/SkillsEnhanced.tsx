import { motion } from 'motion/react';
import { Badge } from './ui/badge';
import { Target, Palette, Code, Users } from 'lucide-react';

export function SkillsEnhanced() {
  const skillCategories = [
    {
      category: 'Digital Marketing',
      icon: Target,
      color: 'from-orange-500 to-amber-500',
      skills: [
        { name: 'Shopee Ads', level: 95 },
        { name: 'Marketplace Optimization', level: 90 },
        { name: 'Facebook Ads', level: 85 },
        { name: 'Google Ads', level: 80 },
        { name: 'Social Media Marketing', level: 92 },
      ],
    },
    {
      category: 'Content Creation',
      icon: Palette,
      color: 'from-amber-500 to-yellow-500',
      skills: [
        { name: 'Copywriting', level: 90 },
        { name: 'Content Strategy', level: 88 },
        { name: 'Canva', level: 95 },
        { name: 'Photoshop', level: 85 },
        { name: 'CapCut', level: 87 },
      ],
    },
    {
      category: 'Technical Skills',
      icon: Code,
      color: 'from-orange-600 to-red-500',
      skills: [
        { name: 'Web Maintenance', level: 80 },
        { name: 'Basic IT Support', level: 75 },
        { name: 'Data Analysis', level: 82 },
        { name: 'SEO', level: 78 },
      ],
    },
    {
      category: 'Soft Skills',
      icon: Users,
      color: 'from-amber-600 to-orange-500',
      skills: [
        { name: 'Leadership', level: 90 },
        { name: 'Team Management', level: 88 },
        { name: 'Strategic Planning', level: 85 },
        { name: 'Communication', level: 92 },
      ],
    },
  ];

  const tools = [
    'Shopee Seller Center',
    'Meta Business Suite',
    'Google Analytics',
    'Canva Pro',
    'Adobe Photoshop',
    'CapCut',
    'WordPress',
    'Elementor',
    'Microsoft Office',
    'Google Workspace',
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Keahlian</p>
          <h2 className="text-3xl md:text-5xl mb-6 text-neutral-100">Skills & Expertise</h2>
          <p className="text-neutral-400 max-w-2xl">Kombinasi kreativitas, analitik, dan eksekusi yang menghasilkan kampanye digital yang impactful.</p>
        </motion.div>

        {/* Bento Grid Skills */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            // First two cards are larger
            const isLarge = categoryIndex < 2;
            const gridClass = isLarge ? 'md:col-span-2 md:row-span-1' : 'md:col-span-2';
            
            return (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
                className={`${gridClass} group`}
              >
                <div className="bento-item bento-hover-glow h-full relative overflow-hidden">
                  {/* Background gradient */}
                  <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${category.color} opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`} />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl text-neutral-100">{category.category}</h3>
                    </div>
                    
                    <div className="space-y-4">
                      {category.skills.map((skill, skillIndex) => (
                        <div key={skillIndex}>
                          <div className="flex justify-between mb-2">
                            <span className="text-sm text-neutral-200">{skill.name}</span>
                            <span className="text-xs text-neutral-400">{skill.level}%</span>
                          </div>
                          <div className="w-full bg-neutral-800/50 backdrop-blur-sm rounded-full h-1.5 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ 
                                delay: categoryIndex * 0.1 + skillIndex * 0.05,
                                duration: 1,
                                ease: "easeOut"
                              }}
                              className={`bg-gradient-to-r ${category.color} h-full rounded-full shadow-lg`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tools & Technologies - Bento style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8"
        >
          <div className="bento-item bento-hover-glow group relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-orange-500/10 to-amber-500/5 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h3 className="text-xl text-neutral-100 mb-6 flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center">
                  <Code className="w-5 h-5 text-white" />
                </div>
                Tools & Technologies
              </h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.03 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    <Badge 
                      variant="outline" 
                      className="glass-card-subtle hover:border-orange-500 hover:text-orange-500 transition-all duration-300 px-4 py-2 text-sm cursor-default text-neutral-300 hover:shadow-lg hover:shadow-orange-500/20"
                    >
                      {tool}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
