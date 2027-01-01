import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { products } from './content/products.mjs'
import { categories, validateCatalog } from './content/catalog.mjs'
import { billing, billingPages, billingPrivacy, renderPricing, reviewArchive, studioPolicyPages } from './content/billing.mjs'
import { slugs, toolPath, toolContent } from './content/tools.mjs'
import { marketPage, labContent, labPath, basePath, languageLinks } from './content/render.mjs'
import { languages, labels, localPath } from './content/languages.mjs'
import { editionFor } from './content/editions.mjs'
import { marketTool } from './content/markets.mjs'

const root = dirname(fileURLToPath(import.meta.url))
const output = join(root, 'docs')
const config = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'))
const base = new URL(config.base)
const stylesheet = readFileSync(join(root, 'assets/site.css'))
const stylesheetVersion = createHash('sha256').update(stylesheet).digest('hex').slice(0, 12)
const name = 'Browser Tools Studio'
function toolAsset(extension, filename, stem='workbench') {
  const bytes = readFileSync(join(root,'assets/'+stem+'.'+extension))
  const path = 'assets/'+stem+'.'+filename
  put(path, bytes)
  return path+'?v='+createHash('sha256').update(bytes).digest('hex').slice(0,12)
}
const toolScript = toolAsset('mjs','js')
const redactor = toolAsset('mjs','js','redact')
const toolStyle = toolAsset('css','css')
const toolLink = product => slugs[product.id] ? `<a href="${href(toolPath(product))}">${h(toolContent(product.id,false).title)}</a>` : ''
const paths = []
validateCatalog(products)
if (base.href !== 'https://fushui1.github.io/extension-studio/' || base.protocol !== 'https:' || !base.pathname.endsWith('/') ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.support)) throw new Error('Invalid public site configuration')

