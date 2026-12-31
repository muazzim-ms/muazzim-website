import { playInView } from './clips.js'
import { work } from './work-content.js'

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function el(tag, className, text) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text != null) node.textContent = text
  return node
}

// ── Media: looping clip, still, or a placeholder canvas ──
function renderMedia(media) {
  const frame = el('span', 'media-frame')

  if (media?.video) {
    const video = el('video')
    Object.assign(video, {
      src: media.video,
      poster: media.poster || '',
      muted: true,
      loop: true,
      playsInline: true,
      preload: 'none',
    })
    if (media.alt) video.setAttribute('aria-label', media.alt)
    playInView(video)
    frame.append(video)
  } else if (media?.image) {
    const img = el('img')
    img.loading = 'lazy'
    img.src = media.image
    img.alt = media.alt || ''
    frame.append(img)
  } else {
    frame.classList.add('is-placeholder')
    frame.setAttribute('aria-hidden', 'true')
    frame.innerHTML = `
      <span class="ph-shape"><i></i><i></i><i></i><i></i>
        <svg class="ph-cursor" viewBox="0 0 14 16"><path d="M1 1 L12.8 9.3 Q5.4 9.3 3.1 16 Z" fill="#DC143C" stroke="var(--bg)" stroke-width="1.1" stroke-linejoin="round"/></svg>
      </span>`
  }
  return frame
}

// ── Experience rows: summary and highlights ───────
const cases = new Map()

Object.entries(work).forEach(([key, job]) => {
  const entry = document.querySelector(`[data-work="${key}"]`)
  if (!entry) return

  const { summary } = job
  const highlights = job.highlights.filter((h) => !h.wip)
  const upcoming = job.highlights.filter((h) => h.wip)
  if (!summary && !job.highlights.length) return

  const detail = el('div', 'work-detail')
  if (summary) detail.append(el('p', 'work-summary', summary))

  if (highlights.length) {
    const grid = el('div', 'highlights')
    highlights.forEach((h) => {
      const card = el('a', 'highlight')
      const live = h.href && !h.problem
      if (live) {
        Object.assign(card, { href: h.href, target: '_blank', rel: 'noopener' })
      } else {
        cases.set(h.slug, { ...h, job })
        card.href = `#case/${h.slug}`
        card.setAttribute('aria-haspopup', 'dialog')
      }

      const title = el('span', 'highlight-title')
      title.append(el('span', 'highlight-name', h.title))
      title.insertAdjacentHTML('beforeend',
        `<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="${live ? 'M7 17 17 7M8 7h9v9' : 'M5 12h14M13 6l6 6-6 6'}"/></svg>`)

      card.append(renderMedia(h.media), title, el('span', 'highlight-role', h.role))
      grid.append(card)
    })
    detail.append(grid)
  }

  // Projects without a case study yet: named, but nothing to open.
  if (upcoming.length) {
    const list = el('ul', 'upcoming')
    list.style.setProperty('--count', upcoming.length)
    list.append(...upcoming.map((h) => el('li', 'upcoming-tile', h.title)))
    detail.append(
      el('p', 'upcoming-label', highlights.length ? 'More highlights, in progress' : 'Highlights, in progress'),
      list,
    )
  }
  entry.append(detail)
})

// ── Case study window ─────────────────────────────
const dialog = document.getElementById('case-study')
const bar = dialog.querySelector('.case-bar-title')
const nav = dialog.querySelector('.case-nav')
const body = dialog.querySelector('.case-body')
const scroller = dialog.querySelector('.case-scroll')
const pageTitle = document.title

const SECTIONS = [
  ['overview', 'Overview'],
  ['problem', 'Problem'],
  ['did', 'What I did'],
  ['impact', 'Impact'],
]

function metaItem(label, values) {
  const wrap = el('div')
  wrap.append(el('dt', null, label))
  ;[].concat(values).forEach((v) => wrap.append(el('dd', null, v)))
  return wrap
}

// Reuses the icons in the Stack section. A tool without one is written out.
function toolsItem(tools) {
  const wrap = metaItem('Tools', [])
  const list = el('dd', 'case-tools')
  ;[].concat(tools).forEach((name) => {
    const icon = document.querySelector(`#stack [aria-label="${CSS.escape(name)}"]`)?.cloneNode(true)
    if (icon) icon.title = name
    list.append(icon || el('span', null, name))
  })
  wrap.append(list)
  return wrap
}

