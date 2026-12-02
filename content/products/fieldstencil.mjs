import { useCases, guides } from './fieldstencil-guides.mjs'

export default {
  category: 'quality-assurance',
  useCases,
  guides,
  id: 'fieldstencil', version: '1.0.2', name: 'FieldStencil', source: 'formsnap', theme: 'amber',
  title: 'Fill QA forms with test data',
  meta: 'FieldStencil | Form Autofill for QA and Test Profiles',
  description: 'Fill web forms with local sample data and reusable field rules for QA. Supports common inputs, open Shadow DOM and same-origin frames.',
  guideTitle: 'How to autofill a web form for QA testing',
  guideSummary: 'Make a repeatable sample profile for checkout, onboarding or browser form validation.',
  shot: '02-studio.png', alt: 'FieldStencil rules editor showing reusable test profiles and a live preview of the mapped values',
  purpose: 'FieldStencil fills supported webpage forms using sample data or the reusable local profile the user selects.',
  features: [
    ['Fill common fields with sample data','Fill names, email addresses, phone numbers, company data and addresses in compatible forms. Select a regional data pack for the United States, United Kingdom, Germany, Japan or China.'],
    ['Map where the values go','Use field keywords or CSS selectors to map a form field to a generator or fixed value. The first release includes two profiles with up to 20 rules in total.'],
    ['Repeat a test and review the result','Use the toolbar action, browser-configured shortcut, or a compatible field’s quick-fill menu. Review inserted content before submitting the form yourself.'],
  ],
  steps: [
    ['Open the form in your test environment','Start with the demo billing form below. Use a test site or a form you have permission to work with. Fake sample data is useful for checking layouts, validations and error states.'],
    ['Select a profile and fill','Open FieldStencil, pick a profile and locale, then choose Smart Fill All Fields. You can also use quick fill on a supported field. A shortcut can be set in the browser if the suggested one is reserved.'],
    ['Create rules for nonstandard fields','Open the Studio after accessing the form. Add a rule using a field keyword or CSS selector, choose a value or generator, and verify the preview. If a value fails validation, adjust the rule to match the site’s accepted format.'],
    ['Check what the page received','Review the result and submit only when you are ready. If the form uses a cross-origin frame, closed Shadow DOM, or a browser-internal page, it may limit what the extension can access.'],
  ],
  questions: [
    ['Will FieldStencil submit forms for me?','You decide when to submit. FieldStencil inserts values into supported fields and the website’s own scripts may react to those updates.'],
    ['Does it work with React or custom elements?','It dispatches native input and change events for compatible fields. Open Shadow DOM and same-origin frames are supported. Bespoke components may require a manually configured rule.'],
    ['Where do profiles live?','Profiles are stored locally with browser-based encryption. A JSON backup you choose to export contains readable values, so keep it private and share it only when appropriate.'],
    ['Can I preserve pre-filled values?','Yes. Skip fields with values is on by default. You can review the option in Settings → General & Shortcuts.'],
  ],
  access: 'FieldStencil uses activeTab and scripting to fill the authorized page and storage for its local settings. It registers a browser context-menu command for supported fields. The first release runs when you invoke it.',
  local: 'FieldStencil reads supported field labels, metadata and values as needed for filling or explicitly saving a rule. Stored profiles use a browser-local encryption key. The extension does not upload form content or profile values. Websites may handle what you enter according to their own policies.',
  control: 'Delete a profile in Studio or reset local profiles in Settings. JSON backups are a separate download and contain readable values. Uninstalling removes extension storage.',
  related: ['Use repeatable test cases','Keep a default profile for a successful form and use fixed values for edge cases. Reuse a browser profile dedicated to QA when you need to separate test work from real accounts.'],
}
