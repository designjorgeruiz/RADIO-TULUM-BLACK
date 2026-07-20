'use client'

import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import {
  motion,
  AnimatePresence,
  useInView,
} from 'framer-motion'
import { libraryBooks } from '../data/site'
import { withBase } from '../utils/paths'

// ─── Category palette ──────────────────────────────────────────────────────────

const CAT_ACCENT: Record<string, string> = {
  Philosophy:      '#8b735b',
  Music:           '#76513e',
  Ecology:         '#6f6650',
  Literature:      '#866448',
  Anthropology:    '#806344',
  'Art & Culture': '#967950',
  Consciousness:   '#69564a',
}

const CAT_SPINE: Record<string, [string, string]> = {
  Philosophy:      ['#211b16', '#3a3028'],
  Music:           ['#261914', '#4e3529'],
  Ecology:         ['#201e18', '#3f3a2f'],
  Literature:      ['#271c14', '#4c3728'],
  Anthropology:    ['#21170f', '#3d2c1d'],
  'Art & Culture': ['#17130f', '#2b241e'],
  Consciousness:   ['#211a17', '#3d302b'],
}

const ALL_CATS = [
  'All',
  ...Array.from(new Set(libraryBooks.map(b => b.category))).sort(),
]

// ─── Ease curve ────────────────────────────────────────────────────────────────

const EASE = [0.22, 1, 0.36, 1] as const

// ─── Types ─────────────────────────────────────────────────────────────────────

interface BookData {
  title: string
  author: string
  year: number
  category: string
  isbn: string
}

// ─── Book Card ─────────────────────────────────────────────────────────────────

