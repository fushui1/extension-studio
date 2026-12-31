// Public website utilities. The same functions produce the static examples and browser results.
function csv(rows) {
  let guarded = 0
  const lines = rows.map(row => row.map(value => {
    // Treat formula-like cells as text, but preserve signed decimal values.
    if (/^[\s\u0000-\u001f]*[=+@\-＝＋－＠]/u.test(value) && !/^[+-]?\d+(?:\.\d+)?$/.test(value)) {
      value = "'" + value
      guarded++
    }
    return /[",;\r\n\t]|^\s|\s$/.test(value) ? '"' + value.replaceAll('"', '""') + '"' : value
  }).join(','))
  return {text:lines.join('\r\n') + '\r\n', guarded}
}

function parseTable(input, zh) {
  if (!input.trim()) throw Error(zh ? '请粘贴表格或载入示例。' : 'Paste a table or load the example.')
  if (input.length > 500000) throw Error(zh ? '请拆成 50 万字符以内的小表。' : 'Split your input into parts of up to 500,000 characters.')
  const source = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const rows = []
  let row = [], cell = '', quoted = false, closed = false
  const quoteError = () => Error(zh ? '请检查第 ' + (rows.length+1) + ' 行的双引号。' :
    'Check the double quotes in row ' + (rows.length+1) + '.')
  function finishRow() {
    row.push(cell)
    if (rows.length && row.length !== rows[0].length) {
      throw Error(zh ? '第 ' + (rows.length+1) + ' 行有 ' + row.length + ' 列，首行有 ' + rows[0].length + ' 列。请检查制表符。' :
        'Row ' + (rows.length+1) + ' has ' + row.length + ' columns. The first has ' + rows[0].length + '. Check the tabs.')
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
    } else if (c === '\t') {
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
  if (rows[0].length < 2) throw Error(zh ? '没有找到制表符。请在电子表格里复制至少两列。' :
    'No tab separator found. Copy at least two columns from a spreadsheet.')
  return rows
}

function convert(values, zh) {
  const rows = parseTable(values.table, zh)
  const seen = new Set()
  const result = values.unique ? rows.filter(row => {
    const key = JSON.stringify(row)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  }) : rows
  const { text, guarded } = csv(result)
  const removed = rows.length - result.length
  let summary = zh ? result.length + ' 行 × ' + rows[0].length + ' 列' :
    result.length + (result.length === 1 ? ' row × ' : ' rows × ') + rows[0].length + ' columns'
  if (removed) summary += zh ? ' · 已去重 ' + removed + ' 行' : ' · ' + removed + (removed === 1 ? ' duplicate removed' : ' duplicates removed')
  if (guarded) summary += zh ? ' · 为 ' + guarded + ' 个疑似公式的值加了单引号' :
    ' · Values prefixed with an apostrophe to prevent formulas: ' + guarded
  return { text, summary, file:'table.csv' }
}

function procedure(values, zh) {
  const escape = s => s.trim().replace(/[\\*_[\]<>#~|&\x60]/g, '\\$&')
  const title = escape(values.title)
  const steps = values.steps.split(/\r?\n/).map(line => escape(line.replace(/^\s*(?:\d+[.)、]|[-*•])\s+/, ''))).filter(Boolean)
  if (!title || !steps.length) throw Error(zh ? '请填写标题和至少一个操作步骤。' : 'Enter a title and at least one step.')
  const lines = ['# ' + title, '']
  if (values.owner.trim()) lines.push((zh ? '**负责人** ' : '**Owner** ') + escape(values.owner), '')
  lines.push(zh ? '## 操作步骤' : '## Procedure', '')
  steps.forEach((step,i) => lines.push(values.checklist ? '- [ ] ' + step : (i+1) + '. ' + step))
  if (values.result.trim()) lines.push('', zh ? '## 验收标准' : '## Expected result', '', escape(values.result))
  if (values.exception.trim()) lines.push('', zh ? '## 异常处理' : '## When to stop', '', escape(values.exception))
  return {text:lines.join('\n') + '\n', summary:zh ? steps.length + ' 个步骤' :
    steps.length + (steps.length === 1 ? ' step' : ' steps'), file:'procedure.md'}
}

function emails(values, zh) {
  const prefix = values.prefix.trim()
  if (!/^[a-z][a-z0-9_-]{0,23}$/i.test(prefix)) throw Error(zh ?
    '用英文字母开头，最多 24 个字符，只允许英文字母、数字、短横线和下划线。' :
    'Start with a letter. Use up to 24 ASCII letters, digits, hyphens or underscores.')
  if (!/^\d{1,4}$/.test(values.count) || +values.count < 1 || +values.count > 1000 ||
      !/^\d{1,6}$/.test(values.start) || +values.start < 1) throw Error(zh ?
    '数量须为 1 至 1000，起始编号须为 1 至 999999，请使用整数。' :
    'Choose a whole number from 1 to 1,000 for quantity and 1 to 999,999 for the first ID.')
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
  return { text, summary:zh ? rows.length + ' 条测试数据' : rows.length + (list ? (rows.length === 1 ? ' address' : ' addresses') : (rows.length === 1 ? ' test case' : ' test cases')),
    file:list ? 'test-emails.txt' : 'email-cases.csv' }
}

export const tools = {tablattice:convert, guiderivet:procedure, fieldstencil:emails}

function mount(panel) {
  const zh = document.documentElement.lang === 'zh-Hans'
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
      current = tools[panel.dataset.tool](getValues(), zh)
      output.value = current.text
      download.textContent = (zh ? '下载 ' : 'Download ') + current.file.split('.').at(-1).toUpperCase()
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
      if (restore) controls[0].select()
    })
  }
  copy.addEventListener('click', async () => {
    const result = current
    if (!result) return
    try {
      await navigator.clipboard.writeText(result.text)
      if (current === result) feedback.textContent = zh ? '已复制到剪贴板' : 'Copied to clipboard'
    } catch {
      if (current !== result) return
      output.focus()
      output.select()
      feedback.textContent = zh ? '已选中结果，请手动复制。' : 'Result selected. Use your device’s Copy command.'
    }
  })
  download.addEventListener('click', () => {
    if (!current) return
    const {file, text} = current
    const csvFile = file.endsWith('.csv')
    const mime = csvFile ? 'text/csv' : file.endsWith('.md') ? 'text/markdown' : 'text/plain'
    const blob = new Blob([csvFile ? '\uFEFF' : '', text], { type:mime + ';charset=utf-8' })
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
