import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function StorySection() {
  return (
    <section id="story" className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        {/* Section Label */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 md:mb-24"
        >
          <motion.p variants={fadeUp} custom={0} className="label-accent mb-3">
            La Nostra Storia
          </motion.p>
          <motion.h2 variants={fadeUp} custom={1} className="font-serif text-heading max-w-xl">
            A Story Written<br />
            <span className="italic">in Dough</span>
          </motion.h2>
        </motion.div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=800&q=80"
                alt="Pizza being prepared in a traditional oven"
                className="img-cover hover:scale-105 transition-transform duration-[1.5s] ease-premium"
                loading="lazy"
              />
            </div>
            {/* Handwritten Annotation */}
            <motion.div
              initial={{ opacity: 0, rotate: -5 }}
              whileInView={{ opacity: 1, rotate: -3 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-6 -right-4 md:-right-8 bg-cream px-6 py-4 shadow-lg"
            >
              <p className="font-script text-olive text-lg md:text-xl">
                "48 hours of love"
              </p>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:pl-8"
          >
            <motion.div variants={fadeUp} custom={0} className="divider-gold mb-8" />

            <motion.p variants={fadeUp} custom={1} className="text-charcoal/80 leading-[1.9] mb-6 text-base md:text-lg">
              Every morning, before the sun rises over Bangalore, our bakers begin a ritual passed down through generations. 
              The dough is mixed, folded with care, and left to proof for <strong className="font-medium text-charcoal">48 hours</strong> — 
              a slow fermentation that creates the signature tang and texture of our sourdough.
            </motion.p>

            <motion.p variants={fadeUp} custom={2} className="text-charcoal/80 leading-[1.9] mb-6 text-base md:text-lg">
              Our recipes came to India in a handwritten notebook, carried by Nonna herself. 
              Stained pages filled with measurements in handfuls and pinches, temperatures judged by 
              the touch of a hand on the oven wall.
            </motion.p>

            <motion.p variants={fadeUp} custom={3} className="text-charcoal/60 leading-[1.9] mb-8 text-base">
              We source San Marzano tomatoes from the volcanic soils of Campania, 
              fior di latte from local dairies, and our olive oil from a single estate in Puglia.
            </motion.p>

            <motion.div variants={fadeUp} custom={4} className="flex items-center gap-4">
              <div className="divider-gold" />
              <p className="font-script text-gold text-base">
                — From Nonna's diary, 1967
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 md:mt-28 pt-16 border-t border-charcoal/10"
        >
          {[
            { number: '48h', label: 'Slow Fermentation' },
            { number: '4th', label: 'Generation Recipe' },
            { number: '100%', label: 'Sourdough' },
            { number: '∞', label: 'Amore' },
          ].map((stat, i) => (
            <motion.div key={stat.label} variants={fadeUp} custom={i} className="text-center">
              <p className="font-serif text-3xl md:text-4xl text-charcoal mb-2">{stat.number}</p>
              <p className="text-xs tracking-[0.15em] uppercase text-charcoal/40">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
