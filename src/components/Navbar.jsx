import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import clsx from 'clsx'
import { company } from '../data'

const links = [['Home', '#home'], ['Properties', '#properties'], ['Services', '#services'], ['Why Us', '#why'], ['FAQ', '#faq'], ['Contact', '#contact']]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on); return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={clsx('fixed inset-x-0 top-0 z-50 transition-all duration-500', scrolled ? 'bg-navy-950/85 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl' : 'py-6')}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#home" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 font-display text-2xl font-bold text-navy-950 shadow-lg shadow-gold-500/30">B</span>
          <span className="leading-tight text-white">
            <span className="block font-display text-xl font-bold tracking-wide">BENESOM</span>
            <span className="block text-[10px] uppercase tracking-[0.35em] text-gold-400">Realtors Pvt Ltd</span>
          </span>
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map(([l, h]) => (
            <li key={h}><a href={h} className="group relative text-sm font-medium text-white/80 transition hover:text-white">{l}<span className="absolute -bottom-1 left-0 h-px w-0 bg-gold-400 transition-all group-hover:w-full" /></a></li>
          ))}
        </ul>
        <a href={`tel:${company.phoneRaw}`} className="hidden items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-lg shadow-gold-500/30 transition hover:bg-gold-400 lg:flex">
          <Phone size={16} /> {company.phone}
        </a>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="text-white lg:hidden">{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-navy-950/95 backdrop-blur-xl lg:hidden">
            <ul className="space-y-1 px-5 py-4">
              {links.map(([l, h]) => <li key={h}><a onClick={() => setOpen(false)} href={h} className="block rounded-lg px-3 py-3 text-white/90 hover:bg-white/5">{l}</a></li>)}
              <li><a href={`tel:${company.phoneRaw}`} className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gold-500 py-3 font-semibold text-navy-950"><Phone size={16} /> Call Now</a></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
