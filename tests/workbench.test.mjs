import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { tools as engines } from '../assets/workbench.mjs'
import { labels,messages,languages,localPath } from '../content/languages.mjs'
import { marketTool } from '../content/markets.mjs'
import { labContent,labPath,basePath } from '../content/render.mjs'
const tools=Object.fromEntries(Object.entries(engines).map(([key,run])=>[key,(v,zh=false)=>run(v,messages[zh?'zh-Hans':'en'])]))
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

for (const id of ['tablattice','guiderivet','fieldstencil']) {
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

test('delimiter conversion handles quoted commas, decimal commas, input quotes and tabs',()=>{
  const table='ID;Product;Price\n000941;"Cable, USB";12,50\n2;"XL; red";-7'
  const converted=tools.delimiter({table,from:'semicolon',to:'comma'})
  assert.equal(converted.text,'ID,Product,Price\r\n000941,"Cable, USB","12,50"\r\n2,"XL; red",-7\r\n')
  const tsv=tools.delimiter({table:converted.text,from:'comma',to:'tab'})
  assert.equal(tsv.file,'table.tsv')
  assert.match(tsv.text,/000941\t"Cable, USB"\t"12,50"/)
  assert.throws(()=>tools.delimiter({table,from:'comma',to:'comma'}),/different/)
})

test('code point, UTF-16 and UTF-8 lengths are distinct and include zero at N=1',()=>{
  for (const [kind,factor,bytes] of [['ascii',1,1],['digits',1,1],['cjk',1,3],['emoji',2,4]]) {
    const cases=JSON.parse(tools.boundary({kind,limit:8,format:'json'}).text)
    for (const [i,row] of cases.entries()) {
      assert.equal([...row.value].length,7+i)
      assert.equal(row.utf16,(7+i)*factor)
      assert.equal(row.bytes,(7+i)*bytes)
    }
  }
  assert.match(tools.boundary({kind:'ascii',limit:1,format:'csv'}).text,/0,0,0,\r\n1,1,1,A/)
  assert.equal(tools.boundary({kind:'digits',limit:1000,format:'2'}).text,'7'.repeat(1001))
  for (const limit of ['0','1.1','1001','1e2']) assert.throws(()=>tools.boundary({limit}),/integer/)
})

const base='https://fushui1.github.io/extension-studio/'
const stores=JSON.parse(readFileSync(new URL('../site.config.json',import.meta.url),'utf8')).listings
for (const id of Object.keys(stores)) {
  for (const lang of languages) {
    test(id+' '+lang+' · product and both interactive tasks',()=>{
      const p={id}
      for (const group of [id+'/',basePath(p),labPath(p)]) {
        const path=localPath(group,lang)
        const doc=readFileSync(new URL('../docs/'+path+'index.html',import.meta.url),'utf8')
        assert.ok(doc.includes('<html lang="'+lang+'">'))
        assert.ok(doc.includes('<link rel="canonical" href="'+base+path+'">'))
        assert.equal((doc.match(/<link rel="alternate"/g)||[]).length,7)
        assert.ok(!doc.includes('undefined') && !doc.includes('noindex'))
        for (const code of [...languages,'x-default']) {
          const sibling=localPath(group,code==='x-default'?'en':code)
          assert.ok(doc.includes('hreflang="'+code+'" href="'+base+sibling+'"'))
        }
        for(const url of Object.values(stores[id]))assert.ok(doc.includes('href="'+url+'"'))
        for(const other of [id+'/',basePath(p),labPath(p)].filter(e=>e!==group)) {
          assert.ok(doc.includes('href="/extension-studio/'+localPath(other,lang)+'"'))
        }
        if (group===id+'/') continue
        const copy=group===basePath(p)?marketTool(id,lang):labContent(id,lang)
        assert.ok(doc.includes(copy.title))
        if(copy.key==='redact') {
          assert.ok(doc.includes('data-redactor') && doc.includes('data-save disabled'))
          assert.ok(doc.includes('assets/redact.js?v='))
        } else {
          const data=Object.fromEntries(copy.fields.map(f=>[f.name,f.value]))
          const run=engines[copy.key??id]
          const generated=run(data,messages[lang])
          assert.ok(generated.text.length && doc.includes(generated.summary))
          assert.ok(doc.includes(labels[lang].clear))
          if(id==='guiderivet') assert.ok(generated.text.includes(messages[lang].procedure))
          assert.throws(()=>run({...data,prefix:'',limit:0,title:'',table:''},messages[lang]),
            err=>Object.values(messages[lang]).includes(err.message))
        }
      }
    })
  }
}
