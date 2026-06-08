import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react'
import { FiLinkedin, FiGithub } from 'react-icons/fi'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'harigokul723@gmail.com', href: 'mailto:harigokul723@gmail.com', id: 'contact-email' },
  { icon: Phone, label: 'Phone', value: '+91 78069 39312', href: 'tel:+917806939312', id: 'contact-phone' },
  { icon: MapPin, label: 'Location', value: 'Bengaluru, India', href: null, id: 'contact-location' },
]

const socials = [
  { icon: FiLinkedin, label: 'LinkedIn', href: 'https://linkedin.com', id: 'contact-linkedin' },
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com', id: 'contact-github' },
]

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus('loading');

  try {
    const response = await fetch(
      'https://formspree.io/f/meewgvqe',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      }
    );

    if (response.ok) {
      setStatus('success');

      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
      });

      setTimeout(() => setStatus('idle'), 4000);
    } else {
      setStatus('error');
    }
  } catch (error) {
    setStatus('error');
  }
};

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm font-medium bg-gray-50 dark:bg-surface-border/30
    border border-gray-200 dark:border-surface-border/60
    text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500
    focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500
    dark:focus:border-primary-400 transition-all duration-200`

  return (
    <section id="contact" className="py-24 relative">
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
            Let's Connect
          </span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="text-gray-500 dark:text-gray-400 text-base mt-3 max-w-xl mx-auto">
            Open to design internships, full-time roles, and freelance projects. Drop a message — I'll get back within 24 hours.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 space-y-5"
          >
            {contactInfo.map(({ icon: Icon, label, value, href, id }, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="glass-card p-5 flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={18} className="text-primary-500 dark:text-primary-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wide mb-0.5">{label}</p>
                  {href ? (
                    <a id={id} href={href} className="text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200">
                      {value}
                    </a>
                  ) : (
                    <p id={id} className="text-sm font-semibold text-gray-800 dark:text-gray-200">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="glass-card p-5"
            >
              <p className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wide mb-3">Follow Me</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href, id }) => (
                  <motion.a
                    key={id}
                    id={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-surface-border/40 text-gray-600 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-200 text-sm font-medium"
                  >
                    <Icon size={16} />
                    {label}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-8">
              <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email-input" className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                      Email
                    </label>
                    <input
                      id="contact-email-input"
                      name="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="What's this about?"
                    value={form.subject}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about your project or opportunity..."
                    value={form.message}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Submit */}
                <motion.button
                  id="contact-submit"
                  type="submit"
                  disabled={status === 'loading' || status === 'success'}
                  whileHover={status === 'idle' ? { scale: 1.02 } : {}}
                  whileTap={status === 'idle' ? { scale: 0.98 } : {}}
                  className={`w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    status === 'success'
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                      : status === 'error'
                      ? 'bg-red-500 text-white'
                      : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-glow hover:shadow-glow-lg'
                  } disabled:opacity-70 disabled:cursor-not-allowed`}
                >
                  {status === 'loading' && <Loader size={18} className="animate-spin" />}
                  {status === 'success' && <CheckCircle size={18} />}
                  {status === 'error' && <AlertCircle size={18} />}
                  {status === 'idle' && <Send size={18} />}
                  {status === 'loading' ? 'Sending…' : status === 'success' ? 'Message Sent!' : status === 'error' ? 'Failed — Try Again' : 'Send Message'}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
