import { useCases, guides } from './guiderivet-guides.mjs'

export default {
  category: 'documentation',
  useCases,
  guides,
  id: 'guiderivet', version: '1.0.2', name: 'GuideRivet', source: 'sopflow', theme: 'iris',
  title: 'Record step-by-step SOP guides',
  meta: 'GuideRivet | Local SOP Recorder and Step-by-Step Guides',
  description: 'Record browser steps with screenshots, edit and redact the guide locally, and export PDF, HTML, or Markdown for training and handoffs.',
  guideTitle: 'How to record a browser workflow as an SOP',
  guideSummary: 'Record a repeatable task and turn the clicks, screenshots and notes into a shareable guide.',
  shot: '02-guide-editor.png', alt: 'GuideRivet editor with a step list, fictional invoice screenshots and image annotation controls',
  purpose: 'GuideRivet records user-started browser workflows and turns the captured steps into editable guides that can be exported.',
  features: [
    ['Record the steps you perform','Start recording in the intended tab. Capture clicks and screenshots, pause the recording, and add notes when an action needs context.'],
    ['Prepare the guide before sharing','Reorder steps and revise headings. Crop an image, add an arrow, or cover a sensitive area before export. Review both the screenshot and the written notes.'],
    ['Export the finished workflow','Share an A4 PDF with a GuideRivet watermark, a self-contained HTML file, or a Markdown ZIP with its images. The first release supports up to 10 steps in a guide.'],
  ],
  steps: [
    ['Choose one task','Write down the starting page, the user role, and the result. Open the sample invoice page if you want to practice with fictional data.'],
    ['Start recording in the right tab','Click GuideRivet in the toolbar, then choose Start Recording SOP. Perform the key actions clearly. Pause before opening a page you do not intend to include. Recording can continue on the same site when its permission is granted.'],
    ['Edit the sequence and redact details','Choose Finish & Edit. Add an instruction that explains what needs to happen in each step. Use the redaction tool over identifiers and confidential values. Check text, images and annotations before anyone else sees the output.'],
    ['Export for your audience','Use PDF for distribution, HTML for a self-contained page, or the Markdown ZIP when you want to edit the content in another tool. If a step has no screenshot, you can keep the text step or add an image from the editor.'],
  ],
  questions: [
    ['Does GuideRivet record my whole screen?','It captures the active recording tab. An optional site grant is used to continue a user-started recording through supported pages on that site.'],
    ['Why did a fast action produce a text-only step?','The browser limits how often extensions can take screenshots. A click that causes immediate navigation can also change what is visible. Add a screenshot manually or retake the step with some space between actions.'],
    ['Is the original image included in a redacted export?','GuideRivet renders the selected cover blocks onto the image used for export. The editable original can remain in the local draft, so delete that draft if you no longer need the source material.'],
    ['Which format should I choose?','Use PDF for sharing, HTML for an independent browser document, and Markdown ZIP when you want the source text and image files.'],
  ],
  access: 'GuideRivet uses activeTab and scripting for a recording that you start. The storage permission keeps preferences and recording state locally. To continue across pages of a selected site, the extension asks for optional access to that site.',
  local: 'During a recording you start, GuideRivet reads your clicks in the selected tab and uses the site origin to keep the recording within that site. Guide titles, notes, screenshots, annotations and the draft library are stored in your browser using AES-GCM and a browser-local key. The extension does not upload these materials. Image edits affect the file generated for export. The editable draft can still contain the original screenshot.',
  control: 'Delete an individual draft or choose the clear-local-data action in settings. Removing the browser extension clears its local extension storage. Remove previously exported guides separately.',
  related: ['Write steps that someone can follow','Include the required user role, identify the exact screen, and describe the result a teammate should see after each meaningful action. Put exceptions and approval rules in notes where they matter.'],
}
