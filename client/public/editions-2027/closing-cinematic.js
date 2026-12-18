(() => {
  const initialize = () => {
  const section = document.querySelector('.closing')
  if (!section) return false
  if (section.querySelector('.closing-cinematic')) return true

  const urls = {
    doors: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261117_063048_97fd9a70-adbe-46bd-bfce-ec1004f6c7d8.png&w=2000&q=85',
    aerial: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261117_063055_ee1debcd-d200-484f-b94f-fad6dcffd4eb.png&w=2000&q=85',
    back: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261117_063251_24fbd7cc-00df-49ec-8fbf-d8a0349b1e98.png&w=2000&q=85',
    city: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261117_063252_b9f2fecf-9be0-485f-842f-3aa6bbc251f2.png&w=2000&q=85',
    tilt: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_063355_a600befc-45d6-4a32-9db6-9d6565a89609.mp4',
    rain: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_063703_04e54df7-2236-4dff-b95b-a9a34c1f78ec.mp4',
  }
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const make = (tag, className) => {
    const node = document.createElement(tag)
    node.className = className
    return node
  }
  const image = (className, src, alt = '') => {
    const node = make('img', className)
    node.src = src
    node.alt = alt
    node.draggable = false
    node.loading = 'lazy'
    return node
  }
  const video = (className, src) => {
    const node = make('video', className)
    node.src = src
    node.muted = true
    node.playsInline = true
    node.preload = 'none'
    node.setAttribute('aria-hidden', 'true')
    node.setAttribute('disablepictureinpicture', '')
    return node
  }

  const scene = make('div', 'closing-cinematic')
  scene.setAttribute('aria-hidden', 'true')
  scene.append(image('closing-cinematic-back', urls.back))

  const rainVideos = []
  if (!prefersReducedMotion.matches) {
    rainVideos.push(video('closing-cinematic-rain', urls.rain), video('closing-cinematic-rain', urls.rain))
    scene.append(...rainVideos)
  }

  scene.append(image('closing-cinematic-city', urls.city))
  scene.append(make('div', 'closing-cinematic-shade'))

  const opening = make('div', 'closing-cinematic-opening')
  opening.append(image('closing-cinematic-aerial', urls.aerial))
  let tilt = null
  if (!prefersReducedMotion.matches) {
    tilt = video('closing-cinematic-tilt', urls.tilt)
    opening.append(tilt)
  }
  scene.append(opening)

  const doors = make('div', 'closing-cinematic-doors')
  const leftDoor = make('span', 'closing-cinematic-door closing-cinematic-door-left')
  const rightDoor = make('span', 'closing-cinematic-door closing-cinematic-door-right')
  leftDoor.style.backgroundImage = `url("${urls.doors}")`
  rightDoor.style.backgroundImage = `url("${urls.doors}")`
  doors.append(leftDoor, rightDoor)
  if (!prefersReducedMotion.matches) scene.append(doors)
  section.prepend(scene)
  section.classList.add('closing-harbor-scene')

  if (prefersReducedMotion.matches) {
    section.classList.add('closing-harbor-static')
    return true
  }

  const imageNodes = [...scene.querySelectorAll('img')]
  const doorPreload = new Image()
  doorPreload.src = urls.doors
  const waitForImage = (node) => new Promise((resolve) => {
    if (node.complete) return resolve()
    node.addEventListener('load', resolve, { once: true })
    node.addEventListener('error', resolve, { once: true })
  })
  const waitForTilt = new Promise((resolve) => {
    if (!tilt || tilt.readyState >= 2) return resolve()
    tilt.addEventListener('loadeddata', resolve, { once: true })
    tilt.addEventListener('canplaythrough', resolve, { once: true })
    tilt.addEventListener('error', resolve, { once: true })
  })
  const waitForVideo = (node) => new Promise((resolve) => {
    if (node.readyState >= 2) return resolve()
    node.addEventListener('loadeddata', resolve, { once: true })
    node.addEventListener('canplaythrough', resolve, { once: true })
    node.addEventListener('error', resolve, { once: true })
  })
  const delay = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms))
  const assetsReady = Promise.all([waitForImage(doorPreload), ...imageNodes.map(waitForImage), waitForTilt, ...rainVideos.map(waitForVideo)])
  const timelineDuration = 7400
  const animations = []
  let started = false
  let timelineFinished = false
  let stoppedForReducedMotion = false
  const timers = new Set()
  let rainActive = -1
  let rainSwapping = false

  const schedule = (callback, delayMs) => {
    const timer = window.setTimeout(() => {
      timers.delete(timer)
      if (!stoppedForReducedMotion) callback()
    }, delayMs)
    timers.add(timer)
    return timer
  }

  const animateOnTimeline = (element, keyframes) => {
    const animation = element.animate(keyframes, { duration: timelineDuration, fill: 'both' })
    animation.pause()
    animation.currentTime = 0
    animations.push(animation)
  }
  const prepareTimeline = () => {
  animateOnTimeline(leftDoor, [
    { offset: 0, transform: 'translateX(0)' },
    { offset: 20 / timelineDuration, transform: 'translateX(0)', easing: 'cubic-bezier(.1,.2,.8,1)' },
    { offset: 1130 / timelineDuration, transform: 'translateX(-101%)' },
    { offset: 1, transform: 'translateX(-101%)' },
  ])
  animateOnTimeline(rightDoor, [
    { offset: 0, transform: 'translateX(0)' },
    { offset: 20 / timelineDuration, transform: 'translateX(0)', easing: 'cubic-bezier(.4,.6,.9,1)' },
    { offset: 1240 / timelineDuration, transform: 'translateX(101%)' },
    { offset: 1, transform: 'translateX(101%)' },
  ])
  animateOnTimeline(tilt, [
    { offset: 0, opacity: 0 },
    { offset: 1190 / timelineDuration, opacity: 0, easing: 'ease-in-out' },
    { offset: 1470 / timelineDuration, opacity: 1 },
    { offset: 1, opacity: 1 },
  ])
  animateOnTimeline(opening, [
    { offset: 0, opacity: 1 },
    { offset: 2450 / timelineDuration, opacity: 1, easing: 'cubic-bezier(.45,0,.55,1)' },
    { offset: 2950 / timelineDuration, opacity: 0 },
    { offset: 1, opacity: 0 },
  ])
  animateOnTimeline(scene.querySelector('.closing-cinematic-shade'), [
    { offset: 0, opacity: 0 },
    { offset: 2900 / timelineDuration, opacity: 0, easing: 'ease-in-out' },
    { offset: 3700 / timelineDuration, opacity: 1 },
    { offset: 1, opacity: 1 },
  ])
  animateOnTimeline(scene.querySelector('.closing-cinematic-back'), [
    { offset: 0, transform: 'translateY(0)' },
    { offset: 2900 / timelineDuration, transform: 'translateY(0)', easing: 'cubic-bezier(.45,0,.35,1)' },
    { offset: 4300 / timelineDuration, transform: 'translateY(-1.5%)' },
    { offset: 1, transform: 'translateY(-1.5%)' },
  ])
  animateOnTimeline(scene.querySelector('.closing-cinematic-city'), [
    { offset: 0, transform: 'translateY(0)' },
    { offset: 2900 / timelineDuration, transform: 'translateY(0)', easing: 'cubic-bezier(.45,0,.3,1)' },
    { offset: 4300 / timelineDuration, transform: 'translateY(-4%)' },
    { offset: 4600 / timelineDuration, transform: 'translateY(-4%)', easing: 'cubic-bezier(.45,0,.55,1)' },
    { offset: 6900 / timelineDuration, transform: 'translateY(0)' },
    { offset: 1, transform: 'translateY(0)' },
  ])
  }

  const startRain = () => {
    if (rainActive !== -1 || stoppedForReducedMotion) return
    rainActive = 0
    const first = rainVideos[rainActive]
    try { first.currentTime = 0 } catch {}
    first.classList.add('is-active')
    first.play().catch(() => {})
    first.addEventListener('timeupdate', onRainTimeUpdate)
  }
  const swapRain = (atClipEnd = false) => {
    if (rainSwapping || stoppedForReducedMotion || rainActive < 0) return
    const current = rainVideos[rainActive]
    if (!atClipEnd && current.currentTime < 2.85) return
    rainSwapping = true
    const previousIndex = rainActive
    const nextIndex = 1 - previousIndex
    const next = rainVideos[nextIndex]
    try { next.currentTime = 0 } catch {}
    next.classList.add('is-active')
    next.play().catch(() => {})
    rainActive = nextIndex
    window.setTimeout(() => {
      const previous = rainVideos[previousIndex]
      previous.classList.remove('is-active')
      previous.pause()
      try { previous.currentTime = 0 } catch {}
      previous.removeEventListener('timeupdate', onRainTimeUpdate)
      next.addEventListener('timeupdate', onRainTimeUpdate)
      rainSwapping = false
    }, 720)
  }
  const onRainTimeUpdate = () => swapRain()
  rainVideos.forEach((rain, index) => {
    rain.addEventListener('ended', () => {
      if (rainActive === index) swapRain(true)
    })
  })

  const stopForReducedMotion = () => {
    stoppedForReducedMotion = true
    timelineFinished = true
    timers.forEach((timer) => window.clearTimeout(timer))
    timers.clear()
    animations.forEach((animation) => animation.cancel())
    rainVideos.forEach((rain) => { rain.pause(); rain.classList.remove('is-active') })
    tilt?.pause()
    opening.hidden = true
    doors.hidden = true
    scene.querySelector('.closing-cinematic-shade').style.opacity = '.9'
    section.classList.add('closing-harbor-static')
  }
  prefersReducedMotion.addEventListener('change', (event) => {
    if (event.matches) stopForReducedMotion()
  })

  const runTimeline = () => {
    if (started || timelineFinished || stoppedForReducedMotion || prefersReducedMotion.matches) return
    started = true
    prepareTimeline()
    section.classList.add('closing-harbor-playing')
    doors.hidden = false
    opening.hidden = false
    animations.forEach((animation) => animation.play())
    schedule(() => { doors.hidden = true }, 1240)
    schedule(() => {
      if (!tilt) return
      try { tilt.currentTime = 0 } catch {}
      tilt.playbackRate = 3.13
      tilt.play().catch(() => {})
    }, 1250)
    schedule(startRain, 2400)
    schedule(() => {
      if (!tilt) return
      tilt.pause()
      if (Number.isFinite(tilt.duration) && tilt.duration > 0) {
        try { tilt.currentTime = Math.max(0, tilt.duration - .04) } catch {}
      }
    }, 2850)
    schedule(() => {
      timelineFinished = true
      opening.hidden = true
      section.classList.add('closing-harbor-resting')
    }, timelineDuration)
  }

  let requested = false
  const requestPlayback = () => {
    if (requested || prefersReducedMotion.matches) return
    requested = true
    scene.querySelectorAll('video').forEach((media) => { media.preload = 'auto'; media.load() })
    Promise.race([assetsReady, delay(5000)]).then(() => delay(120)).then(runTimeline)
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      observer.disconnect()
      requestPlayback()
    }, { threshold: .12, rootMargin: '100px 0px' })
    observer.observe(section)
  } else {
    requestPlayback()
  }
  prefersReducedMotion.addEventListener('change', (event) => {
    if (!event.matches && !requested) requestPlayback()
  })
  return true
  }

  if (!initialize()) {
    const observer = new MutationObserver(() => {
      if (initialize()) observer.disconnect()
    })
    observer.observe(document.documentElement, { childList: true, subtree: true })
    window.setTimeout(() => observer.disconnect(), 10000)
  }
})()
