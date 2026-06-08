import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react'

const experiences = [
  {
    id: 'exp-1',
    role: 'UI/UX Design Intern',
    company: 'Spherenex',
    period: 'Feb 2026 – May 2026',
    location: 'Remote / Bengaluru',
    type: 'Internship',
    color: 'from-primary-500 to-accent-500',
    highlights: [
      'Designed and iterated on interface improvements for mobile and web apps using Figma, translating usability findings into production-ready design changes.',
      'Identified accessibility gaps and workflow friction across user journeys; proposed interface changes aligned to user mental models and brand guidelines.',
      'Created and maintained reusable design components and templates to improve team consistency and speed across multiple product flows.',
      'Collaborated with product and engineering stakeholders to communicate design decisions and ensure accurate asset delivery.',
      'Documented design rationale and research findings in structured reports for cross-functional review.',
    ],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-24 relative">
      {/* Subtle section bg tint */}
      <div className="absolute inset-0 bg-gray-50/50 dark:bg-surface-card/20 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 dark:text-primary-400 font-semibold text-sm tracking-widest uppercase mb-3 block">
            Work History
          </span>
          <h2 className="section-title">Experience</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-accent-500 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="md:pl-16 relative"
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.15 }}
                  className={`absolute left-3.5 top-8 w-5 h-5 rounded-full bg-gradient-to-br ${exp.color} shadow-glow hidden md:flex items-center justify-center`}
                >
                  <div className="w-2 h-2 rounded-full bg-white" />
                </motion.div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(96,112,241,0.15)' }}
                  transition={{ duration: 0.25 }}
                  className="glass-card p-8 group"
                >
                  {/* Top row */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center flex-shrink-0 shadow-glow group-hover:scale-110 transition-transform duration-300`}>
                        <Briefcase size={20} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">{exp.role}</h3>
                        <p className="text-primary-500 dark:text-primary-400 font-semibold mt-0.5">{exp.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 text-sm text-gray-500 dark:text-gray-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={14} />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={14} />
                        {exp.location}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800/50">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-3">
                    {exp.highlights.map((point, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.35 + j * 0.08 }}
                        className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300 leading-relaxed"
                      >
                        <CheckCircle size={16} className="text-primary-500 dark:text-primary-400 flex-shrink-0 mt-0.5" />
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}

            {/* Future placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="md:pl-16 relative"
            >
              <div className="absolute left-3.5 top-6 w-5 h-5 rounded-full border-2 border-dashed border-primary-400/50 hidden md:flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-400/50" />
              </div>
              <div className="glass-card p-6 border-dashed border-2 border-primary-200/50 dark:border-primary-800/30 text-center">
                <p className="text-gray-400 dark:text-gray-500 text-sm font-medium">
                  🚀 &nbsp;Next chapter — open to full-time roles &amp; design internships
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
