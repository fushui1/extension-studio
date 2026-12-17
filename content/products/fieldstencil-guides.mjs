export const useCases = [
  ['Repeat checkout QA', 'Use synthetic checkout details for a happy-path run, then set fixed values for field validation and edge cases. Review the page before manual submission.'],
  ['Test an onboarding form', 'Save a profile for common name, email and address inputs. Add field rules for unusual components when labels or default generators miss the intended field.'],
  ['Check format changes by locale', 'Switch data packs to exercise postal address, phone number and name layouts in a supported form. Treat generated values as fixtures for QA.'],
]

export const guides = [
  {
    slug: 'create-reusable-qa-form-profiles',
    title: 'How to create reusable profiles for web form QA',
    summary: 'Set up synthetic test values and reusable field rules for checkout, registration and other browser forms.',
    intro: 'A good form fixture gives you stable inputs and a clear expected result. Use the sample form to set up a successful baseline and a deliberate validation case.',
    sections: [
      ['Choose a baseline profile', 'Open an authorized test form and start with a default sample profile. Invoke FieldStencil from the toolbar and use Smart Fill All Fields. Compare the filled names, email address and postal fields against what the page accepts.'],
      ['Add rules where labels differ', 'Open the Studio and pick the profile. For a common text label, use a field keyword. For a custom field with a stable markup attribute, use a CSS selector and map it to the intended generator or a fixed sample value.'],
      ['Separate valid input from edge cases', 'Use fixed values when you need to reproduce a particular validation error. Keep the usual successful case in your working profile. The Free version includes two profiles and up to 20 rules total.'],
      ['Verify the browser state before submission', 'Review what the page actually received and check its validation messages. FieldStencil fills compatible inputs. You decide whether and when to submit. A JSON backup contains readable values, so only export test data you can safely keep in a file.'],
    ],
    next: ['test-form-locales'],
  },
  {
    slug: 'test-form-locales',
    title: 'Test web forms with different address and phone formats',
    summary: 'Use regional sample data to check form layout, validation, iframe access and unusual input controls.',
    intro: 'A form can accept a local address while failing on another postal code or phone format. Use a test environment to compare the same flow across a few data packs without entering someone’s real details.',
    sections: [
      ['Pick locales that exercise different inputs', 'Choose a regional data pack in FieldStencil. Compare a United States baseline with another supported pack such as Germany or Japan. Note which formatting rules your page applies to postal codes, addresses and telephone fields.'],
      ['Observe values and validation separately', 'Fill the compatible fields and inspect both the visible value and the page’s own error messages. Verify how your application formats or normalizes values when the field loses focus, especially with controlled inputs.'],
      ['Check unusual controls individually', 'Open Shadow DOM and same-origin frames can work with compatible controls. A closed shadow root or a frame on another origin can limit access. When a field stays empty, inspect the field label and test a rule for a stable selector where appropriate.'],
      ['Keep repeatable records of failures', 'Write down the selected locale, field label, generated value and exact validation message. For a regression test, replace the generated value with the fixed sample that reproduces the issue, then verify the form before submitting it manually.'],
    ],
    next: ['create-reusable-qa-form-profiles'],
  },
  {
    "slug": "test-prefilled-fields",
    "title": "Test autofill without overwriting prefilled fields",
    "summary": "Use a fictional billing form to check that a saved value survives autofill, empty fields are populated and the page sees an input event.",
    "intro": "An edit form often mixes previously saved values with blank inputs. A successful test checks both. Start on the sample billing page with the default option to skip fields that already contain a value.",
    "sections": [
      [
        "Create a visible control",
        "Enter Taylor Example in Full Name and leave Work Email empty. Record the existing DEMO-UNCHANGED value in the internal token field. Use fictional values on this page and keep live customer forms closed."
      ],
      [
        "Run a first pass",
        "Select a US sample profile and choose Smart Fill All Fields. Full Name should still read Taylor Example. Check the email field for a value and look for the Email updated message beneath the form. Verify that the internal token stayed unchanged."
      ],
      [
        "Change one input",
        "Clear only Work Email and run the same profile again. Compare the filled address and postal code with the previous pass. If a saved value changes, review Skip fields with values in Settings and look for a rule targeting more inputs than intended."
      ],
      [
        "Write a reproducible report",
        "Record the initial value, field label, profile, browser and observed result. A generated address may vary between runs. Use a fixed fictional value if a specific string causes the failure. No submission is needed for this exercise."
      ]
    ],
    "published": "2026-12-17"
  },
  {
    "slug": "debug-custom-form-fields",
    "title": "Why does autofill skip a custom form field?",
    "summary": "Compare a standard email input with a company field inside open Shadow DOM. Find mismatched labels, existing values and unsupported frames.",
    "intro": "On the FieldStencil sample page, Work Email is a regular input. Company name sits inside an open shadow root. Those two fields give you a repeatable way to distinguish a mapping problem from a page access problem.",
    "sections": [
      [
        "Check the normal input first",
        "Start with an empty Work Email field and run the profile. Look for Email updated. If nothing changes, confirm the selected profile, the active tab and that the field was blank before you began."
      ],
      [
        "Inspect the company field",
        "Scroll to Company name. Check the visible value after filling, then try quick fill on this one input. If that works, compare the profile’s field keywords with the label. Prefer a specific rule over a broad match for name."
      ],
      [
        "Check the page boundary",
        "FieldStencil supports compatible open shadow roots and same-origin frames. A control inside a closed shadow root or a separately hosted frame may be outside its reach. Record that boundary and test those controls with their supported manual workflow."
      ],
      [
        "Watch for a delayed reset",
        "Move focus away from the field. If a value appears and then disappears, document when the page resets it. Compare with manual entry and include the exact validation message in the test report. This separates a mapping miss from a value the page rejects."
      ]
    ],
    "published": "2026-12-17"
  }
]
