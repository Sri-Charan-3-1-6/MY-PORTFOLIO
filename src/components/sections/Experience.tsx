import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section id="experience" className="section-padding" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="section-heading gradient-text mb-4">Experience</h2>
        <p className="section-subheading">
          {/* TODO: Add timeline */}
          Professional experience and roles — coming soon.
        </p>
      </motion.div>
    </section>
  )
}
