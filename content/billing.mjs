const waffoBuyerTerms = 'https://www.waffo.ai/buyer-terms'
const waffoPrivacy = 'https://www.waffo.ai/privacy'
const waffoPortal = 'https://pancake.waffo.ai/consumer/portal/login'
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
    <p class="home-notes">Subscription plans renew until cancelled. Waffo Pancake will show the final price and applicable taxes before payment.</p>
    <div id="${id === 'pricing' ? 'activate-pro' : product.id + '-activate'}" class="home-notes">
    <h3>Activate a Pro purchase</h3>
    <p>Once checkout opens, choose a plan in License &amp; Plans. After paying with Waffo Pancake, return to License &amp; Plans in the browser profile that opened checkout and select Activate purchase. Copy your license key and keep it somewhere private if you need to activate another browser.</p></div>
    <div class="actions home-notes">${button('Try '+product.name,href(product.id+'/review/'),true)}
    ${button('Terms of service',href(product.id+'/terms/'))}${button('Refunds and cancellations',href(product.id+'/refunds/'))}
    ${button('Privacy policy',href(product.id+'/privacy/'))}</div></section>`
}

export function billingPrivacy(product) {
  const plan = billing[product.id]
  if (!plan) return ''
  return `<section><h2>Planned Pro checkout and licensing</h2>
    <p>When paid plans become available, a purchase click will open hosted Waffo Pancake checkout. The license service sends Waffo the selected product and plan and a random order reference. Waffo collects checkout and billing details on its payment page. See the <a href="${waffoPrivacy}">Waffo privacy policy</a>.</p>
    <p>The license service receives signed payment updates from Waffo and stores the order reference, plan, payment status, any billing-period end or refund record, and a hash of the license key. It uses a randomly generated browser installation ID to track active devices and the request IP address for rate limiting. The extension encrypts the license key and activation credentials in the browser and periodically checks the license. You can deactivate the browser in License &amp; Plans. The checkout and license requests exclude ${plan.protectedData}.</p></section>`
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
      body: intro(name+' terms of service', 'Updated December 7, 2026') + wide + `
      ${section('Software and access',product.name+' is a desktop browser extension published by an independent developer under Browser Tools Studio. The Free version works without an account. When Pro opens, activate your purchase from License & Plans after checkout. Each key supports up to three active browser installations. You can deactivate an installation to free a slot. Use the extension for your own work or for tasks authorized by your organization.')}
      ${section('Using the extension','Use this software only on webpages and data you are authorized to access and process. Review the output before sharing it or submitting a form. Keep copies of any export you need to retain. Browser support and the structure of the page can affect results.')}
      <section><h2>Pro plans and billing</h2><p>${recurring} Waffo Pancake will act as merchant of record and present the price, applicable taxes and <a href="${waffoBuyerTerms}">buyer terms</a> at checkout. The developer provides the product and product support.</p></section>
      <section><h2>Support and consumer rights</h2><p>Send product questions and license delivery issues to ${email}. See the refund and cancellation policy for billing requests. These terms preserve rights and remedies under mandatory consumer protection law.</p></section>
      ${links}</article>`,
    },
    refunds: {
      title: product.name + ' Refund and Cancellation Policy',
      description: 'How to cancel a future '+product.name+' Pro subscription, request a refund and contact support.',
      body: intro('Refunds and cancellations', 'Updated December 7, 2026') + wide + `
      ${section('Availability','Pro checkout is currently closed. This policy applies when paid orders open through Waffo Pancake.')}
      <section><h2>Cancel a subscription</h2><p>Open the <a href="${waffoPortal}">Waffo customer portal</a> and sign in with the email used at checkout. Select the subscription you want to cancel before its next renewal. If you need help, email ${email} with the order number and checkout email. Cancellation stops future renewals. Access generally continues through the current paid period.${plan.interval === 'once' ? ' The one-time plan has no renewal to cancel.' : ''}</p></section>
      <section><h2>Request a refund</h2><p>Email ${email} with the product name, order number, purchase date and reason for your request. For a duplicate charge, billing error or missing license, include enough detail to locate the order. Keep card numbers, passwords and license keys out of your message.</p><p>Waffo Pancake processes refunds as merchant of record. Requests are assessed under the buyer terms shown at checkout and applicable consumer law. Approved refunds are returned to the original payment method through Waffo. Cancelling a renewal is a separate action from requesting a refund.</p></section>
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

