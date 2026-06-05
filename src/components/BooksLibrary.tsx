'use client'

import React, {
  useRef, useState, useEffect, useMemo, useCallback,
} from 'react'
import {
  motion, useScroll, useTransform, useSpring,
  AnimatePresence, useMotionValue,
} from 'framer-motion'
import { libraryBooks } from '../data/site'

// ─── Types ─────────────────────────────────────────────────────────────────────

type Texture = 'cloth' | 'leather' | 'linen'

interface Book {
  id: string
  title: string
  author: string
  year: number
  category: string
  isbn: string
  spineColor: string
  spineHighlight: string
  textColor: string
  accentColor: string
  width: number
  height: number
  lean: number
  texture: Texture
  phantom: boolean
  shelf: 1 | 2 | 3
}

// ─── Palettes ───────────────────────────────────────────────────────────────────

const CAT: Record<string, [string, string, string, string]> = {
  Philosophy:      ['#16213e', '#1e2d5a', '#e8d5b7', '#c8a96e'],
  Music:           ['#2d0c1e', '#4a1530', '#f0d4c4', '#c97b5a'],
  Ecology:         ['#0d2b1a', '#194028', '#c4d8cc', '#5a9a6a'],
  Literature:      ['#3a2010', '#5a3018', '#efe0c8', '#d4954a'],
  Anthropology:    ['#221408', '#342010', '#e8d8c0', '#b8862a'],
  'Art & Culture': ['#0a0a0a', '#161616', '#f0e8c8', '#d4a820'],
  Consciousness:   ['#12082e', '#1e0a42', '#d8c8f0', '#8866cc'],
}

const PHANTOMS: [string, string, string, string][] = [
  ['#2c1a10','#3e2818','#ddd0b8','#c08040'],
  ['#0e2218','#182e24','#c4d8d0','#4a8870'],
  ['#220a1e','#300e28','#dcc4d8','#9a6095'],
  ['#1a1e10','#262a18','#c8d0bc','#6a8250'],
  ['#100a28','#160e38','#c8c4dc','#6060a0'],
  ['#2a1008','#3c1a0c','#d8c8b8','#a07050'],
  ['#081a18','#0e2622','#bcd0cc','#3a8070'],
  ['#22180a','#30220e','#d8cdb8','#a8883a'],
  ['#0e1a1e','#142428','#c0ccd8','#4a6880'],
  ['#1a0e18','#241422','#d0c4cc','#886080'],
  ['#281808','#3a220c','#d8c8a8','#b08040'],
  ['#081818','#0e2424','#b8d0cc','#306860'],
  ['#1e1a08','#2a2410','#d4ceb8','#9a8c40'],
  ['#0a1e1c','#102a28','#bcd0cc','#3a7870'],
  ['#2a1818','#3a2020','#d8c8c4','#9a6868'],
]

// ─── Seeded RNG ────────────────────────────────────────────────────────────────

function mkRng(seed: number) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

// ─── Build books ───────────────────────────────────────────────────────────────

const FEATURED = new Set([
  '9780942299793','9780140135152','9780060883287','9781571313560',
  '9780312427719','9780156453806','9780061729072','9780525510314',
  '9780804188937','9780811200189',
])

