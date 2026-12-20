import { useEffect, useRef } from 'react'

interface SilkGradientHeroProps {
  theme: 'light' | 'dark'
  className?: string
}

const LIGHT_PALETTE: [number, number, number][] = [
  [255, 255, 255], // #FFFFFF pure white crest
  [244, 248, 255], // #F4F8FF whisper ice
  [219, 234, 254], // #DBEAFE soft sky blue
  [147, 197, 253], // #93C5FD clear sky blue
  [59, 130, 246],  // #3B82F6 electric blue
]

const DARK_PALETTE: [number, number, number][] = [
  [5, 7, 11],      // #05070B deep obsidian
  [11, 22, 44],    // #0B162C midnight navy
  [29, 78, 216],   // #1D4ED8 royal cobalt
  [59, 130, 246],  // #3B82F6 electric blue
  [191, 219, 254], // #BFDBFE luminous ice crest
]

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

// Faithful cloth-fold silk shader adapted from the user's gradient engine math
const FRAG_SRC = `
precision highp float;
uniform vec2 u_res;
uniform float u_angle, u_folds, u_drape, u_tension, u_depth, u_zoom, u_phase, u_time;
uniform float u_sheen, u_thread, u_glow, u_isDark;
uniform vec3 u_light;
uniform sampler2D u_palette;

vec2 clothCoordinates(vec2 xy) {
  float ca = cos(u_angle), sa = sin(u_angle);
  float u = (xy.x * ca + xy.y * sa) / u_zoom;
  float v = (-xy.x * sa + xy.y * ca) / u_zoom;
  float ph = u_phase, t = u_time;
  float a = 0.35 + u_drape * 0.3000;
  float wu = a * sin(1.9 * v + 0.6 * u + ph + t) + 0.0500 * sin(4.1 * v - 1.3 * u + ph * 0.7 - t * 0.6);
  float wv = a * 0.6 * sin(1.7 * u - 0.5 * v + ph * 1.3 - t * 0.8) + 0.0500 * sin(3.7 * u + 1.1 * v + ph * 0.4 + t * 0.5);
  u += wu; v += wv;
  float pull = (v + 0.45) * 1.7;
  float spread = 1.0 - u_tension * 0.5 * exp(-pull * pull);
  return vec2(((u + 0.2) / spread - 0.2) * u_folds, v);
}

float cloth(vec2 xy) {
  const float TAU = 6.28318530718;
  vec2 coord = clothCoordinates(xy);
  float lane0 = coord.x, v = coord.y, ph = u_phase;
  float lane = lane0 + 0.4500 * sin(lane0 * 0.53 + v * 0.7 + ph) + 0.1 * sin(lane0 * 1.31 - v * 1.1 + ph * 0.6 + u_time * 0.5);
  float lp = lane * 0.3500;
  float rolled = lp + 0.0500 * sin(TAU * lp + ph * 0.4);
  float amp = 0.6 + 0.4000 * sin(lane * 0.71 + v * 0.9 + ph * 1.3);
  float along = 0.8 + 0.2 * sin(v * 2.4 + lane * 0.4 + u_time * 0.3);
  float h = amp * along * (0.5 + 0.5 * cos(TAU * rolled));
  float mask = 0.5 + 0.5 * sin(lane * 0.37 + v * 1.7 + ph * 0.8);
  h += u_tension * 0.0300 * mask * (0.5 + 0.5 * cos(TAU * (lp * 2.6 + 0.25 * sin(v * 2.1 + ph))));
  h += u_drape * 0.6000 * sin(lane / u_folds * 2.0 + v * 1.3 + ph);
  return u_depth * (0.42 / sqrt(u_folds)) * h;
}

vec3 pal(float t) {
  return texture2D(u_palette, vec2(clamp(t, 0.0, 1.0) * 0.99609375 + 0.001953125, 0.5)).rgb;
}

void main() {
  float aspect = u_res.x / u_res.y;
  float fit = min(1.0, 1.6 / aspect);
  vec2 p = (vec2(gl_FragCoord.x / u_res.x, gl_FragCoord.y / u_res.y) - 0.5) * vec2(aspect, 1.0) * fit * 2.0;

  float eps = 0.003;
  float h = cloth(p);
  float hx = cloth(p + vec2(eps, 0.0));
  float hy = cloth(p + vec2(0.0, eps));
  vec3 n = normalize(vec3((h - hx) / eps, (h - hy) / eps, 1.0));

  vec3 l = normalize(u_light);
  vec3 v = vec3(0.0, 0.0, 1.0);
  vec3 halfV = normalize(l + v);

  float ndl = max(0.0, dot(n, l));
  float wrap = max(0.0, (dot(n, l) + 0.42) / 1.42);
  float spec = pow(max(0.0, dot(n, halfV)), 26.0);
  float flank = pow(1.0 - max(0.0, n.z), 3.2);
  float rim = pow(1.0 - max(0.0, dot(n, v)), 2.5);

  float bodyT = clamp(0.14 + wrap * 0.58 + h * 1.4, 0.0, 1.0);
  vec3 baseCol = pal(bodyT);

  // Subtle woven silk sheen
  float weave = sin(gl_FragCoord.x * 0.72 + gl_FragCoord.y * 0.14) * sin(gl_FragCoord.y * 0.72);
  baseCol += weave * 0.008 * u_thread;

  // Specular crest + blue glow rim
  vec3 sheenCol = mix(pal(0.95), vec3(1.0), 0.55);
  vec3 col = baseCol * (0.86 + 0.22 * ndl);
  col += sheenCol * spec * 0.28 * u_sheen;
  col += pal(0.88) * flank * 0.16 * u_glow;
  col += vec3(0.88, 0.94, 1.0) * rim * 0.08 * u_glow;

  // Keep light mode airy and high-contrast for dark #0A0A0A hero headline
  if (u_isDark < 0.5) {
    col = mix(vec3(1.0), col, 0.56);
    float centerLift = smoothstep(0.95, 0.18, length((vec2(gl_FragCoord.x / u_res.x, gl_FragCoord.y / u_res.y) - vec2(0.5, 0.58)) * vec2(1.15, 1.35)));
    col = mix(col, vec3(1.0), centerLift * 0.55);
  } else {
    float centerDim = smoothstep(0.95, 0.2, length((vec2(gl_FragCoord.x / u_res.x, gl_FragCoord.y / u_res.y) - vec2(0.5, 0.56)) * vec2(1.15, 1.35)));
    col = mix(col, vec3(0.025, 0.035, 0.06), centerDim * 0.64);
  }

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`