function liveLink(study) {
  const link = el('a', 'case-link', `Open ${study.title}`)
  Object.assign(link, { href: study.href, target: '_blank', rel: 'noopener' })
  link.insertAdjacentHTML('beforeend',
    '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>')
  return link
}

function renderCase(study) {
  bar.replaceChildren()
  const logo = el('img')
  logo.src = study.job.logo
  logo.alt = ''
  bar.append(logo, el('span', null, `${study.job.name} / ${study.title}`))

  pinned = null
  nav.replaceChildren()
  body.replaceChildren()

  SECTIONS.forEach(([id, label], index) => {
    const section = el('section', 'case-section')
    section.dataset.section = id

    if (id === 'overview') {
      const title = el('h2', 'case-title', study.headline || study.title)
      title.id = 'case-title'
      const meta = el('dl', 'case-meta')
      meta.append(
        metaItem('Context', study.context),
        metaItem('Year', study.year),
        metaItem('Team', study.team),
        toolsItem(study.tools),
      )
      section.append(title, renderMedia(study.media), meta)
      if (study.href) section.append(liveLink(study))
    } else {
      const part = study[id]
      section.append(
        el('h3', 'section-heading', label),
        el('p', 'case-claim', part.claim),
        ...[part.body].flat().map((text) => el('p', 'case-text', text)),
      )
      if (part.media) section.append(renderMedia(part.media))
      part.parts?.forEach((item) => {
        const block = el('div', 'case-part')
        block.append(
          el('h4', 'case-part-title', item.title),
          el('p', 'case-text', item.body),
          renderMedia(item.media),
        )
        section.append(block)
      })
      if (id === 'impact' && study.href) section.append(liveLink(study))
    }
    body.append(section)

    const link = el('button', 'case-nav-link', label)
    link.type = 'button'
    link.addEventListener('click', () => {
      pinned = index
      updateCaseNav()
      scroller.scrollTo({
        top: id === 'overview' ? 0 : section.offsetTop - 32,
        behavior: reduceMotion ? 'auto' : 'smooth',
      })
    })
    nav.append(link)
  })
  updateCaseNav()
}

// The last sections may be too short to scroll to the top, so a clicked link
// stays current until the reader scrolls for themselves.
let pinned = null
;['wheel', 'touchmove'].forEach((type) =>
  scroller.addEventListener(type, () => { pinned = null }, { passive: true })
)

function updateCaseNav() {
  const sections = [...body.children]
  const atEnd = scroller.scrollTop > 0 &&
    scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4
  let current = 0
  sections.forEach((s, i) => {
    if (s.offsetTop - scroller.scrollTop <= scroller.clientHeight * 0.35) current = i
  })
  if (atEnd) current = sections.length - 1
  if (pinned !== null) current = pinned
  ;[...nav.children].forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'true')
    else link.removeAttribute('aria-current')
  })
}
scroller.addEventListener('scroll', updateCaseNav, { passive: true })

// The address drives the window, so every case study has a link to share and
// the browser's Back button closes it.
let openedHere = false

function syncFromHash() {
  const study = cases.get(location.hash.replace(/^#case\//, ''))
  if (study) {
    renderCase(study)
    if (!dialog.open) dialog.showModal()
    scroller.scrollTop = 0
    updateCaseNav()
    document.documentElement.classList.add('has-dialog')
    document.title = `${study.title}, ${study.job.name} | ${pageTitle}`
  } else if (dialog.open) {
    closeCase()
  }
}

function closeCase() {
  openedHere = false
  document.documentElement.classList.remove('has-dialog')
  document.title = pageTitle
  dialog.close()
}

function requestClose() {
  if (openedHere) history.back()
  else {
    history.replaceState(null, '', location.pathname + location.search)
    closeCase()
  }
}

window.addEventListener('hashchange', () => {
  if (location.hash.startsWith('#case/')) openedHere = true
  syncFromHash()
})
dialog.addEventListener('cancel', (e) => {
  e.preventDefault()
  requestClose()
})
dialog.querySelector('.case-close').addEventListener('click', requestClose)
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) requestClose()
})

syncFromHash()
