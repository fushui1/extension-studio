export const categories = {
  spreadsheets: {
    name: 'Spreadsheet and data tools',
    description: 'Bring information from a webpage into a spreadsheet you can verify, clean and reuse.',
  },
  documentation: {
    name: 'Workflow documentation',
    description: 'Turn a repeatable browser task into a guide for training, handoffs or support.',
  },
  'quality-assurance': {
    name: 'Form testing and QA',
    description: 'Exercise form states with sample values and reusable field rules.',
  },
}

export function validateCatalog(products) {
  const ids = new Set()
  const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
  for (const product of products) {
    if (!slug.test(product.id) || ids.has(product.id) || !Object.hasOwn(categories, product.category)) {
      throw new Error('Invalid or duplicate product registration: ' + product.id)
    }
    ids.add(product.id)
    const {file, lines} = product.example ?? {}
    if (!/^[a-z0-9-]+\.(?:csv|md)$/.test(file) || !lines?.length ||
        !/^[a-z0-9-]+\.png$/.test(product.preview) || !product.previewAlt || !product.free) {
      throw new Error('Missing or invalid sample or preview for ' + product.id)
    }
    const guides = new Set()
    for (const guide of product.guides) {
      if (!slug.test(guide.slug) || guides.has(guide.slug) || !guide.sections.length) {
        throw new Error('Invalid guide for ' + product.id + ': ' + guide.slug)
      }
      guides.add(guide.slug)
    }
  }
}
