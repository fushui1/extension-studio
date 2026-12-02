const table = document.querySelector('#trial-table')
const output = document.querySelector('#trial-status')
const rows = () => Array.from(table.tBodies[0].rows)
const values = row => Array.from(row.cells, cell => cell.textContent.trim())

document.querySelector('#trial-clean').addEventListener('click', () => {
  const seen = new Set()
  const before = rows()
  for (const row of before) {
    const key = JSON.stringify(values(row))
    if (seen.has(key)) row.remove()
    else seen.add(key)
  }
  const removed = before.length - seen.size
  output.textContent = removed ? `Removed ${removed} duplicate row. ${seen.size} rows remain.` : 'The sample has no duplicate rows.'
})

document.querySelector('#trial-export').addEventListener('click', () => {
  const lines = [table.tHead.rows[0], ...rows()].map(row =>
    values(row).map(value => '"' + value.replaceAll('"', '""') + '"').join(','))
  const url = URL.createObjectURL(new Blob(['\uFEFF', lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }))
  const download = document.createElement('a')
  download.href = url
  download.download = 'tablattice-sample.csv'
  download.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  output.textContent = `CSV downloaded with ${lines.length - 1} data rows.`
})
