import * as RC from 'react-countup'
const CountUp = RC.default?.default ?? RC.default
import { useInView } from 'react-intersection-observer'
import { stats } from '../data'

export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  return (
    <section ref={ref} className="relative z-10 -mt-1 bg-navy-950 pb-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-4 mx-5 md:mx-auto">
        {stats.map((s) => (
          <div key={s.label} className="bg-navy-950 px-6 py-10 text-center">
            <div className="font-display text-4xl font-bold md:text-5xl gold-text">
              {inView ? <CountUp end={s.value} duration={2.4} /> : 0}{s.suffix}
            </div>
            <p className="mt-2 text-sm text-white/60">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
