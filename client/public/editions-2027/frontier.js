// Frontier: the header's Frontier link shows a short title screen, then opens the
// Influencer Intel platform. Visitors can go straight away or cancel and stay.
(() => {
  const PLATFORM_URL = 'https://influencer-intel-platform.vercel.app'
  const HASH = '#frontier'
  const DELAY_MS = 2200
  const MODE = 'commerce-frontier-mode'

  function make(tag, className = '', text = '') {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text) node.textContent = text
    return node
  }

  function start() {
    const html = document.documentElement
    const screen = make('section', 'frontier-screen')
    screen.hidden = true
    screen.setAttribute('role', 'dialog')
    screen.setAttribute('aria-modal', 'true')
    screen.setAttribute('aria-labelledby', 'frontier-screen-title')

    const kicker = make('p', 'frontier-screen-kicker', 'EDITIONS 2027 \u00b7 FRONTIER')
    const title = make('h1', 'frontier-screen-title', 'The Frontier')
    title.id = 'frontier-screen-title'
    title.tabIndex = -1
    const status = make('p', 'frontier-screen-status', 'Opening Influencer Intel\u2026')
    status.setAttribute('aria-live', 'polite')
    const bar = make('span', 'frontier-screen-bar')
    bar.setAttribute('aria-hidden', 'true')
    bar.style.setProperty('--frontier-delay', `${DELAY_MS}ms`)
    const actions = make('div', 'frontier-screen-actions')
    const go = make('a', 'frontier-screen-go', 'Go now \u2197')
    go.href = PLATFORM_URL
    go.target = '_top'
    const stay = make('button', 'frontier-screen-stay', 'Stay here')
    stay.type = 'button'
    actions.append(go, stay)
    screen.append(kicker, title, status, bar, actions)
    document.body.append(screen)

    let timer = 0
    const redirect = () => {
      try { window.top.location.href = PLATFORM_URL } catch { window.location.href = PLATFORM_URL }
    }
    function open() {
      window.clearTimeout(timer)
      html.classList.add(MODE)
      screen.hidden = false
      screen.classList.remove('is-running')
      void screen.offsetWidth // restart the progress bar animation
      screen.classList.add('is-running')
      requestAnimationFrame(() => title.focus({ preventScroll: true }))
      timer = window.setTimeout(redirect, DELAY_MS)
    }
    function cancel() {
      window.clearTimeout(timer)
      screen.classList.remove('is-running')
      screen.hidden = true
      html.classList.remove(MODE)
      if (window.location.hash === HASH) window.history.replaceState(window.history.state, '', '#districts')
    }

    document.addEventListener('click', (event) => {
      const link = event.target.closest?.(`a[href="${HASH}"]`)
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      event.stopPropagation()
      open()
    }, true)
    stay.addEventListener('click', cancel)
    screen.addEventListener('keydown', (event) => { if (event.key === 'Escape') cancel() })
    // Coming back with the browser's Back button: show the page, not the title screen.
    window.addEventListener('pageshow', (event) => { if (event.persisted) cancel() })

    // A shared #frontier link plays the same screen once the page has loaded.
    if (window.location.hash === HASH) {
      const ready = () => {
        const loader = document.getElementById('city-opening-loader')
        return html.classList.contains('map-story-mounted') && (!loader || loader.classList.contains('is-leaving'))
      }
      const openWhenReady = () => (ready() ? open() : setTimeout(openWhenReady, 120))
      openWhenReady()
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true })
  else start()
})()
