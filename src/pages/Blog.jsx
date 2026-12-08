import React, { useEffect, useRef, useState } from 'react'
import { m, useInView, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { ArrowLeftIcon, ArrowRightIcon, BookOpen, ThumbsDown, ThumbsUp, X } from 'lucide-react'
import { EASE, InkButton, PageHeader, PASTEL_SEQUENCE, PASTEL_TONES, TiltCard, useMediaQuery } from '@/components/editorial/EditorialUI'

const DEFAULT_POSTS = [
  {
    id: 1,
    title: 'Why I Love Building AI Projects',
    text: 'Working on AI-based systems like mammogram cancer detection has taught me how impactful technology can be when applied to healthcare. Combining deep learning with real-world problems is my favorite way to innovate.',
  },
  {
    id: 2,
    title: 'My Thoughts on Design & Aesthetics',
    text: 'I believe design should be a balance between functionality and emotion. Dark themes with minimalist layouts always inspire me to create something that feels personal and futuristic.',
  },
  {
    id: 3,
    title: 'Balancing Tech and Creativity',
    text: 'As someone who codes and dances, I’ve realized creativity isn’t limited to art — it also lives in algorithms. Each project is like choreography for the mind.',
  },
  {
    id: 4,
    title: 'The Beauty of Simple Code',
    text: 'Clean code isn’t just about fewer lines — it’s about clarity. Elegance in code feels like poetry to me — each function should have rhythm and purpose.',
  },
]

const formatEntryNumber = (num) => String(num).padStart(2, '0')

function BookShelfCard({ post, index, tone, votes, onOpen }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.12 })
  const [revealed, setRevealed] = useState(false)
  const [coverOpen, setCoverOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const isTouchOrTablet = useMediaQuery('(max-width: 1023px), (hover: none), (pointer: coarse)')
  const coverColor = PASTEL_TONES[tone] || PASTEL_TONES.sunrise
  const entryNo = formatEntryNumber(index + 2)
  const postVotes = votes[post.id] || { agree: 0, disagree: 0 }

  useEffect(() => {
    if (inView) {
      setRevealed(true)
      return undefined
    }
    const timer = window.setTimeout(() => setRevealed(true), 900)
    return () => window.clearTimeout(timer)
  }, [inView])

  return (
    <m.article
      ref={ref}
      className='ed-book-item'
      initial={reduceMotion ? false : { opacity: 0, y: 28, rotateX: 14, transformPerspective: 1000 }}
      animate={revealed ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.65, delay: Math.min(index * 0.08, 0.3), ease: EASE }}
    >
      <div className={`ed-book-stage-wrap${coverOpen ? ' is-open' : ''}`}>
        {/* Inside paper page revealed when cover swings open (hover on desktop, tap on touch) */}
        <div className='ed-book-inside'>
          <div className='ed-book-inside-top'>
            <div className='ed-book-inside-head'>
              <span className='ed-book-inside-folio'>Entry {entryNo}</span>
              {isTouchOrTablet && coverOpen && (
                <button
                  type='button'
                  className='ed-book-close-cover'
                  aria-label={`Close ${post.title} book cover`}
                  onClick={() => setCoverOpen(false)}
                >
                  <X size={16} aria-hidden='true' />
                </button>
              )}
            </div>
            <h3 className='ed-book-inside-title'>{post.title}</h3>
            <p className='ed-book-inside-summary'>{post.text}</p>
          </div>
          <div className='ed-book-inside-foot'>
            <span>
              {postVotes.agree} agree · {postVotes.disagree} disagree
            </span>
            <button
              type='button'
              className='ed-book-read-btn'
              data-cursor='view'
              onClick={() => onOpen(post.id)}
            >
              <span>Read entry</span>
              <ArrowRightIcon size={15} aria-hidden='true' />
            </button>
          </div>
        </div>

        {/* 3D pastel front cover */}
        <button
          type='button'
          className='ed-book-cover'
          data-cursor='view'
          style={{ backgroundColor: coverColor }}
          aria-expanded={isTouchOrTablet ? coverOpen : undefined}
          aria-label={isTouchOrTablet ? `Open book cover: ${post.title}` : `Read ${post.title}`}
          onClick={() => {
            if (isTouchOrTablet) {
              setCoverOpen(true)
            } else {
              onOpen(post.id)
            }
          }}
        >
          <span className='ed-book-spine' aria-hidden='true' />
          <div style={{ width: '100%' }}>
            <div className='ed-book-cover-head'>
              <span className='ed-book-folio'>Journal · No. {entryNo}</span>
              <BookOpen size={16} aria-hidden='true' />
            </div>
            <h3 className='ed-book-cover-title' style={{ marginTop: 18 }}>
              {post.title}
            </h3>
            <div className='ed-book-cover-rule' aria-hidden='true' />
          </div>

          <span className='ed-book-cover-hint'>
            <span>{isTouchOrTablet ? 'Tap to open cover' : 'Hover to peek · Click to read'}</span>
            <ArrowRightIcon size={14} aria-hidden='true' />
          </span>
        </button>
      </div>
    </m.article>
  )
}

