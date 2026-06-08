import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ExternalLink, ChevronDown, ChevronUp, Layers, BookOpen} from 'lucide-react'

// Custom Figma icon (not in lucide-react)
function FigmaIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE"/>
      <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0z" fill="#0ACF83"/>
      <path d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19H19z" fill="#FF7262"/>
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E"/>
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF"/>
    </svg>
  )
}

const projects = [
  {
    id: 'proj-fitness',
    title: 'Fitness Tracking App',
    subtitle: 'UI/UX Research & Design',
    tool: 'Figma',
    toolIcon: FigmaIcon,
    color: 'from-primary-500 to-accent-500',
    bgColor: 'bg-primary-500/10 dark:bg-primary-500/15',
    tags: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Persona Design'],
    overview:
      'End-to-end UX project redesigning the onboarding experience for a fitness app targeting first-time gym users, reducing a multi-step flow down to just 3 intuitive steps.',
    highlights: [
      'Ran structured surveys to uncover onboarding friction for first-time gym users; translated findings into concrete UI decisions simplifying flow from multi-step to 3 steps.',
      'Developed persona-driven user journeys covering onboarding, goal-setting, and progress tracking with high-fidelity prototype.',
      'Iterated through multiple rounds of structured feedback, validating improvements and maintaining design quality throughout.',
    ],
    metrics: [
      { label: 'Onboarding Steps', before: 'Multi-step', after: '3 steps' },
      { label: 'Research Method', before: '—', after: 'Structured Surveys' },
    ],
    figmaLink: 'https://www.figma.com/design/9CjZ8fDoOA59zOKHMRhbme/Fitness-Major-project?node-id=0-1&t=AQmvdTKNTG7qdwG3-1',
    caseStudyLink: null,
    githubLink: null,
  },
  {
    id: 'proj-savesmart',
    title: 'SaveSmart Payment App',
    subtitle: 'End-to-End UX Design',
    tool: 'Figma',
    toolIcon: FigmaIcon,
    color: 'from-accent-500 to-pink-500',
    bgColor: 'bg-accent-500/10 dark:bg-accent-500/15',
    tags: ['User Interviews', 'Journey Mapping', 'High-Fidelity UI', 'Research Report', 'Brand Design'],
    overview:
      'Complete UX redesign of a payment confirmation flow, surfacing trust barriers through user interviews and synthesising insights into a polished, production-ready prototype.',
    highlights: [
      'Conducted structured interviews and surveys with 10 prospective users to surface trust barriers and behavioural drop-off points.',
      'Synthesised findings into a redesigned payment confirmation flow, persona-driven journey maps, and a structured research report.',
      'Designed visual assets with clear hierarchy, typography, and brand consistency — ensuring production-readiness of all deliverables.',
    ],
    metrics: [
      { label: 'Users Interviewed', before: '—', after: '10 users' },
      { label: 'Deliverables', before: '—', after: 'Prototype + Report' },
    ],
    figmaLink: 'https://www.figma.com/design/SkNk3zxsl85tjHOJvYgZvU/SAVE-SMART-PROJECT?node-id=57-174&t=AQmvdTKNTG7qdwG3-1',
    caseStudyLink: 'https://docs.google.com/presentation/d/1WjHzd6wQTrRmtTyhgDY5BReWd9aIhTCT/edit',
    githubLink: null,
  },
]

function ProjectCard({ project, index, isInView }) {
  const [expanded, setExpanded] = useState(false)
  const ToolIcon = project.toolIcon

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="glass-card overflow-hidden group"
    >
      {/* Color bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${project.color}`} />

      <div className="p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${project.bgColor} text-primary-600 dark:text-primary-300`}>
                <ToolIcon size={12} />
                {project.tool}
              </span>
            </div>
            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mt-2">{project.title}</h3>
            <p className="text-primary-500 dark:text-primary-400 text-sm font-medium mt-0.5">{project.subtitle}</p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {project.figmaLink && (
              <motion.a
                id={`${project.id}-figma`}
                href={project.figmaLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2.5 rounded-xl bg-gray-100 dark:bg-surface-border/50 text-gray-500 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-500 transition-all duration-200"
                title="Open in Figma"
              >
                <ExternalLink size={16} />
              </motion.a>
            )}
            {project.caseStudyLink && (
  <motion.a
    id={`${project.id}-casestudy`}
    href={project.caseStudyLink}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="p-2.5 rounded-xl bg-gray-100 dark:bg-surface-border/50 text-gray-500 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-500 transition-all duration-200"
    title="View Case Study"
  >
    <BookOpen size={16} />
  </motion.a>
)}
            {project.githubLink && (
              <motion.a
                id={`${project.id}-github`}
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2.5 rounded-xl bg-gray-100 dark:bg-surface-border/50 text-gray-500 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-500 transition-all duration-200"
                title="View on GitHub"
              >
                <GithubIcon size={16} />
              </motion.a>
            )}
          </div>
        </div>

        {/* Overview */}
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-5">{project.overview}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span key={tag} className="skill-tag text-xs">{tag}</span>
          ))}
        </div>

        {/* Expand toggle */}
        <button
          id={`${project.id}-toggle`}
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-sm font-medium text-primary-500 dark:text-primary-400 hover:text-primary-600 dark:hover:text-primary-300 transition-colors duration-200"
        >
          {expanded ? (
            <><ChevronUp size={16} /> Hide details</>
          ) : (
            <><ChevronDown size={16} /> View details</>
          )}
        </button>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-5 space-y-4 border-t border-gray-200 dark:border-surface-border/50 mt-4">
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm flex items-center gap-2">
                  <Layers size={14} className="text-primary-500" />
                  Key Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex-shrink-0 mt-1.5" />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="bg-gray-50 dark:bg-surface-border/20 rounded-xl p-3 text-center">
                      <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">{m.label}</p>
                      <p className="font-semibold text-sm text-primary-500 dark:text-primary-400">{m.after}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 dark:text-primary-400 font-semibold text-sm tracking-widest uppercase mb-3 block">
            Selected Work
          </span>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle text-gray-500 dark:text-gray-400 text-base mt-3">
            UX research-to-prototype case studies delivering measurable design outcomes
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mx-auto" />
        </motion.div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}
