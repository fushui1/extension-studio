import {locales,languages,labels,messages,localPath} from './languages.mjs'
import {webPanel,slugs} from './tools.mjs'
import {marketTool} from './markets.mjs'
import {editionFor} from './editions.mjs'
import {practice,practiceCopy} from './practice.mjs'
import {canvasBody,redact} from './redact.mjs'

export const labPath = p=>p.id+'/'+practice[p.id][1]+'/'
export const basePath = p=>p.id+'/'+slugs[p.id]+'/'

export function labContent(id,lang) {
  if (id!=='guiderivet') return practiceCopy(id,lang)
  const r=redact[lang]
  return {key:'redact',title:r.title,meta:r.title,description:r.description,instructions:[r.first,r.second,r.third]}
}

export function languageLinks(base,lang,href) {
  return `<nav class="editions" aria-label="${labels[lang].language}">${languages.map(code=>code===lang?
    `<span aria-current="page">${locales[code]}</span>`:
    `<a href="${href(localPath(base,code))}" hreflang="${code}" lang="${code}">${locales[code]}</a>`).join('')}</nav>`
}

export function marketPage(product,lang,kind,context) {
  const {h,href,asset,storeActions,questions,icon} = context
  const l=labels[lang], m=messages[lang]
  const dir=product.id+'/'
  const info=editionFor(product,lang)
  const tool=marketTool(product.id,lang)
  const lab=labContent(product.id,lang)
  const path=base=>href(localPath(base,lang))
  const related=(base,name)=>`<a href="${path(base)}">${h(name)} →</a>`
  const guide=`<a href="${href(dir+'guide/')}" hreflang="en">${h(lang==='en'?product.guideTitle:l.guide)} →</a>`
  const stores=storeActions(product,false,lang)
  const steps=items=>`<section><h2>${l.steps}</h2><ol class="step-list">${items.map(t=>`<li>${h(t)}</li>`).join('')}</ol></section>`
  if (kind==='product') {
    return `<div class="edition ${product.theme}"><div class="wrap">${languageLinks(dir,lang,href)}</div>
    <section class="product-hero"><div class="wrap product-layout"><div class="product-copy">
      <div class="product-kicker">${icon(product)}${product.name}</div><h1>${h(info.title)}</h1><p>${h(info.description)}</p>
      <div class="product-actions">${stores}<p class="free-limit">${h(info.limit)}</p>
      <div class="actions"><a class="button" href="${href(dir+'demo/')}">${l.demo}</a>${guide}</div></div></div>
      <figure class="picture"><img width="1280" height="800" src="${asset(product,product.preview)}" alt="${h(product.name+' · '+l.screen+' · '+info.title)}">
      <figcaption>${l.screen}</figcaption></figure></div></section>
      <div class="narrow article"><section class="callout"><h2>${l.more}</h2>
      <p>${related(basePath(product),tool.title)}</p><p>${related(labPath(product),lab.title)}</p></section>
      ${steps(info.steps)}
      <section><h2>${l.privacy}</h2><p>${h(info.privacy)}</p>
      <div class="actions home-notes"><a class="button" href="${href(dir+'privacy/')}">${l.privacy} (EN)</a>
      <a class="button" href="${href('support/#'+product.id)}">${l.help} (EN)</a>
      <a class="button" href="${href(dir+'#pricing')}">${l.pricing} (EN)</a></div></section>
      </div></div>`
  }
  const isLab=kind==='lab'
  const page=isLab ? lab : tool
  const key=page.key ?? product.id
  const workspace=key==='redact' ? canvasBody(lang,l,m,h) : webPanel(key,page,l,m,h)
  const supplement=isLab?steps(page.instructions):
    `<section><h2>${h(page.example)}</h2><p>${h(page.check)}</p></section><section><h2>${l.faq}</h2>${questions(page.questions)}</section>`
  return `<div class="wrap workshop ${product.theme}"><div class="tool-intro">
    <div class="tool-crumb"><a href="${path(dir)}">${icon(product)}${product.name}</a>
    ${languageLinks(isLab?labPath(product):basePath(product),lang,href)}</div>
    <h1>${h(page.title)}</h1><p>${h(page.description)}</p></div>
    ${workspace}
    <section class="tool-cta">${icon(product)}<div><h2>${h(tool.pitch ?? info.title)}</h2>
    <p>${h(tool.benefit ?? info.description+' '+info.limit)}</p>${related(dir,product.name)}</div>${stores}</section>
    <div class="narrow article">${supplement}
      <section class="callout"><h2>${l.related}</h2>
      <p>${isLab?related(basePath(product),tool.title):related(labPath(product),lab.title)}</p><p>${guide}</p></section>
    </div></div>`
}
