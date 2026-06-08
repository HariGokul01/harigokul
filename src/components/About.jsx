import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Palette, Users, Target } from 'lucide-react'

const stats = [
  { value: '2+', label: 'Design Projects', icon: Palette },
  { value: '3+', label: 'Months Internship', icon: Target },
  { value: '10+', label: 'User Interviews', icon: Users },
  { value: '7.69', label: 'CGPA', icon: GraduationCap },
]

const certifications = [
  'Google UX Design — Coursera',
  'Python for Data Science — NPTEL',
  'Cloud Computing — NPTEL',
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 dark:text-primary-400 font-semibold text-sm tracking-widest uppercase mb-3 block">
            Get to know me
          </span>
          <h2 className="section-title">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-6"
          >
            <div className="glass-card p-8 space-y-5">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base">
                I'm a <span className="text-primary-500 dark:text-primary-400 font-semibold">final-year Computer Science &amp; Design</span> student 
                at Atria Institute of Technology, Bengaluru — where code meets creativity. 
                My work lives at the intersection of empathy and aesthetics: I design experiences 
                that feel intuitive, look polished, and solve real user problems.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base">
                During my internship at <span className="font-semibold text-gray-900 dark:text-white">Spherenex</span>, 
                I translated usability research into production-ready UI changes, built reusable 
                design systems, and collaborated with product &amp; engineering teams to deliver 
                consistent, accessible interfaces.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base">
                My toolbox includes <span className="font-semibold text-primary-500 dark:text-primary-400">Figma</span>, 
                Adobe XD, Sketch, and a deep understanding of user research methodologies — 
                from persona creation and journey mapping to usability testing and insight synthesis. 
                I'm driven by a simple belief: great design is invisible, and every pixel should earn its place.
              </p>

              {/* Certifications */}
              <div className="pt-2">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm tracking-wide uppercase">Certifications</h3>
                <ul className="space-y-2">
                  {certifications.map((cert) => (
                    <li key={cert} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex-shrink-0" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right — Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ value, label, icon: Icon }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="glass-card p-6 flex flex-col items-center text-center group cursor-default"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={22} className="text-primary-500 dark:text-primary-400" />
                  </div>
                  <span className="font-display font-bold text-3xl gradient-text">{value}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">{label}</span>
                </motion.div>
              ))}
            </div>

            {/* Education card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="glass-card p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">B.E. Computer Science &amp; Design</h3>
                  <p className="text-primary-500 dark:text-primary-400 text-sm font-medium mt-0.5">Atria Institute of Technology, Bengaluru</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">2022 – 2026 · CGPA: 7.69/10</p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-2 leading-relaxed">
                    Relevant coursework: HCI, Design Thinking, UX Research Methods
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
