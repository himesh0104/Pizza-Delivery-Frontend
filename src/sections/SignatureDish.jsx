import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function SignatureDish() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1])
  const textY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])

  return (
    <section ref={ref} className="relative h-[80vh] md:h-screen overflow-hidden bg-charcoal">
      {/* Background Image with Zoom */}
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1920&q=80"
          alt="Truffle Burrata Sourdough Pizza"
          className="img-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent" />
        <div className="absolute inset-0 bg-charcoal/20" />
      </motion.div>

      {/* Text Content */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 h-full flex items-center"
      >
        <div className="section-padding max-w-3xl">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-script text-gold-light text-lg md:text-xl mb-4"
          >
            La Nostra Firma
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-display text-white mb-6"
          >
            Truffle<br />
            <span className="italic text-gold-light">Burrata</span><br />
            Sourdough
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-white/60 text-base md:text-lg max-w-md leading-relaxed mb-8"
          >
            Creamy burrata meets the earthy richness of black truffle, 
            atop our signature 48-hour fermented sourdough crust. 
            Finished with wild rocket and aged parmesan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex items-center gap-6"
          >
            <span className="font-serif text-3xl text-gold">₹950</span>
            <button
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 border border-white/30 text-white text-sm tracking-[0.15em] uppercase hover:bg-white hover:text-charcoal transition-all duration-500"
            >
              View Menu
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative Corner */}
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 hidden md:block">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-right"
        >
          <p className="font-script text-white/30 text-sm">Our Signature</p>
          <p className="font-serif text-white/20 text-xs tracking-[0.2em] uppercase mt-1">Est. 1967</p>
        </motion.div>
      </div>
    </section>
  )
}
