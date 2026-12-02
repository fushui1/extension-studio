export const useCases = [
  ['Compare supplier catalogs', 'Capture rows from a webpage you can access, keep the item and price columns, then sort or compare the CSV in a spreadsheet. Preserve SKUs as text when they have leading zeros.'],
  ['Export a visible report', 'Apply the report filters on the website before capturing. Clean the result in the workbench and check the exported row count against the report.'],
  ['Reuse a directory or list', 'Pick the repeated section that contains the records you need. Preview the result first, since some pages put navigation or advertising cards beside the useful items.'],
]

export const guides = [
  {
    slug: 'export-web-table-to-excel',
    title: 'How to export a web table to Excel with CSV',
    summary: 'Capture the visible table, download CSV and keep product codes and multilingual text intact when importing into Excel.',
    intro: 'Suppose a supplier catalog shows product names, SKUs and prices in a table. Use the sample catalog to practice the workflow without touching a live supplier account.',
    sections: [
      ['Find the intended table', 'Open the sample catalog on a regular browser tab and invoke Tablattice from the toolbar. Check the detected preview for the right headings. On a page with several tables, pick the source directly instead of guessing from the order in the list.'],
      ['Choose the columns and rows', 'Open the workbench and hide columns you do not need. Search for a category or select the exact rows for your comparison. Export CSV with headers enabled so the spreadsheet keeps a label for each column.'],
      ['Import values deliberately', 'In Excel, use Data → From Text/CSV and choose the same delimiter as the extension. Set SKU and identifier columns to Text before importing if zeros or long numbers matter. A UTF-8 BOM can help Excel recognize accented characters.'],
      ['Check the result against the page', 'Compare the header row, two or three original records and the total row count. Free exports include up to 150 rows. For multi-page reports, check that the website has loaded the rows you expect before capturing each view.'],
    ],
    next: ['clean-csv-before-export'],
  },
  {
    slug: 'clean-csv-before-export',
    title: 'Clean a webpage table before exporting CSV',
    summary: 'Remove blank or repeated records, review columns and export a subset through the Tablattice workbench.',
    intro: 'A visible listing can mix useful records with separator rows or duplicates. Keep the original page open while preparing a small, verified export.',
    sections: [
      ['Inspect the data first', 'Capture the table then open the workbench. Compare a few extracted rows against the source page, particularly when cells span several rows or columns. Change the selected source if you see the wrong heading set.'],
      ['Clean only what is redundant', 'Remove empty rows and use deduplication for exact repeated rows. Two records with the same name and different dates are distinct. Check the columns that make a row unique before removing items manually.'],
      ['Keep an explicit set of columns', 'Rename headings for the spreadsheet reader and hide columns that are outside the task. Search or filter rows, then use the selection controls when you want a specific subset. The workbench applies its changes to the export.'],
      ['Validate the CSV after download', 'Open the CSV using the chosen delimiter. Check row count, decimal formatting and ID values. If the original table spans multiple pages or loads rows as you scroll, compare the visible rows on each relevant page before exporting.'],
    ],
    next: ['export-web-table-to-excel'],
  },
]