function h(input) {
  return String(input).replace(/[&<>"']/g, value => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[value])
}
function href(relative = '') {
  const target = new URL(relative, base)
  return target.pathname + target.search + target.hash
}
function url(relative = '') { return new URL(relative, base).href }
function asset(product, file) { return href('assets/' + product.id + '/' + file) }
function contact(product) {
  const subject = product ? product.name + ' support' : 'Browser Tools Studio support'
  return 'mailto:' + config.support + '?subject=' + encodeURIComponent(subject)
}
function put(relative, contents) {
  const path = join(output, relative)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, contents)
}
function copy(source, relative) {
  const target = join(output, relative)
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(source, target)
}
function button(text, link, primary = false) {
  return `<a class="button${primary ? ' primary' : ''}" href="${h(link)}">${h(text)}</a>`
}
function icon(product) {
  return `<img src="${asset(product,'icon.png')}" width="48" height="48" alt="">`
}
function sequence(items) {
  return `<ol class="steps">${items.map(([title, copy]) =>
    `<li><h3>${h(title)}</h3><p>${h(copy)}</p></li>`).join('')}</ol>`
}
function questions(items) {
  return `<div class="questions">${items.map(([title,copy]) =>
    `<details><summary>${h(title)}</summary><p>${h(copy)}</p></details>`).join('')}</div>`
}
function section(title, ...paragraphs) {
  return `<section><h2>${h(title)}</h2>${paragraphs.map(value => `<p>${h(value)}</p>`).join('')}</section>`
}
function storeActions(product, compact = false, lang = 'en') {
  const listing = config.listings?.[product.id] ?? {}
  const options = [['Chrome',listing.chrome],['Edge',listing.edge]].filter(([,link]) => link)
  if (!options.length) return '<p class="status">Desktop Chrome and Edge. Store links will appear here once the listings are public.</p>'
  const links = options.map(([browser, link]) => {
    const text = labels[lang].add.replace('%',browser)
    const label = lang==='en' ? 'Add '+product.name+' to '+browser : product.name+' · '+text
    return `<a class="button" href="${h(link)}" aria-label="${h(label)}">${compact ? browser : text}</a>`
  })
  return `<div class="store-actions" role="group" aria-label="${lang==='en'?'Install ':''}${h(product.name)}">${links.join('')}</div>`
}
function exampleDownload(product) {
  const { title, intro, lines, file, label } = product.example
  const text = lines.join('\n') + '\n'
  put('assets/' + product.id + '/' + file, text)
  return `<section class="example" id="example"><h2>${h(title)}</h2>
    <p>${h(intro)}</p><pre>${h(text)}</pre>
    <a class="button primary" download href="${asset(product,file)}">${h(label)}</a></section>`
}
function navigation(lang) {
  const l=labels[lang]
  if (lang!=='en') return `<a class="jump" href="#main">${l.skip}</a><header><div class="wrap mast">
  <a class="wordmark" href="${href()}"><span class="marks">${products.slice(0,3).map(icon).join('')}</span>${name}</a>
  <nav><a href="/">${l.all}</a>${products.map(p=>`<a href="${href(localPath(p.id+'/',lang))}">${p.name}</a>`).join('')}
  <a href="${href('support/')}">${l.help} (EN)</a></nav></div></header>`
  return `<a class="jump" href="#main">Skip to content</a><header><div class="wrap mast">
<a class="wordmark" href="${href()}"><span class="marks">${products.slice(0,3).map(icon).join('')}</span>${name}</a>
<nav aria-label="Primary"><a href="/">All tools</a><a href="${href('extensions/')}">Extensions</a><a href="${href('guides/')}">Guides</a>
<a href="${href('pricing/')}">Pricing</a><a href="${href('support/')}">Support</a></nav>
</div></header>`
}
function footer(lang) {
  const l=labels[lang]
  if(lang!=='en') return `<footer class="foot"><div class="wrap footer-grid">
  <div><h3>${l.more}</h3>${products.filter(p=>slugs[p.id]).map(p=>`<a href="${href(localPath(basePath(p),lang))}">${h(marketTool(p.id,lang).title)}</a>`).join('')}</div>
  <div><h3>${l.related}</h3>${products.filter(p=>slugs[p.id]).map(p=>`<a href="${href(localPath(labPath(p),lang))}">${h(labContent(p.id,lang).title)}</a>`).join('')}</div>
  <div><h3>${l.help}</h3><a href="${href('privacy/')}">${l.privacy} (EN)</a><a href="${href('pricing/')}">${l.pricing} (EN)</a>
  <a href="${href('support/')}">${l.help} (EN)</a><a class="contact-link" href="${h(contact())}">${h(config.support)}</a></div>
  </div></footer>`
  return `<footer class="foot"><div class="wrap footer-grid">
<div><h3>${name}</h3><p>Independent browser extensions for spreadsheets, workflow documentation, and form testing.</p><a href="/">All tools</a><a href="/ios/">iOS apps</a><a href="/mac/">Mac apps</a></div>
<div><h3>Extension privacy</h3>${products.map(product => `<a href="${href(product.id+'/privacy/')}">${product.name}</a>`).join('')}</div>
<div><h3>Help</h3><a href="${href('support/')}">Support and troubleshooting</a>
<a href="${href('privacy/')}">Website privacy</a>
<a href="${href('pricing/')}">Pricing</a>
<a href="${href('terms/')}">Terms of service</a>
<a href="${href('refunds/')}">Refunds and cancellations</a>
<a class="contact-link" href="${h(contact())}">${h(config.support)}</a></div>
</div></footer>`
}
function document(relative, { title, description, body, product, robot = 'index, follow', json, script, group, lang = 'en' }) {
  const visit = {en:'Visit the new site','zh-Hans':'查看新版官网',ja:'新しいサイトを見る',de:'Zur neuen Website',es:'Ir al nuevo sitio web','pt-BR':'Visitar o novo site'}
  const section = product ? 'extensions/'+product.id+'/'+(relative.endsWith('/privacy/') ? 'privacy/' : '') : relative==='support/' ? 'support/' : 'products/'
  const currentSite = `<div class="wrap" style="padding-block:.75rem;font-weight:600"><a href="https://fushuilabs.com/${lang.toLowerCase()}/${section}">Fushui Labs · ${visit[lang]} →</a></div>`
  const canonical = url(relative)
  const image = product ? url('assets/'+product.id+'/'+(group || [product.id+'/',product.id+'/guide/'].includes(relative) ? product.preview : product.shot)) : url('assets/tablattice/02-workbench.png')
  const index = !robot.startsWith('noindex')
  if (index) paths.push(canonical)
  const filename = relative.endsWith('.html') ? relative : relative + 'index.html'
  const trail = [{name:'Fushui',item:url('/')},{name,item:url()}]
  if (product && relative !== localPath(product.id+'/',lang)) trail.push({name:product.name,item:url(localPath(product.id+'/',lang))})
  if (relative) trail.push({name:title.split(' | ')[0],item:canonical})
  const crumbs = {'@context':'https://schema.org','@type':'BreadcrumbList',
    itemListElement:trail.map((step,i)=>({'@type':'ListItem',position:i+1,...step}))}
  json = index ? [json ?? {'@context':'https://schema.org','@type':'WebPage',url:canonical,name:title,description},crumbs] : null
  const metadata = json ? `<script type="application/ld+json">${JSON.stringify(json).replace(/</g,'\\u003c')}</script>` : ''
  put(filename, `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(title)}</title><meta name="description" content="${h(description)}"><meta name="robots" content="${robot}">
${index ? `<link rel="canonical" href="${h(canonical)}">` : ''}
<meta property="og:type" content="${relative.includes('/guides/') ? 'article' : 'website'}"><meta property="og:title" content="${h(title)}">
<meta property="og:description" content="${h(description)}"><meta property="og:url" content="${h(canonical)}">
<meta property="og:image" content="${h(image)}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset(product??products[0],'icon.png')}"><link rel="stylesheet" href="${href('assets/site.css?v='+stylesheetVersion)}">
${group ? `${[...languages,'x-default'].map(code=>`<link rel="alternate" hreflang="${code}" href="${url(localPath(group,code==='x-default'?'en':code))}">`).join('\n')}
<link rel="stylesheet" href="${href(toolStyle)}">` : ''}${script ? `<script type="module" src="${href(script)}"></script>` : ''}
${!relative && config.waffoVerification ? `<meta name="waffo-verify" content="${h(config.waffoVerification)}">\n` : ''}${metadata}</head><body>${navigation(lang)}<main id="main">${currentSite}${body}</main>${footer(lang)}</body></html>\n`.replace(/[ \t]+$/gm, ''))
}

put('assets/site.css', stylesheet)
copy(join(root,'assets/demo.css'), 'assets/demo.css')
copy(join(root,'assets/tablattice-review.mjs'), 'assets/tablattice/review.js')
put('.nojekyll', '')
for (const product of products) {
  const repo = join(root,'..',product.source+'-extension')
  copy(join(repo,'public/icon/128.png'),'assets/'+product.id+'/icon.png')
  copy(join(repo,'store/media',product.shot),'assets/'+product.id+'/'+product.shot)
  copy(join(repo,'store/media/screenshots',product.preview),'assets/'+product.id+'/'+product.preview)
  const demo = readFileSync(join(repo,'tests/fixtures/demo.html'),'utf8')
  put(product.id+'/demo/index.html', demo.replace("product.href = 'https://northline.example/p/' + (sku+1000)", "product.href = '#item-' + (sku+1000); row.id = 'item-' + (sku+1000)").replace(/<meta\s+charset=[^>]+>/i, charset =>
    `${charset}<meta name="robots" content="noindex, follow"><meta name="viewport" content="width=device-width, initial-scale=1">` +
    `<link rel="stylesheet" href="${href('assets/demo.css')}">`))
  if (billing[product.id]) {
    const archive = reviewArchive(product)
    copy(join(root,'assets',archive), 'assets/'+product.id+'/'+archive)
  }
}

const productCard = product => `<article class="card product-card ${product.theme}">
<img class="card-hero" loading="lazy" src="${asset(product,product.preview)}" width="1280" height="800" alt="${h(product.previewAlt)}">
<div class="card-detail"><div class="product-card-heading">${icon(product)}<h3>${h(product.name)}</h3></div>
<p>${h(product.description)}</p>${storeActions(product, true)}
<a class="product-details-link" href="${href(product.id+'/')}">${h(product.title)} →</a></div></article>`
const sourceList = (items, link, label) => ({ '@context':'https://schema.org','@type':'ItemList',
  itemListElement:items.map((item,index)=>({'@type':'ListItem',position:index+1,url:url(link(item)),name:label(item)})) })
const guidePath = (product, guide) => product.id + '/guides/' + guide.slug + '/'
const guideCard = (product, guide) => `<article class="card"><div class="card-detail">
<h3><a href="${href(guidePath(product,guide))}">${h(guide.title)}</a></h3>
<p>${h(guide.summary)}</p></div></article>`
const cards = products.slice(0,6).map(productCard).join('')
const featured = products[0]
const labLink = p=>`<a href="${href(labPath(p))}">${h(labContent(p.id,'en').title)}</a>`
const webTools = products.filter(p=>slugs[p.id]).map(p=>`<article class="card ${p.theme}"><div class="card-detail">
  <h3>${toolLink(p)}</h3><p>${h(toolContent(p.id,false).description)}</p>
  <h3>${labLink(p)}</h3><p>${h(labContent(p.id,'en').description)}</p>
  <a hreflang="zh-Hans" lang="zh-Hans" href="${href(toolPath(p,true))}">${h(toolContent(p.id,true).title)} →</a></div></article>`).join('')
const guideCards = products.slice(0,6).map(product => `<article class="card"><div class="card-detail">
<h3><a href="${href(product.id+'/guide/')}">${h(product.guideTitle)}</a></h3><p>${h(product.guideSummary)}</p></div></article>`).join('')
document('', {
  title: 'Chrome & Edge Extensions for Tables, SOPs and Form Testing',
  description: 'Copy tables to Excel, record guides with screenshots or autofill test forms. Try sample tasks and download a CSV, an SOP template or a QA checklist.',
  json: { '@context':'https://schema.org','@type':'WebSite',name,url:url() },
  body: `<section class="wrap home-hero"><div class="intro">
    <h1>Local tools for Chrome and Edge</h1>
    <p>Copy web tables to Excel, turn clicks into illustrated guides or fill test forms. Your tables, screenshots and form data stay in your browser while you work.</p>
    <div class="actions">${button('Find an extension','#products',true)}${button('Use a free web tool','#free-tools')}</div></div>
    <a class="home-preview ${featured.theme}" href="${href(featured.id+'/')}">
      <img class="home-preview-image" src="${asset(featured,featured.preview)}" width="1280" height="800" alt="${h(featured.previewAlt)}">
      <span class="home-preview-caption">${icon(featured)}<span>${h(featured.name)}</span></span>
    </a>
  </section>
  <section class="wrap home-section" id="free-tools"><h2>Free tools you can use without installing</h2>
  <div class="cards">${webTools}</div></section>
  <section class="wrap home-section" id="products"><h2>Find the tool for your task</h2><div class="cards">${cards}</div></section>
  <section class="wrap home-section" id="guides"><h2>Get started with a sample workflow</h2><div class="cards">${guideCards}</div>
  <p class="home-notes">The demo pages contain fictional examples. They let you test an extension without opening a customer record or a live order.</p>
  <div class="actions home-notes">${button('Browse the guide library',href('guides/'))}</div></section>
  <section class="wrap home-section"><h2>When a workflow goes wrong</h2>
  <div class="cards">${products.map(p=>guideCard(p,p.guides.at(-1))).join('')}</div></section>`,
})

document('extensions/', {
  title: 'Extension Directory | Browser Tools Studio',
  description: 'Browse desktop Chrome and Edge extensions for spreadsheet export, workflow documentation and web form QA. Compare free capabilities, browse guides and try sample workflows.',
  json: sourceList(products,p=>p.id+'/',p=>p.name),
  body: `<div class="wrap doc-intro"><h1>Browser extensions by task</h1><p>Choose an extension for the work you want to do. Each has a setup guide, a free workflow you can try, and its own privacy policy.</p></div>
  ${Object.entries(categories).map(([id,category]) => {
    const items=products.filter(product=>product.category===id)
    return items.length ? `<section class="wrap feature-section" id="${id}"><h2>${h(category.name)}</h2>
    <p class="section-lead">${h(category.description)}</p><div class="cards blocks directory-grid">${items.map(productCard).join('')}</div></section>` : ''
  }).join('')}`,
})

const library = products.flatMap(product=>product.guides.map(guide=>({product,guide})))
document('guides/', {
  title: 'Browser Extension Guides | Browser Tools Studio',
  description: 'Practical guides for exporting web tables to spreadsheets, documenting browser workflows, redacting screenshots and testing forms with synthetic values.',
  json: sourceList(library,item=>guidePath(item.product,item.guide),item=>item.guide.title),
  body: `<div class="wrap doc-intro"><h1>Guide library</h1><p>Work through an example using fictional data, then apply the same steps to a page you are authorized to use.</p></div>
  ${products.map(product=>`<section id="${product.id}" class="wrap feature-section ${product.theme}"><h2><a href="${href(product.id+'/')}">${product.name}</a></h2>
  <p class="section-lead">${h(product.description)}</p>
  <div class="cards blocks"><article class="card"><div class="card-detail"><h3><a href="${href(product.id+'/guide/')}">${h(product.guideTitle)}</a></h3><p>${h(product.guideSummary)}</p></div></article>
  ${product.guides.map(guide=>guideCard(product,guide)).join('')}</div></section>`).join('')}`,
})

document('pricing/', {
  title: 'Extension Pricing and Policies | Browser Tools Studio',
  description: 'See Free features and Pro pricing for Tablattice, GuideRivet and FieldStencil. Find each extension’s terms, refunds, privacy policy and no-account trial.',
  body: `<div class="wrap doc-intro"><h1>Extension pricing and policies</h1>
  <p>Plans are specific to each extension. Free features are available without an account. Checkout is available in the Pro-enabled release. Check your browser store for the latest available version.</p></div>
  ${products.filter(product=>billing[product.id]).map(product=>renderPricing(product,{href,button,id:product.id})).join('')}`,
})

for (const [route, policy] of Object.entries(studioPolicyPages(products, {
  href, section, contact: contact(), support: config.support, escape: h,
}))) document(route + '/', policy)

for (const product of products) {
  const dir = product.id + '/'
  const hasReview = Object.hasOwn(billing,product.id)
  const screenshot = `<figure class="picture"><img src="${asset(product,product.preview)}" width="1280" height="800" alt="${h(product.previewAlt)}"><figcaption><a href="${href(dir+'guide/')}">${h(product.guideTitle)} →</a></figcaption></figure>`
  if (slugs[product.id]) {
    const context = {h,href,asset,icon,questions,storeActions}
    for (const lang of languages) {
      for (const kind of ['tool','lab','product']) {
        if (kind==='product' && lang==='en') continue
        const isProduct=kind==='product'
        const group=isProduct ? dir : kind==='lab' ? labPath(product) : basePath(product)
        const content=isProduct ? editionFor(product,lang) : kind==='lab' ? labContent(product.id,lang) : marketTool(product.id,lang)
        const route=localPath(group,lang)
        const app=isProduct ? { '@type':'SoftwareApplication',applicationCategory:'BrowserApplication',
          name:product.name,operatingSystem:'Chrome and Microsoft Edge on desktop',
          installUrl:Object.values(config.listings?.[product.id]??{}),image:url('assets/'+product.id+'/'+product.preview)}
          : {'@type':'WebApplication',name:content.title,applicationCategory:'UtilitiesApplication',operatingSystem:'Any',
             browserRequirements:'JavaScript',isAccessibleForFree:true}
        document(route,{
          title:(content.meta??content.title)+' | '+product.name,description:content.description,product,group,lang,
          script:isProduct ? undefined : content.key==='redact' ? redactor : toolScript,
          json:{'@context':'https://schema.org',...app,url:url(route),description:content.description,inLanguage:lang,
            offers:{'@type':'Offer',price:0,priceCurrency:'USD'}},
          body:marketPage(product,lang,kind,context)
        })
      }
    }
  }
  const freeTool = slugs[product.id] ? `<p>Free web tools · ${toolLink(product)} · ${labLink(product)}</p>` : ''
  const productLink = `<a class="back" href="${href(dir)}">${product.name}</a>`
  document(dir, { group:slugs[product.id] ? dir : undefined, title:product.meta,description:product.description,product,
    json:{'@context':'https://schema.org','@type':'SoftwareApplication',name:product.name,url:url(dir),
      operatingSystem:'Chrome and Microsoft Edge on desktop',applicationCategory:'BrowserApplication',
      description:product.description,installUrl:Object.values(config.listings?.[product.id] ?? {}),image:url('assets/'+product.id+'/'+product.preview),
      offers:{'@type':'Offer',price:0,priceCurrency:'USD'}},
    body:`${freeTool ? `<div class="wrap">${languageLinks(dir,'en',href)}</div>` : ''}<section class="product-hero ${product.theme}"><div class="wrap product-layout"><div class="product-copy">
      <div class="product-kicker">${icon(product)}${product.name}</div><h1>${h(product.title)}</h1><p>${h(product.description)}</p>
      <div class="product-actions">
        ${storeActions(product)}
        <p class="free-limit">${h(product.free)}</p>
        <ul class="product-resources" aria-label="${h(product.name)} resources">
          ${freeTool ? `<li>${toolLink(product)}</li><li>${labLink(product)}</li>` : ''}
          <li><a href="${href(dir+'guide/')}">Setup guide</a></li>
          <li><a href="${href(dir+'demo/')}">Sample page</a></li>
          ${hasReview ? `<li><a href="${href(dir+'review/')}">Review build</a></li>
          <li><a href="${href(dir+'#pricing')}">Pricing</a></li>` : ''}
        </ul>
      </div>
      </div>${screenshot}</div></section>
      <section class="wrap feature-section ${product.theme}"><h2>What you can do</h2><div class="cards blocks">${product.features.map(([title,copy]) =>
        `<article class="card"><h3>${h(title)}</h3><p>${h(copy)}</p></article>`).join('')}</div></section>
      <section class="wrap feature-section ${product.theme}"><h2>Where ${product.name} fits</h2>
      <div class="cards blocks">${product.useCases.map(([heading,copy])=>`<article class="card"><h3>${h(heading)}</h3><p>${h(copy)}</p></article>`).join('')}</div></section>
      ${hasReview ? renderPricing(product,{ href, button }) : ''}
      <section class="wrap feature-section ${product.theme}"><h2>Practical ${product.name} guides</h2>
      <div class="cards blocks article-grid">${product.guides.map(guide=>guideCard(product,guide)).join('')}</div></section>
      <section class="narrow feature-section ${product.theme}"><h2>Common questions</h2>${questions(product.questions)}
      <div class="actions home-notes">${button('Read the privacy policy',href(dir+'privacy/'))}${button('Get '+product.name+' support',href('support/')+'#'+product.id)}</div></section>`,
  })
  document(dir+'guide/', { title:product.guideTitle+' | '+product.name,description:product.guideSummary,product,
    body:`<div class="narrow doc-intro ${product.theme}">${productLink}<h1>${h(product.guideTitle)}</h1><p>${h(product.guideSummary)}</p>
      <div class="actions">${button(product.demoLabel,href(dir+'demo/'),true)}${button(product.example.title,'#example')}</div></div>
      <article class="narrow article ${product.theme}">
      <section class="callout"><h2>Try it with ${product.name}</h2><p>${h(product.free)}</p>${storeActions(product)}</section>
      <section><h2>Follow the example</h2>${sequence(product.steps)}</section>
      ${exampleDownload(product)}${freeTool}
      <section class="callout"><h3>${h(product.related[0])}</h3><p>${h(product.related[1])}</p></section>
      <section><h2>Troubleshooting</h2>${questions(product.questions)}</section>
      <section><h2>More ${product.name} workflows</h2><div class="cards blocks">${product.guides.map(g=>guideCard(product,g)).join('')}</div></section></article>`,
  })
  document(dir+'privacy/', { title:product.name+' Privacy Policy',description:'What '+product.name+' reads, how browser-local data is stored, and how to delete it or contact the developer.',product,
    body:`<div class="narrow doc-intro">${productLink}<h1>${product.name} privacy policy</h1><p>${hasReview ? 'Updated December 8, 2026' : 'Effective November 30, 2026 · First public extension release'}</p></div>
      <article class="narrow article">
      ${section('What this extension does',product.purpose)}
      ${section('Processing and storage on your device',product.local)}
      ${section('Browser permissions',product.access)}
      ${section('What leaves the browser','The extension keeps your working data on your device and sends no usage analytics to the developer. The Free release has no active checkout or license server. The Pro-enabled release contacts the license service for purchases and activation as described below.','Opening a support or privacy link in your browser is a separate visit to this website. If you contact support, the email service receives your address, message, and any attachments you decide to send.')}
      ${hasReview ? billingPrivacy(product) : ''}
      ${section('Retention, access and deletion',product.control,'Support messages are used to diagnose the issue or respond to your request. They may be kept while needed for support or to meet applicable obligations. You can request access, correction or deletion of information you shared with support.')}
      ${section('Limited Use','The use of information received from Google APIs will adhere to the Chrome Web Store User Data Policy, including the Limited Use requirements. Extension data is not sold or used for advertising or credit decisions.')}
      <section><h2>Contact</h2><p>Privacy and support requests go to <a class="contact-link" href="${h(contact(product))}">${h(config.support)}</a>. Include ${product.name} in your subject.</p><p>See the <a href="${href('privacy/')}">website privacy policy</a> for information about visits to this site.</p></section>
      </article>`,
  })
  if (hasReview) {
    const links = { href, button, section, contact: contact(product), support: config.support, escape:h,
      publishedListing:config.listings?.[product.id] }
    for (const [slug, page] of Object.entries(billingPages(product,links))) document(dir+slug+'/', { ...page, product })
  }
  for (const guide of product.guides) {
    const route = guidePath(product,guide)
    const next = product.guides.filter(item=>item !== guide)
    document(route,{
      title:guide.title+' | '+product.name,
      description:guide.summary,
      product,
      json:{'@context':'https://schema.org','@type':'Article',headline:guide.title,description:guide.summary,
        mainEntityOfPage:url(route),datePublished:guide.published ?? config.updated, image:url('assets/'+product.id+'/'+product.shot),
        author:{'@type':'Organization',name,url:url()}},
      body:`<div class="narrow doc-intro ${product.theme}">${productLink} · <a href="${href('guides/#'+product.id)}">Guides</a>
      <h1>${h(guide.title)}</h1><p>${h(guide.summary)}</p></div><article class="narrow article ${product.theme}">
      <div><p>${h(guide.intro)}</p><p><a href="${href(dir+'demo/')}">${h(product.demoLabel)}</a> · <a href="${href(dir+'guide/#example')}">${h(product.example.title)}</a></p>${freeTool}</div>
      <figure class="picture guide-shot"><img loading="lazy" src="${asset(product,product.shot)}" width="1280" height="800" alt="${h(product.alt)}"><figcaption>${h(product.alt)}</figcaption></figure>${guide.sections.map(([heading,copy])=>section(heading,copy)).join('')}
      ${product.id==='tablattice' ? '<section><h2>Check the saved CSV on Mac</h2><p>When a separator splits one note into two fields, <a href="/mac/commaloom/">inspect the CSV record in CommaLoom</a> before importing it into a spreadsheet.</p></section>' : ''}
      <section class="callout"><h2>Try this workflow</h2><div class="actions">${button('Open the sample page',href(dir+'demo/'),true)}
      ${button('Explore '+product.name,href(dir))}${button('Setup guide',href(dir+'guide/'))}</div>${storeActions(product)}</section>
      ${next.length ? `<section><h2>Related guides</h2><div class="cards blocks">${next.map(g=>guideCard(product,g)).join('')}</div></section>` : ''}</article>`,
    })
  }
}

document('support/', { title:'Browser Tools Studio Support | Chrome and Edge Extensions',
  description:'Troubleshoot Tablattice, GuideRivet and FieldStencil. Get setup instructions, demo pages, local data help, and the shared support contact.',
  body:`<div class="narrow doc-intro"><h1>Get support</h1><p>Find help for a browser extension or contact the independent developer.</p>
    ${button('Email support',contact(),true)} <a class="contact-link" href="${h(contact())}">${h(config.support)}</a></div>
    <article class="narrow article"><section class="callout"><h2>Before contacting support</h2>
    <p>Include the product name, browser and extension versions, what you expected, and exact steps that reproduce the issue. Try the corresponding sample page so you can describe what happens with public data. Remove passwords, license keys, customer records and private screenshots from your message.</p></section>
    ${products.map(product => `<section class="${product.theme}" id="${product.id}"><h2>${product.name}</h2>
      <a href="https://fushuilabs.com/en/extensions/${product.id}/support/">Current ${product.name} support →</a>
      ${questions(product.questions)}<div class="actions home-notes">${button('Setup guide',href(product.id+'/guide/'))}
      ${button('Sample page',href(product.id+'/demo/'))}${button('Email about '+product.name,contact(product))}</div></section>`).join('')}
    <section><h2>Pro plans and billing</h2><p>In the Pro-enabled release, use License &amp; Plans to choose a plan. After payment, return to the same browser profile and select Activate purchase. If you need help restoring a purchase, include the product name, checkout email and Waffo order number.</p>
    <p>Use the <a href="https://pancake.waffo.ai/consumer/portal/login">Waffo customer portal</a> to view invoices and manage subscriptions. Sign in with the email used at checkout.</p></section>
    <section><h2>Installation and updates</h2><p>Use the official listing for your browser after the store makes it public. Pin the extension, open a regular webpage, and click its toolbar icon. Browser settings pages, stores and centrally managed browser policies can limit extension access.</p></section>
    </article>`,
})

document('privacy/', { title:'Website Privacy | Browser Tools Studio',
  description:'How Browser Tools Studio handles website visits and shared support email. Includes links to the privacy policy for each extension.',
  body:`<div class="narrow doc-intro"><h1>Website privacy</h1><p>Effective November 30, 2026.</p></div><article class="narrow article">
  ${section('Hosting and website visits','This static documentation site is hosted by GitHub Pages. GitHub can process technical request information, such as an IP address, to deliver and protect its service. This site has no account sign-in, advertising pixels, analytics scripts or support form.')}
  <section><h2>Support by email</h2><p>If you email us, we receive the information you choose to send. We use it for support or to handle your request. Do not include passwords, payment details, private screenshots or license keys. Contact <a class="contact-link" href="${h(contact())}">${h(config.support)}</a> to ask about access, corrections or deletion.</p></section>
  <section><h2>Individual extension privacy policies</h2><ul>${products.map(product => `<li><a href="${href(product.id+'/privacy/')}">${product.name} privacy policy</a></li>`).join('')}</ul>
  <p>GitHub separately describes how it processes information in its <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">privacy statement</a>.</p></section></article>`,
})
document('404.html', { title:'Page not found | Browser Tools Studio',description:'Find available extension documentation and support.',robot:'noindex, follow',
  body:`<div class="narrow not-found stack"><h1>Page not found</h1><p>Find the product guides or contact support from the homepage.</p><div>${button('Go to the homepage',href(),true)}</div></div>`,
})
put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  paths.map(entry => '  <url><loc>'+h(entry)+'</loc></url>\n').join('')+'</urlset>\n')
put('catalog.json', JSON.stringify(products.map(({id,name,title,description,guides})=>({
  id,name,title,description,guide:guides.at(-1).slug,topic:guides.at(-1).title,
  ...(slugs[id] ? {tool:{slug:slugs[id],title:toolContent(id,false).title,zh:toolContent(id,true).title,
    practice:{slug:labPath({id}).split('/')[1],title:labContent(id,'en').title},
    translations:languages.slice(1).map(lang=>[lang,marketTool(id,lang).title,labContent(id,lang).title,editionFor({id},lang).title])}} : {})
})),null,2)+'\n')
console.log(`Built ${paths.length} indexable pages, ${products.length} sample pages, and a 404 page for ${base.href}`)
