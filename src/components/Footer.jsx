import { motion } from 'framer-motion'
import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi'
import { Heart } from 'lucide-react'

const socials = [
  { icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn', id: 'footer-linkedin' },
  { icon: FiGithub, href: 'https://github.com', label: 'GitHub', id: 'footer-github' },
  { icon: FiMail, href: 'mailto:harigokul723@gmail.com', label: 'Email', id: 'footer-email' },
]

const navLinks = [
  { label: 'Home', href: 'home' },
  { label: 'About', href: 'about' },
  { label: 'Experience', href: 'experience' },
  { label: 'Projects', href: 'projects' },
  { label: 'Skills', href: 'skills' },
  { label: 'Contact', href: 'contact' },
]

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-gray-200 dark:border-surface-border/50 bg-white/60 dark:bg-surface-darker/80 backdrop-blur-md">
      {/* Top gradient line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-50" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-10 items-start">
          {/* Brand */}
          <div className="space-y-3">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="font-display font-bold text-2xl gradient-text inline-block cursor-pointer"
              onClick={() => scrollToSection('home')}
            >
              Hari Gokul S S
            </motion.span>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">
              UI/UX Designer crafting human-centered digital experiences from Bengaluru, India.
            </p>
            {/* Socials */}
            <div className="flex gap-3 pt-1">
              {socials.map(({ icon: Icon, href, label, id }) => (
                <motion.a
                  key={id}
                  id={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2.5 rounded-xl bg-gray-100 dark:bg-surface-card text-gray-500 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-200"
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 uppercase tracking-widest mb-4">Navigation</h3>
            <ul className="space-y-2.5">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <button
                    id={`footer-nav-${href}`}
                    onClick={() => scrollToSection(href)}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact snippet */}
          <div>
            <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 uppercase tracking-widest mb-4">Contact</h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:harigokul723@gmail.com"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
                >
                  harigokul723@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+917806939312"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
                >
                  +91 78069 39312
                </a>
              </li>
              <li className="text-sm text-gray-400 dark:text-gray-500">Bengaluru, India</li>
              <li className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Available for hire
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-gray-200/60 dark:border-surface-border/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400 dark:text-gray-500">
          <p>
            © {year} Hari Gokul S S. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Designed &amp; built with
            <Heart size={12} className="text-rose-500 fill-rose-500" />
            using React, Vite &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