function BookCard({
  book,
  index,
  stagger,
  onClick,
}: {
  book: BookData
  index: number
  stagger: boolean
  onClick: (b: BookData) => void
}) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [hovered, setHovered] = useState(false)
  const accent = CAT_ACCENT[book.category] ?? '#806344'
  const [base, alt] = CAT_SPINE[book.category] ?? ['#21170f', '#3d2c1d']

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.16, ease: 'easeIn' } }}
      transition={{
        duration: 0.52,
        delay: stagger ? index * 0.042 : 0,
        ease: EASE,
      }}
      onClick={() => onClick(book)}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      tabIndex={0}
      role="button"
      aria-label={`${book.title} — ${book.author}`}
      onKeyDown={e => e.key === 'Enter' && onClick(book)}
      style={{
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: 13,
        outline: 'none',
      }}
    >
      {/* Cover */}
      <motion.div
        animate={{
          y: hovered ? -7 : 0,
          boxShadow: hovered
            ? `0 22px 52px rgba(33, 27, 22,0.2), 0 6px 14px rgba(33, 27, 22,0.1)`
            : `0 5px 18px rgba(33, 27, 22,0.11), 0 2px 5px rgba(33, 27, 22,0.07)`,
        }}
        transition={{ type: 'spring', stiffness: 330, damping: 26 }}
        style={{
          position: 'relative',
          aspectRatio: '2 / 3',
          borderRadius: 3,
          overflow: 'hidden',
          background: `linear-gradient(155deg, ${base}, ${alt})`,
          borderTop: `2.5px solid ${accent}`,
        }}
      >
        {/* Cover image */}
        {!failed && (
          <motion.img
            src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg`}
            alt={book.title}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            animate={{
              scale: hovered ? 1.042 : 1,
              opacity: loaded ? 1 : 0,
            }}
            transition={{ duration: 0.38, ease: 'easeOut' }}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        )}

        {/* Fallback */}
        {(failed || !loaded) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: failed ? 1 : 0 }}
            style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', padding: '20px 14px', textAlign: 'center', gap: 10,
            }}
          >
            <div style={{ width: 20, height: 1.5, background: accent, opacity: 0.55 }}/>
            <span style={{
              fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic',
              fontSize: 13, fontWeight: 600, lineHeight: 1.3,
              color: 'rgba(240,224,200,0.86)', letterSpacing: '0.01em',
            }}>
              {book.title}
            </span>
            <div style={{ width: 20, height: 1.5, background: accent, opacity: 0.55 }}/>
            <span style={{
              fontFamily: '"Montserrat", sans-serif', fontSize: 8,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'rgba(200,178,145,0.45)', fontWeight: 500,
            }}>
              {book.author}
            </span>
          </motion.div>
        )}

        {/* Hover overlay */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              style={{
                position: 'absolute', inset: 0,
                background:
                  'linear-gradient(0deg,rgba(14,11,8,0.68) 0%,rgba(14,11,8,0.2) 42%,transparent 68%)',
                display: 'flex', alignItems: 'flex-end',
                justifyContent: 'center', padding: 14,
              }}
            >
              <span style={{
                fontFamily: '"Montserrat", sans-serif', fontSize: 8,
                letterSpacing: '0.3em', textTransform: 'uppercase',
                color: 'rgba(240,224,200,0.9)', fontWeight: 600,
              }}>
                Ver detalles
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Meta */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <span style={{
          fontFamily: '"Montserrat", sans-serif', fontSize: 8.5,
          letterSpacing: '0.3em', textTransform: 'uppercase',
          fontWeight: 700, color: accent,
        }}>
          {book.category}
        </span>
        <h3 style={{
          fontFamily: '"Cormorant Garamond", serif', fontSize: 17,
          fontWeight: 600, lineHeight: 1.2, color: 'var(--ink)',
          margin: 0, letterSpacing: '0.01em',
          transition: 'color 0.18s',
          ...(hovered ? { color: 'var(--brown-deep)' } : {}),
        }}>
          {book.title}
        </h3>
        <p style={{
          fontFamily: '"Montserrat", sans-serif', fontSize: 11,
          color: 'var(--ink-soft)', margin: 0, lineHeight: 1.45,
        }}>
          {book.author}
          <span style={{ opacity: 0.45, marginLeft: 6 }}>— {book.year}</span>
        </p>
      </div>
    </motion.article>
  )
}

// ─── Book Modal ────────────────────────────────────────────────────────────────

function BookModal({ book, onClose }: { book: BookData; onClose: () => void }) {
  const [failed, setFailed] = useState(false)
  const accent = CAT_ACCENT[book.category] ?? '#806344'
  const [base] = CAT_SPINE[book.category] ?? ['#21170f']

  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', h)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(18,14,10,0.72)',
        backdropFilter: 'blur(14px) saturate(0.8)',
        display: 'flex', alignItems: 'center',
        justifyContent: 'center', padding: 24,
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 340, damping: 30 }}
        onClick={e => e.stopPropagation()}
        style={{
          position: 'relative',
          background: 'var(--sand)',
          border: '1px solid var(--line)',
          borderRadius: 4,
          padding: '44px 36px 40px',
          maxWidth: 560, width: '100%',
          display: 'flex', gap: 32, alignItems: 'flex-start',
          boxShadow: '0 40px 80px rgba(23, 19, 15,0.22), 0 8px 20px rgba(23, 19, 15,0.1)',
        }}
      >
        {/* Accent top strip */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 3,
          background: accent, borderRadius: '4px 4px 0 0',
        }}/>

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Cerrar"
          style={{
            position: 'absolute', top: 14, right: 14,
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--ink-soft)', fontSize: 17, lineHeight: 1,
            padding: '5px 7px', borderRadius: 3,
            transition: 'color 0.15s, background 0.15s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = 'var(--ink)'
            e.currentTarget.style.background = 'var(--sand-deep)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = 'var(--ink-soft)'
            e.currentTarget.style.background = 'transparent'
          }}
        >
          ✕
        </button>

        {/* Cover */}
        <div style={{
          flexShrink: 0, width: 116, aspectRatio: '2/3',
          borderRadius: 2, overflow: 'hidden',
          background: `linear-gradient(155deg, ${base}, ${base}cc)`,
          borderTop: `3px solid ${accent}`,
          boxShadow: '-4px 10px 30px rgba(33, 27, 22,0.2)',
        }}>
          {!failed ? (
            <img
              src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`}
              alt={book.title}
              onError={() => setFailed(true)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div style={{
              width: '100%', height: '100%', display: 'flex',
              flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', padding: '14px 12px',
              textAlign: 'center', gap: 8,
            }}>
              <div style={{ width: 18, height: 1, background: accent, opacity: 0.5 }}/>
              <span style={{
                fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic',
                fontSize: 11, fontWeight: 600, color: 'rgba(240,220,195,0.8)',
                lineHeight: 1.3,
              }}>
                {book.title}
              </span>
              <div style={{ width: 18, height: 1, background: accent, opacity: 0.5 }}/>
            </div>
          )}
        </div>

        {/* Book info */}
        <div style={{ flex: 1, paddingTop: 2 }}>
          <span style={{
            fontFamily: '"Montserrat", sans-serif', fontSize: 8.5,
            letterSpacing: '0.32em', textTransform: 'uppercase',
            fontWeight: 700, color: accent, display: 'block', marginBottom: 10,
          }}>
            {book.category}
          </span>
          <h2 style={{
            fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic',
            fontSize: 27, fontWeight: 600, lineHeight: 1.15,
            color: 'var(--ink)', margin: '0 0 7px', letterSpacing: '0.01em',
          }}>
            {book.title}
          </h2>
          <p style={{
            fontFamily: '"Montserrat", sans-serif', fontSize: 12,
            color: 'var(--ink-soft)', margin: '0 0 18px', letterSpacing: '0.04em',
          }}>
            {book.author}
            <span style={{ opacity: 0.5, marginLeft: 8 }}>— {book.year}</span>
          </p>
          <div style={{
            width: 34, height: 1, background: accent, opacity: 0.35, marginBottom: 18,
          }}/>
          <p style={{
            fontFamily: '"Cormorant Garamond", serif', fontSize: 15,
            color: 'var(--ink-soft)', lineHeight: 1.72, fontStyle: 'italic', margin: 0,
          }}>
            Un libro de la biblioteca de Radio Tulum — elegido para pensadores, artistas y los eternamente curiosos.
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── Filter Bar ────────────────────────────────────────────────────────────────

