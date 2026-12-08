import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import clsx from 'clsx'
import { company, logo, logoLight } from '../data'

const links = [['Home', '#home'], ['Properties', '#properties'], ['Gallery', '#gallery'], ['Services', '#services'], ['Why Us', '#why'], ['Contact', '#contact']]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on); return () => window.removeEventListener('scroll', on)
  }, [])
  const solid = scrolled || open
  return (
    <header className={clsx('fixed inset-x-0 top-0 z-50 transition-all duration-500', solid ? 'bg-white/95 py-2 shadow-lg shadow-black/5 backdrop-blur-xl' : 'py-5')}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#home" className="relative block h-14 w-32 md:h-16 md:w-36" aria-label="Benesom Realtors home">
          <img src={logoLight} alt="Benesom Realtors" className={clsx('absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500', solid ? 'opacity-0' : 'opacity-100')} />
          <img src={logo} alt="" aria-hidden className={clsx('absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500', solid ? 'opacity-100' : 'opacity-0')} />
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map(([l, h]) => (
            <li key={h}>
              <a href={h} className={clsx('group relative text-sm font-medium tracking-wide transition', solid ? 'text-ink-700 hover:text-ink-950' : 'text-white/85 hover:text-white')}>
                {l}<span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gold-500 transition-all group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <a href={`tel:${company.phoneRaw}`} className="hidden items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-ink-950 shadow-lg shadow-gold-500/30 transition hover:bg-gold-400 lg:flex">
          <Phone size={16} /> {company.phone}
        </a>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className={solid ? 'text-ink-800 lg:hidden' : 'text-white lg:hidden'}>{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-white lg:hidden">
            <ul className="space-y-1 px-5 py-4">
              {links.map(([l, h]) => <li key={h}><a onClick={() => setOpen(false)} href={h} className="block rounded-lg px-3 py-3 text-ink-800 hover:bg-cream">{l}</a></li>)}
              <li><a href={`tel:${company.phoneRaw}`} className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gold-500 py-3 font-semibold text-ink-950"><Phone size={16} /> Call Now</a></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