function buildBooks() {
  const s1: Book[] = [], s2: Book[] = [], s3: Book[] = []

  libraryBooks.forEach((b, i) => {
    const r = mkRng(i * 137 + 13)
    const pal = CAT[b.category] ?? CAT['Literature']
    const base: Omit<Book,'shelf'> = {
      id: `${b.isbn}-${i}`,
      title: b.title, author: b.author, year: b.year,
      category: b.category, isbn: b.isbn,
      spineColor: pal[0], spineHighlight: pal[1],
      textColor: pal[2], accentColor: pal[3],
      width: 26 + Math.floor(r() * 16),
      height: 235 + Math.floor(r() * 55),
      lean: (r() - 0.5) * 5,
      texture: r() < 0.55 ? 'cloth' : r() < 0.8 ? 'leather' : 'linen',
      phantom: false,
    }
    if (FEATURED.has(b.isbn))       s2.push({ ...base, shelf: 2 })
    else if (i % 2 === 0)           s1.push({ ...base, shelf: 1 })
    else                            s3.push({ ...base, shelf: 3 })
  })

  const fill = (arr: Book[], sh: 1|3, n: number, off: number) => {
    for (let i = 0; i < n; i++) {
      const r = mkRng((off + i) * 251 + 77)
      const pal = PHANTOMS[Math.floor(r() * PHANTOMS.length)]
      arr.push({
        id: `ph-${sh}-${i}`,
        title: '', author: '', year: 0, category: 'phantom', isbn: '',
        spineColor: pal[0], spineHighlight: pal[1],
        textColor: pal[2], accentColor: pal[3],
        width: 20 + Math.floor(r() * 24),
        height: (sh === 1 ? 222 : 238) + Math.floor(r() * 58),
        lean: (r() - 0.5) * 8,
        texture: r() < 0.5 ? 'cloth' : r() < 0.75 ? 'leather' : 'linen',
        phantom: true,
        shelf: sh,
      })
    }
  }

  fill(s1, 1, Math.max(0, 72 - s1.length), 0)
  fill(s3, 3, Math.max(0, 84 - s3.length), 500)

  const shuffle = (arr: Book[], seed: number) => {
    const r = mkRng(seed)
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]]
    }
  }
  shuffle(s1, 42)
  shuffle(s3, 99)

  return { s1, s2, s3 }
}

// ─── Texture helpers ───────────────────────────────────────────────────────────

function spineBg(book: Book): string {
  const c = book.spineColor
  const dim = 'rgba(0,0,0,0.07)'
  const sheen = 'linear-gradient(180deg,rgba(255,255,255,0.12) 0%,rgba(255,255,255,0.03) 40%,transparent 60%,rgba(0,0,0,0.22) 100%)'

  if (book.texture === 'leather') {
    return [
      `linear-gradient(93deg,rgba(0,0,0,0.2) 0%,transparent 14%,rgba(0,0,0,0.1) 30%,transparent 48%,rgba(0,0,0,0.2) 63%,transparent 78%,rgba(0,0,0,0.15) 93%,transparent 100%)`,
      `radial-gradient(ellipse at 50% 22%,rgba(255,255,255,0.16) 0%,transparent 55%)`,
      sheen, c,
    ].join(',')
  }
  if (book.texture === 'linen') {
    return [
      `repeating-linear-gradient(92deg,${dim} 0px,transparent 1.5px,${dim} 3px,transparent 4.5px)`,
      sheen, c,
    ].join(',')
  }
  // cloth
  return [
    `linear-gradient(93deg,${dim} 0%,transparent 12%,${dim} 25%,transparent 38%,${dim} 51%,transparent 64%,${dim} 77%,transparent 90%,${dim} 100%)`,
    sheen, c,
  ].join(',')
}

const WALNUT = [
  'linear-gradient(90deg,rgba(0,0,0,0.3) 0%,rgba(255,255,255,0.04) 6%,transparent 14%,rgba(0,0,0,0.14) 22%,rgba(255,255,255,0.06) 32%,transparent 42%,rgba(0,0,0,0.18) 52%,rgba(255,255,255,0.05) 62%,transparent 72%,rgba(0,0,0,0.22) 82%,rgba(255,255,255,0.04) 92%,rgba(0,0,0,0.28) 100%)',
  'linear-gradient(180deg,rgba(255,255,255,0.18) 0%,rgba(255,255,255,0.06) 30%,transparent 55%,rgba(0,0,0,0.35) 100%)',
  '#5c2e0a',
].join(',')

// ─── Dust particles ────────────────────────────────────────────────────────────

function DustParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 38 }, (_, i) => {
      const r = mkRng(i * 83)
      return {
        id: i,
        left: r() * 100,
        top: r() * 100,
        size: 1.5 + r() * 2.5,
        dur: 12 + r() * 22,
        del: r() * -25,
        dx: (r() - 0.5) * 60,
        dy: -(30 + r() * 50),
        opacity: 0.12 + r() * 0.22,
      }
    }), [])

  return (
    <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
      {particles.map(p => (
        <motion.div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: `rgba(220,180,100,${p.opacity})`,
            filter: 'blur(0.5px)',
          }}
          animate={{ x: [0, p.dx, 0], y: [0, p.dy, 0], opacity: [0, p.opacity, 0] }}
          transition={{ duration: p.dur, delay: p.del, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

// ─── Light beams ───────────────────────────────────────────────────────────────

function LightBeams() {
  return (
    <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
      {[15, 42, 68, 88].map((left, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            top: 0,
            left: `${left}%`,
            width: 180 + i * 40,
            height: '70%',
            background: `linear-gradient(180deg,rgba(200,140,40,${0.04 + i * 0.01}) 0%,transparent 100%)`,
            transform: `translateX(-50%) skewX(${(i - 1.5) * 4}deg)`,
            transformOrigin: 'top center',
          }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 6 + i * 2, delay: i * 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

// ─── Book Spine ────────────────────────────────────────────────────────────────

function BookSpine({
  book, onSelect, delay,
}: { book: Book; onSelect: (b: Book) => void; delay: number }) {
  const [hov, setHov] = useState(false)

  return (
    <motion.div
      role={book.phantom ? undefined : 'button'}
      tabIndex={book.phantom ? -1 : 0}
      aria-label={book.phantom ? undefined : `${book.title} by ${book.author}`}
      onClick={() => !book.phantom && onSelect(book)}
      onKeyDown={e => e.key === 'Enter' && !book.phantom && onSelect(book)}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: hov ? -14 : 0 }}
      transition={hov ? { type:'spring', stiffness:300, damping:20 } : { opacity:{ delay, duration:0.6 }, y:{ delay, duration:0.6 } }}
      style={{
        position: 'relative',
        width: book.width,
        height: book.height,
        background: spineBg(book),
        borderRadius: '1px 2px 0 0',
        transformOrigin: 'bottom center',
        cursor: book.phantom ? 'default' : 'pointer',
        flexShrink: 0,
        alignSelf: 'flex-end',
        rotate: book.lean,
        boxShadow: hov
          ? `inset 2px 0 4px rgba(0,0,0,0.45), -4px -8px 28px rgba(0,0,0,0.55), 2px 0 6px rgba(0,0,0,0.3)`
          : `inset 2px 0 3px rgba(0,0,0,0.3), -1px -2px 6px rgba(0,0,0,0.25)`,
        filter: hov ? 'brightness(1.22)' : 'brightness(1)',
        transition: 'box-shadow 0.25s ease, filter 0.25s ease',
        zIndex: hov ? 10 : 1,
      }}
    >
      {/* Top edge highlight */}
      <div style={{
        position:'absolute', top:0, left:0, right:0, height:3,
        background:'linear-gradient(90deg,rgba(255,255,255,0.04),rgba(255,255,255,0.18),rgba(255,255,255,0.06))',
        borderRadius:'1px 2px 0 0',
      }}/>
      {/* Pages edge */}
      <div style={{
        position:'absolute', right:-2, top:3, bottom:0, width:3,
        background:'linear-gradient(90deg,rgba(240,220,185,0.85),rgba(220,195,155,0.6))',
        borderRadius:'0 1px 0 0',
      }}/>
      {/* Accent bands */}
      {!book.phantom && (
        <>
          <div style={{ position:'absolute', top:16, left:5, right:5, height:1, background:book.accentColor, opacity:0.45 }}/>
          <div style={{ position:'absolute', bottom:20, left:5, right:5, height:1, background:book.accentColor, opacity:0.45 }}/>
        </>
      )}
      {/* Spine title */}
      {!book.phantom && book.title && (
        <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', padding:'26px 3px', overflow:'hidden' }}>
          <span style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: Math.max(9, Math.min(11, book.width - 10)) + 'px',
            fontWeight: 600,
            fontStyle: 'italic',
            color: hov ? '#fff' : book.textColor,
            letterSpacing: '0.05em',
            lineHeight: 1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxHeight: book.height - 52,
            textShadow: '0 1px 4px rgba(0,0,0,0.7)',
            transition: 'color 0.25s ease',
          }}>
            {book.title}
          </span>
        </div>
      )}
    </motion.div>
  )
}

// ─── Book Cover ────────────────────────────────────────────────────────────────

function BookCover({
  book, onSelect, delay,
}: { book: Book; onSelect: (b: Book) => void; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotX = useSpring(useTransform(my, [-0.5,0.5],[7,-7]), { stiffness:220, damping:22 })
  const rotY = useSpring(useTransform(mx, [-0.5,0.5],[-7,7]), { stiffness:220, damping:22 })
  const [hov, setHov] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleMouseLeave = () => { mx.set(0); my.set(0); setHov(false) }

  return (
    <motion.div
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label={`${book.title} by ${book.author}`}
      onClick={() => onSelect(book)}
      onKeyDown={e => e.key === 'Enter' && onSelect(book)}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.7 }}
      style={{
        position: 'relative',
        flexShrink: 0,
        width: 148,
        cursor: 'pointer',
        perspective: 800,
      }}
    >
      <motion.div
        style={{
          rotateX: rotX,
          rotateY: rotY,
          y: hov ? -18 : 0,
          scale: hov ? 1.04 : 1,
          transition: 'y 0.3s ease, scale 0.3s ease',
        }}
      >
        {/* Cover container */}
        <div style={{
          width: 148,
          height: 210,
          borderRadius: '2px 4px 4px 2px',
          overflow: 'hidden',
          background: `linear-gradient(145deg,${book.spineHighlight},${book.spineColor})`,
          boxShadow: hov
            ? `-8px 20px 50px rgba(0,0,0,0.75), 0 8px 20px rgba(0,0,0,0.5), 4px 0 8px rgba(0,0,0,0.3)`
            : `-4px 10px 30px rgba(0,0,0,0.6), 0 4px 12px rgba(0,0,0,0.4)`,
          position: 'relative',
          transition: 'box-shadow 0.3s ease',
        }}>
          {!imgFailed ? (
            <img
              src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg`}
              alt={book.title}
              onError={() => setImgFailed(true)}
              style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
            />
          ) : (
            <div style={{
              width:'100%', height:'100%',
              background: `linear-gradient(145deg,${book.spineHighlight},${book.spineColor})`,
              display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
              padding:16, textAlign:'center', gap:8,
            }}>
              <span style={{
                fontFamily:'"Cormorant Garamond",serif', fontStyle:'italic',
                fontSize:15, fontWeight:600, color:book.textColor, lineHeight:1.3,
                textShadow:'0 1px 4px rgba(0,0,0,0.6)',
              }}>{book.title}</span>
              <div style={{ width:30, height:1, background:book.accentColor, opacity:0.6 }}/>
              <span style={{ fontSize:10, color:book.textColor, opacity:0.7, letterSpacing:'0.12em', textTransform:'uppercase' }}>
                {book.author}
              </span>
            </div>
          )}
          {/* Spotlight overlay */}
          {hov && (
            <div style={{
              position:'absolute', inset:0, pointerEvents:'none',
              background:'radial-gradient(ellipse at 50% 20%,rgba(255,240,200,0.12) 0%,transparent 65%)',
            }}/>
          )}
          {/* Spine shadow on left */}
          <div style={{
            position:'absolute', left:0, top:0, bottom:0, width:6,
            background:'linear-gradient(90deg,rgba(0,0,0,0.45),transparent)',
          }}/>
        </div>
        {/* Pages visible at bottom */}
        <div style={{
          position:'absolute', bottom:0, left:4, right:0, height:4,
          background:'linear-gradient(180deg,rgba(235,215,180,0.7),rgba(215,195,155,0.4))',
          borderRadius:'0 0 2px 0',
        }}/>
      </motion.div>
      {/* Book label below */}
      <div style={{ marginTop:14, textAlign:'center', padding:'0 4px' }}>
        <div style={{
          fontFamily:'"Cormorant Garamond",serif', fontStyle:'italic',
          fontSize:13, fontWeight:600, color:'rgba(235,220,195,0.9)',
          lineHeight:1.25, marginBottom:4, letterSpacing:'0.02em',
        }}>
          {book.title}
        </div>
        <div style={{
          fontFamily:'"Montserrat",sans-serif', fontSize:9,
          letterSpacing:'0.2em', textTransform:'uppercase',
          color:'rgba(180,155,110,0.7)', fontWeight:500,
        }}>
          {book.author}
        </div>
      </div>
    </motion.div>
  )
}

// ─── Shelf plank ───────────────────────────────────────────────────────────────

function ShelfPlank({ depth }: { depth?: boolean }) {
  return (
    <div style={{
      position:'absolute', bottom:0, left:-80, right:-80, height:20,
      background: WALNUT,
      boxShadow: depth
        ? '0 6px 24px rgba(0,0,0,0.7), 0 2px 6px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12)'
        : '0 4px 18px rgba(0,0,0,0.6), 0 1px 4px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
    }}>
      {/* Shelf edge highlight */}
      <div style={{
        position:'absolute', top:0, left:0, right:0, height:3,
        background:'linear-gradient(90deg,transparent,rgba(255,255,255,0.18),rgba(255,255,255,0.08),rgba(255,255,255,0.22),transparent)',
      }}/>
    </div>
  )
}

// ─── Shelf back rail ───────────────────────────────────────────────────────────

function BackRail() {
  return (
    <div style={{
      position:'absolute', bottom:20, left:-80, right:-80, height:6,
      background:`${WALNUT}`,
      opacity:0.7,
      boxShadow:'0 2px 8px rgba(0,0,0,0.4)',
    }}/>
  )
}

// ─── Book detail panel ─────────────────────────────────────────────────────────

function BookDetail({ book, onClose }: { book: Book; onClose: () => void }) {
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        position:'fixed', inset:0, zIndex:200,
        background:'rgba(6,4,2,0.88)',
        backdropFilter:'blur(8px)',
        display:'flex', alignItems:'center', justifyContent:'center',
        padding:24,
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.88, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 20, opacity: 0 }}
        transition={{ type:'spring', stiffness:280, damping:24 }}
        onClick={e => e.stopPropagation()}
        style={{
          background:'linear-gradient(145deg,#1a120a,#120e08)',
          border:'1px solid rgba(180,140,70,0.18)',
          borderRadius:4,
          padding:'48px 40px 44px',
          maxWidth:520,
          width:'100%',
          display:'flex',
          gap:36,
          alignItems:'flex-start',
          boxShadow:'0 40px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(200,160,80,0.08)',
          position:'relative',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position:'absolute', top:16, right:18,
            background:'none', border:'none', cursor:'pointer',
            color:'rgba(200,175,130,0.5)', fontSize:22, lineHeight:1, padding:4,
            transition:'color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'rgba(220,195,155,0.9)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(200,175,130,0.5)')}
        >
          ✕
        </button>

        {/* Cover */}
        <div style={{
          flexShrink:0, width:130, height:185,
          borderRadius:'2px 4px 4px 2px',
          overflow:'hidden',
          background:`linear-gradient(145deg,${book.spineHighlight},${book.spineColor})`,
          boxShadow:'-6px 12px 40px rgba(0,0,0,0.7)',
        }}>
          {!imgFailed ? (
            <img
              src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`}
              alt={book.title}
              onError={() => setImgFailed(true)}
              style={{ width:'100%', height:'100%', objectFit:'cover' }}
            />
          ) : (
            <div style={{
              width:'100%', height:'100%', display:'flex', flexDirection:'column',
              alignItems:'center', justifyContent:'center', padding:14, textAlign:'center', gap:8,
            }}>
              <span style={{ fontFamily:'"Cormorant Garamond",serif', fontStyle:'italic', fontSize:14, fontWeight:600, color:book.textColor, lineHeight:1.3 }}>
                {book.title}
              </span>
              <div style={{ width:24, height:1, background:book.accentColor }}/>
              <span style={{ fontSize:9, color:book.textColor, opacity:0.6, letterSpacing:'0.12em', textTransform:'uppercase' }}>
                {book.author}
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ flex:1, paddingTop:4 }}>
          <div style={{
            fontSize:9, letterSpacing:'0.3em', textTransform:'uppercase',
            color:book.accentColor, fontFamily:'"Montserrat",sans-serif',
            fontWeight:700, marginBottom:12, opacity:0.8,
          }}>
            {book.category}
          </div>
          <h2 style={{
            fontFamily:'"Cormorant Garamond",serif', fontStyle:'italic',
            fontSize:26, fontWeight:600, lineHeight:1.2,
            color:'rgba(240,225,200,0.96)', marginBottom:10, letterSpacing:'0.01em',
          }}>
            {book.title}
          </h2>
          <p style={{
            fontFamily:'"Montserrat",sans-serif', fontSize:12,
            color:'rgba(185,165,130,0.75)', marginBottom:20,
            letterSpacing:'0.08em', lineHeight:1.5,
          }}>
            {book.author}
            <span style={{ opacity:0.5, marginLeft:10 }}>— {book.year}</span>
          </p>
          <div style={{ width:48, height:1, background:book.accentColor, opacity:0.4, marginBottom:20 }}/>
          <p style={{
            fontFamily:'"Cormorant Garamond",serif', fontSize:15,
            color:'rgba(200,180,145,0.6)', lineHeight:1.7, fontStyle:'italic',
          }}>
            From the Radio Tulum library — a book that informs, provokes, and expands the frequency.
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── Main component ────────────────────────────────────────────────────────────

export default function BooksLibrary() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const [selected, setSelected] = useState<Book | null>(null)
  const [entered, setEntered] = useState(false)
  const [headerH, setHeaderH] = useState(68)

  const { s1, s2, s3 } = useMemo(buildBooks, [])

  // Measure site header height so sticky viewport starts below it
  useEffect(() => {
    const el = document.querySelector('.site-header') as HTMLElement
    if (el) {
      setHeaderH(el.offsetHeight)
      const ro = new ResizeObserver(() => setHeaderH(el.offsetHeight))
      ro.observe(el)
      return () => ro.disconnect()
    }
  }, [])

  // Scroll-driven horizontal pan
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })
  const rawX = useTransform(scrollYProgress, [0.04, 0.96], [0, -1800])
  const panX = useSpring(rawX, { stiffness: 48, damping: 32, mass: 1.1 })

  // Each shelf moves at slightly different rate for subtle depth parallax
  const x1 = useTransform(panX, v => v * 0.93)
  const x2 = useTransform(panX, v => v * 1.00)
  const x3 = useTransform(panX, v => v * 1.08)

  // Mouse parallax (global scene tilt)
  const sceneX = useSpring(useTransform(mouseX, [0,1], [-18, 18]), { stiffness:80, damping:25 })
  const sceneY = useSpring(useTransform(mouseY, [0,1], [-8, 8]),  { stiffness:80, damping:25 })

  // Spotlight follows mouse
  const spotX = useTransform(mouseX, [0,1], [20, 80])
  const spotXPct = useTransform(spotX, v => `${v}%`)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
      mouseY.set(e.clientY / window.innerHeight)
    }
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [mouseX, mouseY])

  // Trigger entry animation immediately on mount
  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const selectBook = useCallback((b: Book) => setSelected(b), [])
  const closeBook = useCallback(() => setSelected(null), [])

  return (
    <>
      {/* Scroll container — drives horizontal pan */}
      <div ref={containerRef} style={{ position:'relative', height:'310vh' }}>

        {/* Sticky viewport — starts below site header */}
        <div style={{
          position:'sticky', top: headerH,
          height:`calc(100vh - ${headerH}px)`, overflow:'hidden',
        }}>

          {/* Library environment */}
          <div style={{
            position:'absolute', inset:0,
            background:'linear-gradient(180deg,#0c0904 0%,#0e0b06 45%,#100d07 100%)',
          }}>
            {/* Back wall with warm glow */}
            <motion.div
              style={{
                position:'absolute', inset:0,
                background: useTransform(spotXPct, p =>
                  `radial-gradient(ellipse 70% 55% at ${p} 0%,rgba(170,95,20,0.16) 0%,rgba(120,65,12,0.08) 40%,transparent 70%)`
                ),
              }}
            />
            {/* Floor gradient */}
            <div style={{
              position:'absolute', bottom:0, left:0, right:0, height:'30%',
              background:'linear-gradient(180deg,transparent 0%,rgba(6,4,2,0.5) 100%)',
            }}/>
          </div>

          <LightBeams />
          <DustParticles />

          {/* Global scene with mouse parallax */}
          <motion.div
            style={{ position:'absolute', inset:0, x: sceneX, y: sceneY }}
          >
            {/* ── Section header ── */}
            <motion.div
              initial={{ opacity:0, y:-16 }}
              animate={{ opacity: entered ? 1 : 0, y: entered ? 0 : -16 }}
              transition={{ duration:0.9, delay:0.15 }}
              style={{
                position:'absolute', top:0, left:0, right:0,
                padding:'18px 44px 0',
                display:'flex', alignItems:'flex-end', justifyContent:'space-between',
                zIndex:20,
              }}
            >
              <div>
                <span style={{
                  fontFamily:'"Montserrat",sans-serif', fontSize:9, letterSpacing:'0.4em',
                  textTransform:'uppercase', fontWeight:700,
                  color:'rgba(185,145,75,0.55)',
                }}>
                  Reading Club
                </span>
                <h2 style={{
                  fontFamily:'"Cormorant Garamond",serif', fontStyle:'italic',
                  fontSize:52, fontWeight:600, lineHeight:0.9,
                  color:'rgba(230,210,175,0.92)', letterSpacing:'-0.01em',
                  textShadow:'0 2px 30px rgba(0,0,0,0.8)',
                }}>
                  Books
                </h2>
              </div>
              <p style={{
                fontFamily:'"Cormorant Garamond",serif', fontStyle:'italic',
                fontSize:14, color:'rgba(180,155,110,0.45)', lineHeight:1.5,
                maxWidth:280, textAlign:'right',
              }}>
                A living collection that informs, provokes, and expands the Radio Tulum frequency.
              </p>
            </motion.div>

            {/* ── Three shelves ── */}
            <div style={{
              position:'absolute',
              top: '14%',
              left:0, right:0,
              bottom: '2%',
              display:'flex',
              flexDirection:'column',
              justifyContent:'space-between',
              padding:'0 0 20px',
              gap: 0,
            }}>

              {/* SHELF 1 — Spine view */}
              <ShelfRow books={s1} panX={x1} entered={entered} shelfIndex={0} onSelect={selectBook} viewType="spine" />

              {/* SHELF 2 — Cover view */}
              <ShelfRow books={s2} panX={x2} entered={entered} shelfIndex={1} onSelect={selectBook} viewType="cover" />

              {/* SHELF 3 — Spine view (dense) */}
              <ShelfRow books={s3} panX={x3} entered={entered} shelfIndex={2} onSelect={selectBook} viewType="spine" />

            </div>

            {/* Scroll indicator */}
            <motion.div
              style={{
                position:'absolute', bottom:16, left:'50%',
                transform:'translateX(-50%)',
                display:'flex', flexDirection:'column', alignItems:'center', gap:6,
              }}
              animate={{ opacity:[0.4, 0.7, 0.4] }}
              transition={{ duration:3, repeat:Infinity, ease:'easeInOut' }}
            >
              <span style={{
                fontFamily:'"Montserrat",sans-serif', fontSize:8,
                letterSpacing:'0.35em', textTransform:'uppercase',
                color:'rgba(180,145,80,0.5)', fontWeight:600,
              }}>
                Scroll to explore
              </span>
              <svg width="14" height="20" viewBox="0 0 14 20" fill="none" style={{ opacity:0.45 }}>
                <rect x="1" y="1" width="12" height="18" rx="6" stroke="rgba(180,145,80,0.8)" strokeWidth="1.2"/>
                <motion.rect
                  x="5.5" y="4" width="3" height="5" rx="1.5" fill="rgba(180,145,80,0.8)"
                  animate={{ y:[4,9,4] }}
                  transition={{ duration:2, repeat:Infinity, ease:'easeInOut' }}
                />
              </svg>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* Book detail overlay */}
      <AnimatePresence>
        {selected && <BookDetail key={selected.id} book={selected} onClose={closeBook} />}
      </AnimatePresence>
    </>
  )
}

