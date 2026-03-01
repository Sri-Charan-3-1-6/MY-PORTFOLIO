import { useState, useRef, useEffect, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Bot, User } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════════════ */
interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface KnowledgeEntry {
  keywords: string[]
  response: string
}

/* ═══════════════════════════════════════════════════════════
   LOCAL KNOWLEDGE BASE — No API key required!
   ═══════════════════════════════════════════════════════════ */
const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    keywords: ['iit madras', 'i-summit', 'isummit', 'summit', 'won', 'win', 'winner', 'competition', 'startup competition'],
    response: "Sri Charan won 1st place at the IIT Madras i-Summit 2026 startup competition with ElderAI Swarm — a 5-agent AI elderly care platform! It was a national-level competition with top innovators from across India. 🏆",
  },
  {
    keywords: ['iit kharagpur', 'i-summit 2025', 'finalist', 'kharagpur'],
    response: "Sri Charan was selected as a finalist at the prestigious i-Summit 2025 held at IIT Kharagpur, competing among top innovators nationwide! This was a major milestone in his journey. 🏅",
  },
  {
    keywords: ['elderai', 'elder ai', 'elderly', 'swarm', 'elder care', 'agents'],
    response: "ElderAI Swarm is Sri Charan's flagship project — a 5-agent AI elderly care platform that won IIT Madras i-Summit 2026. It uses multi-agent architecture to provide health monitoring, emergency SOS, medication reminders, emotional companionship, and family coordination for senior citizens. Currently in incubation at StartupVisors! 🚀",
  },
  {
    keywords: ['civicease', 'civic ease', 'government', 'voice', 'google startup'],
    response: "CivicEase is a voice-first AI platform for government services, built during Google Startup School. It helps citizens navigate complex bureaucratic processes through natural voice interactions, making government services accessible to everyone! 🎙️",
  },
  {
    keywords: ['sevasaathi', 'seva saathi', 'bharat', 'rural'],
    response: "SevaSaathi is an AI-powered platform built for the AI for Bharat hackathon, designed to bring government services to rural India. It bridges the digital divide by making schemes and services accessible in local languages! 🇮🇳",
  },
  {
    keywords: ['poetry', 'poem', 'multimodal', 'emotional'],
    response: "The Multimodal Poetry AI is a creative project that generates poems in 7 emotional themes from images and text. It combines Computer Vision and Large Language Models to create beautiful, emotionally resonant poetry! ✨",
  },
  {
    keywords: ['skill', 'tech', 'stack', 'technology', 'languages', 'tools', 'framework'],
    response: "Sri Charan is skilled in Python, React, TypeScript, TensorFlow, PyTorch, Firebase, and more. His expertise spans NLP, Computer Vision, Multi-Agent AI systems, and full-stack development. He's constantly learning and building! 💻",
  },
  {
    keywords: ['project', 'built', 'build', 'portfolio', 'work'],
    response: "Sri Charan has built 4 major projects: ElderAI Swarm (5-agent elderly care AI, IIT Madras winner), CivicEase (voice-first govt services, Google Startup School), SevaSaathi (AI for rural India), and Multimodal Poetry AI (creative AI with CV + LLMs). Check out the Projects section for details! 🚀",
  },
  {
    keywords: ['intern', 'job', 'hire', 'hiring', 'opportunity', 'open to', 'available', 'looking for', 'work with'],
    response: "Yes! Sri Charan is actively open to AI/ML research internships and collaboration opportunities. He brings hands-on experience with multi-agent AI, NLP, and Computer Vision. Reach out at sricharanpittasp6@gmail.com! 📧",
  },
  {
    keywords: ['education', 'college', 'university', 'study', 'degree', 'btech', 'b.tech', 'marwadi'],
    response: "Sri Charan is a 2nd year B.Tech AI/ML student at Marwadi University, Rajkot. He started his engineering journey in 2024 and has been making waves in the AI/ML space ever since! 🎓",
  },
  {
    keywords: ['startupvisors', 'incubat', 'startup', 'founder', 'team'],
    response: "Sri Charan is part of the StartupVisors incubation program where he leads a 3-member team working on ElderAI Swarm. The program supports early-stage AI startups with mentorship and resources! 🌱",
  },
  {
    keywords: ['smarted', 'internship', 'ml internship', 'experience'],
    response: "Sri Charan completed an ML internship at SmartED, where he built machine learning models for ed-tech. He worked on CNN architectures, data pipelines, and model deployment — gaining solid industry experience! 💼",
  },
  {
    keywords: ['contact', 'email', 'reach', 'connect', 'touch'],
    response: "You can reach Sri Charan at sricharanpittasp6@gmail.com. He's always open to discussing AI projects, research collaborations, or internship opportunities! Feel free to also check the Contact section on this page. 📬",
  },
  {
    keywords: ['gemini', 'google', 'certification', 'certified', 'program'],
    response: "Sri Charan earned the Google Gemini University Student Program certification, mastering prompt engineering and multimodal AI development through Google's prestigious program! 📜",
  },
  {
    keywords: ['hackathon', 'participated', 'compete'],
    response: "Sri Charan has participated in 10+ hackathons and won 1! His biggest win was at IIT Madras i-Summit 2026 with ElderAI Swarm. He was also a finalist at i-Summit 2025 at IIT Kharagpur. 🏆",
  },
  {
    keywords: ['who', 'about', 'tell me about', 'charan', 'sri charan', 'introduce'],
    response: "Pitta Sri Charan is a 2nd year B.Tech AI/ML student at Marwadi University and the winner of IIT Madras i-Summit 2026. He's the founder of ElderAI Swarm, a 5-agent AI elderly care platform, and has built multiple AI projects across healthcare, government services, and creative AI. He's passionate about using AI for social impact! 🚀",
  },
  {
    keywords: ['hello', 'hi', 'hey', 'sup', 'howdy', 'greet'],
    response: "Hey there! 👋 I'm Charan's AI assistant. I can tell you about his projects, skills, achievements, or how to get in touch. What would you like to know?",
  },
]

