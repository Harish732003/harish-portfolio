import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import stackCrew from '../assets/stack-crew.jpg'
import { PORTFOLIO_CONFIG } from '../data/portfolio'

interface PlacedTool {
  name: string
  icon: string
  x: number // percent from left of 16:9 stage
  y: number // percent from top of 16:9 stage
  rot: number // degrees tilt
  size: number // percent width relative to stage (responsive!)
  floatClass: string
}

/**
 * Exact 16:9 constellation coordinates matching the uploaded reference:
 * 4 tilted floating clusters hovering directly above the 4 clay characters,
 * linked by delicate dashed SVG arcs, tiny pearl spheres & subtle 4-point sparkles.
 */
const PLACED_TOOLS: PlacedTool[] = [
  // Cluster 1: Slate-blue character (far left: 5 Lead Gen tools)
  { name: 'Apollo.io', icon: './tools/apollo.webp', x: 10.5, y: 20, rot: -12, size: 6.2, floatClass: 'animate-float-a' },
  { name: 'Clay', icon: './tools/clay.webp', x: 18.2, y: 15, rot: 10, size: 6.0, floatClass: 'animate-float-b' },
  { name: 'PhantomBuster', icon: './tools/phantombuster.webp', x: 15.2, y: 31, rot: -8, size: 6.1, floatClass: 'animate-float-c' },
  { name: 'ContactOut', icon: './tools/contactout.webp', x: 9.2, y: 39, rot: -12, size: 6.2, floatClass: 'animate-float-a' },
  { name: 'EmailAwesome', icon: './tools/emailawesome.webp', x: 20.6, y: 41, rot: 12, size: 6.2, floatClass: 'animate-float-b' },

  // Cluster 2: Ice-blue waving character (center-left: 8 Zoho / Docs / Sheets / Apps Script)
  { name: 'Zoho CRM', icon: './tools/zoho-crm.webp', x: 32.5, y: 12, rot: -10, size: 6.0, floatClass: 'animate-float-b' },
  { name: 'Zoho Sheet', icon: './tools/zoho-sheet.webp', x: 40.3, y: 10, rot: 10, size: 6.1, floatClass: 'animate-float-a' },
  { name: 'Zoho Flow', icon: './tools/zoho-flow.webp', x: 29.4, y: 27, rot: -12, size: 5.9, floatClass: 'animate-float-c' },
  { name: 'Zoho Recruit', icon: './tools/zoho-recruit.webp', x: 37.3, y: 25, rot: -6, size: 5.9, floatClass: 'animate-float-a' },
  { name: 'Zoho Desk', icon: './tools/zoho-desk.webp', x: 44.3, y: 23, rot: 10, size: 5.9, floatClass: 'animate-float-b' },
  { name: 'Google Docs', icon: './tools/docs.webp', x: 33.4, y: 40, rot: -10, size: 5.8, floatClass: 'animate-float-c' },
  { name: 'Microsoft Excel', icon: './tools/excel.webp', x: 41.0, y: 37, rot: 10, size: 5.8, floatClass: 'animate-float-a' },
  { name: 'Google Apps Script', icon: './tools/apps-script.webp', x: 46.8, y: 11, rot: 8, size: 5.1, floatClass: 'animate-float-c' },

  // Cluster 3: Cobalt-blue laptop character (center-right: 7 AI Models)
  { name: 'ChatGPT', icon: './tools/chatgpt.webp', x: 54.6, y: 13, rot: -8, size: 6.2, floatClass: 'animate-float-a' },
  { name: 'Google Gemini', icon: './tools/antigravity.webp', x: 62.3, y: 14, rot: 10, size: 6.1, floatClass: 'animate-float-b' },
  { name: 'Claude', icon: './tools/claude.webp', x: 52.0, y: 29, rot: -12, size: 6.0, floatClass: 'animate-float-c' },
  { name: 'Qwen', icon: './tools/qwen.webp', x: 59.0, y: 27, rot: -4, size: 5.9, floatClass: 'animate-float-a' },
  { name: 'Google Antigravity', icon: './tools/gemini.webp', x: 65.4, y: 28, rot: 10, size: 5.8, floatClass: 'animate-float-b' },
  { name: 'Microsoft Copilot', icon: './tools/copilot.webp', x: 55.0, y: 42, rot: -10, size: 5.8, floatClass: 'animate-float-c' },
  { name: 'Manus', icon: './tools/manus.webp', x: 62.2, y: 39, rot: 12, size: 5.7, floatClass: 'animate-float-a' },

  // Cluster 4: Tall obsidian character (far right: 9 Build / SEO / Analytics / Automation)
  { name: 'n8n', icon: './tools/n8n.webp', x: 74.0, y: 9, rot: -10, size: 6.0, floatClass: 'animate-float-b' },
  { name: 'Python', icon: './tools/python.webp', x: 81.3, y: 9, rot: 8, size: 6.1, floatClass: 'animate-float-a' },
  { name: 'GitHub', icon: './tools/github.webp', x: 86.4, y: 17, rot: 12, size: 6.0, floatClass: 'animate-float-c' },
  { name: 'Git', icon: './tools/git.webp', x: 72.0, y: 23, rot: -12, size: 5.7, floatClass: 'animate-float-a' },
  { name: 'Supabase', icon: './tools/supabase.webp', x: 78.6, y: 23, rot: 8, size: 5.9, floatClass: 'animate-float-b' },
  { name: 'Google Search Console (GSC)', icon: './tools/gsc.webp', x: 89.2, y: 29, rot: 10, size: 5.9, floatClass: 'animate-float-a' },
  { name: 'Microsoft Power Automate', icon: './tools/power-automate.webp', x: 71.2, y: 35, rot: -10, size: 5.6, floatClass: 'animate-float-c' },
  { name: 'Google Tag Manager', icon: './tools/gtm.webp', x: 84.4, y: 32, rot: -6, size: 5.6, floatClass: 'animate-float-b' },
  { name: 'Google Analytics', icon: './tools/ga.webp', x: 89.2, y: 42, rot: 10, size: 5.7, floatClass: 'animate-float-c' },
]

