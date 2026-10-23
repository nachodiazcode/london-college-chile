(function () {
  var root = document.getElementById('lc-bot')
  var data = window.londonCollegeBot
  if (!root || !data) return

  var panel = document.getElementById('lc-bot-panel')
  var toggle = document.getElementById('lc-bot-toggle')
  var closer = document.getElementById('lc-bot-close')
  var form = document.getElementById('lc-bot-form')
  var input = document.getElementById('lc-bot-input')
  var log = document.getElementById('lc-bot-log')
  var hint = document.getElementById('lc-bot-hint')
  var pendingEl = document.getElementById('lc-bot-pending')
  var iconBot = document.getElementById('lc-bot-icon-bot')
  var iconClose = document.getElementById('lc-bot-icon-close')
  if (!panel || !toggle || !form || !input || !log || !pendingEl) return

  var send = form.querySelector('button[type="submit"]')
  var turns = []
  var pending = false
  var open = false

  function same(a, b) {
    return String(a || '').trim().toLocaleLowerCase('es') === String(b || '').trim().toLocaleLowerCase('es')
  }

  function setOpen(next) {
    open = next
    panel.classList.toggle('hidden', !open)
    panel.classList.toggle('flex', open)
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
    toggle.setAttribute('aria-label', open ? 'Cerrar asistente' : 'Abrir asistente')
    if (iconBot) iconBot.classList.toggle('hidden', open)
    if (iconClose) iconClose.classList.toggle('hidden', !open)
    if (open) input.focus()
  }

  function paint() {
    log.querySelectorAll('[data-turn]').forEach(function (node) {
      node.remove()
    })
    if (hint) hint.classList.toggle('hidden', turns.length > 0)
    turns.forEach(function (turn) {
      var p = document.createElement('p')
      p.setAttribute('data-turn', '1')
      p.className =
        turn.role === 'user'
          ? 'ml-auto max-w-[95%] rounded-2xl bg-[#0D2240] px-3 py-2 text-xs leading-relaxed text-white'
          : 'max-w-[95%] rounded-2xl bg-slate-100 px-3 py-2 text-xs leading-relaxed text-slate-700'
      p.textContent = turn.text
      log.insertBefore(p, pendingEl)
    })
    pendingEl.classList.toggle('hidden', !pending)
    if (send) send.disabled = pending || !input.value.trim()
    log.scrollTop = log.scrollHeight
  }

  function ask(text) {
    var message = String(text || '').trim()
    if (!message || pending) return
    var questions = Array.isArray(data.questions) ? data.questions : []
    var known = null
    for (var i = 0; i < questions.length; i++) {
      if (same(questions[i].question, message)) known = questions[i]
    }
    turns.push({ role: 'user', text: message })
    input.value = ''
    if (known && known.answer) {
      turns.push({ role: 'assistant', text: known.answer })
      paint()
      return
    }
    pending = true
    paint()
    var history = turns.slice(0, -1).slice(-6).map(function (turn) {
      return { role: turn.role, content: turn.text }
    })
    var body = new URLSearchParams()
    body.set('action', 'london_college_chat')
    body.set('nonce', data.nonce || '')
    body.set('message', message)
    body.set('history', JSON.stringify(history))
    fetch(data.ajaxUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
      body: body.toString(),
    })
      .then(function (response) {
        return response.json()
      })
      .then(function (payload) {
        var answer = payload && payload.answer ? String(payload.answer).trim() : ''
        turns.push({
          role: 'assistant',
          text: answer || 'Puedo responder las preguntas del colegio. Si necesitas otro dato, escríbenos por WhatsApp.',
        })
      })
      .catch(function () {
        turns.push({
          role: 'assistant',
          text: 'Puedo responder las preguntas del colegio. Si necesitas otro dato, escríbenos por WhatsApp.',
        })
      })
      .then(function () {
        pending = false
        paint()
      })
  }

  toggle.addEventListener('click', function () {
    setOpen(!open)
  })
  if (closer) {
    closer.addEventListener('click', function () {
      setOpen(false)
    })
  }
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && open) setOpen(false)
  })
  root.addEventListener('click', function (event) {
    var button = event.target.closest('.lc-bot-q')
    if (!button) return
    ask(button.getAttribute('data-question') || button.textContent)
  })
  input.addEventListener('input', function () {
    if (send) send.disabled = pending || !input.value.trim()
  })
  form.addEventListener('submit', function (event) {
    event.preventDefault()
    ask(input.value)
  })
  if (send) send.disabled = true
})()
