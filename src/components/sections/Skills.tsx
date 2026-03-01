import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Brain, Layers, MessageSquare, Eye, Users, Network, Workflow,
  Code2, Braces, Coffee,
  Flame, Atom, Smartphone, Server, Rocket,
  Database, GitBranch, BookOpen, BarChart3,
  Bot, Zap, Cpu, HeartPulse, Mic,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

/* ═══════════════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════════════ */
interface Skill {
  name: string
  icon: LucideIcon | string
}

interface SkillCategory {
  name: string
  color: string
  skills: Skill[]
}

/* ═══════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════ */
const categories: SkillCategory[] = [
  {
    name: 'AI / ML',
    color: '#3B82F6',
    skills: [
      { name: 'Machine Learning', icon: Brain },
      { name: 'Deep Learning', icon: Layers },
      { name: 'NLP / LLMs', icon: MessageSquare },
      { name: 'Computer Vision', icon: Eye },
      { name: 'Multi-Agent AI', icon: Users },
      { name: 'CNN + LSTM', icon: Network },
      { name: 'LLM Orchestration', icon: Workflow },
    ],
  },
  {
    name: 'Languages',
    color: '#06B6D4',
    skills: [
      { name: 'Python', icon: '🐍' },
      { name: 'JavaScript', icon: '⚡' },
      { name: 'TypeScript', icon: Code2 },
      { name: 'C / C++', icon: Braces },
      { name: 'Java', icon: Coffee },
    ],
  },
  {
    name: 'Frameworks',
    color: '#8B5CF6',
    skills: [
      { name: 'TensorFlow', icon: '🧠' },
      { name: 'PyTorch', icon: Flame },
      { name: 'React.js', icon: Atom },
      { name: 'React Native', icon: Smartphone },
      { name: 'Node.js', icon: Server },
      { name: 'Express.js', icon: Rocket },
    ],
  },
  {
    name: 'Tools & Cloud',
    color: '#10B981',
    skills: [
      { name: 'Firebase', icon: '🔥' },
      { name: 'Supabase', icon: Database },
      { name: 'Git / GitHub', icon: GitBranch },
      { name: 'Vercel', icon: '▲' },
      { name: 'Google Colab', icon: BookOpen },
      { name: 'Jupyter', icon: BarChart3 },
    ],
  },
  {
    name: 'Specialties',
    color: '#F59E0B',
    skills: [
      { name: 'Agentic AI', icon: Bot },
      { name: 'Real-Time AI', icon: Zap },
      { name: 'Edge Computing', icon: Cpu },
      { name: 'Healthcare AI', icon: HeartPulse },
      { name: 'Voice AI', icon: Mic },
    ],
  },
]

const currentlyLearning = [
  'Kubernetes',
  'Docker',
  'LangChain',
  'AutoGen',
  'RAG Systems',
  'Vector Databases',
  'CrewAI',
  'Prompt Engineering',
  'MLOps',
  'ONNX Runtime',
  'Hugging Face',
  'Weights & Biases',
]

/* ═══════════════════════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════════════════════ */
const HEX_CLIP = 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'

/* ═══════════════════════════════════════════════════════════
   HEXAGON COMPONENT
   ═══════════════════════════════════════════════════════════ */
