// Frontier (#frontier): what JioCommerce is building in 2027.
// A full-screen view opened from the header's Frontier link. Each idea is a card
// that flips over on click (or Enter/Space) to explain it.
(() => {
  const HASH = '#frontier'
  const MODE = 'commerce-frontier-mode'
  const INFLUENCER_INTEL_URL = 'https://influencer-intel-platform.vercel.app'

  const AREAS = [
    {
      id: 'marketing',
      name: 'Agentic Marketing',
      line: 'Marketing that plans, makes and runs itself, with your team approving every step.',
      ideas: [
        { name: 'Link → Ad', short: 'A product link in, a full ad set out.', info: 'Paste any product link and get launch-ready static, video and UGC-style ads, sized for every channel and written in your brand\u2019s voice.' },
        { name: 'Brand → Influencer', short: 'The right creators, matched for you.', info: 'Influencer Intel finds and matches creators your shoppers already follow, compares their reach and engagement, and builds the shortlist.', live: true, link: { label: 'Open Influencer Intel', href: INFLUENCER_INTEL_URL } },
        { name: 'Always-on Campaign Agent', short: 'Launches, watches and optimises.', info: 'Launches campaigns, reads results every hour and moves budget to what\u2019s working, with a person approving each change.' },
        { name: 'AI UGC & Video', short: 'Product videos from catalogue photos.', info: 'Turns catalogue images into product videos, try-on reels and creator-style clips, without a shoot.' },
        { name: 'Personalised Content at Scale', short: 'Every shopper, their own message.', info: 'Banners, emails and push notifications written for each shopper, based on what they browse and buy.' },
      ],
    },
    {
      id: 'commerce',
      name: 'Agentic Commerce',
      line: 'Stores that AI shopping agents can find, understand and buy from.',
      ideas: [
        { name: 'Shopping Agents', short: 'AI assistants that shop for customers.', info: 'Customers\u2019 AI assistants (ChatGPT, Gemini, Claude and others) can browse, compare and buy from JioCommerce stores directly.' },
        { name: 'Agent-ready Catalogue', short: 'Product data built for AI.', info: 'Product details, prices and stock structured so AI agents can read, trust and transact on them.' },
        { name: 'Conversational Checkout', short: 'Buy inside a chat.', info: 'Complete a purchase in WhatsApp, chat or by voice, without opening an app or a website.' },
        { name: 'AI Concierge', short: 'A shopping assistant on every store.', info: 'Answers questions, recommends products and completes the order, like a great store assistant, 24/7.' },
      ],
    },
    {
      id: 'store',
      name: 'Autonomous Store',
      line: 'Stores that restock, reprice and run their own floor.',
      ideas: [
        { name: 'Self-running Inventory', short: 'Forecasts and reorders on its own.', info: 'Predicts demand, places reorders and moves stock between stores and warehouses before it runs out.' },
        { name: 'Dynamic Pricing', short: 'Prices that respond in real time.', info: 'Prices and offers adjust to demand, competitor prices and stock levels, within rules you set.' },
        { name: 'Smart Store Floor', short: 'Shelves that report themselves.', info: 'Cameras and sensors spot empty shelves and track footfall, and enable checkout-free shopping.' },
        { name: 'Store Ops Copilot', short: 'Ask the store anything.', info: 'Staff ask in plain language ("What\u2019s running low?") and get instant answers and a to-do list.' },
      ],
    },
    {
      id: 'operations',
      name: 'Autonomous Retail Operations',
      line: 'The work behind every order, handled by agents.',
      ideas: [
        { name: 'Order-routing Agent', short: 'Fastest, cheapest path for every order.', info: 'Chooses the best store or warehouse and courier for each order, balancing speed and cost.' },
        { name: 'Returns Agent', short: 'Returns approved, routed and resold.', info: 'Approves returns, sends items to the right place and gets them back on sale quickly.' },
        { name: 'Customer Service Agent', short: 'Resolves queries without a queue.', info: 'Handles \u201cWhere\u2019s my order?\u201d, refunds and exchanges end to end, and hands tricky cases to a person.' },
        { name: 'Fraud & Risk Agent', short: 'Stops abuse as it happens.', info: 'Spots fake orders, coupon abuse and payment fraud in real time.' },
      ],
    },
    {
      id: 'experience',
      name: 'Next-gen Shopping',
      line: 'New ways for shoppers to discover and buy.',
      ideas: [
        { name: 'Virtual Try-on Everywhere', short: 'See it on you before you buy.', info: 'Try on clothes, glasses and make-up on any product page, using your phone camera.' },
        { name: 'Visual & Voice Search', short: 'Snap it or say it.', info: 'Find a product from a photo or by speaking, instead of typing.' },
        { name: 'Live & Social Commerce', short: 'Shop the stream.', info: 'Shoppable live streams and creator storefronts, with checkout built in.' },
        { name: 'Regional-language Shopping', short: 'The whole store in your language.', info: 'Browse, ask and buy in Hindi, Tamil, Bengali and more, by text or voice.' },
      ],
    },
    {
      id: 'intelligence',
      name: 'Intelligence Layer',
      line: 'One brain that sees the whole business.',
      ideas: [
        { name: 'Commerce Brain', short: 'Explains what\u2019s happening, and what to do.', info: 'One view where AI explains what\u2019s moving across sales, stock and marketing, and recommends the next action.' },
        { name: 'Predictive Customer Insights', short: 'Know what shoppers will do next.', info: 'Spots who is about to churn, who is ready to buy and what they\u2019ll want next.' },
      ],
    },
  ]

  function make(tag, className = '', text = '') {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text) node.textContent = text
    return node
  }

  let cardCount = 0
  function buildCard(idea, area) {
    const id = `frontier-card-${++cardCount}`
    const item = make('li', 'frontier-tag')
    const inner = make('div', 'frontier-tag-inner')

    const front = make('button', 'frontier-tag-face frontier-tag-front')
    front.type = 'button'
    front.setAttribute('aria-expanded', 'false')
    front.setAttribute('aria-controls', `${id}-back`)
    const status = make('span', `frontier-tag-status${idea.live ? ' is-live' : ''}`, idea.live ? 'Live' : '2027')
    const name = make('strong', 'frontier-tag-name', idea.name)
    const short = make('span', 'frontier-tag-short', idea.short)
    const hint = make('span', 'frontier-tag-hint', 'Tap to flip \u21bb')
    hint.setAttribute('aria-hidden', 'true')
    front.append(status, name, short, hint)

    const back = make('div', 'frontier-tag-face frontier-tag-back')
    back.id = `${id}-back`
    back.inert = true
    back.append(make('span', 'frontier-tag-area', area.name), make('strong', 'frontier-tag-name', idea.name), make('p', 'frontier-tag-info', idea.info))
    const backActions = make('div', 'frontier-tag-actions')
    if (idea.link) {
      const link = make('a', 'frontier-tag-link', `${idea.link.label} \u2197`)
      link.href = idea.link.href
      link.target = '_top'
      backActions.append(link)
    }
    const flipBack = make('button', 'frontier-tag-flip-back', '\u21ba Flip back')
    flipBack.type = 'button'
    backActions.append(flipBack)
    back.append(backActions)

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
    intro.append(make('p', 'frontier-kicker', 'EDITIONS 2027 \u00b7 FRONTIER'))
    const title = make('h1', 'frontier-title', 'The Frontier')
    title.id = 'frontier-title'
    title.tabIndex = -1
    intro.append(title, make('p', 'frontier-lede', 'What we\u2019re building in 2027: agentic marketing, agentic commerce and the autonomous store. Tap any card to flip it.'))

    const jump = make('nav', 'frontier-jump')
    jump.setAttribute('aria-label', 'Frontier areas')

    const areas = make('div', 'frontier-areas')
    AREAS.forEach((area, index) => {
      const block = make('section', `frontier-area frontier-area-${area.id}`)
      block.id = `frontier-area-${area.id}`
      block.style.setProperty('--area-index', String(index))
      block.setAttribute('aria-labelledby', `${block.id}-title`)
      const head = make('header', 'frontier-area-head')
      head.append(make('span', 'frontier-area-number', String(index + 1).padStart(2, '0')))
      const heading = make('h2', 'frontier-area-title', area.name)
      heading.id = `${block.id}-title`
      head.append(heading, make('p', 'frontier-area-line', area.line))
      const grid = make('ul', 'frontier-tags')
      area.ideas.forEach((idea) => grid.append(buildCard(idea, area)))
      block.append(head, grid)
      areas.append(block)

      const chip = make('button', 'frontier-jump-chip', area.name)
      chip.type = 'button'
      chip.addEventListener('click', () => block.scrollIntoView({ behavior: 'smooth', block: 'start' }))
      jump.append(chip)
    })

    const inner = make('div', 'frontier-inner')
    inner.append(intro, jump, areas)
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
      const flipped = event.target.closest?.('.frontier-tag.is-flipped')
      if (flipped) flipped.querySelector('.frontier-tag-flip-back')?.click()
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
