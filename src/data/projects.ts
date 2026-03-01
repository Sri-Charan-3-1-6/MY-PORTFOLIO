/* ─── Project data for the portfolio ──────────────────── */

export interface Agent {
  emoji: string
  name: string
  desc: string
}

export interface PoemStep {
  emoji: string
  step: string
  title: string
  desc: string
}

export interface PoemTheme {
  emoji: string
  label: string
  color: string
}

export interface Project {
  id: string
  badge: string
  title: string
  subtitle: string
  description: string
  /** CSS color for hover glow */
  glowColor: string
  /** Tailwind classes for glow */
  glowClass: string
  accentClass: string
  tech: string[]
  featured?: boolean
  stats?: string
  agents?: Agent[]
  statusBadge?: string
  features?: string
  poemSteps?: PoemStep[]
  poemThemes?: PoemTheme[]
  poemDemo?: { input: string; theme: string; poem: string }
  uniqueAngle?: string
}

export const projects: Project[] = [
  /* ── 1. ElderAI Swarm ─────────────────────────────────── */
  {
    id: 'elderai',
    badge: '🏆 IIT Madras i-Summit 2026 Winner',
    title: 'ElderAI Swarm',
    subtitle: 'AI-Powered Elderly Care Platform',
    description:
      "5 specialized AI agents working as a swarm to care for India's 140M elderly citizens. Replaces ₹30K–60K/month human caretakers with 24/7 intelligent AI across Web, Android, iOS, and WearOS.",
    glowColor: 'rgba(59, 130, 246, 0.35)',
    glowClass: 'hover:shadow-[0_0_40px_rgba(59,130,246,0.25)]',
    accentClass: 'text-electric border-electric/30 bg-electric/5',
    tech: [
      'Python', 'React Native', 'React.js', 'WearOS',
      'CNN+LSTM', 'NLP', 'Firebase', 'Twilio', 'Supabase', 'Node.js',
    ],
    featured: true,
    stats: '5 Agents | 4 Platforms | 2-sec Emergency Response | 140M Target Users',
    agents: [
      { emoji: '💊', name: 'Medicine Buddy', desc: 'OCR prescription reader + multilingual voice reminders' },
      { emoji: '🚨', name: 'Emergency Responder', desc: 'CNN+LSTM fall detection in 2 seconds, auto calls family' },
      { emoji: '❤️', name: 'Health Guardian', desc: 'Continuous vitals monitoring + anomaly detection + family alerts' },
      { emoji: '💬', name: 'Daily Companion', desc: 'NLP mood detection + empathetic voice conversations' },
      { emoji: '📅', name: 'Life Coordinator', desc: 'Family coordination, schedules, inter-agent communication hub' },
    ],
    statusBadge: '🚀 In Incubation — StartupVisors Program',
  },

  /* ── 2. CivicEase ─────────────────────────────────────── */
  {
    id: 'civicease',
    badge: 'Google Startup School',
    title: 'CivicEase',
    subtitle: 'Voice-First AI for Government Services',
    description:
      "Helping India's low-literacy population access government services using only their voice — no reading or typing needed. Deployed live using Firebase Cloud Functions.",
    glowColor: 'rgba(6, 182, 212, 0.35)',
    glowClass: 'hover:shadow-[0_0_40px_rgba(6,182,212,0.25)]',
    accentClass: 'text-cyan border-cyan/30 bg-cyan/5',
    tech: ['React.js', 'Node.js', 'Firebase Cloud Functions', 'Voice AI', 'NLP', 'DigiLocker API'],
    features: '🗺️ Office Locator | 📝 AI Form Filling | 📄 DigiLocker Integration',
  },

  /* ── 3. SevaSaathi ────────────────────────────────────── */
  {
    id: 'sevasaathi',
    badge: 'AI for Bharat Hackathon',
    title: 'SevaSaathi',
    subtitle: 'Zero-Corruption Government Service AI',
    description:
      'Rural citizens navigate government schemes and file grievances in their local language. Zero digital literacy required. Designed to eliminate corruption in public service access.',
    glowColor: 'rgba(34, 197, 94, 0.35)',
    glowClass: 'hover:shadow-[0_0_40px_rgba(34,197,94,0.25)]',
    accentClass: 'text-green-400 border-green-400/30 bg-green-400/5',
    tech: ['Python', 'NLP', 'Multi-language Voice AI'],
  },

  /* ── 4. Multimodal Poetry AI ──────────────────────────── */
  {
    id: 'poetry-ai',
    badge: '✨ Personal Project',
    title: 'Multimodal Poetry AI',
    subtitle: 'Where Vision Meets Verse — AI That Creates Art',
    description:
      'An AI system that takes an image and/or text as input, deeply understands the scene using a Computer Vision pipeline, and generates beautifully crafted poems in multiple different themes and styles — each poem emotionally tuned to the input.',
    glowColor: 'rgba(139, 92, 246, 0.35)',
    glowClass: 'hover:shadow-[0_0_40px_rgba(139,92,246,0.25)]',
    accentClass: 'text-violet border-violet/30 bg-violet/5',
    tech: ['Python', 'LLMs', 'Computer Vision', 'NLP', 'Multimodal AI', 'Prompt Engineering'],
    poemSteps: [
      {
        emoji: '📸', step: 'Step 1', title: 'INPUT',
        desc: 'User uploads an image, types text, or provides both together',
      },
      {
        emoji: '🧠', step: 'Step 2', title: 'UNDERSTAND',
        desc: 'Computer Vision analyzes the image for objects, mood, colors, scene context; LLM processes the text meaning',
      },
      {
        emoji: '✍️', step: 'Step 3', title: 'CREATE',
        desc: 'Multimodal AI fuses visual + textual understanding and generates poems in multiple themes',
      },
    ],
    poemThemes: [
      { emoji: '🌙', label: 'Melancholic', color: 'border-blue-400/40 text-blue-300' },
      { emoji: '🔥', label: 'Passionate', color: 'border-red-400/40 text-red-300' },
      { emoji: '🌿', label: 'Peaceful', color: 'border-green-400/40 text-green-300' },
      { emoji: '🌩️', label: 'Dark & Stormy', color: 'border-gray-400/40 text-gray-300' },
      { emoji: '💫', label: 'Mystical', color: 'border-purple-400/40 text-purple-300' },
      { emoji: '🌸', label: 'Romantic', color: 'border-pink-400/40 text-pink-300' },
      { emoji: '💪', label: 'Motivational', color: 'border-yellow-400/40 text-yellow-300' },
    ],
    poemDemo: {
      input: '🖼️ Image: A rainy window at night',
      theme: '🌙 Melancholic',
      poem: 'Glass holds the sky\'s tears, / each drop a word unsaid, / the world blurs beyond the pane / like memories half-fled...',
    },
    uniqueAngle:
      'Most AI generates text OR analyzes images. This one does BOTH simultaneously — and creates art with 7 emotional themes from a single input.',
  },
]