export function studioPolicyPages(products, { href, section, contact, support, escape }) {
  const email = `<a href="${escape(contact)}">${escape(support)}</a>`
  const portal = `<a href="${waffoPortal}">Waffo customer portal</a>`
  const intro = title => `<div class="narrow doc-intro"><h1>${title}</h1><p>Updated December 7, 2026</p></div>`
  const links = route => products.map(product =>
    `<li><a href="${href(product.id + '/' + route + '/')}">${escape(product.name)}</a></li>`).join('')
  const refundPolicy = `
    ${section('How we review refund requests',
      'Contact us if a charge is duplicated or incorrect, your license cannot be activated, or the Pro features materially differ from the product description. We review the order and the issue with Waffo Pancake. Waffo processes approved refunds to the original payment method.',
      'For other refund requests, the buyer terms presented at checkout and the consumer protection rules that apply to the transaction determine eligibility. This policy preserves any statutory cancellation, withdrawal or refund rights.')}
    <section><h2>How to request a refund</h2><p>Email ${email} with the product name, Waffo order number, checkout email and a brief description of the issue. Keep card numbers, passwords and license codes private. You can find your order in the ${portal}.</p></section>`
  const cancelPolicy = `
    <section><h2>Cancel before renewal</h2><p>Use Manage billing in License &amp; Plans or sign in to the ${portal} with the email used at checkout. Choose your subscription and cancel before the next renewal. You can use Pro through the end of the period you paid for. If you cannot access the portal, contact ${email}.</p><p>Cancelling stops future renewals. Refund requests are handled separately. The GuideRivet and FieldStencil one-time plans have no recurring charge.</p></section>`
  return {
    terms: {
      title: 'Terms of Service | Browser Tools Studio',
      description: 'Software license, acceptable use, subscription billing, refunds and support for Browser Tools Studio extensions.',
      body: intro('Terms of service') + `<article class="narrow article">
      <section><h2>Who provides the software</h2><p>Browser Tools Studio is the publishing name of an independent software developer. These terms apply to Tablattice, GuideRivet and FieldStencil for desktop Chrome and Edge. Read the <a href="${href('privacy/')}">privacy policy</a> for this site and each extension.</p></section>
      ${section('License and acceptable use',
        'The extensions are licensed for your personal work and authorized work for your organization. Pro covers one buyer and up to three active browser installations. You can remove an installation in License & Plans. Keep your key private and ask us before reselling or sublicensing access.',
        'Use Tablattice only with data you are allowed to export. Record steps with GuideRivet only where you have permission to capture and share them. Use FieldStencil on forms you may test or fill. Review data, screenshots and field values before sharing or submitting them. Respect privacy and intellectual property rights. Do not use the extensions for fraud, unauthorized access or to bypass security controls.')}
      <section><h2>Price, renewal and delivery</h2><p>Free features are available without an account. When paid access opens, Tablattice Pro costs USD 4.99 monthly or USD 29 yearly. GuideRivet Pro costs USD 7.99 monthly or USD 49 one time. FieldStencil Pro costs USD 4.99 monthly or USD 29 one time. The checkout shows the total, any applicable taxes, and the renewal terms before payment.</p>
      <p>Waffo Pancake handles checkout as merchant of record under its <a href="${waffoBuyerTerms}">buyer terms</a>. Monthly and yearly subscriptions renew at the stated interval until cancelled. The one-time plans cover Pro access to the purchased extension in a supported browser. After confirmation, activate Pro from License &amp; Plans in the browser where you opened checkout. Save the key privately to use it in another browser.</p></section>
      ${cancelPolicy}${refundPolicy}
      ${section('Availability and responsibility',
        'The extensions depend on browser permissions and the structure of the webpage. Browser or website changes can affect capture, recording and autofill. Check the results on the page and keep backup copies of work that matters.',
        'To the extent permitted by law, the software is provided as available. Mandatory consumer protections and remedies apply regardless of these terms.')}
      <section><h2>Suspension and termination</h2><p>We may suspend a Pro license for confirmed fraud, unauthorized key sharing, a material violation of these terms, or as required by law. Contact ${email} if you believe access was removed in error. To stop using an extension, deactivate the installation and uninstall it. Cancel any recurring subscription separately through the portal.</p></section>
      <section><h2>Product terms and contact</h2><ul>${links('terms')}</ul><p>For questions about these terms, billing or access, contact ${email}.</p></section>
      </article>`,
    },
    refunds: {
      title: 'Refunds and Cancellations | Browser Tools Studio',
      description: 'Cancel a subscription, locate your Waffo order, or ask Browser Tools Studio to review a refund or billing issue.',
      body: intro('Refunds and cancellations') + `<article class="narrow article">
      <p>Checkout is currently closed. This policy applies when paid orders open through Waffo Pancake.</p>
      ${cancelPolicy}${refundPolicy}
      <section><h2>Product policies</h2><ul>${links('refunds')}</ul><p>See the <a href="${href('terms/')}">terms of service</a> for license and renewal details.</p></section></article>`,
    },
  }
}
