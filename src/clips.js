// Silent looping clips: play only while on screen.
// With reduced motion they never play, so the poster stands in.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) target.play().catch(() => {})
    else target.pause()
  })
}, { threshold: 0.25 })

export function playInView(video) {
  video.muted = true
  if (!reduceMotion) observer.observe(video)
}

document.querySelectorAll('video[data-clip]').forEach(playInView)
