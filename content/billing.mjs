const buyerTerms = 'https://dodopayments.com/legal/buyer-terms'
const dodoPrivacy = 'https://dodopayments.com/legal/privacy-policy'
export const reviewVersion = '1.1.0'

export const billing = {
  tablattice: {
    monthly: '4.99', primary: '29', interval: 'year',
    free: 'Capture tables and repeating lists, clean rows, and copy data or export CSV. Up to 150 rows per export.',
    pro: 'Unlimited export rows, native Excel workbooks, multiple sheets, and user-selected multi-page capture.',
    protectedData: 'captured tables, source page URLs or spreadsheet data',
    exercise: 'Pin Tablattice and click its toolbar icon on the sample catalog. Open Workbench, search for a product, select rows and export CSV.',
  },
  guiderivet: {
    monthly: '7.99', primary: '49', interval: 'once',
    free: 'Record up to ten steps per guide. Edit steps and export Markdown, HTML or a watermarked PDF.',
    pro: 'Longer guides, Word export, automatic redaction and custom branding.',
    protectedData: 'recorded clicks, draft notes, guide content or screenshots',
    exercise: 'Open the sample invoice workflow and start recording from GuideRivet. Click two sample actions, choose Finish & Edit, then export HTML or Markdown.',
  },
  fieldstencil: {
    monthly: '4.99', primary: '29', interval: 'once',
    free: 'Fill supported fields with sample data or a selected profile. Up to two profiles and twenty rules total.',
    pro: 'Unlimited profiles and rules, form recording, custom generators and optional site auto-fill.',
    protectedData: 'form contents, profile rules or saved form values',
    exercise: 'Open the sample billing form. Click FieldStencil, use the default sample profile and choose Smart Fill All Fields. Inspect the populated values before submitting anything.',
  },
}

export const reviewArchive = product => product.id + '-review-' + reviewVersion + '.zip'

export function billingLinks(product, { href, button }) {
  const dir = product.id + '/'
  return `<div class="actions">${button('Pricing',href(dir+'#pricing'))}
  ${button('Terms of service',href(dir+'terms/'))}${button('Refunds and cancellations',href(dir+'refunds/'))}
  ${button('Privacy policy',href(dir+'privacy/'))}</div>`
}

export function renderPricing(product, { href, button, id = 'pricing' }) {
  const plan = billing[product.id]
  if (!plan) return ''
  const annual = plan.interval === 'year'
  const plans = [
    ['Free', '0', 'USD', plan.free],
    ['Pro monthly', plan.monthly, 'USD / month', plan.pro],
    [annual ? 'Pro annual' : 'Pro one-time', plan.primary, annual ? 'USD / year' : 'USD, one-time',
      annual ? 'The same Pro features on an annual subscription.' : 'The same Pro features with a single payment. No recurring charge.'],
  ]
  return `<section id="${id}" class="wrap feature-section plan-section ${product.theme}"><h2>${product.name} pricing</h2>
    <p class="section-lead">Free features require no account. These are the planned Pro prices. Checkout will open after the payment review.</p>
    <div class="cards blocks pricing-grid">${plans.map(([name,price,unit,copy]) => `<article class="card stack"><h3>${name}</h3>
    <p class="plan-price"><strong>$${price}</strong> <span>${unit}</span></p><p>${copy}</p></article>`).join('')}</div>
    <p class="home-notes">Subscription plans renew until cancelled. Dodo Payments will show the final price and applicable taxes before payment.</p>
    <div class="actions home-notes">${button('Try '+product.name,href(product.id+'/review/'),true)}
    ${button('Terms of service',href(product.id+'/terms/'))}${button('Refunds and cancellations',href(product.id+'/refunds/'))}
    ${button('Privacy policy',href(product.id+'/privacy/'))}</div></section>`
}

export function billingPrivacy(product) {
  const plan = billing[product.id]
  if (!plan) return ''
  return `<section><h2>Planned Pro checkout and licensing</h2>
    <p>When paid plans become available, a purchase click will create a hosted Dodo Payments checkout. The request will contain the extension, selected plan and browser. Dodo will collect checkout and billing details on its own payment page. See the <a href="${dodoPrivacy}">Dodo Payments privacy policy</a>.</p>
    <p>When you enter a Pro key, the license service and Dodo will process it with a randomly generated activation name and corresponding activation instance. The extension will encrypt the license key, activation instance and signed receipt in your browser, periodically check the activation and clear the saved credentials when you remove the device. The service will use the request IP address for rate limiting. The checkout and licensing requests will not contain ${plan.protectedData}.</p></section>`
}

const sampleTrial = `<section class="card trial-card"><h2>Try a sample export</h2><p>This web preview demonstrates table cleanup and CSV export on a fixed sample. Load the extension below to review access on a real webpage.</p>
<div class="table-scroll" tabindex="0" aria-label="Scrollable sample table"><table id="trial-table">
<thead><tr><th scope="col">Item</th><th scope="col">SKU</th><th scope="col">Status</th><th scope="col">Price</th></tr></thead>
<tbody><tr><td>Desk Lamp</td><td>NL-0147</td><td>In stock</td><td>$39.00</td></tr>
<tr><td>Keyboard</td><td>NL-0183</td><td>Low stock</td><td>$79.00</td></tr>
<tr><td>Keyboard</td><td>NL-0183</td><td>Low stock</td><td>$79.00</td></tr>
<tr><td>Monitor Arm</td><td>NL-0199</td><td>In stock</td><td>$108.00</td></tr></tbody></table></div>
<div class="actions"><button type="button" class="button" id="trial-clean">Remove duplicate rows</button>
<button type="button" class="button primary" id="trial-export">Download sample CSV</button></div>
<p class="home-notes" id="trial-status" aria-live="polite">4 sample rows.</p></section>`