function FilterBar({
  active,
  onChange,
  counts,
}: {
  active: string
  onChange: (c: string) => void
  counts: Record<string, number>
}) {
  return (
    <div
      role="tablist"
      aria-label="Filtrar por categoría"
      style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 42 }}
    >
      {ALL_CATS.map(cat => {
        const isActive = cat === active
        const count = cat === 'All' ? libraryBooks.length : (counts[cat] ?? 0)
        return (
          <motion.button
            key={cat}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat)}
            whileTap={{ scale: 0.95 }}
            style={{
              position: 'relative',
              background: isActive ? 'var(--ink)' : 'transparent',
              border: `1px solid ${isActive ? 'var(--ink)' : 'var(--line)'}`,
              borderRadius: 999,
              padding: '7px 16px',
              fontFamily: '"Montserrat", sans-serif',
              fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
              fontWeight: 600, cursor: 'pointer',
              color: isActive ? 'var(--sand)' : 'var(--ink-soft)',
              transition: 'background 0.18s, color 0.18s, border-color 0.18s',
              display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            {cat}
            {cat !== 'All' && (
              <span style={{
                fontSize: 8.5, opacity: isActive ? 0.55 : 0.4,
                fontWeight: 500, letterSpacing: '0.05em',
              }}>
                {count}
              </span>
            )}
          </motion.button>
        )
      })}
    </div>
  )
}

// ─── Section Header ────────────────────────────────────────────────────────────

