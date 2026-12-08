import { useState } from 'react'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import { Expand } from 'lucide-react'
import { gallery } from '../data'
import { SectionTitle, fadeUp } from './ui'

export default function Gallery() {
  const [index, setIndex] = useState(-1)
  return (
    <section id="gallery" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle eyebrow="Site gallery" title={<>See the project <span className="text-gold-600">for yourself</span></>} sub="Real photos from our site — open land, laid-out roads, homes already built and the green, peaceful neighbourhood around it." />
          <p className="max-w-xs text-sm text-ink-500">Tap any photo to view it full screen.</p>
        </div>
        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((g, i) => (
            <motion.button key={g.src} variants={fadeUp} custom={i % 4} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}
              onClick={() => setIndex(i)} className={`group relative overflow-hidden rounded-2xl bg-ink-800 text-left shadow-md ${g.span || ''}`}>
              <img src={g.src} alt={g.title} loading="lazy" className={`h-full w-full object-cover transition duration-700 group-hover:scale-105 ${g.pos || ''}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
              {g.render && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-800">3D render</span>}
              <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-gold-500 text-ink-950 opacity-0 transition group-hover:opacity-100"><Expand size={16} /></span>
              <p className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-white">{g.title}</p>
            </motion.button>
          ))}
        </div>
      </div>
      <Lightbox open={index >= 0} index={index} close={() => setIndex(-1)} plugins={[Captions, Zoom]}
        slides={gallery.map((g) => ({ src: g.src, title: g.render ? `${g.title} (3D render)` : g.title }))}
        styles={{ container: { backgroundColor: 'rgba(20,20,20,.96)' } }} />
    </section>
  )
}
