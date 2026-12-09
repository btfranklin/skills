---
name: design-html-first-web-uis
description: >-
  Build or review web interfaces for accessibility, keyboard and touch use, form behavior, responsive layout, and CSS maintenance. Use native HTML, progressive enhancement, and server-rendered updates for workflows that must work without JavaScript.
---

# Design HTML-First Web UIs

## Workflow

1. Inspect the stack, templates, routes, form handling, JavaScript, CSS, browser targets, and repository guidance. Preserve established conventions.
2. For a review, inspect the requested interface against the [validation matrix](references/html-first-patterns.md#validation-matrix). Report findings without editing files unless the user requests fixes.
3. Describe the interaction as links, forms, navigation, disclosure, selection, or transient UI before choosing an implementation.
4. Select the smallest native element that preserves server control and meaningful URLs. Use JavaScript only when HTML and CSS cannot provide the required behavior.
5. Define the baseline behavior without enhancement, then add optional native APIs, server-driven partial updates, or small scripts.
6. Implement the smallest complete change. Keep state in URLs, form controls, or server responses when these locations support the interaction. Do not keep a second copy of the same state in the client.
7. Run the applicable checks in the validation matrix with and without enhancements.

## Decisions

- Prefer links for navigation and forms for state-changing requests.
- Prefer `details` and `summary`, `dialog`, and popover behavior when their semantics match the interaction. Do not use a native element when its semantics do not match the design.
- Use server-rendered pages or fragments for authoritative application state. Keep each user workflow usable without the enhancement layer. A full-page route can provide the fallback for a partial-update endpoint.
- Preserve normal HTTP behavior: validation errors, redirects, CSRF protection, idempotency expectations, and back/forward navigation.
- Use animations and view transitions only for presentation. Respect reduced-motion preferences. Do not require motion to complete a task.

## Maintain CSS

- Prefer native CSS for new work. Add a framework or build step only for a concrete project need. Preserve the existing framework and build process unless the task requires a change.
- Define shared design tokens with CSS custom properties or the existing theme system. Reuse tokens for recurring values such as color, spacing, and type size.
- Prefer class names that describe the component or its role. Keep component rules with the component. Keep shared rules in one place.
- Reuse existing rules before adding declarations. Avoid duplicate styles and unnecessary overrides. Edit source styles instead of generated output.
- When you change or remove a component, remove its obsolete styles in the same change. Check shared selectors and tokens for other uses first. Include conditional templates, script-generated classes, and public component contracts.
- During a review, report unused styles and the evidence for removal. Coverage from one screen or state cannot prove that a rule is unused.

## Verify Current Information

Verify current browser support and API syntax when they affect the result. Use MDN, WHATWG, and relevant framework documentation. Also verify accessibility behavior and framework integration when they affect the result. Record the source and check date in plans or reports. Do not present information from memory as current.

## Resource

Read [references/html-first-patterns.md](references/html-first-patterns.md) when selecting a native primitive, designing progressive enhancement, or preparing the validation matrix. Load it only when those details are needed.

## Output

For a review, give the file and line, user impact, and correction for each defect. Report any checks you could not run. Distinguish code inspection from browser tests.

For implementation, return a repository-specific patch or plan. Identify the semantic baseline, enhancement layer, required JavaScript, fallback behavior, accessibility decisions, and completed verification. Ask a question only when an unresolved product choice will change the implementation.