function buildPaletteData(stops: [number, number, number][]): Uint8Array {
  const width = 256
  const data = new Uint8Array(width * 4)
  const segments = stops.length - 1
  for (let i = 0; i < width; i++) {
    const t = (i / (width - 1)) * segments
    const idx = Math.min(Math.floor(t), segments - 1)
    const f = t - idx
    const s = f * f * (3 - 2 * f)
    const a = stops[idx]
    const b = stops[idx + 1]
    data[i * 4 + 0] = Math.round(a[0] + (b[0] - a[0]) * s)
    data[i * 4 + 1] = Math.round(a[1] + (b[1] - a[1]) * s)
    data[i * 4 + 2] = Math.round(a[2] + (b[2] - a[2]) * s)
    data[i * 4 + 3] = 255
  }
  return data
}

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh)
    return null
  }
  return sh
}

export function SilkGradientHero({ theme, className }: SilkGradientHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const themeRef = useRef(theme)

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl =
      canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' }) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null)
    if (!gl) return

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs || !fs) return

    const prog = gl.createProgram()
    if (!prog) return
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

    let uploadedTheme: 'light' | 'dark' | null = null
    const syncPalette = (t: 'light' | 'dark') => {
      if (uploadedTheme === t) return
      uploadedTheme = t
      const bytes = buildPaletteData(t === 'dark' ? DARK_PALETTE : LIGHT_PALETTE)
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, bytes)
    }

    const u = (name: string) => gl.getUniformLocation(prog, name)
    const uRes = u('u_res')
    const uAngle = u('u_angle')
    const uFolds = u('u_folds')
    const uDrape = u('u_drape')
    const uTension = u('u_tension')
    const uDepth = u('u_depth')
    const uZoom = u('u_zoom')
    const uPhase = u('u_phase')
    const uTime = u('u_time')
    const uSheen = u('u_sheen')
    const uThread = u('u_thread')
    const uGlow = u('u_glow')
    const uIsDark = u('u_isDark')
    const uLight = u('u_light')

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      // Smooth low-frequency cloth folds look even silkier at ~0.72x scale while keeping 60fps on laptops/mobile
      const scale = Math.min(window.devicePixelRatio || 1, 1.0) * 0.72
      const w = Math.max(1, Math.round(rect.width * scale))
      const h = Math.max(1, Math.round(rect.height * scale))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let visible = true
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
    })
    io.observe(canvas)

    let rafId = 0
    const t0 = performance.now()

    const renderFrame = (now: number) => {
      const curTheme = themeRef.current
      syncPalette(curTheme)

      const elapsed = reduced ? 0 : (now - t0) / 1000
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uAngle, (26 * Math.PI) / 180)
      gl.uniform1f(uFolds, 6.2)
      gl.uniform1f(uDrape, 0.58)
      gl.uniform1f(uTension, 0.42)
      gl.uniform1f(uDepth, 0.62)
      gl.uniform1f(uZoom, 1.28)
      gl.uniform1f(uPhase, 12 * 1.618034)
      gl.uniform1f(uTime, elapsed * 0.14)
      gl.uniform1f(uSheen, curTheme === 'dark' ? 1.1 : 0.85)
      gl.uniform1f(uThread, 1.0)
      gl.uniform1f(uGlow, 1.0)
      gl.uniform1f(uIsDark, curTheme === 'dark' ? 1.0 : 0.0)
      gl.uniform3f(uLight, -0.45, 0.55, 0.72)

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    const loop = (now: number) => {
      if (visible) renderFrame(now)
      if (!reduced) rafId = requestAnimationFrame(loop)
    }

    // Immediate first frame
    renderFrame(t0)
    if (!reduced) {
      rafId = requestAnimationFrame(loop)
    }

    // Re-render on theme change even when reduced motion stops the loop
    const themeWatcher = new MutationObserver(() => {
      if (reduced) renderFrame(performance.now())
    })
    themeWatcher.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      themeWatcher.disconnect()
      gl.deleteTexture(tex)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`}
      style={{
        background:
          theme === 'dark'
            ? 'radial-gradient(ellipse 90% 70% at 50% 45%, #1D4ED8 0%, #0B162C 45%, #07090D 100%)'
            : 'radial-gradient(ellipse 90% 70% at 50% 45%, #FFFFFF 0%, #EFF6FF 45%, #DBEAFE 100%)',
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Smooth edge fade dissolving cleanly into canvas below & top */}
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background: 'linear-gradient(to top, var(--bg) 0%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-14"
        style={{
          background: 'linear-gradient(to bottom, var(--bg) 0%, transparent 100%)',
        }}
      />
    </div>
  )
}
