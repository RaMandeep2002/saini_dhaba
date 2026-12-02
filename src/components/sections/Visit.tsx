import { motion } from 'framer-motion'
import { site, links } from '../../data/site'
import { scrollToId } from '../../lib/scroll'
import { Bag, Calendar, Clock, Phone, Pin } from '../ui/Icons'

/** SCENE 6 — the camera pulls back out to the highway. Address, hours, phone and map. */
export default function Visit() {
  return (
    <section id="visit" className="relative z-10 min-h-[150vh] pt-[40vh]" aria-labelledby="visit-title">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-night to-transparent" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="glass max-w-3xl rounded-3xl p-6 sm:p-10"
        >
          <p className="eyebrow">VISIT US</p>
          <h2 id="visit-title" className="section-title mt-2">
            Milde haan, highway te!
          </h2>
          <p className="mt-2 text-cream/70">See you on the highway — the lights stay on till late.</p>

          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="flex items-center gap-2 text-sm font-bold text-turmeric">
                <Pin size={18} /> Address
              </dt>
              <dd className="mt-2 not-italic text-cream/85">
                <address className="not-italic">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.line3}
                </address>
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-sm font-bold text-turmeric">
                <Clock size={18} /> Hours
              </dt>
              <dd className="mt-2 text-cream/85">
                Open daily
                <br />
                Closes 11:30 PM
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-sm font-bold text-turmeric">
                <Phone size={18} /> Phone
              </dt>
              <dd className="mt-2">
                <a href={links.call} className="font-display text-2xl text-cream underline-offset-4 hover:text-turmeric hover:underline">
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn-primary" href={links.directions} target="_blank" rel="noreferrer">
              <Pin size={18} /> Get Directions
            </a>
            <a className="btn-ember" href={links.reserve()} target="_blank" rel="noreferrer">
              <Calendar size={18} /> Reserve a Table
            </a>
            {site.orderOnlineUrl ? (
              <a className="btn-ghost" href={site.orderOnlineUrl} target="_blank" rel="noreferrer">
                <Bag size={18} /> Order Online
              </a>
            ) : (
              <button className="btn-ghost" onClick={() => scrollToId('menu')}>
                <Bag size={18} /> Order Online
              </button>
            )}
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-cream/10 bg-charcoal">
            <iframe
              title="Map showing Saini Dhaba, Daun, Mohali"
              src={links.mapEmbed}
              className="h-72 w-full sm:h-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ filter: 'invert(.9) hue-rotate(180deg) saturate(.7) contrast(.9)' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
