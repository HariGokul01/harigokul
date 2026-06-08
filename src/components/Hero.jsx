import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail, Sparkles } from 'lucide-react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'

const floatVariants = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
  }
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          variants={floatVariants}
          animate="animate"
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-500/10 dark:bg-primary-500/20 rounded-full blur-3xl"
        />
        <motion.div
          variants={floatVariants}
          animate="animate"
          style={{ animationDelay: '2s' }}
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent-500/10 dark:bg-accent-500/15 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[100px]"
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(96,112,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(96,112,241,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800/50">
              <Sparkles size={14} />
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-bold text-5xl sm:text-6xl md:text-7xl text-gray-900 dark:text-white leading-tight"
          >
            Hi, I'm{' '}
            <span className="gradient-text">Hari Gokul</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-xl sm:text-2xl font-medium text-gray-600 dark:text-gray-300"
          >
            UI/UX Designer · Crafting{' '}
            <span className="text-primary-500 dark:text-primary-400">human-centered</span>{' '}
            digital experiences
          </motion.p>

          {/* Sub-tagline */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            Final-year CS &amp; Design student turning complex problems into intuitive, 
            pixel-perfect interfaces — from wireframe to high-fidelity prototype.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <button
              id="hero-view-work"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              View My Work
              <ArrowDown size={16} />
            </button>
            <a
              id="hero-contact"
              href="mailto:harigokul723@gmail.com"
              className="btn-outline"
            >
              <Mail size={16} />
              Get In Touch
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-6 pt-2"
          >
            {[
              { icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn', id: 'hero-linkedin' },
              { icon: FiGithub, href: 'https://github.com', label: 'GitHub', id: 'hero-github' },
            ].map(({ icon: Icon, href, label, id }) => (
              <motion.a
                key={label}
                id={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-2.5 rounded-xl bg-gray-100 dark:bg-surface-card text-gray-500 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-200"
              >
                <Icon size={20} />
              </motion.a>
            ))}
            <div className="h-5 w-px bg-gray-300 dark:bg-surface-border" />
            <span className="text-xs text-gray-400 dark:text-gray-500">Bengaluru, India</span>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex justify-center pt-6"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500 cursor-pointer"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
