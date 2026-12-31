// Public website utilities. The same functions produce the static examples and browser results.
function csv(rows, delimiter = ',') {
  let guarded = 0
  const lines = rows.map(row => row.map(value => {
    // Treat formula-like cells as text, but preserve signed decimal values.
    if (/^[\s\u0000-\u001f]*[=+@\-＝＋－＠]/u.test(value) && !/^[+-]?\d+(?:\.\d+)?$/.test(value)) {
      value = "'" + value
      guarded++
    }
    return /[",;\r\n\t]|^\s|\s$/.test(value) ? '"' + value.replaceAll('"', '""') + '"' : value
  }).join(delimiter))
  return {text:lines.join('\r\n') + '\r\n', guarded}
}

function parseTable(input, m, separator) {
  if (!input.trim()) throw Error(m.empty)
  if (input.length > 500000) throw Error(m.size)
  const source = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const rows = []
  let row = [], cell = '', quoted = false, closed = false
  const quoteError = () => Error(m.quote.replace('%',rows.length+1))
  function finishRow() {
    row.push(cell)
    if (rows.length && row.length !== rows[0].length) {
      throw Error(m.width.replace('%',rows.length+1))
    }
    rows.push(row)
    row = []
    cell = ''
    closed = false
  }
  for (let i=0; i<source.length; i++) {
    const c = source[i]
    if (quoted) {
      if (c !== '"') cell += c
      else if (source[i+1] === '"') { cell += '"'; i++ }
      else { quoted = false; closed = true }
    } else if (c === separator) {
      row.push(cell)
      cell = ''
      closed = false
    } else if (c === '\n') finishRow()
    else if (closed) throw quoteError()
    else if (!cell && c === '"') quoted = true
    else cell += c
  }
  if (quoted) throw quoteError()
  if (!source.endsWith('\n')) finishRow()
  if (rows[0].length < 2) throw Error(m.separator)
  return rows
}

function convert(values, m) {
  const separators = {tab:'\t',comma:',',semicolon:';'}
  const input = separators[values.from ?? 'tab']
  const output = separators[values.to ?? 'comma']
  if (input === output) throw Error(m.same)
  const rows = parseTable(values.table, m, input)
  const seen = new Set()
  const result = values.unique ? rows.filter(row => {
    const key = JSON.stringify(row)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  }) : rows
  const { text, guarded } = csv(result,output)
  const removed = rows.length - result.length
  let summary = m.shape + ' · ' + result.length + ' × ' + rows[0].length
  if (removed) summary += ' · ' + m.removed + ' ' + removed
  if (guarded) summary += ' · ' + m.guard + ' ' + guarded
  return { text, summary, file:output === '\t' ? 'table.tsv' : 'table.csv' }
}

function procedure(values, m) {
  const escape = s => s.trim().replace(/[\\*_[\]<>#~|&\x60]/g, '\\$&')
  const title = escape(values.title)
  const steps = values.steps.split(/\r?\n/).map(line => escape(line.replace(/^\s*(?:\d+[.)、]|[-*•])\s+/, ''))).filter(Boolean)
  if (!title || !steps.length) throw Error(m.required)
  const lines = ['# ' + title, '']
  if (values.owner.trim()) lines.push('**'+m.owner+'** ' + escape(values.owner), '')
  lines.push('## ' + m.procedure, '')
  steps.forEach((step,i) => lines.push(values.checklist ? '- [ ] ' + step : (i+1) + '. ' + step))
  if (values.result.trim()) lines.push('', '## '+m.expected, '', escape(values.result))
  if (values.exception.trim()) lines.push('', '## '+m.stop, '', escape(values.exception))
  return {text:lines.join('\n') + '\n', summary:m.steps+' · '+steps.length, file:'procedure.md'}
}

function emails(values, m) {
  const prefix = values.prefix.trim()
  if (!/^[a-z][a-z0-9_-]{0,23}$/i.test(prefix)) throw Error(m.prefix)
  if (!/^\d{1,4}$/.test(values.count) || +values.count < 1 || +values.count > 1000 ||
      !/^\d{1,6}$/.test(values.start) || +values.start < 1) throw Error(m.range)
  const list = values.mode === 'list'
  const rows = []
  for (let i=0; i<+values.count; i++) {
    const id = prefix + '-' + String(+values.start + i).padStart(3, '0')
    const address = id + '@example.test'
    const mode = values.mode === 'mixed' ? ['match','mismatch','empty'][i%3] : values.mode
    const confirmation = mode === 'empty' ? '' : mode === 'mismatch' ? id + '-other@example.test' : address
    rows.push([address, confirmation, mode])
  }
  const text = list ? rows.map(row => row[0]).join('\n') + '\n' :
    csv([['email','confirm_email','case'], ...rows]).text
  return {text, summary:m.cases+' · '+rows.length, file:list ? 'test-emails.txt' : 'email-cases.csv'}
}

function boundaries(values, m) {
  if (!/^\d{1,4}$/.test(values.limit) || +values.limit < 1 || +values.limit > 1000) throw Error(m.max)
  const character = {ascii:'A',digits:'7',cjk:'字',emoji:'🌱'}[values.kind]
  const cases = [-1,0,1].map(offset=>{
    const count = +values.limit + offset
    const value = character.repeat(count)
    return {count,utf16:value.length,bytes:new TextEncoder().encode(value).length,value}
  })
  const summary = m.cases+' · '+cases.map(row=>row.count).join(' / ')
  if (values.format === 'csv') {
    const rows = [['code_points','utf16_units','utf8_bytes','value'], ...cases.map(x=>Object.values(x).map(String))]
    return {text:csv(rows).text,summary,file:'boundary.csv'}
  }
  if (values.format !== 'json') {
    const selected = cases[Number(values.format)]
    return {text:selected.value,summary:selected.count+' · UTF-16 × '+selected.utf16+' · UTF-8 × '+selected.bytes+' B',file:'sample.txt'}
  }
  return {text:JSON.stringify(cases,null,2)+'\n',summary,file:'boundary.json'}
}

export const tools = {tablattice:convert, guiderivet:procedure, fieldstencil:emails, delimiter:convert, boundary:boundaries}

function mount(panel) {
  const m = JSON.parse(panel.dataset.messages)
  const find = selector => panel.querySelector(selector)
  const controls = [...panel.querySelectorAll('[name]')]
  const output = find('#output')
  const feedback = find('#feedback')
  const summary = find('#summary')
  const copy = find('#copy')
  const download = find('#download')
  const getValues = () => Object.fromEntries(controls.map(input =>
    [input.name, input.type === 'checkbox' ? input.checked : input.value]))
  const example = getValues()
  let current
  function update() {
    feedback.textContent = ''
    try {
      current = tools[panel.dataset.tool](getValues(), m)
      output.value = current.text
      download.textContent = m.download + ' ' + current.file.split('.').at(-1).toUpperCase()
      summary.textContent = current.summary
    } catch (error) {
      current = null
      output.value = ''
      summary.textContent = error.message
    }
    copy.disabled = download.disabled = !current
    summary.classList.toggle('warning', !current)
  }
  for (const control of controls) control.addEventListener('input', update)
  for (const button of panel.querySelectorAll('[data-reset]')) {
    button.addEventListener('click', () => {
      const restore = button.dataset.reset === 'example'
      for (const control of controls) {
        if (control.type === 'checkbox') control.checked = restore && example[control.name]
        else control.value = restore || control.tagName === 'SELECT' ? example[control.name] : ''
      }
      update()
      controls[0].focus()
      if (restore) controls[0].select?.()
    })
  }
  copy.addEventListener('click', async () => {
    const result = current
    if (!result) return
    try {
      await navigator.clipboard.writeText(result.text)
      if (current === result) feedback.textContent = m.copied
    } catch {
      if (current !== result) return
      output.focus()
      output.select()
      feedback.textContent = m.manual
    }
  })
  download.addEventListener('click', () => {
    if (!current) return
    const {file, text} = current
    const suffix = file.split('.').at(-1)
    const mime = {csv:'text/csv',md:'text/markdown',tsv:'text/tab-separated-values',json:'application/json',txt:'text/plain'}[suffix]
    const blob = new Blob([['csv','tsv'].includes(suffix) ? '\uFEFF' : '', text], { type:mime + ';charset=utf-8' })
    const anchor = document.createElement('a')
    anchor.href = URL.createObjectURL(blob)
    anchor.download = file
    anchor.click()
    setTimeout(() => URL.revokeObjectURL(anchor.href), 30000)
  })
  update()
  for (const e of panel.querySelectorAll('[data-interactive]')) e.hidden = false
  for (const e of panel.querySelectorAll('fieldset')) e.disabled = false
}

if (typeof document !== 'undefined') {
  const panel = document.querySelector('[data-tool]')
  if (panel) mount(panel)
}