function PostReader({ post, postIndex, totalPosts, votes, userVote, onVote, onBack, onSelectPost, posts }) {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  })
  const scaleX = reduceMotion ? scrollYProgress : smoothProgress
  const postVotes = votes[post.id] || { agree: 0, disagree: 0 }
  const prevPost = postIndex > 0 ? posts[postIndex - 1] : null
  const nextPost = postIndex < totalPosts - 1 ? posts[postIndex + 1] : null

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [post.id])

  return (
    <main className='ed-page'>
      <m.div
        aria-hidden='true'
        className='ed-read-progress'
        style={{ scaleX }}
      />

      <div className='ed-reader-wrap' style={{ paddingTop: 'clamp(24px, 5vw, 56px)', paddingBottom: 'clamp(56px, 8vw, 96px)' }}>
        <div className='ed-reader-back'>
          <button type='button' className='ed-cta' onClick={onBack}>
            <span className='ed-cta-label'>Back to all posts</span>
            <span aria-hidden className='ed-cta-mark'>
              <ArrowLeftIcon className='ed-cta-arrow' strokeWidth={2} />
            </span>
          </button>
        </div>

        <m.article
          className='ed-reader-sheet'
          initial={reduceMotion ? false : { opacity: 0, y: 20, rotateX: 8, transformPerspective: 1000 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: EASE }}
        >
          <span className='ed-reader-eyebrow'>
            Journal Entry · No. {formatEntryNumber(postIndex + 1)}
          </span>
          <h1 className='ed-reader-title'>{post.title}</h1>
          <div className='ed-reader-rule' aria-hidden='true' />
          <p className='ed-reader-body'>{post.text}</p>

          <div className='ed-reader-reactions'>
            <span className='ed-reader-react-label'>Reader feedback</span>
            <div className='ed-reader-react-btns'>
              <button
                type='button'
                onClick={() => onVote(post.id, 'agree')}
                className={`ed-react-btn${userVote === 'agree' ? ' is-active' : ''}`}
                aria-pressed={userVote === 'agree'}
              >
                <ThumbsUp size={15} aria-hidden='true' />
                <span>Agree ({postVotes.agree})</span>
              </button>
              <button
                type='button'
                onClick={() => onVote(post.id, 'disagree')}
                className={`ed-react-btn${userVote === 'disagree' ? ' is-active' : ''}`}
                aria-pressed={userVote === 'disagree'}
              >
                <ThumbsDown size={15} aria-hidden='true' />
                <span>Disagree ({postVotes.disagree})</span>
              </button>
            </div>
          </div>
        </m.article>

        <nav aria-label='Post navigation' className='ed-reader-nav'>
          {prevPost ? (
            <InkButton
              label={`Previous`}
              size='sm'
              onClick={() => onSelectPost(prevPost.id)}
              ariaLabel={`Previous post: ${prevPost.title}`}
            />
          ) : (
            <span />
          )}

          {nextPost && (
            <InkButton
              label={`Next: ${nextPost.title}`}
              size='sm'
              onClick={() => onSelectPost(nextPost.id)}
            />
          )}
        </nav>
      </div>
    </main>
  )
}

