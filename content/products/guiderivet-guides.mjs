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
]
