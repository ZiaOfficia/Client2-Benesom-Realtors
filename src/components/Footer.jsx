import { Phone, MapPin, MessageCircle, Clock, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import { company, logoLight } from '../data'

export default function Footer() {
  return (
    <>
      <footer className="bg-ink-950 pt-16 text-white/60">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1.3fr_1fr_1fr] md:px-8">
          <div>
            <img src={logoLight} alt="Benesom Realtors" className="h-20 w-auto" loading="lazy" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">{company.legal} — residential plots and homes in Adil Nagar, Lucknow, with clear papers and honest guidance.</p>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold tracking-widest text-gold-400">EXPLORE</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {[['Properties', '#properties'], ['Gallery', '#gallery'], ['Services', '#services'], ['FAQ', '#faq'], ['Contact', '#contact']].map(([l, h]) => <li key={h}><a href={h} className="hover:text-gold-400">{l}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold tracking-widest text-gold-400">REACH US</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href={`tel:${company.phoneRaw}`} className="flex items-center gap-2 hover:text-gold-400"><Phone size={15} /> {company.phone}</a></li>
              <li><a href={`mailto:${company.email}`} className="flex items-center gap-2 break-all hover:text-gold-400"><Mail size={15} className="shrink-0" /> {company.email}</a></li>
              <li className="flex gap-2"><MapPin size={15} className="mt-0.5 shrink-0" /> <span><span className="text-white/80">Office:</span> {company.address}</span></li>
              <li className="flex gap-2"><MapPin size={15} className="mt-0.5 shrink-0" /> <span><span className="text-white/80">Project site:</span> {company.site}</span></li>
              <li className="flex items-center gap-2"><Clock size={15} /> {company.hours}</li>
            </ul>
          </div>
        </div>
        <div className="gold-rule mx-auto mt-12 max-w-7xl opacity-60" />
        <p className="py-6 text-center text-xs">© {new Date().getFullYear()} {company.legal}. All rights reserved.</p>
      </footer>
      <motion.a initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5, type: 'spring' }} whileHover={{ scale: 1.1 }}
        href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-50 grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-green-500/40">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <MessageCircle size={30} className="relative" />
      </motion.a>
    </>
  )
}