// ─── Shelf Row ─────────────────────────────────────────────────────────────────

function ShelfRow({
  books, panX, entered, shelfIndex, onSelect, viewType,
}: {
  books: Book[]
  panX: any
  entered: boolean
  shelfIndex: number
  onSelect: (b: Book) => void
  viewType: 'spine' | 'cover'
}) {
  const isTop = shelfIndex === 0
  const isMiddle = shelfIndex === 1

  const shelfHeight = isMiddle ? '36%' : '32%'
  const bookAreaHeight = isMiddle ? 260 : 310

  return (
    <div style={{
      position:'relative',
      height: shelfHeight,
      overflow:'hidden',
    }}>
      {/* Ambient top light on shelf */}
      <div style={{
        position:'absolute', top:0, left:0, right:0, height:'35%',
        background:'linear-gradient(180deg,rgba(180,120,30,0.07) 0%,transparent 100%)',
        pointerEvents:'none', zIndex:1,
      }}/>

      {/* Books container — moves horizontally */}
      <motion.div
        style={{
          position:'absolute',
          bottom: 20,
          left: 40,
          display:'flex',
          flexDirection:'row',
          alignItems:'flex-end',
          gap: isMiddle ? 28 : 2,
          paddingRight: 120,
          x: panX,
          height: bookAreaHeight,
        }}
      >
        {books.map((book, i) => (
          viewType === 'spine'
            ? <BookSpine
                key={book.id}
                book={book}
                onSelect={onSelect}
                delay={entered ? 0 : 0.05 + i * 0.012}
              />
            : <BookCover
                key={book.id}
                book={book}
                onSelect={onSelect}
                delay={entered ? 0 : 0.1 + i * 0.07}
              />
        ))}
      </motion.div>

      {/* Shelf plank */}
      <div style={{ position:'absolute', bottom:0, left:0, right:0 }}>
        <ShelfPlank depth={isTop} />
      </div>

      {/* Shelf shadow beneath — creates visual separation */}
      <div style={{
        position:'absolute', bottom:-12, left:0, right:0, height:12,
        background:'linear-gradient(180deg,rgba(0,0,0,0.35) 0%,transparent 100%)',
        pointerEvents:'none',
      }}/>

      {/* Shelf label */}
      {!isMiddle && (
        <div style={{
          position:'absolute', top:8, left:48, zIndex:5,
          fontFamily:'"Montserrat",sans-serif', fontSize:7,
          letterSpacing:'0.4em', textTransform:'uppercase',
          color:'rgba(180,145,80,0.25)', fontWeight:600, pointerEvents:'none',
        }}>
          {shelfIndex === 0 ? 'I' : 'III'}
        </div>
      )}
      {isMiddle && (
        <div style={{
          position:'absolute', top:8, left:48, zIndex:5,
          fontFamily:'"Montserrat",sans-serif', fontSize:7,
          letterSpacing:'0.4em', textTransform:'uppercase',
          color:'rgba(180,145,80,0.3)', fontWeight:600, pointerEvents:'none',
        }}>
          Featured
        </div>
      )}
    </div>
  )
}