export function billingPages(product, { href, button, section, contact, support, escape, publishedListing }) {
  const plan = billing[product.id]
  if (!plan) return {}
  const dir = product.id + '/'
  const name = escape(product.name)
  const links = billingLinks(product, { href, button })
  const email = `<a href="${escape(contact)}">${escape(support)}</a>`
  const intro = (heading, line) => `<div class="narrow doc-intro ${product.theme}"><a class="back" href="${href(dir)}">${name}</a><h1>${heading}</h1><p>${line}</p></div>`
  const wide = `<article class="narrow article ${product.theme}">`
  const publicStore = [['Install from Chrome Web Store',publishedListing?.chrome],['Install from Edge Add-ons',publishedListing?.edge]]
    .filter(([,link]) => link).map(([label,link],index) => button(label,link,index === 0)).join('')
  const recurring = plan.interval === 'year' ? 'Monthly and annual plans renew at their stated interval until cancelled once paid plans open.' :
    'The monthly plan renews until cancelled. The one-time plan is a single purchase of Pro access.'
  return {
    terms: {
      title: product.name + ' Terms of Service',
      description: 'Terms for using the '+product.name+' browser extension, including Free access, Pro licenses, purchase terms and support.',
      body: intro(name+' terms of service', 'Updated December 2, 2026') + wide + `
      ${section('Software and access',product.name+' is a desktop browser extension published by an independent developer under Browser Tools Studio. The Free version works without an account. When Pro opens, enter the license key delivered after payment to activate it. Use the extension for your own work or for tasks authorized by your organization.')}
      ${section('Using the extension','Use this software only on webpages and data you are authorized to access and process. Review the output before sharing it or submitting a form. Keep copies of any export you need to retain. Browser support and the structure of the page can affect results.')}
      <section><h2>Pro plans and billing</h2><p>${recurring} Dodo Payments will act as merchant of record and present the price, applicable taxes and its <a href="${buyerTerms}">Buyer Terms</a> at checkout. The developer provides the product and product support.</p></section>
      <section><h2>Support and consumer rights</h2><p>Send product questions and license delivery issues to ${email}. See the refund and cancellation policy for billing requests. These terms preserve rights and remedies under mandatory consumer protection law.</p></section>
      ${links}</article>`,
    },
    refunds: {
      title: product.name + ' Refund and Cancellation Policy',
      description: 'How to cancel a future '+product.name+' Pro subscription, request a refund and contact support.',
      body: intro('Refunds and cancellations', 'Updated December 2, 2026') + wide + `
      ${section('Availability','Pro checkout is currently closed. This policy applies when paid orders open through Dodo Payments.')}
      <section><h2>Cancel a subscription</h2><p>Use the customer portal link in your Dodo Payments receipt when available. You can also email ${email} with the order number and checkout email. For email requests, contact us at least 48 hours before renewal in line with the <a href="${buyerTerms}">Dodo Payments Buyer Terms</a>. Cancellation stops future renewals. Access generally continues through the current paid period.${plan.interval === 'once' ? ' The one-time plan has no renewal to cancel.' : ''}</p></section>
      <section><h2>Request a refund</h2><p>Email ${email} with the product name, order number, purchase date and reason for your request. For a duplicate charge, billing error or missing license, include enough detail to locate the order. Keep card numbers, passwords and license keys out of your message.</p><p>Dodo Payments processes refunds as merchant of record. Requests are assessed under its Buyer Terms and applicable consumer law. Approved refunds are returned through Dodo Payments to the original payment method. Cancelling a renewal is a separate action from requesting a refund.</p></section>
      ${links}</article>`,
    },
    review: {
      title: 'Try '+product.name+' | No-Account Review Access',
      description: 'Test the free functions of '+product.name+' with fictional data and no account or payment.',
      robot: 'noindex, follow',
      script: product.id === 'tablattice' ? 'assets/tablattice/review.js' : undefined,
      body: intro('Try '+name, 'Test the free workflow with fictional data. It requires no account, password or payment.') + wide + `
      ${product.id === 'tablattice' ? sampleTrial : ''}
      <section><h2>Try the browser extension</h2>
      <p>The download is the compiled Free review build. Use a separate browser profile if you already have ${name} installed.</p>
      <div class="actions home-notes">${publicStore}<a class="button" href="${href('assets/'+dir+reviewArchive(product))}" download>Download ${name} Free for review</a>
      ${button('Open the sample page',href(dir+'demo/'))}</div>
      <ol class="steps"><li>Use the store link if available, or extract the ZIP into a new folder.</li>
      <li>To use the ZIP, open <code>chrome://extensions</code> in desktop Chrome, enable Developer mode, then choose <strong>Load unpacked</strong> and select the extracted folder with <code>manifest.json</code>.</li>
      <li>${escape(plan.exercise)}</li></ol></section>
      <section><h2>What to expect from Pro</h2><p>${escape(plan.pro)} The purchase option and Pro licensing will open after the payment review.</p><p>For a guided walkthrough, contact ${email}.</p></section>
      ${links}</article>`,
    },
  }
}
