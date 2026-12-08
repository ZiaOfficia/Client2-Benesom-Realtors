import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'
import { ArrowRight, MapPin, Phone, Search, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { company, heroSlides } from '../data'

const tabs = ['Buy', 'Rent', 'Sell']

export default function Hero() {
  const [tab, setTab] = useState('Buy')
  const [type, setType] = useState('Residential Plot')
  const [budget, setBudget] = useState('Any budget')
  const enquire = () => {
    const msg = `Hello Benesom Realtors, I want to ${tab.toLowerCase()} a ${type} (${budget}) in Lucknow. Please share options.`
    window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank')
  }
  return (
    <section id="home" className="grain relative min-h-screen overflow-hidden bg-ink-950">
      <Swiper modules={[Autoplay, EffectFade]} effect="fade" loop autoplay={{ delay: 5000 }} speed={1500} className="!absolute inset-0 h-full w-full">
        {heroSlides.map((src) => (
          <SwiperSlide key={src}>
            <motion.img onError={(e) => (e.currentTarget.style.opacity = 0)} initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 8 }} src={src} alt="" className="h-full w-full object-cover" />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/20" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-ink-950 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-16 pt-32 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="inline-flex w-fit items-center gap-2 rounded-full border border-gold-400/30 bg-white/5 px-4 py-2 text-sm text-gold-300 backdrop-blur">
          <MapPin size={15} /> Adil Nagar · Lucknow
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }} className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
          Your plot. <br className="hidden sm:block" />Your home. <span className="gold-text">Your future.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3 }} className="mt-6 max-w-xl text-lg text-white/75">
          Residential plots and homes in Adil Nagar, Lucknow — laid-out roads, boundary walls, peaceful green surroundings and honest help from first visit to final registry.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.45 }} className="mt-9 flex flex-wrap gap-4">
          <a href="#properties" className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-4 font-semibold text-ink-950 shadow-xl shadow-gold-500/30 transition hover:bg-gold-400">Explore Properties <ArrowRight size={18} className="transition group-hover:translate-x-1" /></a>
          <a href={`tel:${company.phoneRaw}`} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/10"><Phone size={18} /> {company.phone}</a>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.65 }} className="mt-14 w-full max-w-4xl rounded-3xl border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
          <div className="flex gap-1 px-2 pt-1">
            {tabs.map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`relative rounded-full px-5 py-2 text-sm font-semibold transition ${tab === t ? 'text-ink-950' : 'text-white/80 hover:text-white'}`}>
                {tab === t && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-gold-400" />}
                <span className="relative">{t}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 grid gap-3 rounded-2xl bg-white p-3 md:grid-cols-[1fr_1fr_auto]">
            <label className="rounded-xl px-4 py-2 hover:bg-cream">
              <span className="block text-xs font-semibold uppercase tracking-wider text-ink-700/60">Property type</span>
              <select value={type} onChange={(e) => setType(e.target.value)} className="w-full bg-transparent py-1 font-medium outline-none">
                {['Residential Plot', 'Independent House', 'Apartment / Flat', 'Commercial Space'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="rounded-xl px-4 py-2 hover:bg-cream">
              <span className="block text-xs font-semibold uppercase tracking-wider text-ink-700/60">Budget</span>
              <select value={budget} onChange={(e) => setBudget(e.target.value)} className="w-full bg-transparent py-1 font-medium outline-none">
                {['Any budget', 'Under ₹25 Lakh', '₹25 – 50 Lakh', '₹50 Lakh – 1 Cr', 'Above ₹1 Cr'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <button onClick={enquire} className="flex items-center justify-center gap-2 rounded-xl bg-ink-900 px-8 py-4 font-semibold text-white transition hover:bg-ink-700"><Search size={18} /> Find Options</button>
          </div>
        </motion.div>
        <p className="mt-4 flex items-center gap-2 text-sm text-white/60"><ShieldCheck size={16} className="text-gold-400" /> Every property is checked for clear title before we show it.</p>
      </div>
    </section>
  )
}
