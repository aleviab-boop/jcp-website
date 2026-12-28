(() => {
  const MAP_URL = '/editions-2027/commerce-world-india.png'
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  const hoverQuery = window.matchMedia('(hover: hover)')
  const stageColours = {
    plan: '#f3c879',
    'buy / make': '#73dce7',
    move: '#b39be8',
    sell: '#fa8db4',
    fallback: '#ffad70',
  }
  const hasStage = (product, stage) => product.stages.some((value) => value.toLowerCase().includes(stage))
  const photoStem = (name) => name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '')
  const isServiceRecord = (product) => /customer experience|in-store intelligence|retail ops/i.test(product.category)
  const isBackboneRecord = (product) => {
    const taggedStages = product.stages.filter((stage) => /^(plan|buy|make|move|sell)/i.test(stage))
    return product.stages.some((stage) => /cross-stage/i.test(stage))
      || /infrastructure|services & transformation/i.test(product.category)
      || taggedStages.length >= 3
  }

  const categories = [
    { id: 'plan', number: '01', label: 'Plan', icon: '⌖', accent: '#ffd84f', description: 'Demand sensing, assortment, pricing and marketing planning. The source frames this as a continuous planning loop.', matches: (product) => hasStage(product, 'plan') },
    { id: 'buy-and-make', number: '02', label: 'Buy & Make', icon: '▦', accent: '#36f4ee', description: 'Sourcing, manufacturing, content production and PIM; the source frames offers around cost per unit, time to shelf and catalog cost per SKU.', matches: (product) => hasStage(product, 'buy') || hasStage(product, 'make') },
    { id: 'move', number: '03', label: 'Move', icon: '➜', accent: '#bc76ff', description: 'Warehousing, transportation, store fulfilment and physical AI on the store floor, with outcomes tied to accuracy and service levels.', matches: (product) => hasStage(product, 'move') },
    { id: 'sell', number: '04', label: 'Sell', icon: '▣', accent: '#ff4fa3', description: 'Storefront, commerce-platform and market-facing IP records tagged to the Sell stage.', matches: (product) => hasStage(product, 'sell') && !isServiceRecord(product) },
    { id: 'serve', number: '05', label: 'Serve', icon: '✦', accent: '#ff8a3d', description: 'Customer Experience, Retail Ops and In-Store Intelligence records associated with the Sell stage.', matches: (product) => hasStage(product, 'sell') && isServiceRecord(product) },
    { id: 'backbone', number: '06', label: 'Backbone', icon: '⌘', accent: '#8f7dff', description: 'Cross-stage catalog records, shared infrastructure and transformation IPs. Some products also appear in the value-chain views they support.', matches: isBackboneRecord },
  ]

  const make = (tag, className, text) => {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text !== undefined) node.textContent = text
    return node
  }

  const stageFor = (stages) => {
    const stage = stages.map((value) => value.toLowerCase()).find((value) => value.includes('plan') || value.includes('buy') || value.includes('make') || value.includes('move') || value.includes('sell')) || ''
    if (stage.includes('plan')) return 'plan'
    if (stage.includes('buy') || stage.includes('make')) return 'buy / make'
    if (stage.includes('move')) return 'move'
    if (stage.includes('sell')) return 'sell'
    return ''
  }

  function readRecords(panel) {
    return [...panel.querySelectorAll('.archive-product-grid .archive-product-card')].map((card, index) => {
      const meta = [...card.querySelectorAll('.archive-card-meta > span')]
      const chips = [...card.querySelectorAll('.archive-chip-row .archive-chip')]
      const outcomeNode = card.querySelector('.archive-product-outcome')
      const outcome = outcomeNode
        ? [...outcomeNode.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE).map((node) => node.textContent.trim()).join(' ').trim()
        : ''
      const capabilityList = card.querySelector('.archive-product-details')
      const stages = chips.filter((chip) => !chip.classList.contains('archive-chip-muted')).map((chip) => chip.textContent.trim())
      const verticals = chips.filter((chip) => chip.classList.contains('archive-chip-muted')).map((chip) => chip.textContent.trim())

      return {
        id: card.dataset.productId || 'ip-' + (index + 1),
        index,
        name: card.querySelector('h4')?.textContent?.trim() || 'IP ' + (index + 1),
        category: meta[0]?.textContent?.trim() || 'Commerce IP',
        status: meta[1]?.textContent?.trim() || '',
        summary: card.querySelector('p:not(.archive-product-outcome)')?.textContent?.trim() || '',
        outcome,
        stages,
        verticals,
        capabilities: [...(capabilityList?.querySelectorAll('li') || [])].map((item) => item.textContent.trim()),
        photo: `/editions-2027/ip-${String(index + 1).padStart(2, '0')}_${photoStem(card.querySelector('h4')?.textContent?.trim() || '')}.jpg`,
        accent: stageColours[stageFor(stages)] || stageColours.fallback,
      }
    })
  }

  function setArtwork(art, product) {
    art.setAttribute('aria-hidden', 'true')
    if (product.photo) {
      art.dataset.artwork = 'url("' + product.photo.replaceAll('"', '%22') + '")'
      return
    }

    art.dataset.artwork = 'url("/editions-2027/ip-01_hirefirst_orion.jpg")'
  }

  function loadArtwork(art) {
    if (!art || art.dataset.artworkLoaded) return
    art.style.backgroundImage = art.dataset.artwork
    art.style.backgroundSize = 'cover'
    art.style.backgroundPosition = 'center'
    art.dataset.artworkLoaded = 'true'
  }

  function addTagRow(parent, label, values) {
    if (!values.length) return
    const group = make('div', 'ip-tile-tag-group')
    group.append(make('span', 'ip-tile-label', label))
    const tags = make('span', 'ip-tile-tags')
    values.forEach((value) => tags.append(make('span', 'ip-tile-tag', value)))
    group.append(tags)
    parent.append(group)
  }

  function fitTileDetails(back) {
    const content = back.firstElementChild
    if (!content || !back.clientHeight) return
    const style = getComputedStyle(back)
    const available = back.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
    let fit = 1
    back.style.setProperty('--detail-fit', fit)
    for (let pass = 0; pass < 8 && content.scrollHeight > available; pass += 1) {
      fit *= Math.min(.94, available / content.scrollHeight)
      back.style.setProperty('--detail-fit', fit.toFixed(3))
    }
  }
  const tileDetailObserver = new ResizeObserver((entries) => entries.forEach(({ target }) => fitTileDetails(target)))

  function buildTile(product, revealObserver, artworkObserver) {
    const tile = make('button', 'ip-tile')
    tile.type = 'button'
    tile.setAttribute('aria-pressed', 'false')
    tile.setAttribute('aria-label', product.name + '. ' + (product.status || product.category) + '. Activate to show product details.')
    tile.style.setProperty('--tile-accent', product.accent)
    tile.style.setProperty('--tile-delay', (product.index % 6 * 55) + 'ms')
    tile.dataset.productId = product.id

    const inner = make('span', 'ip-tile-inner')
    const front = make('span', 'ip-tile-face ip-tile-front')
    const art = make('span', 'ip-tile-art')
    setArtwork(art, product)

    const frontTop = make('span', 'ip-tile-front-top')
    frontTop.append(make('span', 'ip-tile-index', String(product.index + 1).padStart(2, '0')))
    if (product.status) frontTop.append(make('span', 'ip-tile-front-status', product.status))
    const frontCopy = make('span', 'ip-tile-front-copy')
    frontCopy.append(make('span', 'ip-tile-category', product.category), make('strong', 'ip-tile-name', product.name))
    front.append(art, frontTop, frontCopy, make('span', 'ip-tile-open-mark', '↗'))

    const back = make('span', 'ip-tile-face ip-tile-back')
    const details = make('span', 'ip-tile-detail-content')
    const backTop = make('span', 'ip-tile-back-top')
    backTop.append(make('span', 'ip-tile-index', String(product.index + 1).padStart(2, '0') + ' / 36'))
    backTop.append(make('span', 'ip-tile-category', product.category))
    const identity = make('span', 'ip-tile-identity')
    identity.append(make('strong', 'ip-tile-back-name', product.name))
    if (product.status) identity.append(make('span', 'ip-tile-status', product.status))
    details.append(backTop, identity)
    if (product.summary) details.append(make('span', 'ip-tile-summary', product.summary))
    if (product.outcome) {
      const outcome = make('span', 'ip-tile-outcome')
      outcome.append(make('span', 'ip-tile-label', 'Outcome reframe'), make('span', '', product.outcome))
      details.append(outcome)
    }
    const taxonomy = make('span', 'ip-tile-taxonomy')
    addTagRow(taxonomy, 'Stages', product.stages)
    addTagRow(taxonomy, 'Verticals', product.verticals)
    if (taxonomy.childElementCount) details.append(taxonomy)
    if (product.capabilities.length) {
      const capabilityGroup = make('span', 'ip-tile-capabilities')
      capabilityGroup.append(make('span', 'ip-tile-label', 'Source-listed capabilities'))
      const list = make('span', 'ip-tile-capability-list')
      product.capabilities.forEach((capability) => list.append(make('span', '', capability)))
      capabilityGroup.append(list)
      details.append(capabilityGroup)
    }
    details.append(make('span', 'ip-tile-hint', 'TAP TO FLIP BACK'))
    back.append(details)
    inner.append(front, back)
    tile.append(inner)
    tileDetailObserver.observe(back)

    // Hover and keyboard focus also show the back, so a click works on what is
    // on screen: if the back is showing, flip to the front and hold it there
    // (is-held-front) until the pointer leaves or focus moves away.
    tile.addEventListener('click', () => {
      const heldFront = tile.classList.contains('is-held-front')
      const showingBack = tile.classList.contains('is-flipped') ||
        (!heldFront && ((hoverQuery.matches && tile.matches(':hover')) || tile.matches(':focus-visible')))
      tile.closest('.ip-tile-grid')?.querySelectorAll('.ip-tile.is-flipped').forEach((openTile) => {
        openTile.classList.remove('is-flipped')
        openTile.setAttribute('aria-pressed', 'false')
      })
      if (showingBack) {
        tile.classList.add('is-held-front')
      } else {
        tile.classList.remove('is-held-front')
        fitTileDetails(back)
        tile.classList.add('is-flipped')
        tile.setAttribute('aria-pressed', 'true')
      }
    })
    const releaseFront = () => tile.classList.remove('is-held-front')
    tile.addEventListener('mouseleave', releaseFront)
    tile.addEventListener('blur', releaseFront)
    if (revealObserver) revealObserver.observe(tile)
    else tile.classList.add('is-visible')
    if (artworkObserver) artworkObserver.observe(tile)
    else loadArtwork(art)
    return tile
  }

  const polar = (radius, angle) => {
    const radians = angle * Math.PI / 180
    return { x: 300 + Math.cos(radians) * radius, y: 300 + Math.sin(radians) * radius }
  }

  const point = (value) => value.x.toFixed(2) + ' ' + value.y.toFixed(2)

  function sectorPath(centerAngle) {
    const outerRadius = 294
    const innerRadius = 130
    const start = polar(outerRadius, centerAngle - 30)
    const end = polar(outerRadius, centerAngle + 30)
    const innerEnd = polar(innerRadius, centerAngle + 30)
    const innerStart = polar(innerRadius, centerAngle - 30)
    return `M ${point(start)} A ${outerRadius} ${outerRadius} 0 0 1 ${point(end)} L ${point(innerEnd)} A ${innerRadius} ${innerRadius} 0 0 0 ${point(innerStart)} Z`
  }

  function hexToRgba(hex, alpha) {
    const value = hex.replace('#', '')
    const red = parseInt(value.slice(0, 2), 16)
    const green = parseInt(value.slice(2, 4), 16)
    const blue = parseInt(value.slice(4, 6), 16)
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`
  }

  function buildWheel(products, selectCategory) {
    const column = make('aside', 'ip-wheel-column')
    const wheelIntro = make('div', 'ip-wheel-heading')
    wheelIntro.append(make('h4', '', 'Choose your deep dive'))

    const disc = make('div', 'ip-wheel-disc')
    disc.style.backgroundImage = `linear-gradient(rgba(8, 7, 25, .27), rgba(8, 7, 25, .68)), url("${MAP_URL}")`
    disc.setAttribute('aria-label', 'Six-part IP category wheel. Drag or swipe to spin and select a category.')

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.classList.add('ip-wheel-sectors')
    svg.setAttribute('viewBox', '0 0 600 600')
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet')
    svg.setAttribute('aria-hidden', 'true')
    const rotor = make('div', 'ip-wheel-rotor')
    rotor.append(svg)

    const pointerMarker = make('span', 'ip-wheel-pointer')
    pointerMarker.setAttribute('aria-hidden', 'true')

    const angles = [-90, -30, 30, 90, 150, 210]
    categories.forEach((category, index) => {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      path.classList.add('ip-wheel-sector')
      path.dataset.category = category.id
      path.setAttribute('d', sectorPath(angles[index]))
      path.setAttribute('fill', hexToRgba(category.accent, .3))
      path.setAttribute('stroke', hexToRgba(category.accent, .72))
      path.style.color = category.accent
      path.addEventListener('click', () => selectFromWheel(category.id))
      svg.append(path)

      const position = polar(210, angles[index])
      const option = make('button', 'ip-wheel-option')
      option.type = 'button'
      option.dataset.category = category.id
      option.setAttribute('aria-pressed', 'false')
      option.setAttribute('aria-label', `${category.label}, ${products.filter(category.matches).length} IP records. Open category page.`)
      option.style.left = `${position.x / 6}%`
      option.style.top = `${position.y / 6}%`
      option.style.setProperty('--wheel-accent', category.accent)
      option.append(make('span', 'ip-wheel-number', category.number), make('span', 'ip-wheel-icon', category.icon), make('strong', 'ip-wheel-label', category.label))
      option.addEventListener('click', () => selectFromWheel(category.id))
      rotor.append(option)
    })

    disc.append(rotor, pointerMarker)
    const core = make('div', 'ip-wheel-core')
    core.append(make('span', 'ip-wheel-core-mark', 'J'), make('strong', 'ip-wheel-core-title', '36 IPs'), make('span', 'ip-wheel-core-copy', 'SPIN OR PICK'))
    disc.append(core)

    const segmentAngle = 360 / categories.length
    let rotation = 0
    let pointer = null
    let pointerMoveFrame = 0
    let latestPointerEvent = null
    let suppressClickUntil = 0
    let isSpinning = false
    let spinOutcomes = []
    let previousSpinIndex = -1
    const randomIndex = (limit) => {
      if (!window.crypto?.getRandomValues) return Math.floor(Math.random() * limit)
      const sample = new Uint32Array(1)
      const cutoff = Math.floor(0x100000000 / limit) * limit
      do { window.crypto.getRandomValues(sample) } while (sample[0] >= cutoff)
      return sample[0] % limit
    }
    const nextSpinIndex = () => {
      if (!spinOutcomes.length) {
        spinOutcomes = categories.map((_, index) => index)
        for (let index = spinOutcomes.length - 1; index > 0; index -= 1) {
          const swapIndex = randomIndex(index + 1)
          ;[spinOutcomes[index], spinOutcomes[swapIndex]] = [spinOutcomes[swapIndex], spinOutcomes[index]]
        }
        if (spinOutcomes.length > 1 && spinOutcomes.at(-1) === previousSpinIndex) {
          const swapIndex = randomIndex(spinOutcomes.length - 1)
          ;[spinOutcomes[swapIndex], spinOutcomes[spinOutcomes.length - 1]] = [spinOutcomes.at(-1), spinOutcomes[swapIndex]]
        }
      }
      const index = spinOutcomes.pop()
      previousSpinIndex = index
      return index
    }
    const applyRotation = (angle, dragging = false) => {
      rotation = angle
      rotor.classList.toggle('is-dragging', dragging)
      rotor.style.setProperty('--wheel-rotation', `${angle}deg`)
      rotor.style.transform = `rotate(${angle}deg)`
    }
    const pointerAngle = (event) => {
      const rect = disc.getBoundingClientRect()
      return Math.atan2(event.clientY - (rect.top + rect.height / 2), event.clientX - (rect.left + rect.width / 2)) * 180 / Math.PI
    }
    const setDiscTilt = (event) => {
      if (event.pointerType !== 'mouse' || isSpinning || motionQuery.matches) return
      const rect = disc.getBoundingClientRect()
      const horizontal = Math.max(-1, Math.min(1, (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)))
      const vertical = Math.max(-1, Math.min(1, (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)))
      disc.classList.add('is-tilting')
      disc.style.setProperty('--wheel-tilt-x', `${(horizontal * 6).toFixed(2)}deg`)
      disc.style.setProperty('--wheel-tilt-y', `${(-vertical * 6).toFixed(2)}deg`)
      disc.style.setProperty('--wheel-shift-x', `${(horizontal * 4).toFixed(1)}px`)
      disc.style.setProperty('--wheel-shift-y', `${(vertical * 4).toFixed(1)}px`)
      disc.style.setProperty('--wheel-hover-scale', '1.015')
    }
    const resetDiscTilt = () => {
      disc.classList.remove('is-tilting')
      disc.style.setProperty('--wheel-tilt-x', '0deg')
      disc.style.setProperty('--wheel-tilt-y', '0deg')
      disc.style.setProperty('--wheel-shift-x', '0px')
      disc.style.setProperty('--wheel-shift-y', '0px')
      disc.style.setProperty('--wheel-hover-scale', '1')
    }
    const selectFromWheel = (id) => {
      cancelAutoSpin()
      if (isSpinning || performance.now() < suppressClickUntil) return
      selectCategory(id)
    }
    const onPointerDown = (event) => {
      cancelAutoSpin()
      if (isSpinning) return
      if (event.target.closest('.ip-wheel-option')) return
      if (event.pointerType === 'mouse' && event.button !== 0) return
      resetDiscTilt()
      disc.classList.add('is-wheel-dragging')
      const angle = pointerAngle(event)
      pointer = { id: event.pointerId, startAngle: angle, lastAngle: angle, startRotation: rotation, delta: 0 }
      rotor.classList.add('is-dragging')
      try { disc.setPointerCapture(event.pointerId) } catch {}
      event.preventDefault()
    }
    const updatePointerMove = () => {
      pointerMoveFrame = 0
      const event = latestPointerEvent
      latestPointerEvent = null
      if (!event) return
      if (!pointer) {
        setDiscTilt(event)
        return
      }
      if (pointer.id !== event.pointerId) return
      let delta = pointerAngle(event) - pointer.lastAngle
      if (delta > 180) delta -= 360
      if (delta < -180) delta += 360
      pointer.delta += delta
      pointer.lastAngle += delta
      applyRotation(pointer.startRotation + pointer.delta, true)
    }
    const onPointerMove = (event) => {
      latestPointerEvent = event
      if (!pointerMoveFrame) pointerMoveFrame = window.requestAnimationFrame(updatePointerMove)
    }
    const onPointerEnd = (event, cancelled = false) => {
      if (!pointer || pointer.id !== event.pointerId) return
      if (pointerMoveFrame) {
        window.cancelAnimationFrame(pointerMoveFrame)
        updatePointerMove()
      }
      const turn = pointer.delta
      pointer = null
      resetDiscTilt()
      disc.classList.remove('is-wheel-dragging')
      const snappedRotation = Math.round(rotation / segmentAngle) * segmentAngle
      applyRotation(snappedRotation)
      if (!cancelled && Math.abs(turn) > 14) {
        suppressClickUntil = performance.now() + 450
        const turnCount = ((Math.round(snappedRotation / segmentAngle) % categories.length) + categories.length) % categories.length
        const selectedIndex = (categories.length - turnCount) % categories.length
        selectCategory(categories[selectedIndex].id)
      }
    }
    disc.addEventListener('pointerdown', onPointerDown)
    disc.addEventListener('pointermove', onPointerMove)
    disc.addEventListener('pointerup', onPointerEnd)
    disc.addEventListener('pointercancel', (event) => onPointerEnd(event, true))
    disc.addEventListener('pointerleave', () => { if (!pointer) resetDiscTilt() })

    const controls = make('div', 'ip-wheel-controls')
    const spinButton = make('button', 'ip-wheel-spin')
    spinButton.type = 'button'
    spinButton.setAttribute('aria-describedby', 'ip-wheel-status')
    spinButton.append(make('span', 'ip-wheel-spin-icon', '↻'), make('span', '', 'Spin the wheel'))
    const spinStatus = make('p', 'ip-wheel-status', '')
    spinStatus.id = 'ip-wheel-status'
    spinStatus.setAttribute('role', 'status')
    controls.append(spinButton, spinStatus)

    const setControlsDisabled = (disabled) => {
      spinButton.disabled = disabled
      disc.querySelectorAll('.ip-wheel-option').forEach((button) => { button.disabled = disabled })
    }

    const spinWheel = (options = {}) => {
      if (isSpinning) return
      const selectedIndex = nextSpinIndex()
      const category = categories[selectedIndex]
      const targetRotation = -selectedIndex * segmentAngle
      const clockwiseDelta = ((targetRotation - rotation) % 360 + 360) % 360
      const finalRotation = rotation + clockwiseDelta + 360 * 5
      const spinDuration = motionQuery.matches ? 80 : 4900
      let settled = false
      let settleTimer

      resetDiscTilt()
      isSpinning = true
      setControlsDisabled(true)
      spinButton.setAttribute('aria-label', 'Wheel spinning')
      spinStatus.textContent = 'Spinning…'
      rotor.classList.add('is-spinning')

      const finishSpin = () => {
        if (settled) return
        settled = true
        window.clearTimeout(settleTimer)
        rotor.removeEventListener('transitionend', onTransitionEnd)
        rotor.classList.remove('is-spinning')
        applyRotation(targetRotation, true)
        spinStatus.textContent = `Landed on ${category.label}. Opening its IP records.`
        isSpinning = false
        setControlsDisabled(false)
        spinButton.removeAttribute('aria-label')
        // An automatic spin opens the segment in place: no page jump, no history step.
        selectCategory(category.id, options.auto ? { scroll: false, push: false } : undefined)
        window.requestAnimationFrame(() => applyRotation(targetRotation, false))
      }
      const onTransitionEnd = (event) => {
        if (event.target === rotor && event.propertyName === 'transform') finishSpin()
      }

      if (motionQuery.matches) {
        applyRotation(targetRotation, true)
        settleTimer = window.setTimeout(finishSpin, spinDuration)
      } else {
        rotor.addEventListener('transitionend', onTransitionEnd)
        applyRotation(finalRotation)
        settleTimer = window.setTimeout(finishSpin, spinDuration + 250)
      }
    }
    spinButton.addEventListener('click', () => {
      cancelAutoSpin()
      spinWheel()
    })

    // First arrival: spin once by itself when the wheel comes into view, once
    // per browser session. Skipped when the visitor prefers reduced motion, has
    // already touched the wheel, or arrived on a link to a specific segment.
    const AUTO_SPIN_KEY = 'jcp-ip-wheel-auto-spun'
    let autoSpinObserver = null
    let autoSpinTimer = 0
    function cancelAutoSpin() {
      autoSpinObserver?.disconnect()
      autoSpinObserver = null
      window.clearTimeout(autoSpinTimer)
    }
    const autoSpunThisSession = () => {
      try { return window.sessionStorage.getItem(AUTO_SPIN_KEY) === '1' } catch { return false }
    }
    const segmentInUrl = () => /^#ip-(?!archive$)./.test(window.location.hash)
    if (!motionQuery.matches && 'IntersectionObserver' in window && !autoSpunThisSession()) {
      autoSpinObserver = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        cancelAutoSpin()
        if (isSpinning || segmentInUrl()) return
        try { window.sessionStorage.setItem(AUTO_SPIN_KEY, '1') } catch {}
        autoSpinTimer = window.setTimeout(() => {
          if (!isSpinning && !segmentInUrl()) spinWheel({ auto: true })
        }, 500)
      }, { threshold: 0.5 })
      autoSpinObserver.observe(disc)
    }

    column.__setWheelRotation = applyRotation
    controls.prepend(wheelIntro)
    const wheelStage = make('div', 'ip-wheel-stage')
    wheelStage.append(disc)
    column.append(wheelStage, controls)
    return { column, disc }
  }

  function mountLibrary(panel) {
    const section = panel.closest('.archive-section')
    const existing = section?.querySelector('.ip-library-experience')
    const nav = section?.querySelector('.archive-view-nav')
    const navButtons = [...(nav?.querySelectorAll('button') || [])]

    if (existing) {
      panel.classList.add('ip-library-source')
      const activeButton = navButtons.find((button) => button.getAttribute('aria-pressed') === 'true')
      section?.classList.toggle('ip-library-active', !activeButton || activeButton === navButtons[0])
      return
    }

    const products = readRecords(panel)
    if (products.length !== 36) return

    const library = make('section', 'ip-library-experience')
    library.id = 'ip-library-experience'
    library.setAttribute('aria-labelledby', 'ip-library-title')

    const libraryBrand = make('a', 'ip-library-brand')
    // On the IP universe the logo steps back one level, to the districts overview.
    libraryBrand.href = '#districts'
    libraryBrand.title = 'Back to districts'
    libraryBrand.setAttribute('aria-label', 'Back to districts')
    libraryBrand.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return
      if (!window.__commerceShowDistrictLanding) return
      event.preventDefault()
      event.stopPropagation()
      window.__commerceShowDistrictLanding({ push: true })
    })
    const libraryBrandMark = make('span', 'ip-library-brand-mark')
    libraryBrandMark.setAttribute('aria-hidden', 'true')
    const libraryBrandImage = make('img')
    libraryBrandImage.src = '/editions-2027/jiocommerce-platform-mark.png'
    libraryBrandImage.alt = ''
    libraryBrandMark.append(libraryBrandImage)
    libraryBrand.append(libraryBrandMark)
    const libraryBrandCopy = make('span', 'ip-library-brand-copy')
    libraryBrandCopy.append(make('strong', '', 'Jio Commerce'))
    const libraryBrandMeta = make('span', 'ip-library-brand-meta')
    libraryBrandMeta.append(make('span', 'ip-library-brand-platform', 'Platform'), make('em', '', 'Editions 2027'))
    libraryBrandCopy.append(libraryBrandMeta)
    libraryBrand.append(libraryBrandCopy)
    library.append(libraryBrand)

    const intro = make('header', 'ip-library-intro')
    intro.append(make('p', 'ip-library-kicker', '36 IP RECORDS · ONE CONNECTED COMMERCE WORLD'))
    intro.append(make('h1', '', 'The IP universe'))
    intro.lastElementChild.id = 'ip-library-title'

    const returnToMap = make('button', 'ip-return-map ip-library-close', '×')
    returnToMap.type = 'button'
    returnToMap.setAttribute('aria-label', 'Close IP universe and return to districts')
    returnToMap.title = 'Back to districts'
    returnToMap.addEventListener('click', () => window.__commerceShowDistrictLanding?.({ push: true }))

    const layout = make('div', 'ip-library-layout')
    const categoryPage = make('section', 'ip-category-page')
    categoryPage.setAttribute('aria-label', 'Selected IP category')
    categoryPage.setAttribute('aria-live', 'polite')
    categoryPage.setAttribute('aria-atomic', 'false')

    let revealObserver = null
    let artworkObserver = null
    if ('IntersectionObserver' in window && !motionQuery.matches) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        })
      }, { threshold: .12, rootMargin: '0px 0px -5% 0px' })
    }
    if ('IntersectionObserver' in window) {
      artworkObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          loadArtwork(entry.target.querySelector('.ip-tile-art'))
          artworkObserver.unobserve(entry.target)
        })
      }, { rootMargin: '280px 0px' })
    }

    const { column: wheelColumn, disc: wheelDisc } = buildWheel(products, openCategory)
    const wheelButtons = [...wheelDisc.querySelectorAll('.ip-wheel-option')]
    const wheelSectors = [...wheelDisc.querySelectorAll('.ip-wheel-sector')]

    function setSelected(id) {
      wheelColumn.dataset.selected = id || ''
      const selectedIndex = categories.findIndex((category) => category.id === id)
      wheelColumn.__setWheelRotation(selectedIndex < 0 ? 0 : -selectedIndex * (360 / categories.length))
      wheelButtons.forEach((button) => {
        const selected = button.dataset.category === id
        button.classList.toggle('is-selected', selected)
        button.setAttribute('aria-pressed', String(selected))
      })
      wheelSectors.forEach((path) => path.classList.toggle('is-selected', path.dataset.category === id))
    }

    function renderLanding() {
      setSelected('')
      const landing = make('div', 'ip-landing-state')
      const copy = make('div', 'ip-landing-copy')
      copy.append(make('span', 'ip-landing-overline', 'COMMERCE WORLD DIRECTORY · 36 SOURCE RECORDS'))
      copy.append(make('h2', '', 'Pick a segment'))
      copy.append(make('p', '', 'Here, each IP is a JioCommerce product or solution for a retail need. Explore the journey from planning and sourcing to fulfillment, selling and customer service, plus the shared platform capabilities that connect those stages. Open a segment to inspect its records, then flip a card to see source-listed details.'))
      const counts = make('div', 'ip-landing-counts')
      categories.forEach((category) => {
        const count = products.filter(category.matches).length
        counts.append(make('span', 'ip-landing-count', `${category.number} · ${count} IPs`))
      })
      copy.append(counts)
      copy.append(make('small', 'ip-landing-count-note', 'Segment counts show where records are relevant; shared IPs may appear in more than one view.'))

      const visual = make('div', 'ip-landing-visual')
      const doodle = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      doodle.setAttribute('viewBox', '0 0 360 320')
      doodle.setAttribute('aria-hidden', 'true')
      doodle.classList.add('ip-landing-doodle')
      const addDoodleShape = (tag, className, attributes) => {
        const shape = document.createElementNS('http://www.w3.org/2000/svg', tag)
        className.split(/\s+/).forEach((name) => shape.classList.add(name))
        Object.entries(attributes).forEach(([name, value]) => shape.setAttribute(name, String(value)))
        doodle.append(shape)
      }
      addDoodleShape('path', 'ip-doodle-route', { d: 'M68 144 C92 116 113 112 138 137 S184 180 215 151 S264 105 293 129' })
      addDoodleShape('circle', 'ip-doodle-node ip-doodle-cyan', { cx: 68, cy: 144, r: 5 })
      addDoodleShape('circle', 'ip-doodle-node ip-doodle-pink', { cx: 138, cy: 137, r: 5 })
      addDoodleShape('circle', 'ip-doodle-node ip-doodle-purple', { cx: 215, cy: 151, r: 5 })
      addDoodleShape('circle', 'ip-doodle-node ip-doodle-cyan', { cx: 293, cy: 129, r: 5 })
      addDoodleShape('circle', 'ip-doodle-target ip-doodle-cyan', { cx: 75, cy: 80, r: 26 })
      addDoodleShape('circle', 'ip-doodle-target ip-doodle-cyan', { cx: 75, cy: 80, r: 12 })
      addDoodleShape('path', 'ip-doodle-icon ip-doodle-cyan', { d: 'M75 45 V58 M75 102 V115 M40 80 H53 M97 80 H110' })
      addDoodleShape('path', 'ip-doodle-icon ip-doodle-pink', { d: 'M153 210 181 194 209 210 V244 L181 260 153 244 Z M153 210 181 226 209 210 M181 226 V260 M181 194 V226' })
      addDoodleShape('path', 'ip-doodle-icon ip-doodle-purple', { d: 'M250 201 H302 L296 221 H256 Z M257 201 263 187 H290 L297 201 M263 221 V254 H290 V221 M272 254 V236 H282 V254 M260 208 V214 M274 208 V214 M288 208 V214' })
      addDoodleShape('path', 'ip-doodle-spark ip-doodle-pink', { d: 'M277 73 V91 M268 82 H286 M119 258 V270 M113 264 H125 M322 207 V219 M316 213 H328' })
      visual.append(doodle, make('span', 'ip-landing-visual-caption', 'ONE RETAIL JOURNEY · SIX VIEWS'))

      const guide = make('div', 'ip-landing-guide')
      guide.append(make('p', 'ip-landing-guide-kicker', 'HOW TO EXPLORE'))
      const guideSteps = [
        { icon: '⌖', title: 'Choose a segment', text: 'Each one covers a different part of retail.' },
        { icon: '✦', title: 'Explore its IPs', text: 'Open a segment to see the solutions inside.' },
        { icon: '↗', title: 'Turn a card', text: 'Flip a card for capabilities and source details.' },
      ]
      const guideCards = make('div', 'ip-landing-guide-cards')
      guideSteps.forEach((step, index) => {
        const card = make('div', 'ip-landing-guide-card')
        card.append(make('span', `ip-landing-guide-icon ip-landing-guide-icon-${index + 1}`, step.icon))
        card.append(make('strong', '', step.title), make('small', '', step.text))
        guideCards.append(card)
      })
      guide.append(guideCards, make('span', 'ip-landing-hint', 'SELECT A SEGMENT ON THE WHEEL TO BEGIN'))

      landing.append(copy, visual, guide)
      categoryPage.querySelectorAll('.ip-tile-back').forEach((back) => tileDetailObserver.unobserve(back))
      categoryPage.replaceChildren(landing)
    }

    function renderCategory(id) {
      const category = categories.find((item) => item.id === id)
      if (!category) return renderLanding()
      setSelected(id)
      const records = products.filter(category.matches)
      const page = make('article', 'ip-category-view')
      page.id = `ip-${category.id}`
      page.setAttribute('aria-labelledby', `ip-page-title-${category.id}`)

      const heading = make('header', 'ip-category-header')
      heading.style.setProperty('--wheel-accent', category.accent)
      heading.append(make('p', 'ip-category-eyebrow', `DEEP DIVE ${category.number} · ${records.length} IP RECORDS`))
      const title = make('h2', '', category.label)
      title.id = `ip-page-title-${category.id}`
      heading.append(title, make('p', 'ip-category-description', category.description))
      page.append(heading)

      const grid = make('div', 'ip-tile-grid')
      grid.setAttribute('aria-label', `${category.label} IP records`)
      if (records.length) records.forEach((product) => grid.append(buildTile(product, revealObserver, artworkObserver)))
      else grid.append(make('p', 'ip-category-empty', 'No source records match this category yet.'))
      page.append(grid)
      categoryPage.querySelectorAll('.ip-tile-back').forEach((back) => tileDetailObserver.unobserve(back))
      categoryPage.replaceChildren(page)
      categoryPage.scrollTop = 0
      categoryPage.dataset.category = category.id
    }

    function openCategory(id, options = {}) {
      const validId = categories.some((category) => category.id === id) ? id : ''
      const hash = validId ? `#ip-${validId}` : '#ip-archive'
      if (options.push !== false && window.location.hash !== hash) {
        window.history.pushState({ ipCategory: validId || 'wheel' }, '', hash)
      }
      if (validId) renderCategory(validId)
      else renderLanding()
      if (options.scroll !== false && !document.documentElement.classList.contains('commerce-deep-dive-mode')) {
        window.requestAnimationFrame(() => {
          const target = validId ? categoryPage : library
          target.scrollIntoView({ behavior: motionQuery.matches ? 'auto' : 'smooth', block: 'start' })
        })
      }
    }

    window.__ipLibraryOpenCategory = openCategory

    function syncCategoryFromHash() {
      const match = /^#ip-(.+)$/.exec(window.location.hash)
      const id = match?.[1]
      if (categories.some((category) => category.id === id)) renderCategory(id)
      else if (!id || id === 'archive') renderLanding()
    }

    layout.append(wheelColumn, categoryPage)
    wheelColumn.prepend(intro)
    library.append(returnToMap, layout)
    panel.insertAdjacentElement('beforebegin', library)
    panel.classList.add('ip-library-source')

    const syncLibraryView = (fallbackButton = null) => {
      const pressedButton = navButtons.find((button) => button.getAttribute('aria-pressed') === 'true')
      const isCatalog = pressedButton
        ? pressedButton === navButtons[0]
        : fallbackButton
          ? fallbackButton === navButtons[0]
          : true
      section?.classList.toggle('ip-library-active', isCatalog)
    }
    const onNavClick = (event) => {
      const button = event.target.closest('button')
      if (!button || !navButtons.includes(button)) return
      requestAnimationFrame(() => syncLibraryView(button))
      requestAnimationFrame(() => requestAnimationFrame(() => syncLibraryView(button)))
    }
    nav?.addEventListener('click', onNavClick)
    const navObserver = nav && 'MutationObserver' in window
      ? new MutationObserver(() => syncLibraryView())
      : null
    navButtons.forEach((button) => navObserver?.observe(button, { attributes: true, attributeFilter: ['aria-pressed'] }))
    syncLibraryView(navButtons[0] || null)

    const closeFlippedTile = (event) => {
      if (event.key !== 'Escape') return
      const openTile = library.querySelector('.ip-tile.is-flipped')
      if (!openTile) return
      openTile.classList.remove('is-flipped')
      openTile.setAttribute('aria-pressed', 'false')
      openTile.focus()
    }
    library.addEventListener('keydown', closeFlippedTile)
    const onRouteChange = () => syncCategoryFromHash()
    window.addEventListener('hashchange', onRouteChange)
    window.addEventListener('popstate', onRouteChange)

    window.__ipLibraryCleanup = () => {
      revealObserver?.disconnect()
      navObserver?.disconnect()
      nav?.removeEventListener('click', onNavClick)
      library.removeEventListener('keydown', closeFlippedTile)
      window.removeEventListener('hashchange', onRouteChange)
      window.removeEventListener('popstate', onRouteChange)
      if (window.__ipLibraryOpenCategory === openCategory) delete window.__ipLibraryOpenCategory
      library.remove()
      panel.classList.remove('ip-library-source')
      section?.classList.remove('ip-library-active')
    }

    syncCategoryFromHash()
  }

  function mount() {
    const section = document.querySelector('.archive-section')
    if (!section) return false
    const panel = [...section.querySelectorAll('.archive-panel')].find((candidate) => candidate.querySelector('.archive-product-grid'))
    if (!panel) return Boolean(section.querySelector('.ip-library-experience'))
    mountLibrary(panel)
    return Boolean(section.querySelector('.ip-library-experience'))
  }

  function start() {
    mount()
    const observer = new MutationObserver(mount)
    observer.observe(document.querySelector('#root') || document.body, { childList: true, subtree: true })
    let attempts = 0
    const retry = () => {
      if (mount() || attempts++ > 240) return
      requestAnimationFrame(retry)
    }
    retry()
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true })
  else start()
})()
