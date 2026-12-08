import { useState } from 'react'
import { Phone, MapPin, Clock, MessageCircle, Send, Mail, LandPlot } from 'lucide-react'
import { company } from '../data'
import { Reveal, SectionTitle } from './ui'

export default function Contact() {
  const [f, setF] = useState({ name: '', phone: '', need: 'Buy a property', msg: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const text = `Hello Benesom Realtors,%0AName: ${f.name}%0APhone: ${f.phone}%0AI want to: ${f.need}%0A${f.msg}`
    window.open(`https://wa.me/${company.whatsapp}?text=${text.replace(/ /g, '%20')}`, '_blank')
  }
  const input = 'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder-white/40 outline-none transition focus:border-gold-400 focus:bg-white/10'
  const info = [
    { icon: Phone, label: 'Call us', value: company.phone, href: `tel:${company.phoneRaw}` },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us instantly', href: `https://wa.me/${company.whatsapp}` },
    { icon: Mail, label: 'Email', value: company.email, href: `mailto:${company.email}` },
    { icon: MapPin, label: 'Office', value: company.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}` },
    { icon: LandPlot, label: 'Project site', value: company.site, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.site)}` },
    { icon: Clock, label: 'Office hours', value: company.hours },
  ]
  return (
    <section id="contact" className="grain relative overflow-hidden bg-ink-950 py-24 md:py-32">
      <div className="absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-gold-500/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <SectionTitle light eyebrow="Get in touch" title={<>Let's find your <span className="gold-text">perfect property</span></>} sub="Call, WhatsApp, email or drop by our office in Pratap Nagar. We usually reply within the hour." />
          <div className="mt-10 space-y-4">
            {info.map(({ icon: Icon, label, value, href }, i) => {
              const Tag = href ? 'a' : 'div'
              return (
                <Reveal key={label} i={i}>
                  <Tag href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-gold-500/40">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-500/15 text-gold-400"><Icon size={22} /></span>
                    <span><span className="block text-xs uppercase tracking-wider text-white/50">{label}</span><span className="mt-0.5 block break-all font-medium text-white sm:break-normal">{value}</span></span>
                  </Tag>
                </Reveal>
              )
            })}
          </div>
        </div>
        <Reveal i={1}>
          <form onSubmit={submit} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 shadow-2xl backdrop-blur-xl md:p-10">
            <h3 className="font-display text-3xl font-bold text-white">Request a callback</h3>
            <p className="mt-2 text-sm text-white/60">Your details are sent to us on WhatsApp.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <input required value={f.name} onChange={set('name')} placeholder="Your name" className={input} />
              <input required type="tel" value={f.phone} onChange={set('phone')} placeholder="Phone number" className={input} />
              <select value={f.need} onChange={set('need')} className={`${input} sm:col-span-2 [&>option]:text-ink-900`}>
                {['Buy a property', 'Sell a property', 'Rent / Lease', 'Investment advice', 'Home loan help'].map((o) => <option key={o}>{o}</option>)}
              </select>
              <textarea rows={4} value={f.msg} onChange={set('msg')} placeholder="Tell us about your requirement (area, budget, size...)" className={`${input} resize-none sm:col-span-2`} />
            </div>
            <button className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 py-4 font-semibold text-ink-950 shadow-lg shadow-gold-500/25 transition hover:bg-gold-400">Send Enquiry <Send size={18} className="transition group-hover:translate-x-1" /></button>
          </form>
        </Reveal>
      </div>
      <Reveal className="relative mx-auto mt-16 max-w-7xl px-5 md:px-8">
        <iframe title="Office location" loading="lazy" className="h-80 w-full rounded-3xl border border-white/10 grayscale-[40%] invert-[90%] hue-rotate-180"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=15&output=embed`} />
      </Reveal>
    </section>
  )
}