function SectionHeader() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE }}
      style={{ marginBottom: 48 }}
    >
      <span style={{
        fontFamily: '"Montserrat", sans-serif', fontSize: 9,
        letterSpacing: '0.42em', textTransform: 'uppercase',
        fontWeight: 700, color: 'var(--terracotta)',
        display: 'block', marginBottom: 10,
      }}>
        The Collection
      </span>
      <h2 style={{
        fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic',
        fontSize: 36, fontWeight: 600, lineHeight: 1.15,
        color: 'var(--ink)', margin: '0 0 12px', letterSpacing: '-0.01em',
      }}>
        Books that shaped our signal.
      </h2>
      <p style={{
        fontFamily: '"Montserrat", sans-serif', fontSize: 13,
        color: 'var(--ink-soft)', lineHeight: 1.65, maxWidth: 540,
        margin: 0,
      }}>
        A curated shelf of essential reading across philosophy, music, ecology,
        literature, anthropology, and consciousness.
      </p>
    </motion.div>
  )
}

// ─── Empty State ───────────────────────────────────────────────────────────────

function EmptyState({ category }: { category: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        gridColumn: '1 / -1',
        textAlign: 'center', padding: '80px 24px',
      }}
    >
      <p style={{
        fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic',
        fontSize: 20, color: 'var(--ink-soft)', opacity: 0.5,
      }}>
        No titles in <em>{category}</em> yet.
      </p>
    </motion.div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function BooksGrid() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<BookData | null>(null)
  const [stagger, setStagger] = useState(true)

  const filtered = useMemo(
    () => filter === 'All' ? libraryBooks : libraryBooks.filter(b => b.category === filter),
    [filter]
  )

  const counts = useMemo(
    () => libraryBooks.reduce<Record<string, number>>((acc, b) => {
      acc[b.category] = (acc[b.category] ?? 0) + 1
      return acc
    }, {}),
    []
  )

  const handleFilter = useCallback((cat: string) => {
    setFilter(cat)
    setStagger(false)
  }, [])

  const openBook = useCallback((b: BookData) => setSelected(b), [])
  const closeBook = useCallback(() => setSelected(null), [])

  return (
    <>
      <section style={{ padding: '0 0 96px', background: 'var(--sand)' }}>
        <div style={{ maxWidth: 'var(--max)', margin: '0 auto', padding: '0 28px' }}>

          <SectionHeader />

          <FilterBar active={filter} onChange={handleFilter} counts={counts} />

          {/* Count indicator */}
          <AnimatePresence mode="wait">
            <motion.p
              key={filter}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.22 }}
              style={{
                fontFamily: '"Montserrat", sans-serif', fontSize: 9.5,
                letterSpacing: '0.22em', textTransform: 'uppercase',
                color: 'var(--ink-soft)', opacity: 0.45,
                margin: '0 0 28px',
              }}
            >
              {filtered.length} {filtered.length === 1 ? 'título' : 'títulos'}
              {filter !== 'All' && ` en ${filter}`}
            </motion.p>
          </AnimatePresence>

          {/* Book grid */}
          <motion.div
            layout
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
              gap: '44px 22px',
            }}
          >
            <AnimatePresence mode="popLayout">
              {filtered.length === 0 ? (
                <EmptyState key="empty" category={filter} />
              ) : (
                filtered.map((book, i) => (
                  <BookCard
                    key={book.isbn}
                    book={book}
                    index={i}
                    stagger={stagger}
                    onClick={openBook}
                  />
                ))
              )}
            </AnimatePresence>
          </motion.div>

          {/* Footer CTAs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: stagger ? libraryBooks.length * 0.042 + 0.2 : 0.3 }}
            style={{ marginTop: 68, display: 'flex', gap: 14, flexWrap: 'wrap' }}
          >
            <button
              type="button"
              className="button-link"
              onClick={() => (window as any).openContactModal?.()}
            >
              Suggest a book
            </button>
            <a href={withBase('/engage')} className="button-link secondary">Join the community</a>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <BookModal key={selected.isbn} book={selected} onClose={closeBook} />
        )}
      </AnimatePresence>
    </>
  )
}
