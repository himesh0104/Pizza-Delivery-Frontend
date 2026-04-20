import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer id="footer" className="bg-charcoal text-cream">
      {/* Reservation CTA */}
      <div className="text-center py-20 md:py-28 px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-script text-gold text-xl mb-4"
        >
          Join us at the table
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-serif text-heading mb-6"
        >
          Reserve Your Evening
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-cream/60 max-w-md mx-auto mb-10 leading-relaxed"
        >
          Experience the warmth of Nonna's kitchen. Book your table and let us take you on a journey through Italy.
        </motion.p>
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          href="tel:+919876543210"
          className="inline-flex items-center gap-3 px-10 py-4 border border-gold/40 text-gold text-sm tracking-[0.2em] uppercase hover:bg-gold/10 transition-all duration-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
          </svg>
          Book a Table
        </motion.a>
      </div>

      {/* Divider */}
      <div className="mx-6 md:mx-12 lg:mx-24 h-[1px] bg-cream/10" />

      {/* Footer Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        {/* Brand */}
        <div>
          <h3 className="font-serif text-2xl mb-2">Si Nonna's</h3>
          <p className="font-script text-gold-muted text-sm mb-4">dal forno della nonna</p>
          <p className="text-cream/40 text-sm leading-relaxed max-w-xs">
            Artisan sourdough pizza, crafted with love and tradition. Every crust tells a story.
          </p>
        </div>

        {/* Location */}
        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase text-cream/30 mb-4">Visit Us</h4>
          <p className="text-cream/60 text-sm leading-relaxed mb-4">
            42, Heritage Lane<br />
            Koramangala, Bangalore<br />
            Karnataka 560034
          </p>
          <p className="text-cream/40 text-sm">
            <span className="text-cream/60">Mon – Sun</span><br />
            12:00 PM – 11:00 PM
          </p>
        </div>

        {/* Socials */}
        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase text-cream/30 mb-4">Connect</h4>
          <div className="flex flex-col gap-3">
            {['Instagram', 'Facebook', 'Twitter'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-cream/60 text-sm hover:text-gold transition-colors duration-300 inline-flex items-center gap-2 group"
              >
                <span className="w-4 h-[1px] bg-cream/20 group-hover:w-6 group-hover:bg-gold transition-all duration-300" />
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/5 px-6 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-2">
        <p className="text-cream/20 text-xs tracking-wider">
          © 2026 Si Nonna's. All rights reserved.
        </p>
        <p className="text-cream/20 text-xs font-script">
          Made with amore 🤍
        </p>
      </div>
    </footer>
  )
}