const FALLBACK_RESPONSES = [
  "That's interesting! I'm best at answering questions about Sri Charan's projects, skills, and achievements. Try asking about ElderAI Swarm, his IIT Madras win, or his tech stack! 🤖",
  "I'm not sure about that, but I'd love to tell you about Sri Charan's work! Ask me about his projects, hackathon wins, or internship availability! 🚀",
  "Great question! I'm focused on Sri Charan's portfolio though. Want to know about his AI projects, skills, or achievements? Just ask! ✨",
]

function getLocalResponse(query: string): string {
  const lower = query.toLowerCase()

  // Score each knowledge entry based on keyword matches
  let bestMatch: KnowledgeEntry | null = null
  let bestScore = 0

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0
    for (const keyword of entry.keywords) {
      if (lower.includes(keyword)) {
        score += keyword.length // Longer keyword matches = more specific
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestMatch = entry
    }
  }

  if (bestMatch && bestScore > 0) {
    return bestMatch.response
  }

  // Return a random fallback
  return FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)]
}

const MAX_MESSAGES = 10

const SUGGESTED_QUESTIONS = [
  'What did he win at IIT Madras?',
  'Tell me about ElderAI Swarm',
  'What are his skills?',
  'Is he open to internships?',
]

/* ═══════════════════════════════════════════════════════════
   TYPING INDICATOR
   ═══════════════════════════════════════════════════════════ */
function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-2 h-2 rounded-full bg-electric/60"
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.15,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   CHAT WIDGET
   ═══════════════════════════════════════════════════════════ */
