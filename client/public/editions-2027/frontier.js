// Frontier (#frontier): what JioCommerce is building in 2027.
// A full-screen view opened from the header's Frontier link, with each feature
// shown as a block in a side-by-side grid.
(() => {
  const HASH = '#frontier'
  const MODE = 'commerce-frontier-mode'

  const AREAS = [
    {
      id: 'marketing',
      name: 'Agentic Marketing',
      line: 'Marketing agents that plan, create and run campaigns, with your team approving every move.',
      ideas: [
        { name: 'AdAlchemy', icon: 'M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8 19 13M17.8 6.2 19 5M3 21l9-9M12.2 6.2 11 5', short: 'Link \u2192 Ad: drop a link, the agent builds the ad set.', info: 'Drop in any product link and the agent turns it into ready-to-run static, video and UGC-style ads for every channel, in your brand\u2019s voice.' },
        { name: 'Creator Compass', icon: 'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36Z', short: 'Brand \u2192 Influencer: creator scouting, done for you.', info: 'Finds the creators your shoppers already follow, compares their reach and engagement, and hands you a ready-to-brief shortlist. Powered by Influencer Intel.', live: true },
        { name: 'Agentic Campaigns', icon: 'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4', short: 'Campaign agent: launches, learns and optimises around the clock.', info: 'Runs your campaigns around the clock, reads results every hour and moves budget to what\u2019s winning, with your team approving each change.' },
      ],
    },
    {
      id: 'commerce',
      name: 'Agentic Commerce',
      line: 'Agents on both sides of the sale: shoppers\u2019 agents buy, your agents sell.',
      ideas: [
        { name: 'ShopMate', icon: 'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0', short: 'Shopping agents: your customers\u2019 AI, shopping for them.', info: 'Lets customers\u2019 AI assistants (ChatGPT, Gemini, Claude and others) search, compare and buy from JioCommerce stores on their behalf.' },
        { name: 'Agentic Catalogue', icon: 'M12 2 22 7 12 12 2 7ZM2 17l10 5 10-5M2 12l10 5 10-5', short: 'Agent-ready catalogue: built for agents to read, trust and buy.', info: 'Publishes your products, prices, stock and policies in a form every AI agent can understand, trust and act on.' },
        { name: 'Agentic Checkout', icon: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM2 10h20M6 15h4', short: 'Checkout agent: pays within the shopper\u2019s limits.', info: 'Lets shopping agents complete purchases securely, within the budget and rules the shopper sets, by chat, voice or in the background.' },
      ],
    },
    {
      id: 'store',
      name: 'Agentic Store',
      line: 'Store agents that sense demand, restock and reprice on their own.',
      ideas: [
        { name: 'StockSense', icon: 'M21 8 12 3 3 8v8l9 5 9-5ZM3 8l9 5 9-5M12 13v8', short: 'Inventory agent: restocks before you run out.', info: 'Forecasts demand, places reorders and moves stock between stores and warehouses before anything runs out.' },
        { name: 'PriceWise', icon: 'M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82ZM7 5.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3', short: 'Pricing agent: reprices in real time, within your rules.', info: 'Watches demand, competitor prices and stock levels, and adjusts prices and offers within the rules you set.' },
      ],
    },
    {
      id: 'operations',
      name: 'Agentic Operations',
      line: 'Operations agents that handle the work behind every order.',
      ideas: [
        { name: 'Agentic Care', icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2ZM8 9h8M8 13h5', short: 'Customer service agent: resolves every query, end to end.', info: 'Handles \u201cWhere\u2019s my order?\u201d, refunds and exchanges end to end, and passes tricky cases to a person.' },
      ],
    },
  ]

  function make(tag, className = '', text = '') {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text) node.textContent = text
    return node
  }

  function makeIcon(path) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('viewBox', '0 0 24 24')
    svg.setAttribute('aria-hidden', 'true')
    const shape = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    shape.setAttribute('d', path)
    svg.append(shape)
    return svg
  }

  let blockCount = 0
  function buildBlock(idea, area) {
    const index = blockCount++
    const number = String(index + 1).padStart(2, '0')
    const item = make('li', `frontier-block frontier-area-${area.id}${idea.live ? ' is-live' : ''}`)
    item.style.setProperty('--block-delay', `${index * 60}ms`)

    const mark = make('span', 'frontier-block-watermark', number)
    mark.setAttribute('aria-hidden', 'true')
    const top = make('div', 'frontier-block-top')
    const icon = make('span', 'frontier-block-icon')
    if (idea.icon) icon.append(makeIcon(idea.icon))
    top.append(icon, make('span', 'frontier-block-area', area.name))

    const [kind, ...rest] = idea.short.split(': ')
    const foot = make('div', 'frontier-block-foot')
    const status = make('span', 'frontier-block-status', idea.live ? 'Live now' : 'Arriving 2027')
    foot.append(status)

    item.append(
      mark,
      top,
      make('h2', 'frontier-block-name', idea.name),
      make('p', 'frontier-block-kind', rest.length ? kind : idea.short),
      make('p', 'frontier-block-info', idea.info),
      foot,
    )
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
    topBar.append(brand)

    const intro = make('header', 'frontier-intro')
    intro.append(make('p', 'frontier-kicker', 'EDITIONS 2027 \u00b7 FRONTIER \u00b7 THE AGENTIC ERA'))
    const title = make('h1', 'frontier-title', 'The Frontier')
    title.id = 'frontier-title'
    title.tabIndex = -1
    intro.append(title, make('p', 'frontier-lede', '2027 is agentic. AI agents that market, sell, stock and serve, working around the clock with your team in control.'))
    const ideaCount = AREAS.reduce((sum, area) => sum + area.ideas.length, 0)
    const liveCount = AREAS.reduce((sum, area) => sum + area.ideas.filter((idea) => idea.live).length, 0)
    const stats = make('dl', 'frontier-stats')
    ;[[ideaCount, 'Agents'], [AREAS.length, 'Agentic areas'], [liveCount, 'Live today']].forEach(([value, label]) => {
      const stat = make('div', 'frontier-stat')
      stat.append(make('dt', '', label), make('dd', '', String(value)))
      stats.append(stat)
    })
    intro.append(stats)

    const bars = make('ol', 'frontier-blocks')
    AREAS.forEach((area) => area.ideas.forEach((idea) => bars.append(buildBlock(idea, area))))

    const inner = make('div', 'frontier-inner')
    const promise = make('footer', 'frontier-promise')
    promise.append(make('strong', '', 'Agents that act. People who decide.'), make('span', '', 'Every Frontier agent works inside the rules you set and asks before the moves that matter.'))
    inner.append(intro, bars, promise)
    section.append(topBar, inner)
    return { section, brand, title }
  }

  function start() {
    const { section, brand, title } = buildSection()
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
    section.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') backToDistricts()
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
