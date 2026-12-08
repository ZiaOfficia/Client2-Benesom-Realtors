import { motion } from 'framer-motion'

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] } }),
}

export function Reveal({ children, i = 0, className = '' }) {
  return (
    <motion.div variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className={className}>
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, light }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] ${light ? 'text-gold-400' : 'text-gold-700'}`}>
      <span className="h-px w-8 bg-current" />{children}
    </span>
  )
}

export function SectionTitle({ eyebrow, title, sub, light, center }) {
  return (
    <Reveal className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`mt-4 font-display text-3xl font-bold leading-tight md:text-[2.75rem] ${light ? 'text-white' : 'text-ink-900'}`}>{title}</h2>
      {sub && <p className={`mt-4 text-lg ${light ? 'text-white/70' : 'text-ink-700/80'}`}>{sub}</p>}
    </Reveal>
  )
}
