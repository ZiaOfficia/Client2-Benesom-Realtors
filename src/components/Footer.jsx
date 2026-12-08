import { Phone, MapPin, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { company } from '../data'

export default function Footer() {
  return (
    <>
      <footer className="border-t border-white/10 bg-navy-950 py-10 text-white/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm md:flex-row md:px-8">
          <p>© {new Date().getFullYear()} {company.legal}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href={`tel:${company.phoneRaw}`} className="flex items-center gap-2 hover:text-gold-400"><Phone size={15} /> {company.phone}</a>
            <span className="flex items-center gap-2"><MapPin size={15} /> Adil Nagar, Lucknow</span>
          </div>
        </div>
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
