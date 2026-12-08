---
name: design-ui-style-guide
description: >-
  Choose and apply visual styles when building or changing web interfaces, including small tools and individual components. Develop reusable HTML and CSS style guides or explore a custom interface with generated concept art. Use for visual design, typography, layout, UI copy, and visual review.
---

# Design UI Style Guide

## Set the scope

Read the [universal principles](references/principles.md) for each interface. Apply them to the working design. Give initial concept art full creative freedom.

1. Inspect the request, project instructions, existing screens, assets, content, and technology. Identify the primary task and the intended experience. An immersive experience can be a product requirement.
2. Establish target devices and workflows. Default to desktop for functional applications. Exclude mobile when use is implausible. Include it only with evidence of mobile use. Ask which tasks need mobile support if the answer materially changes the design and the evidence is unclear.
3. Check for a named style or approved direction. Follow explicit instructions. Preserve the project identity unless the user requests a change.
4. Match effort to the value of exploration. A clock can warrant original art. A complex administration tool can have an obvious design. Stop exploring when the direction is clear.

## Choose the work

- **Apply a style.** Use the existing direction when available. Otherwise consult the [style library](references/library.md). Apply the best fit without a selection meeting. Adapt only what the task requires. For a clear task with no suitable entry, design directly from the principles. Do not generate alternatives or create a separate guide by default.
- **Develop a reusable style.** Use the supplied direction or develop one through [visual inspiration](references/inspiration.md). Follow the [guide contract](references/style-guide-contract.md). For a guide request, deliver the guide and demo. Add a library entry only when the user approves the style for reuse.
- **Design a custom interface.** Use [visual inspiration](references/inspiration.md) where it can improve the experience. Implement the chosen direction directly when requested. Keep project assets in the project. Do not publish a project design as a reusable style without authorization.

For exploration alone, present the artwork and wait for a choice. For an approved direction, proceed without another approval. When the request includes implementation after a guide, verify the guide first. Then complete the requested implementation.

## Implement and verify

Use `design-html-first-web-uis` for web interaction and accessibility when available. If `design-html-first-web-uis` is missing, continue with semantic HTML, native controls, keyboard access, visible focus, accessible names, error recovery, and reduced motion. Do not request or perform installation unless asked.

Render the result at the target sizes. Check resize, zoom, content extremes, interaction states, and the primary task. Compare the result with the selected references. Correct visual differences that weaken the identity. For a review, report findings without edits unless requested.

Report the chosen direction, device scope, deliverables, checks, and material deviations. Identify any visual checks that remain unverified.
