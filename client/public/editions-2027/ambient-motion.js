(() => {
  let initialized = false
  let mountObserver = null

  const initialize = () => {
    if (initialized) return
    const header = document.querySelector('.site-header')
    if (!header) {
      const root = document.querySelector('#root') || document.body
      if (root && !mountObserver) {
        mountObserver = new MutationObserver(() => {
          if (!document.querySelector('.site-header')) return
          mountObserver.disconnect()
          mountObserver = null
          initialize()
        })
        mountObserver.observe(root, { childList: true, subtree: true })
      }
      return
    }
    initialized = true

  const progress = document.createElement('div')
  progress.className = 'site-scroll-progress'
  progress.setAttribute('role', 'progressbar')
  progress.setAttribute('aria-label', 'Page scroll progress')
  progress.setAttribute('aria-valuemin', '0')
  progress.setAttribute('aria-valuemax', '100')
  const progressFill = document.createElement('span')
  progressFill.setAttribute('aria-hidden', 'true')
  progress.append(progressFill)
  header.append(progress)

  let scrollFrame = 0
  let lastProgressPercent = -1
  const updateProgress = () => {
    scrollFrame = 0
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const value = Math.min(1, Math.max(0, window.scrollY / maxScroll))
    progressFill.style.transform = `scaleX(${value})`
    const percent = Math.round(value * 100)
    if (percent !== lastProgressPercent) {
      lastProgressPercent = percent
      progress.setAttribute('aria-valuenow', String(percent))
      progress.setAttribute('aria-valuetext', `${percent}%`)
    }
  }
  const scheduleProgress = () => {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateProgress)
  }
  window.addEventListener('scroll', scheduleProgress, { passive: true })
  window.addEventListener('resize', scheduleProgress, { passive: true })
  scheduleProgress()

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (reduceMotion.matches || !('IntersectionObserver' in window)) return

  const revealSelector = [
    '.city-journey-heading',
    '.map-story-controls',
    '.map-story-footer',
    '.archive-view-nav',
    '.ip-library-intro',
    '.ip-wheel-column',
    '.ip-category-page',
    '.archive-panel',
    '.site-source-note',
  ].join(',')

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-in-view')
      revealObserver.unobserve(entry.target)
    })
  }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' })

  const observeReveal = (root) => {
    if (root.nodeType !== Node.ELEMENT_NODE) return
    const candidates = []
    if (root.matches?.(revealSelector)) candidates.push(root)
    candidates.push(...root.querySelectorAll(revealSelector))
    candidates.forEach((element, index) => {
      if (element.classList.contains('scroll-motion-ready')) return
      element.classList.add('scroll-motion-ready')
      element.style.setProperty('--motion-delay', `${Math.min(index, 5) * 55}ms`)
      revealObserver.observe(element)
    })
  }

  observeReveal(document.documentElement)
  const pageRoot = document.querySelector('#root')
  if (pageRoot) {
    new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(observeReveal))
    }).observe(pageRoot, { childList: true, subtree: true })
  }
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  const pointerSelector = [
    '.map-story-copy:not(.map-story-overview-copy)',
    '.ip-wheel-disc',
    '.ip-tile',
    '.archive-product-card',
    '.archive-outcome-card',
    '.archive-capability-card',
    '.archive-region-card',
    '.archive-surface-card',
    '.archive-partner-card',
  ].join(',')
  let activeTarget = null
  let pointerFrame = 0
  let latestPointerEvent = null

  const resetPointer = (target) => {
    if (!target) return
    target.style.setProperty('--pointer-x', '50%')
    target.style.setProperty('--pointer-y', '50%')
    target.style.setProperty('--pointer-tilt-x', '0deg')
    target.style.setProperty('--pointer-tilt-y', '0deg')
  }

  const updatePointer = () => {
    pointerFrame = 0
    const event = latestPointerEvent
    latestPointerEvent = null
    if (!event) return
    const target = event.target.closest?.(pointerSelector)
    if (activeTarget && activeTarget !== target) resetPointer(activeTarget)
    activeTarget = target
    if (!target) return

    const bounds = target.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
    target.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`)
    target.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`)

    if (target.matches('.ip-tile')) {
      target.style.setProperty('--pointer-tilt-x', `${((x - .5) * 7).toFixed(2)}deg`)
      target.style.setProperty('--pointer-tilt-y', `${((.5 - y) * 7).toFixed(2)}deg`)
    }
  }
  document.addEventListener('pointermove', (event) => {
    latestPointerEvent = event
    if (!pointerFrame) pointerFrame = window.requestAnimationFrame(updatePointer)
  }, { passive: true })

  document.addEventListener('pointerout', (event) => {
    if (!activeTarget || activeTarget.contains(event.relatedTarget)) return
    if (pointerFrame) window.cancelAnimationFrame(pointerFrame)
    pointerFrame = 0
    latestPointerEvent = null
    resetPointer(activeTarget)
    activeTarget = null
  }, { passive: true })

  reduceMotion.addEventListener('change', (event) => {
    if (!event.matches) return
    if (pointerFrame) window.cancelAnimationFrame(pointerFrame)
    pointerFrame = 0
    latestPointerEvent = null
    resetPointer(activeTarget)
    activeTarget = null
    revealObserver.disconnect()
    document.querySelectorAll('.scroll-motion-ready').forEach((element) => {
      element.classList.add('is-in-view')
      element.style.removeProperty('--motion-delay')
    })
  })
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true })
  } else {
    initialize()
  }
})()
