import { motion } from 'framer-motion'
import { Home, KeyRound, FileCheck2, Landmark, Handshake, Building2 } from 'lucide-react'
import { SectionTitle, fadeUp } from './ui'

const services = [
  { icon: Home, title: 'Buy Property', desc: 'Shortlisted homes and plots that match your needs, with site visits arranged at your convenience.' },
  { icon: Handshake, title: 'Sell Property', desc: 'Right pricing, genuine buyers and smooth negotiation so you get the best value.' },
  { icon: KeyRound, title: 'Rent & Lease', desc: 'Verified tenants and homes, rent agreements and move-in support handled end to end.' },
  { icon: FileCheck2, title: 'Legal & Documentation', desc: 'Title checks, sale deed, registry and mutation — paperwork done right the first time.' },
  { icon: Landmark, title: 'Home Loan Assistance', desc: 'Help comparing bank offers and getting your loan file ready for faster approval.' },
  { icon: Building2, title: 'Investment Advice', desc: 'Guidance on upcoming areas around Lucknow with strong long-term growth potential.' },
]

export default function Services() {
  return (
    <section id="services" className="grain relative overflow-hidden bg-navy-900 py-24 md:py-32">
      <div className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-gold-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle light center eyebrow="Our services" title={<>Everything you need, <span className="italic gold-text">under one roof</span></>} sub="From the first conversation to handing over the keys, one team looks after every step." />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title} variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} whileHover={{ y: -8 }}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur transition-colors hover:border-gold-500/40 hover:bg-white/[0.06]">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 text-navy-950 shadow-lg shadow-gold-500/20 transition group-hover:rotate-6"><Icon size={26} /></div>
              <h3 className="mt-6 font-display text-2xl font-bold text-white">{title}</h3>
              <p className="mt-3 leading-relaxed text-white/65">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