export default function AIChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [msgCount, setMsgCount] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, loading])

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading || msgCount >= MAX_MESSAGES) return

    const userMsg: Message = { role: 'user', content: text.trim() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setMsgCount((c) => c + 1)
    setLoading(true)

    // Simulate a brief "thinking" delay for natural feel
    await new Promise((resolve) => setTimeout(resolve, 600 + Math.random() * 800))

    const reply = getLocalResponse(text.trim())
    setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    setLoading(false)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <>
      {/* ── Floating trigger button ── */}
      <AnimatePresence>
        {!open && (
          <motion.button
            onClick={() => setOpen(true)}
            className="fixed bottom-[4.5rem] right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full font-heading font-semibold text-xs tracking-wider border border-cyan/30 bg-space-100/80 backdrop-blur-md text-cyan hover:bg-cyan/10 hover:border-cyan/50 transition-all duration-300 group"
            style={{
              boxShadow: '0 0 20px rgba(6, 182, 212, 0.15)',
            }}
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 30px rgba(6, 182, 212, 0.3)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Bot className="w-4 h-4" />
            <span className="hidden sm:inline">Ask AI About Me</span>
            <span className="sm:hidden">AI Chat</span>
            <span className="text-base">🤖</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Chat drawer ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed bottom-6 right-6 z-[60] w-[360px] max-w-[calc(100vw-2rem)] flex flex-col rounded-2xl border border-white/[0.08] overflow-hidden"
            style={{
              height: 520,
              maxHeight: 'calc(100vh - 6rem)',
              background: 'rgba(8, 8, 16, 0.92)',
              backdropFilter: 'blur(20px) saturate(180%)',
              boxShadow:
                '0 0 40px rgba(6, 182, 212, 0.1), 0 25px 50px rgba(0,0,0,0.5)',
            }}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{
              duration: 0.3,
              ease: [0.25, 0.46, 0.45, 0.94] as const,
            }}
          >
            {/* ── Header ── */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-cyan" />
                </div>
                <div>
                  <p className="text-sm font-heading font-semibold text-white">
                    Charan's AI Assistant
                  </p>
                  <p className="text-[10px] font-mono text-cyan/60 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                    Online • Ask me anything
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-ghost/50 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/[0.05]"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* ── Messages area ── */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scroll-smooth"
              style={{ scrollbarWidth: 'thin' }}
            >
              {/* Welcome message */}
              {messages.length === 0 && !loading && (
                <div className="space-y-4">
                  <div className="flex gap-2.5">
                    <div className="w-6 h-6 rounded-md bg-cyan/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5 text-cyan" />
                    </div>
                    <div className="rounded-xl rounded-tl-sm bg-space-200/80 border border-white/[0.04] px-3.5 py-2.5 text-sm text-ghost leading-relaxed max-w-[85%]">
                      Hi! I'm Sri Charan's AI assistant. Ask me anything about
                      his projects, skills, achievements, or availability! 🚀
                    </div>
                  </div>

                  {/* Suggested questions */}
                  <div className="flex flex-wrap gap-1.5 pl-8">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="text-[11px] font-mono px-2.5 py-1.5 rounded-lg border border-cyan/15 bg-cyan/5 text-cyan/70 hover:bg-cyan/10 hover:text-cyan hover:border-cyan/30 transition-all duration-200"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat messages */}
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  className={`flex gap-2.5 ${
                    msg.role === 'user' ? 'flex-row-reverse' : ''
                  }`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Avatar */}
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      msg.role === 'user'
                        ? 'bg-electric/10'
                        : 'bg-cyan/10'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <User className="w-3.5 h-3.5 text-electric" />
                    ) : (
                      <Bot className="w-3.5 h-3.5 text-cyan" />
                    )}
                  </div>

                  {/* Bubble */}
                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-sm leading-relaxed max-w-[80%] ${
                      msg.role === 'user'
                        ? 'rounded-tr-sm bg-electric/15 border border-electric/20 text-white'
                        : 'rounded-tl-sm bg-space-200/80 border border-white/[0.04] text-ghost'
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <div className="flex gap-2.5">
                  <div className="w-6 h-6 rounded-md bg-cyan/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5 text-cyan" />
                  </div>
                  <div className="rounded-xl rounded-tl-sm bg-space-200/80 border border-white/[0.04]">
                    <TypingDots />
                  </div>
                </div>
              )}
            </div>

            {/* ── Input area ── */}
            <div className="px-3 py-3 border-t border-white/[0.06]">
              {msgCount >= MAX_MESSAGES ? (
                <p className="text-center text-ghost/50 text-xs font-mono py-2">
                  Session limit reached — email{' '}
                  <a
                    href="mailto:sricharanpittasp6@gmail.com"
                    className="text-cyan hover:underline"
                  >
                    sricharanpittasp6@gmail.com
                  </a>{' '}
                  for more!
                </p>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Sri Charan..."
                    disabled={loading}
                    className="flex-1 bg-space-200/60 border border-white/[0.06] rounded-lg px-3 py-2 text-sm text-white placeholder-ghost/30 font-body outline-none transition-all focus:border-cyan/30 focus:shadow-[0_0_12px_rgba(6,182,212,0.08)] disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    className="w-9 h-9 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan hover:bg-cyan/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}

              {/* Remaining messages indicator */}
              {msgCount > 0 && msgCount < MAX_MESSAGES && (
                <p className="text-[10px] text-ghost/30 font-mono text-center mt-1.5">
                  {MAX_MESSAGES - msgCount} message{MAX_MESSAGES - msgCount > 1 ? 's' : ''} remaining
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
