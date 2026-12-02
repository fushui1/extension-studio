import { useCases, guides } from './tablattice-guides.mjs'

export default {
  category: 'spreadsheets',
  useCases,
  guides,
  id: 'tablattice', version: '1.0.2', name: 'Tablattice', source: 'gridsnap', theme: 'mint',
  title: 'Export web tables to CSV',
  meta: 'Tablattice | Export Web Tables to CSV for Excel',
  description: 'Capture a table or repeating list from the current webpage, clean the rows in a workbench, and download CSV for Excel. Tablattice processes the selection locally.',
  guideTitle: 'How to export a web table to CSV for Excel',
  guideSummary: 'Go from a webpage table to a clean spreadsheet without copying one cell at a time.',
  shot: '02-workbench.png', alt: 'Tablattice workbench showing a selected web table, a column editor and CSV export controls',
  purpose: 'Tablattice turns a table or repeating list from the current page into rows you can copy or save as CSV.',
  features: [
    ['Capture the source you need','Preview the tables Tablattice detects, or choose a table directly on the page. You can also select repeated items laid out as cards or lists.'],
    ['Clean rows before exporting','Search or filter rows in the workbench, remove duplicates and blank rows, edit values, and rename or hide columns. Export the visible selection for the task at hand.'],
    ['Copy or download CSV','Paste tab-separated data into a spreadsheet, or download a CSV with your preferred delimiter and an optional UTF-8 BOM. The first release exports up to 150 rows at a time.'],
  ],
  steps: [
    ['Open a normal webpage','Start with the demo catalog below. Pin Tablattice to the toolbar and click it on the page with the visible data.'],
    ['Choose a table or list','Use the detected source preview or select Pick Table on Page. Click inside the table, then open the workbench if you want to filter rows, hide unused columns, or clean values.'],
    ['Export the rows you need','Select your rows or use the filtered result, then choose CSV or Copy. The free release includes up to 150 rows per export. When importing into Excel, choose the same delimiter that you used when exporting the CSV.'],
    ['Check identifiers and imported values','If Excel changes leading zeros in product codes, open Data → From Text/CSV and set the identifier column to Text before importing. UTF-8 with BOM can help Excel recognize accented characters and multilingual text.'],
  ],
  questions: [
    ['Can Tablattice export a table if the page uses cards instead of HTML table tags?','Yes, when the current document contains a consistent repeating structure that Tablattice can detect or select. Different website layouts give different results, so check the preview.'],
    ['What about pagination, PDFs or virtualized rows?','The first release captures the material present in the current webpage. Use the website to show additional rows or pages and export the relevant view separately. Scanned images and PDFs need a different extraction tool.'],
    ['What format can I open in Excel?','Download CSV and open or import it in Excel. You can also paste the copied rows into Excel, Google Sheets, Numbers or another spreadsheet. CSV stores rows and values and can be imported with the types you choose.'],
    ['How do I remove captured data?','Open Tablattice settings, select Privacy, and choose Clear local data. Downloads and anything already copied outside the extension are managed separately by your browser or operating system.'],
  ],
  access: 'Tablattice uses activeTab and scripting to inspect the page after you open the extension. The storage permission keeps settings and local state in your browser. The release does not require standing access to websites.',
  local: 'Selected tables, repeated lists, the source page URL, and a working dataset can be read and stored on your device using AES-GCM and a browser-local key. A copied result is placed on your clipboard. A downloaded CSV is saved wherever your browser saves downloads.',
  control: 'Use Settings → Privacy → Clear local data to remove local captures. Uninstalling removes extension storage. Remove exported files or copied data separately.',
  related: ['Working with UTF-8 CSV','Use a UTF-8 BOM when the spreadsheet program needs it. For long numeric IDs and codes with leading zeros, import the field as Text. If the preview shows only one column, change the delimiter in the spreadsheet import dialog.'],
}
