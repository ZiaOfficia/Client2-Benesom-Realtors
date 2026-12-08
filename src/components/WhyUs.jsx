import { BadgeCheck, MapPinned, Wallet, HeartHandshake } from 'lucide-react'
import { motion } from 'framer-motion'
import { Reveal, SectionTitle } from './ui'
import { img } from '../data'

const points = [
  { icon: BadgeCheck, t: 'Verified listings', d: 'We check ownership and papers before we recommend a property.' },
  { icon: MapPinned, t: 'Local knowledge', d: 'Based in Adil Nagar, we know the roads, rates and neighbourhoods of Lucknow.' },
  { icon: Wallet, t: 'Transparent pricing', d: 'Clear numbers up front — no hidden charges or last-minute surprises.' },
  { icon: HeartHandshake, t: 'Support after the deal', d: 'Registry, mutation, utility connections — we stay with you after the sale.' },
]
const steps = ['Tell us what you need', 'Visit shortlisted sites', 'Verify & negotiate', 'Registry & keys']

export default function WhyUs() {
  return (
    <section id="why" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-ink-700 to-ink-950 shadow-2xl">
            <img src={img('house-under-construction.jpg')} alt="A house being built on the Benesom project site" className="h-[560px] w-full object-cover" loading="lazy" />
          </div>
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-8 -right-4 w-64 rounded-3xl bg-ink-900 p-6 text-white shadow-2xl md:-right-8">
            <p className="text-xs uppercase tracking-[0.2em] text-gold-400">How it works</p>
            <ol className="mt-4 space-y-3">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-3 text-sm"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-500 text-xs font-bold text-ink-950">{i + 1}</span>{s}</li>
              ))}
            </ol>
          </motion.div>
        </Reveal>
        <div>
          <SectionTitle eyebrow="Why Benesom" title={<>A realtor you can <span className="text-gold-600">actually trust</span></>} sub="Buying or selling property is one of the biggest decisions you'll make. We treat it that way." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {points.map(({ icon: Icon, t, d }, i) => (
              <Reveal key={t} i={i} className="rounded-2xl border border-ink-900/10 bg-white p-6 shadow-sm transition hover:shadow-xl">
                <Icon className="text-gold-600" size={28} />
                <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700/75">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
