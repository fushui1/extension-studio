export const reviewDownload = 'tablattice-review-1.0.2.zip'
const title = 'Tablattice'
const buyerTerms = 'https://dodopayments.com/legal/buyer-terms'
const dodoPrivacy = 'https://dodopayments.com/legal/privacy-policy'

const plans = [
  { name: 'Free', price: '$0', unit: 'USD', description: 'Capture tables and repeating lists, clean rows, and copy data or export CSV. Up to 150 rows per export.' },
  { name: 'Pro monthly', price: '$5.99', unit: 'USD / month', description: 'Unlimited export rows, native Excel workbooks, multiple sheets and user-selected multi-page capture.' },
  { name: 'Pro annual', price: '$39', unit: 'USD / year', description: 'The same Pro features on an annual subscription.' },
]

export const tablatticeReview = {
  pricing({ href, button }) {
    return `<section id="pricing" class="wrap feature-section mint"><h2>Tablattice pricing</h2>
      <p class="section-lead">Free features require no account. These are the planned Pro prices. Paid purchases will open after the payment review.</p>
      <div class="cards blocks pricing-grid">${plans.map(plan => `<article class="card stack"><h3>${plan.name}</h3>
      <p class="plan-price"><strong>${plan.price}</strong> <span>${plan.unit}</span></p><p>${plan.description}</p></article>`).join('')}</div>
      <p class="home-notes">Pro subscriptions renew until cancelled. When checkout opens, Dodo Payments will show the final price and applicable taxes before payment.</p>
      <div class="actions home-notes">${button('Try without an account',href('tablattice/review/'),true)}
      ${button('Terms of service',href('tablattice/terms/'))}${button('Refunds and cancellations',href('tablattice/refunds/'))}
      ${button('Privacy policy',href('tablattice/privacy/'))}</div></section>`
  },
  privacy() {
    return `<section><h2>Planned Pro checkout and licensing</h2>
    <p>When paid plans become available, a purchase click will create a hosted Dodo Payments checkout. The request will contain the extension, selected plan and browser. Dodo will collect checkout and billing details on its own payment page. See the <a href="${dodoPrivacy}">Dodo Payments privacy policy</a>.</p>
    <p>When you enter a Pro key, the license service and Dodo will process it with a randomly generated activation name and corresponding activation instance. The extension will encrypt the license key, activation instance and signed receipt in your browser, periodically check that activation and clear the saved credentials when you remove the device. The service will use the request IP address for rate limiting. These requests will contain no captured tables, source page URLs or spreadsheet data.</p></section>`
  },
  pages({ href, button, section, contact, support }) {
    const links = `<div class="actions">${button('Pricing',href('tablattice/#pricing'))}
      ${button('Terms of service',href('tablattice/terms/'))}${button('Refunds and cancellations',href('tablattice/refunds/'))}
      ${button('Privacy policy',href('tablattice/privacy/'))}</div>`
    const email = `<a href="${contact}">${support}</a>`
    const intro = (heading, line) => `<div class="narrow doc-intro mint"><a class="back" href="${href('tablattice/')}">${title}</a><h1>${heading}</h1><p>${line}</p></div>`
    return {
      terms: {
        title: 'Tablattice Terms of Service',
        description: 'Terms for using the Tablattice browser extension, including Free access, Pro licenses, subscriptions and contact details.',
        body: intro('Tablattice terms of service', 'Updated December 2, 2026') + `<article class="narrow article mint">
        ${section('Software and access','Tablattice is a desktop browser extension published by an independent developer under Browser Tools Studio. The Free version works without an account. When Pro becomes available, it will be activated by entering the license key delivered after payment. Use the extension for your own work or your organization’s authorized work within any limits shown for your plan.')}
        ${section('Using the extension','Use Tablattice on pages and data you are authorized to access and export. You are responsible for checking the results and following any rules that apply to the original data. Keep a copy of any exported files you want to retain. The extension depends on browser compatibility and the structure of the webpage you select.')}
        <section><h2>Pro subscriptions and billing</h2><p>Once available, monthly and annual plans will renew at their stated interval until cancelled. Dodo Payments will act as the merchant of record for those purchases and present the price, applicable taxes and its <a href="${buyerTerms}">Buyer Terms</a> at checkout. Product access and troubleshooting are provided by the developer.</p></section>
        <section><h2>Support and consumer rights</h2><p>Send product questions and license delivery issues to ${email}. See the refund and cancellation policy for billing requests. These terms preserve the rights and remedies that apply under mandatory consumer protection law.</p></section>
        ${links}</article>`,
      },
      refunds: {
        title: 'Tablattice Refund and Cancellation Policy',
        description: 'How to cancel a future Tablattice Pro subscription, request a refund and contact support.',
        body: intro('Refunds and cancellations', 'Updated December 2, 2026') + `<article class="narrow article mint">
        ${section('Availability','Pro purchases are currently closed. This policy applies when paid orders become available through Dodo Payments.')}
        <section><h2>Cancel a subscription</h2><p>Use the customer portal link in your Dodo Payments receipt when available, or email ${email} with your order number and checkout email. If requesting cancellation by email, contact us at least 48 hours before renewal in line with the <a href="${buyerTerms}">Dodo Payments Buyer Terms</a>. A cancellation stops future renewals. Access generally continues through the current paid period.</p></section>
        <section><h2>Request a refund</h2><p>Email ${email} with the product name, order number, purchase date and the reason for your request. For a duplicate charge, billing error or missing license, include enough detail to locate the order. Keep card numbers, passwords and license keys out of your message.</p><p>Dodo Payments processes refunds as merchant of record. Requests are assessed under its Buyer Terms and applicable consumer law. Approved refunds are returned through Dodo Payments to the original payment method. Cancelling a renewal is a separate action from requesting a refund.</p></section>
        ${links}</article>`,
      },
      review: {
        title: 'Try Tablattice | No-Account Review and Sample CSV Export',
        description: 'Try a sample CSV export in your browser or load the same free Tablattice build submitted to the two extension stores.',
        robot: 'noindex, follow',
        script: 'assets/tablattice/review.js',
        body: intro('Try Tablattice', 'Test the free workflow with fictional data. It requires no account, password or payment.') + `
        <article class="narrow article mint">
        <section class="card trial-card"><h2>Try a sample export</h2><p>This web preview demonstrates table cleanup and CSV export on a fixed sample. Load the extension below to review access on a real webpage.</p>
        <div class="table-scroll" tabindex="0" aria-label="Scrollable sample table"><table id="trial-table">
        <thead><tr><th scope="col">Item</th><th scope="col">SKU</th><th scope="col">Status</th><th scope="col">Price</th></tr></thead>
        <tbody><tr><td>Desk Lamp</td><td>NL-0147</td><td>In stock</td><td>$39.00</td></tr>
        <tr><td>Keyboard</td><td>NL-0183</td><td>Low stock</td><td>$79.00</td></tr>
        <tr><td>Keyboard</td><td>NL-0183</td><td>Low stock</td><td>$79.00</td></tr>
        <tr><td>Monitor Arm</td><td>NL-0199</td><td>In stock</td><td>$108.00</td></tr></tbody></table></div>
        <div class="actions"><button type="button" class="button" id="trial-clean">Remove duplicate rows</button>
          <button type="button" class="button primary" id="trial-export">Download sample CSV</button></div>
        <p class="home-notes" id="trial-status" aria-live="polite">4 sample rows.</p></section>
        <section><h2>Try the actual browser extension</h2>
        <p>The download is the compiled Free v1.0.2 Chrome build. Use a separate browser profile if you already have Tablattice installed.</p>
        <div class="actions home-notes"><a class="button primary" href="${href('assets/tablattice/'+reviewDownload)}" download>Download Tablattice Free for review</a>
        ${button('Open the sample catalog',href('tablattice/demo/'))}</div>
        <ol class="steps"><li>Extract the ZIP into a new folder.</li>
        <li>In desktop Chrome, open <code>chrome://extensions</code>, enable Developer mode, then choose <strong>Load unpacked</strong> and select the extracted folder containing <code>manifest.json</code>.</li>
        <li>Open the sample catalog, pin and click Tablattice, then choose <strong>Open Workbench</strong>. Search for a product, select rows, and choose <strong>Export Selected</strong> with CSV selected.</li></ol></section>
        <section><h2>What to expect from Pro</h2><p>Pro is planned as the same installed extension with native Excel, multiple sheets, larger exports and user-selected multi-page capture. The purchase option and Pro activation will open after the payment review.</p><p>If you need a guided walkthrough, contact ${email}.</p></section>
        ${links}</article>`,
      },
    }
  },
}
