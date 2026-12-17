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
  {
    "slug": "export-paginated-tables",
    "title": "How to check a paginated table export for missing rows",
    "summary": "Count records on each page, check the boundary SKUs and combine CSV files without treating repeated names as duplicate products.",
    "intro": "The sample catalog starts with 170 rows. The next two pages contain 16 rows each. If you need the whole catalog, your control total is 202 records plus one header. Here is how to find a gap before the spreadsheet leaves your desk.",
    "sections": [
      [
        "Make a small control sheet",
        "Use four columns for page number, row count, first SKU and last SKU. On page one, the first SKU is NL-1000. A second wireless mouse appears farther down the page with a different SKU. Keep both records."
      ],
      [
        "Separate a website page from an export",
        "Open Tablattice on the first page and compare the preview count with 170. The free export limit is 150 rows per export. For a smaller test, select a subset and record its actual size. Never mark the entire page complete if the counts differ."
      ],
      [
        "Check the boundary",
        "Click Next page on the site, then capture the new view. The first SKU should now be NL-1001, followed by NL-1101. The third page begins with NL-1002. If the first identifier repeats, wait for the table to refresh and check your preview again."
      ],
      [
        "Reconcile the combined sheet",
        "Keep one header and add a source page column as you append each set of rows. For the full sample, compare the count of nonblank SKUs with 202 and check for repeated SKUs separately. A duplicate row can hide a missing one even when the count is right."
      ]
    ],
    "published": "2026-12-17"
  },
  {
    "slug": "csv-leading-zeros",
    "title": "Keep leading zeros and long IDs when opening a CSV",
    "summary": "Find out whether a code changed on the page, in the exported file or during spreadsheet import. Practice with a six-digit sample ID.",
    "intro": "An inventory ID of 000941 has six characters. A spreadsheet can display it as 941 even if all six digits survived the export. Before changing the data, check three places.",
    "sections": [
      [
        "Read the original cell",
        "Check the value on the webpage and in the Tablattice workbench. For a controlled test, edit one sample SKU in the workbench to 000941 and a second to 000942. Keep the source page open."
      ],
      [
        "Look inside the CSV",
        "Download the two sample rows. Open the file in a plain-text editor and search for 000941. If you see all six characters, your file still has the correct code. Save an untouched copy before experimenting with import settings."
      ],
      [
        "Choose a text column",
        "Import through the spreadsheet’s text or CSV import screen. Use the delimiter from the export and set SKU to Text before loading the records. Do the same for long order numbers and values such as 03-04 that might be read as dates."
      ],
      [
        "Check the stored value",
        "A number format can make 941 look like 000941. Check the actual cell contents and export a small round-trip sample. If digits of a long ID were already lost, go back to the untouched file. Padding a shortened value cannot recover them."
      ]
    ],
    "published": "2026-12-17"
  }
]
