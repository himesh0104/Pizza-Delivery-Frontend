import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function ExperienceSection() {
  const cards = [
    {
      title: 'The Dough',
      text: '48 hours of slow fermentation with our century-old sourdough starter. No shortcuts, no compromises.',
      accent: 'Our starter has been alive since 1967',
    },
    {
      title: 'The Fire',
      text: 'Our wood-fired oven reaches 485°C. Each pizza bakes in 90 seconds — blistered, charred, perfect.',
      accent: '90 seconds of controlled fire',
    },
    {
      title: 'The Ingredients',
      text: 'San Marzano tomatoes, buffalo mozzarella from Campania, single-estate olive oil from Puglia.',
      accent: 'Sourced, never settled',
    },
    {
      title: 'The Love',
      text: 'Every pizza is hand-stretched. Every dish is a letter from Nonna — written in flour, sealed with fire.',
      accent: 'From our hands to your table',
    },
  ]

  return (
    <section className="section-padding bg-cream-light">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 md:mb-24"
        >
          <motion.p variants={fadeUp} custom={0} className="label-accent mb-3">
            Dal Diario della Nonna
          </motion.p>
          <motion.h2 variants={fadeUp} custom={1} className="font-serif text-heading mx-auto">
            Fresh Out of<br />
            <span className="italic">Nonna's Diary</span>
          </motion.h2>
        </motion.div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`group p-8 md:p-12 border border-charcoal/8 bg-cream hover:bg-white transition-all duration-700 ${
                i === 1 ? 'md:translate-y-12' : ''
              } ${i === 2 ? 'md:-translate-y-6' : ''}`}
            >
              <div className="flex items-start justify-between mb-6">
                <span className="font-serif text-5xl md:text-6xl text-charcoal/5 group-hover:text-charcoal/10 transition-colors duration-700">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl mb-4 group-hover:text-olive transition-colors duration-500">
                {card.title}
              </h3>
              <p className="text-charcoal/60 leading-relaxed mb-6">
                {card.text}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-[1px] bg-gold-muted" />
                <p className="font-script text-gold text-sm">
                  {card.accent}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
