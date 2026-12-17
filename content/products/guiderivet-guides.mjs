export const useCases = [
  ['Train a new teammate', 'Record one routine browser task and add notes at the decisions a new operator needs to make. Share a checked guide with enough context to repeat it.'],
  ['Document an internal handoff', 'Capture the steps between an intake form and an approval screen. Use an anonymized example before sharing instructions beyond the team that owns the records.'],
  ['Maintain support walkthroughs', 'Re-record the relevant sequence after the website changes. Keep small workflows in independent guides so a single interface update is easier to describe.'],
]

export const guides = [
  {
    slug: 'record-browser-sop-for-onboarding',
    title: 'How to record a browser SOP for employee onboarding',
    summary: 'Plan, record and edit a short browser workflow with screenshots and notes that a teammate can follow.',
    intro: 'A useful SOP gives the reader a starting point and a visible definition of done. Use a fictional invoice for this practice session and keep the workflow small enough to repeat in one sitting.',
    sections: [
      ['Define the starting point', 'Write down the role that performs the task, the page they start on and the result they should see. In the sample invoice workflow, that could be a reviewer opening the queue and confirming that the selected invoice shows Approved.'],
      ['Record the actions you need', 'Open the active tab and start recording from GuideRivet. Pause at moments you want to exclude. Add a note when the action only makes sense with context, such as the condition that determines who approves the invoice.'],
      ['Edit for the person following it', 'Open the draft and rename steps into actions. Reorder them if a required check should come earlier. Fast navigation may leave a step without a screenshot, so retake the step or add an image if a visual is important. The Free plan supports 10 steps per guide.'],
      ['Export and test the instructions', 'Choose an HTML file for a self-contained guide, Markdown with images for editing, or a PDF for sharing. Ask the reader to follow the draft with sample records and check that they can recognize the final state without help.'],
    ],
    next: ['redact-screenshots-before-sharing'],
  },
  {
    slug: 'redact-screenshots-before-sharing',
    title: 'How to redact screenshots in a workflow guide',
    summary: 'Use test data, review screenshots and notes, and verify the redacted guide before sharing it.',
    intro: 'A screenshot may contain contact details or amounts that a guide reader never needs. Plan the recording around a sample account or a test record before editing the exported guide.',
    sections: [
      ['Capture a safe example', 'Start on the tab that belongs to your workflow and choose a sample record where possible. Pause before opening a page with unrelated account or customer data. Check what is visible in headers, side panels and tab content.'],
      ['Apply a solid cover', 'In the editor select Blur Box and drag the cover over the test value. Leave enough space around it to cover the full string. Review nearby rows and screenshots of the same view. GuideRivet renders the cover on the image used for export.'],
      ['Review screenshots and written notes', 'Open every step that shows the same record. A cover on one step does not change the other screenshots. Read step titles and notes as well, since an identifier there remains visible until you edit the text.'],
      ['Check the exported copy', 'Open the exported guide and confirm the value is covered at normal and enlarged zoom. Your editable local draft can still contain the original screenshot. Delete the draft when you no longer need the source material.'],
    ],
    next: ['record-browser-sop-for-onboarding'],
  },
  {
    "slug": "pdf-html-markdown",
    "title": "PDF, HTML or Markdown for a step-by-step guide?",
    "summary": "Choose a GuideRivet export for a printable desk reference, an offline browser walkthrough or a procedure your team edits regularly.",
    "intro": "Record the same two-step exercise in the sample invoice workspace. Find Union Parts Ltd, check the $320.00 amount and click Review Amount. Your reader should see Reviewed in that row. Use this short guide to compare delivery formats.",
    "sections": [
      [
        "For a printed handout, try PDF",
        "Open the exported A4 pages at print size. Make sure the amount and the button label are legible and that the instruction fits with the relevant image. The free PDF includes a watermark. Crop the screenshot if a wide invoice table makes the target hard to read."
      ],
      [
        "For an offline walkthrough, try HTML",
        "Open the self-contained HTML file in a separate browser window. Resize it to the width your reader uses and scroll through the steps. Confirm that the images travel with the file and that the step text still makes sense without access to the live workspace."
      ],
      [
        "For revisions, try Markdown",
        "Extract the ZIP into a new directory. Keep the images with the Markdown document. Open a preview, change a step heading and check the image references before moving the folder into your documentation system."
      ],
      [
        "Do a handoff test",
        "Give the final file a date or revision number. Ask a colleague to point out the correct row and describe what changes after the click. If they choose Approve Invoice, label the vendor and the expected end state more clearly."
      ]
    ],
    "published": "2026-12-17"
  },
  {
    "slug": "missing-step-screenshot",
    "title": "Why is a screenshot missing from my browser recording?",
    "summary": "Diagnose a text-only GuideRivet step and capture the before and after states of a fast browser action.",
    "intro": "A button can change before the screenshot finishes. In the fictional invoice demo, Review Amount becomes Reviewed after a click. A useful guide shows both the decision and the outcome.",
    "sections": [
      [
        "Record one action at a time",
        "Open the demo, start recording in that tab and let the table settle. Click Review Amount once. Wait for the label to change before taking the next action. Finish the recording and inspect the step list."
      ],
      [
        "Check what was actually captured",
        "A text step can survive when the browser limits rapid captures. A screenshot may also show the next page if the click immediately navigates. Compare the recorded words with the image before deciding which one needs repair."
      ],
      [
        "Recover just the missing context",
        "Reload the sample to restore its initial state. Capture the starting view separately and add the image in the editor, or keep a clear text instruction naming Union Parts Ltd and the amount. Use the final image to show Reviewed."
      ],
      [
        "Confirm the recording boundary",
        "GuideRivet works in the recording tab. If your real process changes tabs or sites, document that transition explicitly. Pause before unrelated pages. Review the edited export and remove private information from both text and images."
      ]
    ],
    "published": "2026-12-17"
  }
]