function Hexagon({
  skill,
  color,
  delay,
  inView,
}: {
  skill: Skill
  color: string
  delay: number
  inView: boolean
}) {
  const isIcon = typeof skill.icon !== 'string'
  const Icon = isIcon ? (skill.icon as LucideIcon) : null

  return (
    <motion.div
      className="relative group cursor-pointer"
      style={{ width: 120, height: 138 }}
      initial={{ opacity: 0, scale: 0, rotate: -30 }}
      animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
      transition={{
        delay,
        duration: 0.5,
        type: 'spring',
        stiffness: 260,
        damping: 20,
      }}
      whileHover={{ scale: 1.12, y: -6 }}
    >
      {/* Hover glow aura */}
      <div
        className="absolute -inset-4 opacity-0 group-hover:opacity-50 transition-opacity duration-500 blur-2xl"
        style={{ clipPath: HEX_CLIP, background: color }}
      />

      {/* Border hex — default */}
      <div
        className="absolute inset-0 transition-all duration-300"
        style={{
          clipPath: HEX_CLIP,
          background: `linear-gradient(135deg, ${color}35, ${color}10)`,
        }}
      />
      {/* Border hex — vivid on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          clipPath: HEX_CLIP,
          background: `linear-gradient(135deg, ${color}90, ${color}40)`,
        }}
      />

      {/* Content hex */}
      <div
        className="absolute inset-[1.5px] flex flex-col items-center justify-center"
        style={{ clipPath: HEX_CLIP, background: 'rgba(8, 8, 16, 0.92)' }}
      >
        {/* Inner radial glow on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at center, ${color}18, transparent 70%)`,
          }}
        />

        <div className="relative z-10 flex flex-col items-center gap-1.5">
          {Icon ? (
            <Icon
              className="w-7 h-7 transition-all duration-300 group-hover:scale-110"
              style={{ color }}
            />
          ) : (
            <span className="text-2xl transition-transform duration-300 group-hover:scale-110">
              {skill.icon as string}
            </span>
          )}
          <span className="text-[11px] font-medium text-ghost group-hover:text-white transition-colors duration-300 text-center leading-tight px-3">
            {skill.name}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════
   FLOATING SVG HEX — Background decoration
   ═══════════════════════════════════════════════════════════ */
function FloatingHexSVG({
  size,
  left,
  top,
  delay,
  color,
}: {
  size: number
  left: string
  top: string
  delay: number
  color: string
}) {
  return (
    <motion.svg
      className="absolute pointer-events-none"
      width={size}
      height={size * 1.15}
      viewBox="0 0 100 115"
      style={{ left, top }}
      animate={{ rotate: [0, 60, 0], y: [0, -15, 0] }}
      transition={{ duration: 25, repeat: Infinity, delay, ease: 'linear' }}
    >
      <polygon
        points="50,0 100,28.75 100,86.25 50,115 0,86.25 0,28.75"
        fill="none"
        stroke={color}
        strokeWidth="0.5"
        opacity="0.12"
      />
    </motion.svg>
  )
}

/* ═══════════════════════════════════════════════════════════
   CATEGORY GROUP — Header + honeycomb hex grid
   ═══════════════════════════════════════════════════════════ */
function CategoryGroup({
  category,
  globalDelay,
}: {
  category: SkillCategory
  globalDelay: number
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div ref={ref}>
      {/* Category label row */}
      <motion.div
        className="flex items-center gap-3 mb-8"
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: globalDelay }}
      >
        <div
          className="w-2.5 h-2.5 rounded-full shrink-0"
          style={{
            background: category.color,
            boxShadow: `0 0 12px ${category.color}80`,
          }}
        />
        <h3
          className="font-heading text-lg font-bold tracking-wide uppercase shrink-0"
          style={{ color: category.color }}
        >
          {category.name}
        </h3>
        <div
          className="flex-1 h-px"
          style={{
            background: `linear-gradient(to right, ${category.color}30, transparent)`,
          }}
        />
      </motion.div>

      {/* Honeycomb hex grid — alternating rows stagger */}
      <div className="flex flex-wrap justify-center">
        {category.skills.map((skill, i) => (
          <div
            key={skill.name}
            className="mx-1.5 mb-2"
            style={{ marginTop: i % 2 === 1 ? 35 : 0 }}
          >
            <Hexagon
              skill={skill}
              color={category.color}
              delay={i * 0.09}
              inView={inView}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   MAIN SKILLS SECTION
   ═══════════════════════════════════════════════════════════ */
export default function Skills() {
  const { ref: headerRef, inView: headerInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden"
      ref={headerRef}
    >
      {/* ── Ambient background blobs ── */}
      <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-electric/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-violet/[0.04] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan/[0.02] rounded-full blur-[150px] pointer-events-none" />

      {/* ── Floating hex outlines ── */}
      <FloatingHexSVG size={180} left="5%" top="10%" delay={0} color="#3B82F6" />
      <FloatingHexSVG size={120} left="85%" top="20%" delay={5} color="#8B5CF6" />
      <FloatingHexSVG size={150} left="90%" top="60%" delay={10} color="#06B6D4" />
      <FloatingHexSVG size={100} left="3%" top="70%" delay={15} color="#10B981" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* ── Section heading ── */}
        <motion.div className="text-center mb-20">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-electric/20 bg-electric/5 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={headerInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Cpu className="w-4 h-4 text-electric" />
            <span className="text-xs font-mono text-electric tracking-wider uppercase">
              Tech Arsenal
            </span>
          </motion.div>

          <motion.h2
            className="section-heading gradient-text mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.1,
              ease: [0.25, 0.46, 0.45, 0.94] as const,
            }}
          >
            Skills & Technologies
          </motion.h2>

          <motion.p
            className="section-subheading mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94] as const,
            }}
          >
            The tools and technologies I wield to build intelligent, real-world
            systems
          </motion.p>
        </motion.div>

        {/* ── Category hex grids ── */}
        <div className="space-y-16">
          {categories.map((cat, idx) => (
            <CategoryGroup
              key={cat.name}
              category={cat}
              globalDelay={idx * 0.05}
            />
          ))}
        </div>

        {/* ── Currently Learning ticker ── */}
        <motion.div
          className="mt-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94] as const,
          }}
        >
          <div className="flex items-center gap-3 mb-5">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-heading font-semibold text-amber-400 uppercase tracking-wider">
              Currently Learning
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-amber-400/30 to-transparent" />
          </div>

          <div className="relative overflow-hidden rounded-xl border border-white/[0.04] bg-space-50/50 py-4">
            {/* Fade edges */}
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-space to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-space to-transparent z-10 pointer-events-none" />

            <motion.div
              className="flex whitespace-nowrap"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            >
              {[...currentlyLearning, ...currentlyLearning].map((item, i) => (
                <span
                  key={i}
                  className="mx-4 text-ghost/70 text-sm font-mono tracking-wide"
                >
                  {item}
                  <span className="text-electric/30 ml-8">◆</span>
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
