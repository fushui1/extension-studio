import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { tools } from '../assets/workbench.mjs'
import { toolContent, toolPath } from '../content/tools.mjs'

test('spreadsheet paste preserves leading zeros, quoted line breaks, tabs and quotes', () => {
  const table = '\uFEFFID\tLabel\tInfo\r\n000941\t"Blue,\tblack"\t"27""\nmonitor"\r\n000942\t€35.00\t\r\n'
  assert.equal(tools.tablattice({table}).text,
    'ID,Label,Info\r\n000941,"Blue,\tblack","27""\nmonitor"\r\n000942,€35.00,\r\n')
})

test('deduplication is optional and only removes identical rows', () => {
  const table = 'ID\tLabel\n1\tMouse\n1\tMouse\n2\tMouse'
  assert.equal(tools.tablattice({table}).text.trim().split('\n').length,4)
  assert.equal(tools.tablattice({table,unique:true}).text,'ID,Label\r\n1,Mouse\r\n2,Mouse\r\n')
})

test('formula-like text is marked, signed decimals are preserved', () => {
  const table = '001\t=1+1\t -42+3\t-8.02\t+2\t@sample'
  assert.equal(tools.tablattice({table}).text,"001,'=1+1,' -42+3,-8.02,+2,'@sample\r\n")
})

test('inconsistent rows and unterminated quotes surface errors', () => {
  for (const table of ['', 'a,b', 'a\tb\n1', 'a\t"b', 'a\t"b"c', 'a\t'+'b'.repeat(500000)]) {
    assert.throws(()=>tools.tablattice({table}))
  }
})

test('procedure normalizes existing bullets and numbers, skips blank lines and escapes markup', () => {
  const data = {title:'Review',steps:'1. First\n\n- Next\n<a>',result:'',exception:'',owner:''}
  assert.equal(tools.guiderivet(data).text,'# Review\n\n## Procedure\n\n1. First\n2. Next\n3. \\<a\\>\n')
  assert.match(tools.guiderivet({...data,checklist:true},true).text, /操作步骤\n\n- \[ \] First/)
  assert.throws(()=>tools.guiderivet({...data,steps:'  '}))
})

const batch = {prefix:'qa',start:'99',count:'3',mode:'mixed'}
test('a reproducible email batch contains matching, different and missing confirmation values', () => {
  assert.equal(tools.fieldstencil(batch).text,
    'email,confirm_email,case\r\nqa-099@example.test,qa-099@example.test,match\r\n' +
    'qa-100@example.test,qa-100-other@example.test,mismatch\r\nqa-101@example.test,,empty\r\n')
  const list = tools.fieldstencil({...batch,count:'1000',mode:'list'}).text.trim().split('\n')
  assert.equal(new Set(list).size,1000)
  assert.equal(list.at(-1),'qa-1098@example.test')
  for (const count of ['0','1001','1.5','1e2']) assert.throws(()=>tools.fieldstencil({...batch,count}))
  assert.throws(()=>tools.fieldstencil({...batch,prefix:'invalid@'}))
})

for (const id of Object.keys(tools)) {
  for (const zh of [false,true]) {
    test(id+' '+(zh ? 'zh-Hans' : 'en')+' has a static result and reciprocal localized URLs', () => {
      const data = toolContent(id,zh)
      const values = Object.fromEntries(data.fields.map(f=>[f.name,f.value]))
      const html = readFileSync(new URL('../docs/'+toolPath({id},zh)+'index.html',import.meta.url),'utf8')
      assert.ok(html.includes(tools[id](values,zh).summary))
      for (const lang of ['en','zh-Hans','x-default']) {
        const route = toolPath({id},lang==='zh-Hans')
        assert.ok(html.includes('hreflang="'+lang+'" href="https://fushui1.github.io/extension-studio/'+route+'"'))
      }
    })
  }
}
