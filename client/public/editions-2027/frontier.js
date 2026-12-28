// Frontier (#frontier): what JioCommerce is building in 2027.
// A full-screen view opened from the header's Frontier link. Each feature is a long
// bar that flips over on click (or Enter/Space) to explain it.
(() => {
  const HASH = '#frontier'
  const MODE = 'commerce-frontier-mode'
  const INFLUENCER_INTEL_URL = 'https://influencer-intel-platform.vercel.app'

  const AREAS = [
    {
      id: 'marketing',
      name: 'Agentic Marketing',
      line: 'Marketing agents that plan, create and run campaigns, with your team approving every move.',
      ideas: [
        { name: 'AdAlchemy', short: 'Link \u2192 Ad: drop a link, the agent builds the ad set.', info: 'Drop in any product link and the agent turns it into ready-to-run static, video and UGC-style ads for every channel, in your brand\u2019s voice.' },
        { name: 'Creator Compass', short: 'Brand \u2192 Influencer: creator scouting, done for you.', info: 'Finds the creators your shoppers already follow, compares their reach and engagement, and hands you a ready-to-brief shortlist. Powered by Influencer Intel.', live: true, link: { label: 'Open Influencer Intel', href: INFLUENCER_INTEL_URL } },
        { name: 'Agentic Campaigns', short: 'Campaign agent: launches, learns and optimises around the clock.', info: 'Runs your campaigns around the clock, reads results every hour and moves budget to what\u2019s winning, with your team approving each change.' },
      ],
    },
    {
      id: 'commerce',
      name: 'Agentic Commerce',
      line: 'Agents on both sides of the sale: shoppers\u2019 agents buy, your agents sell.',
      ideas: [
        { name: 'ShopMate', short: 'Shopping agents: your customers\u2019 AI, shopping for them.', info: 'Lets customers\u2019 AI assistants (ChatGPT, Gemini, Claude and others) search, compare and buy from JioCommerce stores on their behalf.' },
        { name: 'Agentic Catalogue', short: 'Agent-ready catalogue: built for agents to read, trust and buy.', info: 'Publishes your products, prices, stock and policies in a form every AI agent can understand, trust and act on.' },
        { name: 'Agentic Checkout', short: 'Checkout agent: pays within the shopper\u2019s limits.', info: 'Lets shopping agents complete purchases securely, within the budget and rules the shopper sets, by chat, voice or in the background.' },
      ],
    },
    {
      id: 'store',
      name: 'Agentic Store',
      line: 'Store agents that sense demand, restock and reprice on their own.',
      ideas: [
        { name: 'StockSense', short: 'Inventory agent: restocks before you run out.', info: 'Forecasts demand, places reorders and moves stock between stores and warehouses before anything runs out.' },
        { name: 'PriceWise', short: 'Pricing agent: reprices in real time, within your rules.', info: 'Watches demand, competitor prices and stock levels, and adjusts prices and offers within the rules you set.' },
      ],
    },
    {
      id: 'operations',
      name: 'Agentic Operations',
      line: 'Operations agents that handle the work behind every order.',
      ideas: [
        { name: 'Agentic Care', short: 'Customer service agent: resolves every query, end to end.', info: 'Handles \u201cWhere\u2019s my order?\u201d, refunds and exchanges end to end, and passes tricky cases to a person.' },
      ],
    },
    {
      id: 'intelligence',
      name: 'Agent Orchestration',
      line: 'One brain that directs every agent.',
      ideas: [
        { name: 'Nexus', short: 'Commerce brain: the agent that runs the agents.', info: 'Watches sales, stock and marketing together, decides what matters most, and gives every other agent its next task.' },
      ],
    },
  ]




  function make(tag, className = '', text = '') {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text) node.textContent = text
    return node
  }

  let barCount = 0
  function buildBar(idea, area) {
    const number = String(++barCount).padStart(2, '0')
    const id = `frontier-bar-${number}`
    const item = make('li', `frontier-bar frontier-area-${area.id}`)
    const inner = make('div', 'frontier-bar-inner')

    const front = make('button', 'frontier-bar-face frontier-bar-front')
    front.type = 'button'
    front.setAttribute('aria-expanded', 'false')
    front.setAttribute('aria-controls', `${id}-back`)
    const copy = make('span', 'frontier-bar-copy')
    copy.append(make('strong', 'frontier-bar-name', idea.name), make('span', 'frontier-bar-short', idea.short))
    const tags = make('span', 'frontier-bar-tags')
    tags.append(make('span', 'frontier-bar-area', area.name), make('span', `frontier-bar-status${idea.live ? ' is-live' : ''}`, idea.live ? 'Live' : '2027'))
    const hint = make('span', 'frontier-bar-hint', '\u21bb')
    hint.setAttribute('aria-hidden', 'true')
    front.append(make('span', 'frontier-bar-number', number), copy, tags, hint)

    const back = make('div', 'frontier-bar-face frontier-bar-back')
    back.id = `${id}-back`
    back.inert = true
    const backCopy = make('div', 'frontier-bar-copy')
    backCopy.append(make('strong', 'frontier-bar-name', idea.name), make('p', 'frontier-bar-info', idea.info))
    const actions = make('div', 'frontier-bar-actions')
    if (idea.link) {
      const link = make('a', 'frontier-bar-link', `${idea.link.label} \u2197`)
      link.href = idea.link.href
      link.target = '_top'
      actions.append(link)
    }
    const flipBack = make('button', 'frontier-bar-flip-back', '\u21ba Flip back')
    flipBack.type = 'button'
    actions.append(flipBack)
    back.append(make('span', 'frontier-bar-number', number), backCopy, actions)

    const setFlipped = (flipped) => {
      item.classList.toggle('is-flipped', flipped)
      front.setAttribute('aria-expanded', String(flipped))
      front.inert = flipped
      back.inert = !flipped
      ;(flipped ? flipBack : front).focus({ preventScroll: true })
    }
    front.addEventListener('click', () => setFlipped(true))
    flipBack.addEventListener('click', () => setFlipped(false))
    back.addEventListener('click', (event) => {
      if (!event.target.closest('a, button')) setFlipped(false)
    })

    inner.append(front, back)
    item.append(inner)
    return item
  }

  function buildSection() {
    const section = make('section', 'frontier-experience')
    section.id = 'frontier-experience'
    section.setAttribute('aria-labelledby', 'frontier-title')
    section.hidden = true

    const topBar = make('div', 'frontier-topbar')
    const brand = make('a', 'frontier-brand')
    brand.href = '#districts'
    brand.title = 'Back to districts'
    brand.setAttribute('aria-label', 'Back to districts')
    const mark = make('span', 'frontier-brand-mark')
    mark.setAttribute('aria-hidden', 'true')
    const image = make('img')
    image.src = '/editions-2027/jiocommerce-platform-mark.png'
    image.alt = ''
    mark.append(image)
    const brandCopy = make('span', 'frontier-brand-copy')
    const meta = make('span', 'frontier-brand-meta')
    meta.append(make('span', 'frontier-brand-platform', 'Platform'), make('em', '', 'Editions 2027'))
    brandCopy.append(make('strong', '', 'Jio Commerce'), meta)
    brand.append(mark, brandCopy)
    const close = make('button', 'frontier-close', '\u00d7')
    close.type = 'button'
    close.title = 'Back to districts'
    close.setAttribute('aria-label', 'Close Frontier and return to districts')
    topBar.append(brand, close)

    const intro = make('header', 'frontier-intro')
    intro.append(make('p', 'frontier-kicker', 'EDITIONS 2027 \u00b7 FRONTIER \u00b7 THE AGENTIC ERA'))
    const title = make('h1', 'frontier-title', 'The Frontier')
    title.id = 'frontier-title'
    title.tabIndex = -1
    intro.append(title, make('p', 'frontier-lede', '2027 is agentic. AI agents that market, sell, stock and serve, working around the clock with your team in control. Tap any agent to flip it.'))

    const bars = make('ol', 'frontier-bars')
    AREAS.forEach((area) => area.ideas.forEach((idea) => bars.append(buildBar(idea, area))))

    const inner = make('div', 'frontier-inner')
    inner.append(intro, bars)
    section.append(topBar, inner)
    return { section, brand, close, title }
  }

  function start() {
    const { section, brand, close, title } = buildSection()
    document.body.append(section)
    const html = document.documentElement

    const isOpen = () => html.classList.contains(MODE)
    function open({ push = true } = {}) {
      html.classList.remove('commerce-district-mode', 'commerce-deep-dive-mode')
      html.classList.add(MODE)
      section.hidden = false
      section.scrollTop = 0
      if (window.location.hash !== HASH) window.history[push ? 'pushState' : 'replaceState']({ frontier: true }, '', HASH)
      requestAnimationFrame(() => title.focus({ preventScroll: true }))
    }
    function hide() {
      html.classList.remove(MODE)
      section.hidden = true
    }
    function backToDistricts() {
      hide()
      if (window.__commerceShowDistrictLanding) window.__commerceShowDistrictLanding({ push: true })
      else window.location.hash = '#districts'
    }
    window.__commerceShowFrontier = open

    // The header's Frontier link (and any other #frontier link) opens this view.
    document.addEventListener('click', (event) => {
      const link = event.target.closest?.(`a[href="${HASH}"]`)
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      event.stopPropagation()
      open({ push: true })
    }, true)

    const leave = (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return
      event.preventDefault()
      event.stopPropagation()
      backToDistricts()
    }
    brand.addEventListener('click', leave)
    close.addEventListener('click', leave)
    section.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return
      const flipped = event.target.closest?.('.frontier-bar.is-flipped')
      if (flipped) flipped.querySelector('.frontier-bar-flip-back')?.click()
      else backToDistricts()
    })

    // Browser Back/Forward: leave Frontier for whichever screen the address names.
    const syncHash = () => {
      if (window.location.hash === HASH) { if (!isOpen()) open({ push: false }) }
      else if (isOpen()) {
        hide()
        if (/^#ip-/.test(window.location.hash)) window.__commerceShowDeepDive?.({ push: false })
        else window.__commerceShowDistrictLanding?.({ push: false })
      }
    }
    window.addEventListener('hashchange', syncHash)
    window.addEventListener('popstate', syncHash)

    // A shared #frontier link opens after the story mounts and the opening loader
    // has handed over (the loader resets the page to the districts overview).
    if (window.location.hash === HASH) {
      const ready = () => {
        const loader = document.getElementById('city-opening-loader')
        return html.classList.contains('map-story-mounted') && (!loader || loader.classList.contains('is-leaving'))
      }
      const openWhenReady = () => (ready() ? open({ push: false }) : setTimeout(openWhenReady, 120))
      openWhenReady()
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true })
  else start()
})()
