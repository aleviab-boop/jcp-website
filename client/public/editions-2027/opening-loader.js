(() => {
  const loader = document.getElementById('city-opening-loader')
  const root = document.getElementById('root')
  if (!loader || !root || window.location.protocol === 'file:') {
    loader?.remove()
    return
  }

  const percent = document.getElementById('city-opening-loader-percent')
  const bar = document.getElementById('city-opening-loader-bar')
  const fill = document.getElementById('city-opening-loader-fill')
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let closed = false
  let raf = 0
  let timeout = 0
  let originalScrollBehavior = ''
  const previousInert = root.inert

  const setProgress = (value) => {
    const amount = Math.max(0, Math.min(100, Math.round(value)))
    percent.textContent = `${String(amount).padStart(2, '0')}%`
    fill.style.transform = `scaleX(${amount / 100})`
    bar.setAttribute('aria-valuenow', String(amount))
  }

  const preventScroll = (event) => event.preventDefault()
  const preventScrollKeys = (event) => {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) event.preventDefault()
  }

  const cleanup = () => {
    window.removeEventListener('wheel', preventScroll)
    window.removeEventListener('touchmove', preventScroll)
    window.removeEventListener('keydown', preventScrollKeys)
    if (raf) window.cancelAnimationFrame(raf)
    if (timeout) window.clearTimeout(timeout)
    document.documentElement.classList.remove('city-opening-sequence-active')
    document.documentElement.style.scrollBehavior = originalScrollBehavior
    root.inert = previousInert
  }

  // The intro ends on the screen the address asked for (so a refresh keeps your
  // place): an IP segment, Frontier, a district, or the districts overview.
  let requestedHash = window.location.hash
  // The host page can hand over a screen after load (e.g. /editions/2027#ip-plan).
  window.addEventListener('hashchange', () => { if (!closed) requestedHash = window.location.hash })
  const showRequestedScreen = () => {
    const ipMatch = /^#ip-([a-z0-9-]+)$/i.exec(requestedHash)
    if (ipMatch && window.__commerceShowDeepDive) {
      window.__commerceShowDeepDive({ push: false })
      if (ipMatch[1] !== 'archive') {
        window.history.replaceState(window.history.state, '', requestedHash)
        window.__ipLibraryOpenCategory?.(ipMatch[1], { push: false, scroll: false })
      }
      return
    }
    // Frontier opens itself once this loader starts leaving.
    if (requestedHash === '#frontier' && window.__commerceShowFrontier) return
    window.__commerceShowDistrictLanding({ push: false })
    // A district address (e.g. #plan): restore it and let the map select it.
    if (/^#[a-z0-9-]+$/i.test(requestedHash) && requestedHash !== '#districts') {
      window.history.replaceState(window.history.state, '', requestedHash)
      window.dispatchEvent(new PopStateEvent('popstate', { state: window.history.state }))
    }
  }

  const openDistrictLanding = () => {
    if (closed) return
    closed = true
    setProgress(100)
    if (window.__commerceShowDistrictLanding) {
      showRequestedScreen()
    } else {
      document.documentElement.classList.remove('commerce-deep-dive-mode')
      document.documentElement.classList.add('commerce-district-mode')
      window.history.replaceState(window.history.state, '', '#districts')
    }
    cleanup()
    loader.classList.add('is-leaving')
    timeout = window.setTimeout(() => loader.remove(), 760)
  }

  const waitForExperience = (onReady) => {
    const started = performance.now()
    const seek = () => {
      if (closed) return
      const intro = document.getElementById('intro')
      const video = intro?.querySelector('video')
      const library = document.getElementById('ip-library-experience')
      const map = document.querySelector('.map-story-stage')
      const videoReady = !video || video.readyState >= 1 || performance.now() - started > 4500
      if (intro && library && map && videoReady) {
        onReady(intro)
        return
      }
      if (performance.now() - started > 12000) {
        if (intro) onReady(intro)
        else openDistrictLanding()
        return
      }
      setProgress(Math.min(8, (performance.now() - started) / 1500))
      raf = window.requestAnimationFrame(seek)
    }
    seek()
  }

  const beginSequence = (intro) => {
    originalScrollBehavior = document.documentElement.style.scrollBehavior
    document.documentElement.style.scrollBehavior = 'auto'
    document.documentElement.classList.add('city-opening-sequence-active')
    root.inert = true
    window.addEventListener('wheel', preventScroll, { passive: false })
    window.addEventListener('touchmove', preventScroll, { passive: false })
    window.addEventListener('keydown', preventScrollKeys, { passive: false })

    window.scrollTo(0, 0)
    const introTop = window.scrollY + intro.getBoundingClientRect().top
    const introEnd = Math.max(introTop, introTop + intro.offsetHeight - window.innerHeight)
    const duration = reduceMotion ? 0 : 6200

    const tick = (now) => {
      if (closed) return
      const elapsed = now - (tick.startedAt ?? (tick.startedAt = now))
      if (elapsed >= duration) {
        openDistrictLanding()
        return
      }

      const progress = duration ? elapsed / duration : 1
      window.scrollTo(0, introTop + (introEnd - introTop) * progress)
      setProgress(progress * 96)
      raf = window.requestAnimationFrame(tick)
    }

    raf = window.requestAnimationFrame(tick)
  }

  waitForExperience(beginSequence)
})()