export function StackCharacters() {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const prefersReduced = useReducedMotion()
  const allTools = PORTFOLIO_CONFIG.stackGroups.flatMap((g) => g.items)

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 95%', 'end 15%'],
  })
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  })
  const artScale = useTransform(smoothScroll, [0, 0.5, 1], [0.97, 1, 1.02])
  const badgesY = useTransform(smoothScroll, [0, 1], [28, -26])
  const arcsY = useTransform(smoothScroll, [0, 1], [16, -14])

  return (
    <div ref={stageRef} className="relative mx-auto max-w-6xl">
      {/* Desktop / Tablet: EXACT 16:9 Scene Matching Uploaded Reference */}
      <div className="relative hidden overflow-hidden rounded-3xl bg-white sm:block">
        <div
          className="relative mx-auto aspect-[16/9] w-full overflow-hidden rounded-3xl border"
          style={{
            backgroundColor: '#FFFFFF',
            borderColor: 'var(--border)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {/* Base 4-character studio render anchored flush to the bottom with scroll scale */}
          <motion.img
            src={stackCrew}
            alt="Four minimalist 3D clay characters representing lead gen, Zoho ops, AI models, and build stacks"
            style={prefersReduced ? undefined : { scale: artScale }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full origin-bottom object-cover object-bottom"
          />

          {/* Delicate dashed connecting arcs, tiny pearl spheres & 4-point sparkles */}
          <motion.svg
            viewBox="0 0 1600 900"
            fill="none"
            style={prefersReduced ? undefined : { y: arcsY }}
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            aria-hidden="true"
          >
            {/* Dashed arc 1 -> Cluster 1 to Cluster 2 */}
            <path
              d="M 190 480 C 205 320, 300 265, 385 280 C 460 295, 480 185, 560 155"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />
            {/* Dashed arc 2 -> Cluster 2 to Cluster 3 */}
            <path
              d="M 710 155 C 790 120, 845 145, 895 225"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />
            {/* Dashed arc 3 -> Cluster 3 to Cluster 4 */}
            <path
              d="M 1030 390 C 1075 300, 1095 220, 1185 180"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />
            {/* Subtle lower curve under cluster 3 */}
            <path
              d="M 855 480 C 835 415, 845 360, 895 330"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />
            {/* Subtle pearl 3D spheres */}
            <circle cx="255" cy="145" r="7" fill="#E2E8F0" />
            <circle cx="145" cy="300" r="8" fill="#E2E8F0" />
            <circle cx="1210" cy="400" r="9" fill="#CBD5E1" />
            <circle cx="1465" cy="430" r="7" fill="#E2E8F0" />
            {/* Tiny 4-point sparkles around AI cluster */}
            <path
              d="M 995 100 L 999 112 L 1011 116 L 999 120 L 995 132 L 991 120 L 979 116 L 991 112 Z"
              fill="#CBD5E1"
            />
            <path
              d="M 845 375 L 848 384 L 857 387 L 848 390 L 845 399 L 842 390 L 833 387 L 842 384 Z"
              fill="#CBD5E1"
            />
            <path
              d="M 412 435 L 415 443 L 423 446 L 415 449 L 412 457 L 409 449 L 401 446 L 409 443 Z"
              fill="#CBD5E1"
            />
          </motion.svg>

          {/* All 29 REAL tilted floating 3D logo tiles with scroll parallax */}
          <motion.div
            style={prefersReduced ? undefined : { y: badgesY }}
            className="absolute inset-0 z-20"
          >
            {PLACED_TOOLS.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: prefersReduced ? 1 : 0, scale: prefersReduced ? 1 : 0.75 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(i * 0.018, 0.42),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group absolute"
                style={{
                  left: `${tool.x}%`,
                  top: `${tool.y}%`,
                  width: `${tool.size}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className={tool.floatClass}>
                  <div
                    className="aspect-square w-full overflow-hidden rounded-[22%] border bg-white p-[7%] shadow-[0_14px_28px_-10px_rgba(15,23,42,0.22),0_1px_0_rgba(255,255,255,0.95)_inset] transition-transform duration-250 ease-out group-hover:z-40 group-hover:scale-115"
                    style={{
                      borderColor: 'rgba(15, 23, 42, 0.08)',
                      transform: `rotate(${tool.rot}deg)`,
                    }}
                    title={tool.name}
                  >
                    <img
                      src={tool.icon}
                      alt={tool.name}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>

                {/* Tooltip label on hover */}
                <span className="pointer-events-none absolute -bottom-7 left-1/2 z-50 -translate-x-1/2 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium whitespace-nowrap text-slate-900 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Narrow Mobile (<640px): clean character showcase + 5-col floating icon grid */}
      <div
        className="overflow-hidden rounded-3xl border bg-white p-4 sm:hidden"
        style={{
          borderColor: 'var(--border)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="grid grid-cols-5 justify-items-center gap-2.5">
          {allTools.map((tool, i) => (
            <div
              key={tool.name}
              className="flex aspect-square w-12 items-center justify-center overflow-hidden rounded-[22%] border bg-white p-1 shadow-[0_6px_16px_-8px_rgba(15,23,42,0.2)]"
              style={{
                borderColor: 'rgba(15, 23, 42, 0.08)',
                transform: `rotate(${i % 2 === 0 ? -6 : 6}deg)`,
              }}
              title={tool.name}
            >
              <img
                src={tool.icon}
                alt={tool.name}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
          ))}
        </div>

        <img
          src={stackCrew}
          alt="Four minimalist 3D clay characters representing the tool stack"
          className="mx-auto mt-3 block w-full object-contain"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, #000 32%, #000 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 32%, #000 100%)',
          }}
        />
      </div>
    </div>
  )
}
