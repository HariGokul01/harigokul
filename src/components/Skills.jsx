import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Palette, FlaskConical, BarChart3, Heart } from 'lucide-react'

const skillCategories = [
  {
    id: 'design-tools',
    label: 'Design Tools',
    icon: Palette,
    color: 'from-primary-500 to-accent-500',
    bgColor: 'bg-primary-500/10 dark:bg-primary-500/20',
    textColor: 'text-primary-600 dark:text-primary-300',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'Canva'],
  },
  {
    id: 'ux-methods',
    label: 'UI/UX Methods',
    icon: FlaskConical,
    color: 'from-accent-500 to-pink-500',
    bgColor: 'bg-accent-500/10 dark:bg-accent-500/20',
    textColor: 'text-accent-500 dark:text-accent-400',
    skills: [
      'Wireframing',
      'Usability Testing',
      'Persona Creation',
      'Journey Mapping',
      'User Research',
      'Affinity Mapping',
      'Prototyping',
      'High-Fidelity UI',
    ],
  },
  {
    id: 'visual-design',
    label: 'Visual Design',
    icon: BarChart3,
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-500/10 dark:bg-emerald-500/20',
    textColor: 'text-emerald-600 dark:text-emerald-400',
    skills: [
      'Layout Systems',
      'Typography',
      'Visual Hierarchy',
      'Brand Consistency',
      'Design Systems',
      'Template Creation',
      'Accessibility (a11y)',
    ],
  },
  {
    id: 'research-ops',
    label: 'Research & Ops',
    icon: BarChart3,
    color: 'from-orange-500 to-amber-500',
    bgColor: 'bg-orange-500/10 dark:bg-orange-500/20',
    textColor: 'text-orange-600 dark:text-orange-400',
    skills: [
      'User Interviews',
      'Survey Design',
      'Insight Synthesis',
      'Notion',
      'Google Forms',
      'Dovetail (familiar)',
      'Report Writing',
    ],
  },
  {
    id: 'soft-skills',
    label: 'Soft Skills',
    icon: Heart,
    color: 'from-rose-500 to-pink-500',
    bgColor: 'bg-rose-500/10 dark:bg-rose-500/20',
    textColor: 'text-rose-600 dark:text-rose-400',
    skills: [
      'Stakeholder Communication',
      'Cross-functional Collaboration',
      'Feedback Integration',
      'Detail Orientation',
      'Time Management',
    ],
  },
]

const proficiencies = [
  { label: 'Figma', level: 92 },
  { label: 'Adobe XD', level: 78 },
  { label: 'User Research', level: 85 },
  { label: 'Prototyping', level: 88 },
  { label: 'Usability Testing', level: 80 },
  { label: 'Visual Design', level: 83 },
]

function SkillBar({ label, level, index, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
        <span className="text-xs font-semibold text-primary-500 dark:text-primary-400">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-gray-200 dark:bg-surface-border/60 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: 0.3 + index * 0.08, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500 shadow-glow"
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 bg-gray-50/50 dark:bg-surface-card/20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 dark:text-primary-400 font-semibold text-sm tracking-widest uppercase mb-3 block">
            What I Bring
          </span>
          <h2 className="section-title">Skills</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Proficiency bars */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="glass-card p-8">
              <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-5 rounded-full bg-gradient-to-b from-primary-500 to-accent-500" />
                Core Proficiencies
              </h3>
              <div className="space-y-5">
                {proficiencies.map((item, i) => (
                  <SkillBar
                    key={item.label}
                    label={item.label}
                    level={item.level}
                    index={i}
                    isInView={isInView}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Skill category pills */}
          <div className="space-y-5">
            {skillCategories.map((cat, catIdx) => {
              const Icon = cat.icon
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 + catIdx * 0.1 }}
                  className="glass-card p-5 group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-9 h-9 rounded-lg ${cat.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={17} className={cat.textColor} />
                    </div>
                    <h3 className={`font-semibold text-sm ${cat.textColor}`}>{cat.label}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, si) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.2 + catIdx * 0.08 + si * 0.04 }}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-white dark:bg-surface-border/40 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-surface-border/60 hover:border-primary-300 dark:hover:border-primary-700 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
