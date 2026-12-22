(() => {
  const districts = [
    { id: 'plan', label: 'Plan', focus: [55, 27], accent: '#f3c879', image: '/editions-2027/ip-12_granary.jpg' },
    { id: 'buy-and-make', label: 'Buy & Make', focus: [25, 46], accent: '#73dce7', image: '/editions-2027/ip-18_fynd_manufacturing_os.jpg' },
    { id: 'move', label: 'Move', focus: [53, 52], accent: '#b39be8', image: '/editions-2027/ip-20_fynd_wms.jpg' },
    { id: 'sell-and-serve', label: 'Sell & Serve', focus: [69, 75], accent: '#fa8db4', image: '/editions-2027/ip-29_fynd_storefronts.jpg' },
  ]
  const el = (tag, className, text) => {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text !== undefined) node.textContent = text
    return node
  }

  // Back face of a district card: the same info the district page shows, kept in place.
  // Uses spans only because it lives inside the card's <button>.
  function buildFlipBack(district) {
    const back = el('span', 'map-story-control-back')
    back.setAttribute('aria-hidden', 'true')
    const head = el('span', 'map-story-back-head')
    head.append(el('span', 'map-story-back-eyebrow', `DISTRICT ${district.number}${district.region ? ` · ${district.region}` : ''}`))
    head.append(el('span', 'map-story-back-close', '↺'))
    back.append(head)
    back.append(el('span', 'map-story-back-title', district.label))
    if (district.description) back.append(el('span', 'map-story-back-description', district.description))
    const list = el('span', 'map-story-back-products')
    district.products.forEach((product) => {
      const item = el('span', 'map-story-back-product')
      item.append(el('span', 'map-story-back-product-title', product.title))
      if (product.summary) item.append(el('span', 'map-story-back-product-summary', product.summary))
      if (product.capabilities.length) {
        const chips = el('span', 'map-story-back-chips')
        product.capabilities.forEach((capability) => chips.append(el('span', 'map-story-back-chip', capability)))
        item.append(chips)
      }
      list.append(item)
    })
    back.append(list)
    back.append(el('span', 'map-story-back-hint', 'TAP TO FLIP BACK'))
    return back
  }

  // Keep the back exactly the size of its card and make it readable at once:
  // shrink text a little, then drop the capability chips, then the IP summaries,
  // shrinking text again at each step (min 72%). Scroll only as a last resort.
  function fitFlipBack(back) {
    if (!back || !back.offsetParent) return
    let fit = 1
    const setFit = (value) => { fit = value; back.style.setProperty('--fit', String(value)) }
    const overflows = () => back.scrollHeight > back.clientHeight + 1
    const shrinkTo = (min) => { setFit(1); while (overflows() && fit > min) setFit(Math.round((fit - 0.02) * 100) / 100) }
    back.classList.remove('is-compact', 'is-tight')
    shrinkTo(0.84)
    if (!overflows()) return
    back.classList.add('is-compact')
    shrinkTo(0.84)
    if (!overflows()) return
    back.classList.add('is-tight')
    shrinkTo(0.72)
  }
  window.addEventListener('resize', () => {
    document.querySelectorAll('.map-story-control.is-flipped .map-story-control-back').forEach(fitFlipBack)
  })

  function flipControl(button) {
    if (button.dataset.flipping === 'true') return
    const toBack = !button.classList.contains('is-flipped')
    const swap = () => {
      button.classList.toggle('is-flipped', toBack)
      button.setAttribute('aria-pressed', String(toBack))
      button.querySelector('.map-story-control-back')?.setAttribute('aria-hidden', String(!toBack))
      if (toBack) {
        const back = button.querySelector('.map-story-control-back')
        back?.scrollTo?.(0, 0)
        fitFlipBack(back)
      }
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !button.animate) return swap()
    button.dataset.flipping = 'true'
    const easeIn = { duration: 220, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' }
    const easeOut = { duration: 260, easing: 'cubic-bezier(0, 0, .2, 1)' }
    const half = button.animate([{ transform: 'perspective(1200px) rotateY(0deg)' }, { transform: 'perspective(1200px) rotateY(90deg)' }], easeIn)
    half.onfinish = () => {
      swap()
      half.cancel()
      const rest = button.animate([{ transform: 'perspective(1200px) rotateY(-90deg)' }, { transform: 'perspective(1200px) rotateY(0deg)' }], easeOut)
      rest.onfinish = () => { delete button.dataset.flipping }
      rest.oncancel = rest.onfinish
    }
  }

  function readEditionData(section) {
    return districts.map((district, index) => {
      const step = section.querySelector(`[data-district-step="${district.id}"]`)
      const collection = document.querySelector(`#collection-${index === 0 ? 'plan' : index === 1 ? 'buy-and-make' : index === 2 ? 'move' : 'sell-and-serve'}`)
      const description = step?.querySelector('.city-step-card > p:not(.eyebrow-label)')?.textContent?.trim() || ''
      const regionLabel = step?.querySelector('.city-step-card .eyebrow-label')?.textContent?.trim() || ''
      const region = regionLabel.split('·').slice(1).join('·').replace(/^\s*\d\d\s*\/\s*04\s*·\s*/, '').trim()
      const products = [...(collection?.querySelectorAll('.product-card') || [])].map((card) => {
        const title = card.querySelector('.product-card-bottom h4')?.textContent?.trim() || ''
        const summary = card.querySelector('.product-card-bottom > p')?.textContent?.trim() || ''
        const code = card.querySelector('.product-code')?.textContent?.trim() || ''
        const capabilities = [...card.querySelectorAll('.cap-list li')]
          .map((item) => item.textContent.replace(/^↗\s*/, '').trim())
          .filter(Boolean)
        return {
          title,
          summary,
          capabilities,
          status: /additional release/i.test(code) ? 'Additional release' : card.classList.contains('product-preview') ? 'Demonstration' : '',
        }
      }).filter((product) => product.title)
      return { ...district, number: String(index + 1).padStart(2, '0'), region, description, products }
    })
  }

  function mountStory(section) {
    if (section.dataset.mapStoryReady) return
    const originalLayout = section.querySelector('.city-journey-layout')
    const heading = section.querySelector('.city-journey-heading')
    if (!originalLayout || !heading) return

    const edition = readEditionData(section)
    const story = el('div', 'map-story')
    const stage = el('div', 'map-story-stage')
    stage.dataset.view = 'overview'
    stage.style.setProperty('--district-accent', edition[0].accent)

    const topLine = el('div', 'map-story-topline')
    const brand = el('a', 'map-story-brand')
    brand.href = '#districts'
    brand.addEventListener('click', commerceGoBack)
    brand.setAttribute('aria-label', 'Jio Commerce Platform, Editions 2027 home')
    const brandMark = el('span', 'map-story-brand-mark')
    brandMark.setAttribute('aria-hidden', 'true')
    const brandMarkImage = el('img')
    brandMarkImage.src = '/editions-2027/jiocommerce-platform-mark.png'
    brandMarkImage.alt = ''
    brandMark.append(brandMarkImage)
    const brandCopy = el('span', 'map-story-brand-copy')
    brandCopy.append(el('strong', '', 'Jio Commerce'))
    const brandMeta = el('span', 'map-story-brand-meta')
    brandMeta.append(el('span', 'map-story-brand-platform', 'Platform'), el('em', '', 'Editions 2027'))
    brandCopy.append(brandMeta)
    brand.append(brandMark, brandCopy)
    // Way out of the Editions experience, back to the main JioCommerce site.
    const backToSite = el('a', 'map-story-home', '←')
    backToSite.href = '/'
    backToSite.target = '_top'
    backToSite.title = 'Back to website'
    backToSite.setAttribute('aria-label', 'Back to the JioCommerce website')
    const brandWrap = el('div', 'map-story-brand-wrap')
    brandWrap.append(backToSite, brand)
    topLine.append(brandWrap)
    const siteNav = el('nav', 'map-story-nav')
    siteNav.setAttribute('aria-label', 'Commerce World navigation')
    const navLinks = [
      ['Mission Control', '#districts'],
      ['All IPs', '#ip-archive'],
      ['How It Works', '#plan'],
    ]
    navLinks.forEach(([label, href]) => {
      const link = el('a', '', label)
      link.href = href
      siteNav.append(link)
    })
    const wheelEntry = el('button', 'map-story-wheel-entry', '36 IPs')
    wheelEntry.type = 'button'
    wheelEntry.setAttribute('aria-label', 'Continue to the six-part IP deep-dive wheel')
    siteNav.append(el('span', 'map-story-nav-divider'), wheelEntry)
    topLine.append(siteNav)
    const hero = el('section', 'map-story-hero')
    hero.append(el('p', 'map-story-hero-kicker', 'EDITIONS 2027'))
    const heroTitle = el('h1', 'map-story-hero-title')
    heroTitle.append(
      el('span', 'map-story-hero-title-line map-story-hero-title-accent', '36 IPs.'),
      el('span', 'map-story-hero-title-line', 'One connected'),
      el('span', 'map-story-hero-title-line', 'commerce city.'),
    )
    hero.append(heroTitle)
    hero.append(el('p', 'map-story-hero-copy', 'A connected commerce world, ready to explore.'))

    const mapFrame = el('div', 'map-story-frame')
    const mapArt = el('div', 'map-story-art')
    mapFrame.classList.add('map-story-globe-frame')
    const globe = el('div', 'map-story-globe')
    globe.setAttribute('role', 'group')
    globe.setAttribute('aria-label', 'Neon globe of Earth.')
    const globeRim = el('span', 'map-story-globe-rim')
    globeRim.setAttribute('aria-hidden', 'true')
    const globeSurface = el('div', 'map-story-globe-surface')
    globeSurface.setAttribute('aria-hidden', 'true')
    globeSurface.append(el('div', 'map-story-globe-map'), el('span', 'map-story-globe-shine'))
    globe.append(globeRim, globeSurface)

    mapArt.append(globe)
    mapFrame.append(mapArt)
    const mapTile = el('div', 'map-story-map-tile')
    mapTile.append(mapFrame)
    const mapCaption = el('div', 'map-story-map-caption')
    mapCaption.append(el('strong', '', 'GLOBAL COMMERCE NETWORK'))
    mapCaption.append(el('span', '', 'PLAN · BUY & MAKE · MOVE · SELL & SERVE'))
    mapTile.append(mapCaption)
    const scrollCue = el('div', 'map-story-scroll-cue')
    scrollCue.setAttribute('aria-live', 'polite')
    scrollCue.append(el('span', 'map-story-scroll-cue-arrow', '↓'), el('span', 'map-story-scroll-cue-copy', 'SCROLL TO BEGIN · PLAN'))

    const collectible = el('div', 'map-story-collectible')
    collectible.hidden = false
    const compassButton = el('button', 'map-story-compass')
    compassButton.type = 'button'
    compassButton.setAttribute('aria-expanded', 'false')
    compassButton.setAttribute('aria-controls', 'map-city-intel-card')
    const compassIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    compassIcon.setAttribute('viewBox', '0 0 32 32')
    compassIcon.setAttribute('aria-hidden', 'true')
    compassIcon.classList.add('map-story-compass-icon')
    const compassTrack = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    compassTrack.setAttribute('cx', '16')
    compassTrack.setAttribute('cy', '16')
    compassTrack.setAttribute('r', '14')
    compassTrack.classList.add('map-story-compass-track')
    const compassProgress = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    compassProgress.setAttribute('cx', '16')
    compassProgress.setAttribute('cy', '16')
    compassProgress.setAttribute('r', '14')
    compassProgress.setAttribute('pathLength', '100')
    compassProgress.setAttribute('stroke-dasharray', '100')
    compassProgress.setAttribute('stroke-dashoffset', '100')
    compassProgress.classList.add('map-story-compass-progress')
    const compassCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    compassCircle.setAttribute('cx', '16')
    compassCircle.setAttribute('cy', '16')
    compassCircle.setAttribute('r', '12')
    const compassNeedle = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    compassNeedle.setAttribute('d', 'M20.8 10.4 17.6 18l-7.2 3.6 3.2-7.6 7.2-3.6Z')
    const compassNorth = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    compassNorth.setAttribute('d', 'm13.6 14 3.9 3.8')
    const compassNeedleGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    compassNeedleGroup.classList.add('map-story-compass-needle')
    compassNeedleGroup.append(compassNeedle, compassNorth)
    compassIcon.append(compassTrack, compassProgress, compassCircle, compassNeedleGroup)
    compassButton.append(compassIcon)

    const intelCard = el('div', 'map-story-intel-card')
    intelCard.id = 'map-city-intel-card'
    intelCard.hidden = true
    intelCard.setAttribute('role', 'region')
    intelCard.setAttribute('aria-labelledby', 'map-city-intel-title')
    intelCard.setAttribute('aria-live', 'polite')
    const intelHeader = el('div', 'map-story-intel-header')
    const intelKicker = el('p', 'map-story-intel-kicker', 'COMMERCE WORLD RADAR · NEXT STOP')
    intelHeader.append(intelKicker)
    const closeIntel = el('button', 'map-story-intel-close', '×')
    closeIntel.type = 'button'
    closeIntel.setAttribute('aria-label', 'Close World Intel')
    intelHeader.append(closeIntel)
    intelCard.append(intelHeader)
    const intelTitle = el('h3', 'map-story-intel-title', 'Four districts. One route.')
    intelTitle.id = 'map-city-intel-title'
    intelCard.append(intelTitle)
    const intelCopy = el('p', 'map-story-intel-copy')
    intelCard.append(intelCopy)
    const intelDistricts = el('nav', 'map-story-intel-districts')
    intelDistricts.setAttribute('aria-label', 'Quick district navigation')
    const intelDistrictButtons = edition.map((district, index) => {
      const button = el('button', 'map-story-intel-district', district.label)
      button.type = 'button'
      button.dataset.district = district.id
      button.style.setProperty('--district-accent', district.accent)
      button.addEventListener('click', () => {
        setIntelOpen(false)
        selectDistrict(index, true)
      })
      intelDistricts.append(button)
      return button
    })
    intelCard.append(intelDistricts)
    const districtLink = el('a', 'map-story-intel-link', 'EXPLORE PLAN')
    districtLink.href = '#plan'
    intelCard.append(districtLink)
    collectible.append(compassButton, intelCard)
    // Keep City Intel outside the clipped map frame so it can live as a site-level control.
    document.body.append(collectible)

    const setIntelOpen = (open) => {
      intelCard.hidden = !open
      compassButton.setAttribute('aria-expanded', String(open))
    }
    compassButton.addEventListener('click', () => setIntelOpen(intelCard.hidden))
    closeIntel.addEventListener('click', () => {
      setIntelOpen(false)
      compassButton.focus()
    })
    districtLink.addEventListener('click', () => setIntelOpen(false))
    document.addEventListener('click', (event) => {
      if (!intelCard.hidden && !collectible.contains(event.target)) setIntelOpen(false)
    })
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !intelCard.hidden) {
        setIntelOpen(false)
        compassButton.focus()
      }
    })

    const copy = el('div', 'map-story-copy')
    copy.setAttribute('aria-live', 'polite')
    copy.setAttribute('aria-atomic', 'true')
    const controls = el('nav', 'map-story-controls')
    controls.setAttribute('aria-label', 'Explore commerce districts')
    edition.forEach((district, index) => {
      const button = el('button', 'map-story-control')
      button.type = 'button'
      button.dataset.district = district.id
      button.setAttribute('aria-label', `Explore ${district.label}${district.products.length ? `: ${district.products.map((product) => product.title).join(', ')}` : ''}`)
      button.style.setProperty('--district-accent', district.accent)
      button.style.setProperty('--district-image', `url("${district.image}")`)
      const cardArt = el('span', 'map-story-control-art')
      cardArt.setAttribute('aria-hidden', 'true')
      const copyLabel = el('span', 'map-story-control-copy')
      copyLabel.append(el('strong', '', district.label), el('small', '', district.region || 'Commerce district'))
      const productNames = district.products.map((product) => product.title).filter(Boolean).join(' · ')
      button.append(cardArt, el('span', 'map-story-control-number', district.number), copyLabel, el('span', 'map-story-control-products', productNames))
      button.append(buildFlipBack(district))
      button.setAttribute('aria-pressed', 'false')
      button.addEventListener('click', () => {
        // On the districts overview, flip the card in place instead of opening the district page.
        if (stage.dataset.view === 'overview') flipControl(button)
        else selectDistrict(index, true)
      })
      controls.append(button)
    })

    const footer = el('div', 'map-story-footer')
    footer.append(el('span', '', 'PLAN → BUY & MAKE → MOVE → SELL & SERVE'))
    const scrollPrompt = el('span', 'map-story-prompt', 'SELECT A DISTRICT TO EXPLORE')
    footer.append(scrollPrompt)

    const mission = el('aside', 'map-story-mission')
    mission.append(el('p', 'map-story-mission-kicker', 'MISSION CONTROL'))
    mission.append(el('h2', '', 'CHOOSE YOUR MISSION'))
    mission.append(el('p', 'map-story-mission-intro', 'Each IP is a JioCommerce product or solution for a retail need—from planning and sourcing to delivery and customer service.'))
    const missionCue = el('button', 'map-story-mission-cue', '')
    missionCue.type = 'button'
    missionCue.setAttribute('aria-label', 'Explore all 36 IPs')
    missionCue.append(el('span', 'map-story-mission-cue-light'), el('span', '', 'TAP IN · EXPLORE 36 IPs'), el('span', 'map-story-mission-cue-arrow', '↗'))
    mission.append(missionCue)
    const missions = el('div', 'map-story-mission-actions')
    const missionOptions = [
      { title: 'Launch an IP', copy: 'Open the IP wheel.', href: '#ip-archive', icon: '◇' },
      { title: 'Scale Citywide', copy: 'Return to the districts.', href: '#districts', icon: '⌂' },
      { title: 'Build the Network', copy: 'Explore all 36 IPs.', href: '#ip-archive', icon: '⌘' },
    ]
    missionOptions.forEach((option) => {
      const link = el('a', 'map-story-mission-option')
      link.href = option.href
      link.append(el('span', 'map-story-mission-icon', option.icon))
      link.append(el('strong', '', option.title))
      link.append(el('small', '', option.copy))
      link.append(el('span', 'map-story-mission-arrow', '→'))
      missions.append(link)
    })
    mission.append(missions)

    const bento = el('div', 'map-story-bento')
    const centerPanel = el('section', 'map-story-center-panel')
    centerPanel.append(mapTile, hero, scrollCue)
    bento.append(centerPanel, controls, mission)
    stage.append(topLine, bento, copy, footer)

    const track = el('div', 'map-story-track')
    track.setAttribute('aria-hidden', 'true')
    const beats = []
    let currentBeatIndex = -1
    let guidedStep = -1
    let scrollLockUntil = 0
    let touchStartY = null
    const overview = el('div', 'map-story-beat')
    overview.dataset.view = 'overview'
    beats.push(overview)
    edition.forEach((district) => {
      const detailBeat = el('div', 'map-story-beat')
      detailBeat.dataset.view = 'district'
      detailBeat.dataset.district = district.id
      beats.push(detailBeat)
      if (district.id !== edition[edition.length - 1].id) {
        const mapBeat = el('div', 'map-story-beat')
        mapBeat.dataset.view = 'overview'
        beats.push(mapBeat)
      }
    })
    beats.forEach((beat) => track.append(beat))
    story.append(stage, track)
    heading.after(story)
    originalLayout.classList.add('map-story-original-layout')
    originalLayout.setAttribute('aria-hidden', 'true')
    section.dataset.mapStoryReady = 'true'
    document.documentElement.classList.add('map-story-mounted')

    // Product data is now surfaced in each district stop. Keep the old links
    // useful without leaving a second collections/products page below it.
    const headerNav = document.querySelector('.site-header .header-nav')
    const collectionsLink = headerNav?.querySelector('a[href="#collections"]')
    collectionsLink?.remove()
    const productsLink = headerNav?.querySelector('a[href="#products"]')
    if (productsLink) {
      productsLink.href = '#plan'
      productsLink.textContent = 'Products in districts'
    }
    const ipArchiveSection = document.querySelector('.archive-section')
    if (ipArchiveSection) {
      ipArchiveSection.removeAttribute('aria-labelledby')
      ipArchiveSection.setAttribute('aria-label', 'IP archive and records')

      const sourceNote = ipArchiveSection.querySelector('.archive-footnote')
      const siteFooter = document.querySelector('.footer')
      if (sourceNote && siteFooter && !document.querySelector('.site-source-note')) {
        const sourceNoteSection = el('aside', 'site-source-note')
        sourceNoteSection.setAttribute('aria-label', 'Source note')
        sourceNoteSection.append(el('p', 'site-source-note-label', 'SOURCE NOTE'), sourceNote)
        siteFooter.before(sourceNoteSection)
      }
    }

    function updateFrameScale() {
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight
      const districtWidth = Math.min(viewportWidth * .46, viewportHeight * .75, 940)
      const overviewWidth = Math.min(viewportWidth * .8, viewportHeight * .9, 1240)
      if (districtWidth) mapFrame.style.setProperty('--overview-map-scale', String(Math.max(1, overviewWidth / districtWidth)))
    }

    function updateCamera(isOverview, activeDistrict) {
      if (mapFrame.classList.contains('map-story-globe-frame')) {
        mapArt.style.transform = 'translate3d(0, 0, 0) scale(1)'
        return
      }
      const width = mapFrame.clientWidth
      const height = mapFrame.clientHeight
      if (!width || !height) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const scale = isOverview || reduced ? 1 : window.innerWidth < 761 ? 1.72 : 1.2
      const focus = activeDistrict?.focus || [50, 50]
      const x = (focus[0] / 100) * width
      const y = (focus[1] / 100) * height
      // Keep the zoomed scene covering the frame. Near the coastline the
      // requested focus can otherwise pan the image past its right/bottom edge.
      const tx = Math.min(0, Math.max(width * (1 - scale), width / 2 - x * scale))
      const ty = Math.min(0, Math.max(height * (1 - scale), height / 2 - y * scale))
      // Percent translations track the frame as it changes size between the
      // overview and district layouts, preventing the focused map from sliding
      // out of place while the frame animates.
      mapArt.style.transform = `translate3d(${(tx / width) * 100}%, ${(ty / height) * 100}%, 0) scale(${scale})`
    }

    function renderRadar(activeDistrict, activeIndex, isOverview) {
      const target = activeDistrict || edition[0]
      const [x, y] = target.focus
      const bearing = Math.atan2(y - 50, x - 50) * (180 / Math.PI) + 45
      const progress = isOverview ? 0 : ((activeIndex + 1) / edition.length) * 100
      compassNeedleGroup.style.transform = `rotate(${bearing}deg)`
      compassProgress.style.strokeDashoffset = String(100 - progress)
      compassProgress.style.stroke = target.accent
      compassButton.style.setProperty('--district-accent', target.accent)
      compassButton.setAttribute('aria-label', `Commerce World radar: ${isOverview ? `next stop ${target.label}` : `${target.label} active`}. Open district shortcuts`)

      intelKicker.textContent = isOverview ? 'COMMERCE WORLD RADAR · NEXT STOP' : `COMMERCE WORLD RADAR · ${target.number} / 04`
      intelTitle.textContent = isOverview ? 'Four districts. One route.' : `${target.label} signal locked.`
      intelCopy.textContent = isOverview
        ? `Start with Plan — ${edition[0].description || 'the first stop on the commerce route.'}`
        : target.description || `Explore ${target.label} and its connected products.`
      districtLink.href = `#${target.id}`
      districtLink.textContent = `EXPLORE ${target.label.toUpperCase()}`

      intelDistrictButtons.forEach((button, index) => {
        const selected = index === (isOverview ? 0 : activeIndex)
        button.classList.toggle('is-active', selected)
        if (selected) button.setAttribute('aria-current', 'step')
        else button.removeAttribute('aria-current')
      })
    }

    function setState(beatIndex) {
      if (currentBeatIndex === beatIndex) return
      currentBeatIndex = beatIndex
      const beat = beats[Math.max(0, Math.min(beats.length - 1, beatIndex))]
      const isOverview = beat.dataset.view === 'overview'
      const activeDistrict = isOverview ? null : edition.find((district) => district.id === beat.dataset.district)
      const activeIndex = activeDistrict ? edition.findIndex((district) => district.id === activeDistrict.id) : -1
      if (!isOverview && guidedStep !== -1) setGuidedStep(-1)
      stage.dataset.view = isOverview ? 'overview' : 'district'
      if (!isOverview) controls.querySelectorAll('.map-story-control.is-flipped').forEach((button) => {
        button.classList.remove('is-flipped')
        button.setAttribute('aria-pressed', 'false')
        button.querySelector('.map-story-control-back')?.setAttribute('aria-hidden', 'true')
      })
      stage.dataset.district = activeDistrict?.id || ''
      stage.style.setProperty('--district-accent', activeDistrict?.accent || '#8edee2')
      updateCamera(isOverview, activeDistrict)
      renderRadar(activeDistrict, activeIndex, isOverview)

      controls.querySelectorAll('.map-story-control').forEach((button) => {
        const selected = button.dataset.district === activeDistrict?.id
        button.classList.toggle('active', selected)
        if (selected) button.setAttribute('aria-current', 'step')
        else button.removeAttribute('aria-current')
      })
      copy.replaceChildren()
      if (isOverview) {
        const overviewCopy = el('div', 'map-story-overview-copy')
        overviewCopy.append(el('p', 'map-story-eyebrow', 'FOUR DISTRICTS · ONE CONNECTED JOURNEY'))
        overviewCopy.append(el('h2', '', 'Welcome to Commerce World'))
        overviewCopy.append(el('p', 'map-story-intro', 'Explore a connected commerce world through its full journey, from planning to final delivery.'))
        copy.append(overviewCopy)
        scrollPrompt.textContent = 'SELECT A DISTRICT TO EXPLORE'
        if (window.location.hash !== '#districts' && edition.some((district) => `#${district.id}` === window.location.hash)) {
          window.history.replaceState(window.history.state, '', '#districts')
        }
        return
      }

      const meta = el('div', 'map-story-detail-meta')
      const back = el('button', 'map-story-back', 'All districts')
      back.type = 'button'
      back.addEventListener('click', () => showDistrictLanding({ push: true }))
      copy.append(back)
      meta.append(el('span', '', `DISTRICT ${activeDistrict.number} · ${activeDistrict.region || ''}`))
      meta.append(el('b', '', `${activeDistrict.number} / 04`))
      copy.append(meta)
      copy.append(el('h2', 'map-story-detail-title', activeDistrict.label))
      if (activeDistrict.description) copy.append(el('p', 'map-story-detail-description', activeDistrict.description))

      const productsWrap = el('div', 'map-story-products')
      activeDistrict.products.forEach((product) => {
        const productCard = el('article', 'map-story-product')
        const productTop = el('div', 'map-story-product-top')
        productTop.append(el('h3', '', product.title))
        if (product.status) productTop.append(el('span', `map-story-product-status${product.status === 'Demonstration' ? ' is-demo' : ''}`, product.status))
        productCard.append(productTop)
        if (product.summary) productCard.append(el('p', 'map-story-product-summary', product.summary))
        if (product.capabilities.length) {
          const capabilities = el('ul', 'map-story-capabilities')
          product.capabilities.forEach((capability) => capabilities.append(el('li', '', capability)))
          productCard.append(capabilities)
        }
        productsWrap.append(productCard)
      })
      copy.append(productsWrap)
      scrollPrompt.textContent = 'SELECT A DISTRICT TO EXPLORE'
      if (window.location.hash !== `#${activeDistrict.id}`) {
        window.history.replaceState(window.history.state, '', `#${activeDistrict.id}`)
      }
    }

    function districtBeatIndex(index) {
      const id = edition[index]?.id
      return beats.findIndex((beat) => beat.dataset.district === id)
    }

    function selectDistrict(index, updateHistory = false) {
      const beatIndex = districtBeatIndex(index)
      if (beatIndex < 0) return
      const district = edition[index]
      if (updateHistory && window.location.hash !== `#${district.id}`) {
        window.history.pushState({ mapStory: district.id }, '', `#${district.id}`)
      }
      setState(beatIndex)
    }

    function setGuidedStep(index) {
      guidedStep = Math.max(-1, Math.min(edition.length - 1, index))
      const controlsList = [...controls.querySelectorAll('.map-story-control')]
      controlsList.forEach((button, buttonIndex) => {
        const current = buttonIndex === guidedStep
        button.classList.toggle('scroll-active', current)
        button.classList.toggle('scroll-passed', guidedStep >= 0 && buttonIndex < guidedStep)
        if (current) button.setAttribute('aria-current', 'step')
        else if (button.getAttribute('aria-current') === 'step') button.removeAttribute('aria-current')
      })
      stage.dataset.journeyStep = guidedStep < 0 ? 'start' : String(guidedStep + 1)
      const nextLabel = guidedStep < 0 ? 'PLAN' : edition[guidedStep + 1]?.label || 'OPEN THE IP WHEEL'
      const cueCopy = scrollCue.querySelector('.map-story-scroll-cue-copy')
      if (cueCopy) cueCopy.textContent = `${guidedStep < 0 ? 'SCROLL TO BEGIN' : 'SCROLL NEXT'} · ${nextLabel}`
      const cueArrow = scrollCue.querySelector('.map-story-scroll-cue-arrow')
      if (cueArrow) cueArrow.textContent = guidedStep === edition.length - 1 ? '↗' : guidedStep < 0 ? '↓' : '↓'
    }

    function showDistrictLanding({ push = false } = {}) {
      const html = document.documentElement
      html.classList.remove('commerce-deep-dive-mode')
      html.classList.add('commerce-district-mode')
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (window.location.hash !== '#districts') {
        const method = push ? 'pushState' : 'replaceState'
        window.history[method]({ mapStory: 'overview' }, '', '#districts')
      }
      currentBeatIndex = -1
      setState(0)
      setGuidedStep(-1)
      window.requestAnimationFrame(() => {
        updateFrameScale()
        updateCamera(stage.dataset.view === 'overview', null)
      })
    }

    function showDeepDive({ push = true } = {}) {
      const html = document.documentElement
      html.classList.remove('commerce-district-mode')
      html.classList.add('commerce-deep-dive-mode')
      window.__ipLibraryOpenCategory?.('', { push: false, scroll: false })
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (window.location.hash !== '#ip-archive') {
        const method = push ? 'pushState' : 'replaceState'
        window.history[method]({ ipCategory: 'wheel' }, '', '#ip-archive')
      }
    }

    function handleJourneyIntent(direction, event) {
      const html = document.documentElement
      if (!html.classList.contains('commerce-district-mode') || stage.dataset.view !== 'overview') return false
      event?.preventDefault?.()
      const now = Date.now()
      if (now < scrollLockUntil) return true
      scrollLockUntil = now + 720
      if (direction > 0) {
        if (guidedStep < edition.length - 1) setGuidedStep(guidedStep + 1)
        else showDeepDive({ push: true })
      } else if (guidedStep >= 0) {
        setGuidedStep(guidedStep - 1)
      }
      return true
    }

    const onWheel = (event) => {
      if (event.target.closest?.('.map-story-control.is-flipped')) return
      const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
      const delta = event.deltaY * multiplier
      if (Math.abs(delta) < 20) return
      handleJourneyIntent(delta > 0 ? 1 : -1, event)
    }
    const onTouchStart = (event) => { touchStartY = event.touches[0]?.clientY ?? null }
    const onTouchEnd = (event) => {
      if (event.target.closest?.('.map-story-control.is-flipped')) { touchStartY = null; return }
      if (touchStartY === null) return
      const delta = touchStartY - (event.changedTouches[0]?.clientY ?? touchStartY)
      touchStartY = null
      if (Math.abs(delta) < 36) return
      handleJourneyIntent(delta > 0 ? 1 : -1, event)
    }
    const onJourneyKeydown = (event) => {
      if (event.repeat || !['ArrowDown', 'PageDown', ' ', 'ArrowUp', 'PageUp'].includes(event.key)) return
      if (event.target.closest('button, a, input, textarea, select, [contenteditable="true"]')) return
      const direction = ['ArrowUp', 'PageUp'].includes(event.key) ? -1 : 1
      handleJourneyIntent(direction, event)
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: false })
    window.addEventListener('keydown', onJourneyKeydown)

    wheelEntry.addEventListener('click', () => showDeepDive({ push: true }))
    missionCue.addEventListener('click', () => showDeepDive({ push: true }))
    window.__commerceShowDistrictLanding = showDistrictLanding
    window.__commerceShowDeepDive = showDeepDive

    function goToBeat(index, updateHistory) {
      const beat = beats[index]
      if (!beat) return
      const district = beat.dataset.district
      if (updateHistory) window.history.pushState({ mapStory: district || 'overview' }, '', district ? `#${district}` : '#districts')
      const rect = beat.getBoundingClientRect()
      const top = window.scrollY + rect.top + rect.height / 2 - window.innerHeight / 2
      window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    }

    let scrollFrame = 0
    const updateActiveBeat = () => {
      scrollFrame = 0
      const center = window.innerHeight / 2
      let closestIndex = 0
      let closestDistance = Number.POSITIVE_INFINITY
      beats.forEach((beat, index) => {
        const rect = beat.getBoundingClientRect()
        const distance = Math.abs(rect.top + rect.height / 2 - center)
        if (distance < closestDistance) { closestDistance = distance; closestIndex = index }
      })
      setState(closestIndex)
    }
    const scheduleBeatUpdate = () => {
      if (scrollFrame) return
      scrollFrame = requestAnimationFrame(updateActiveBeat)
    }
    const handleResize = () => {
      updateFrameScale()
      scheduleBeatUpdate()
    }
    window.addEventListener('scroll', scheduleBeatUpdate, { passive: true })
    window.addEventListener('resize', handleResize)

    const syncHash = () => {
      const hash = window.location.hash.slice(1)
      if (hash === 'districts') {
        if (document.documentElement.classList.contains('commerce-deep-dive-mode')) showDistrictLanding()
        else setState(0)
      }
      else if (hash === 'ip-archive' || hash.startsWith('ip-')) {
        if (!document.documentElement.classList.contains('commerce-deep-dive-mode')) showDeepDive({ push: false })
      }
      else {
        const index = edition.findIndex((district) => district.id === hash)
        if (index >= 0) {
          if (document.documentElement.classList.contains('commerce-deep-dive-mode')) showDistrictLanding()
          selectDistrict(index, false)
        }
      }
    }
    window.addEventListener('hashchange', syncHash)
    window.addEventListener('popstate', syncHash)
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]')
      if (!link) return
      const id = link.getAttribute('href').slice(1)
      const index = edition.findIndex((district) => district.id === id)
      if (index < 0) return
      event.preventDefault()
      if (document.documentElement.classList.contains('commerce-district-mode')) selectDistrict(index, true)
      else goToBeat(districtBeatIndex(index), true)
    })

    updateFrameScale()
    setState(0)
    scheduleBeatUpdate()
    if (window.location.hash === '#districts') setState(0)
    else {
      const initialIndex = edition.findIndex((district) => `#${district.id}` === window.location.hash)
      if (initialIndex >= 0) setState(districtBeatIndex(initialIndex))
    }
  }

  function waitForSection() {
    const section = document.querySelector('.city-journey-section')
    if (section) {
      mountStory(section)
      return
    }
    requestAnimationFrame(waitForSection)
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', waitForSection, { once: true })
  else waitForSection()
})()

// The Jio Commerce Platform logo acts like the browser's Back button. With no earlier
// page in this tab (opened directly), the normal '#districts' link runs instead.
function commerceGoBack(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return
  let entries = window.history.length
  try { entries = window.top.history.length } catch (_) {}
  if (entries <= 1) return
  event.preventDefault()
  event.stopPropagation()
  window.history.back()
}
