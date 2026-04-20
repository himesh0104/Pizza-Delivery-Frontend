import { motion } from 'framer-motion'
import { useState } from 'react'

const images = [
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
    alt: 'Restaurant interior with warm lighting',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    alt: 'Beautifully plated Italian dish',
    span: 'col-span-1 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&q=80',
    alt: 'Wood-fired oven with flames',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1600628421060-939639517883?w=600&q=80',
    alt: 'Fresh ingredients on kitchen counter',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
    alt: 'Elegant restaurant table setting',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80',
    alt: 'Fresh pizza from the oven',
    span: 'col-span-1 row-span-1',
  },
]

export default function GallerySection() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section id="gallery" className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="label-accent mb-3">L'Atmosfera</p>
          <h2 className="font-serif text-heading">
            The <span className="italic">Ambience</span>
          </h2>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              className={`relative overflow-hidden cursor-pointer ${img.span} ${
                i === 1 ? 'hidden md:block' : ''
              }`}
              style={{ aspectRatio: i === 1 ? 'auto' : '4/3' }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <motion.img
                src={img.src}
                alt={img.alt}
                className="img-cover"
                loading="lazy"
                animate={{
                  scale: hoveredIndex === i ? 1.08 : 1,
                }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Hover Overlay */}
              <motion.div
                initial={false}
                animate={{
                  opacity: hoveredIndex === i ? 1 : 0,
                }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 bg-charcoal/30 flex items-end p-6"
              >
                <p className="text-white/90 text-sm font-light tracking-wide">{img.alt}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