export default function Blog() {
  const posts = DEFAULT_POSTS
  const [selectedPostId, setSelectedPostId] = useState(null)

  const [votes, setVotes] = useState(() => {
    try {
      const saved = localStorage.getItem('kd_blog_votes')
      if (saved) return JSON.parse(saved)
    } catch {
      // ignore storage errors
    }
    return Object.fromEntries(posts.map((p) => [p.id, { agree: 0, disagree: 0 }]))
  })

  const [userVotes, setUserVotes] = useState(() => {
    try {
      const saved = localStorage.getItem('kd_blog_voted')
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  function handleVote(id, type) {
    if (userVotes[id]) return
    const nextVotes = {
      ...votes,
      [id]: {
        agree: (votes[id]?.agree || 0) + (type === 'agree' ? 1 : 0),
        disagree: (votes[id]?.disagree || 0) + (type === 'disagree' ? 1 : 0),
      },
    }
    const nextUserVotes = { ...userVotes, [id]: type }
    setVotes(nextVotes)
    setUserVotes(nextUserVotes)
    try {
      localStorage.setItem('kd_blog_votes', JSON.stringify(nextVotes))
      localStorage.setItem('kd_blog_voted', JSON.stringify(nextUserVotes))
    } catch {
      // ignore storage errors
    }
  }

  const selectedIndex = posts.findIndex((p) => p.id === selectedPostId)
  const selectedPost = selectedIndex >= 0 ? posts[selectedIndex] : null

  if (selectedPost) {
    return (
      <PostReader
        post={selectedPost}
        postIndex={selectedIndex}
        totalPosts={posts.length}
        votes={votes}
        userVote={userVotes[selectedPost.id]}
        onVote={handleVote}
        onBack={() => setSelectedPostId(null)}
        onSelectPost={(id) => setSelectedPostId(id)}
        posts={posts}
      />
    )
  }

  const [latestPost, ...otherPosts] = posts
  const latestVotes = votes[latestPost.id] || { agree: 0, disagree: 0 }

  return (
    <section className='ed-page' id='blog'>
      <div className='ed-wrap'>
        <PageHeader
          role='Journal & Reflections'
          firstWord='My'
          restTitle='Blog'
          description='Personal notes on AI healthcare systems, minimal interfaces, and the rhythm behind writing clear code.'
        />

        <h2 className='ed-section-heading'>Latest Entry</h2>

        <div className='ed-blog-featured-wrap'>
          <TiltCard
            tone='paper'
            interactive
            className='ed-featured-book'
          >
            <button
              type='button'
              className='ed-openbook'
              onClick={() => setSelectedPostId(latestPost.id)}
              aria-label={`Open latest post: ${latestPost.title}`}
            >
              <span className='ed-openbook-bookmark' aria-hidden='true' />

              <div className='ed-openbook-left'>
                <div>
                  <span className='ed-openbook-label'>
                    <BookOpen size={14} aria-hidden='true' />
                    Latest · Entry 01
                  </span>
                  <h3 className='ed-openbook-title' style={{ marginTop: 14 }}>
                    {latestPost.title}
                  </h3>
                </div>

                <div className='ed-openbook-meta'>
                  <span>{latestVotes.agree} Agree</span>
                  <span aria-hidden='true'>/</span>
                  <span>{latestVotes.disagree} Disagree</span>
                </div>
              </div>

              <div className='ed-openbook-right'>
                <p className='ed-openbook-excerpt'>{latestPost.text}</p>
                <span className='ed-openbook-cta'>
                  <span>Read full entry</span>
                  <ArrowRightIcon size={15} aria-hidden='true' />
                </span>
              </div>
            </button>
          </TiltCard>
        </div>

        <h2 className='ed-section-heading'>All Entries</h2>

        <div className='ed-blog-shelf'>
          {otherPosts.map((post, idx) => (
            <BookShelfCard
              key={post.id}
              post={post}
              index={idx}
              tone={PASTEL_SEQUENCE[idx % PASTEL_SEQUENCE.length]}
              votes={votes}
              onOpen={(id) => setSelectedPostId(id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
