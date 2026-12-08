import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { SectionTitle } from './ui'

const faqs = [
  ['Which areas do you cover?', 'Our office is in Pratap Nagar and our project site is in Adil Nagar. We work across Lucknow, including Kursi Road, Vikas Nagar, Jankipuram, Aliganj and nearby developing areas.'],
  ['Do you help with registry and documentation?', 'Yes. We assist with title verification, sale deed drafting, registry at the sub-registrar office and mutation afterwards.'],
  ['Can you help me get a home loan?', 'We help you compare offers from banks and housing finance companies and prepare your documents for a faster approval.'],
  ['How do I list my property for sale or rent?', 'Call or WhatsApp us on +91 98384 40031, or email abuzar.ahmad2009@gmail.com. We will visit, understand your property and suggest the right price.'],
  ['Are site visits free?', 'Yes — we arrange site visits for shortlisted properties at a time that suits you.'],
]

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <SectionTitle center eyebrow="FAQ" title="Questions we hear often" />
        <div className="mt-12 divide-y divide-ink-900/10 rounded-3xl border border-ink-900/10">
          {faqs.map(([q, a], i) => (
            <div key={q}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left md:px-8">
                <span className="text-lg font-semibold">{q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-gold-600"><Plus size={18} /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-6 pb-6 leading-relaxed text-ink-700/80 md:px-8">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
