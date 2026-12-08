import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { ArrowUpRight } from 'lucide-react'
import { propertyTypes, company } from '../data'
import { SectionTitle } from './ui'

export default function Properties() {
  return (
    <section id="properties" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle eyebrow="What we offer" title={<>Property for every <span className="text-gold-600">stage of life</span></>} sub="Whether it's your first plot, a family home or space for your business, we'll show you options that fit your budget and your plans." />
      </div>
      <div className="mt-14 pl-5 md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        <Swiper modules={[Autoplay, Pagination]} spaceBetween={24} slidesPerView={1.15} autoplay={{ delay: 3500, pauseOnMouseEnter: true }} pagination={{ clickable: true }}
          breakpoints={{ 640: { slidesPerView: 2.1 }, 1024: { slidesPerView: 3.2 } }} className="!pb-14 !pr-5">
          {propertyTypes.map((p) => (
            <SwiperSlide key={p.title}>
              <article className="group relative h-[460px] overflow-hidden rounded-3xl bg-ink-900 shadow-xl">
                <img onError={(e) => (e.currentTarget.style.opacity = 0)} src={p.img} alt={p.title} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110 ${p.pos || ''}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">{p.tag}</span>
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <h3 className="font-display text-3xl font-bold text-white">{p.title}</h3>
                  <p className="mt-3 max-h-0 overflow-hidden text-white/75 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">{p.desc}</p>
                  <a href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hi, I'm interested in ${p.title}. Please share details.`)}`} target="_blank" rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-gold-400">Enquire now <ArrowUpRight size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
