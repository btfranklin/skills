# Universal interface principles

Apply these rules to working designs and reviews. Each element must support a task, communicate information, or contribute to the intended experience. In an experiential interface, the environment and the way users operate it can be central to the product.

“Do not” prohibits a pattern unless the user explicitly requests it. “Avoid” permits a specific design justification. The selected style controls the choices left open here. Preserve necessary accessibility, safety, and legal information.

## Decoration

- Do not add eyebrow text (a small label above a heading), decorative left-edge bars, colored left borders on heading banners, or other decorative accent borders.
- Do not add meaningless status dots, decorative metadata, or invented technical labels. A border can indicate focus, selection, or an error.
- Avoid decorative numbering, short lines beside headings, ornamental badges and pills, and unnecessary heading icons.
- Let the style determine artwork, geometry, grids, dividers, gradients, glows, and lighting. Keep content legible and prominent.

## Layout and composition

- Organize the view around the task. Make the main action and useful content visible in the first viewport of an application.
- Do not put decorative hero sections or large introductions before functional work. Avoid oversized headings and deep nesting.
- Avoid automatic centering, arbitrary three-column symmetry, repeated alternating layouts, and default bento grids.
- Choose width, asymmetry, and column count for the content. Adapt composition to the supported window sizes.

## Containers and surfaces

- Start with alignment, proximity, spacing, and type. Use panels for functional boundaries and cards for distinct objects or actions.
- Do not enclose every section, nest cards for decoration, or give cards redundant headings and descriptions.
- Avoid isolated statistic cards, ornamental card headers, forced equal heights that waste space, and pills around ordinary content.
- Avoid nested outlines, redundant separation effects, and changes of background solely to alternate sections.
- Define consistent geometry. The style controls corner radii, shadows, transparency, texture, and depth. Permit extensive paneling, glassmorphism, and neumorphism when they serve the identity. Check contrast on actual surfaces.

## Typography

- Establish type at the start of the visual identity. Consider a broad range of families. No typeface is mandatory or prohibited. Select for character, proportions, legibility, scanning, and density.
- Test real headings, navigation, controls, tables, prose, and numbers. Fit spacing and control dimensions to the type. Prefer tabular numerals for aligned comparisons.
- Use semantic headings and a consistent scale. Define capitalization, emphasis, line lengths, line height, and tracking. The style controls font pairings, casing of labels, and display treatments.
- Avoid excessive jumps in scale, obvious headings, isolated decorative words, indiscriminate bold, excessive tracking, and monospace used only to suggest technical content.
- Do not use all caps for ordinary prose, arbitrary sizes, tiny text to fit excess content, or insufficient contrast to imply hierarchy.

## Color

- Define a coherent palette and a role for each recurring color. Do not add arbitrary colors. Avoid automatic blue or indigo accents, purple-blue gradients, and excessive emphasis.
- Keep equivalent states consistent. Distinguish interactive states. Use text, shape, or symbols with color to convey meaning. Check contrast for text and controls.
- Design each supported appearance deliberately. A style can support light, dark, or both. Do not invert a palette mechanically.

## Information density

- Use desktop space efficiently. Keep frequent controls available. Show related values together for comparison. Prefer gradual disclosure for secondary details.
- Avoid excessive margins, padding, gaps, oversized navigation, and unnecessary scrolling. Do not hide essential information to achieve a sparse appearance.
- Preserve compact tables when they aid comparison. Avoid needless truncation and repeated expansion. Do not stretch content merely to fill space.
- Use additional width when useful. Do not enlarge a phone layout to fill a desktop. Check desktop resizing, scaling, and zoom even when mobile is excluded.
- Limit mobile design and tests to confirmed workflows. Preserve readable text and usable targets at each supported size.

## Navigation

- Show the current location. Use concise, consistent destinations. Preserve working state and predictable history. Prefer direct links and persistent access for frequent switching.
- Avoid left sidebars unless destination count, hierarchy, or switching frequency justifies one. Avoid oversized branding, shallow breadcrumbs, and collapsed menus when destinations fit.
- Do not duplicate navigation without purpose. Do not add placeholder destinations, ambiguous icons, hover-only routes, or unnecessary confirmations.
- Support keyboard navigation. Avoid unexpected new windows. Preserve relevant filters and selections.

## Controls and interactions

- Distinguish primary, secondary, and destructive actions. Use concise verbs and consistent placement. Avoid competing primary actions, excessive widths, and oversized controls.
- Do not duplicate nearby actions or show disabled features that do not exist. Avoid hiding routine actions, modal interruptions, and menus for a few obvious choices.
- Prefer native controls and behavior. Style them freely. Use custom controls when justified. Preserve keyboard operation and accessible names.
- Use one compatible icon family. Prefer icons that aid recognition. Do not add ambiguous icons or use emoji as general controls. Permit emoji as content or an explicit part of the identity.
- Label fields permanently. Match field width and type to expected data. Preserve entries after errors. Avoid premature validation, needless steps, and requests for known information.
- Prefer direct interaction, useful shortcuts, sensible defaults, and recovery for consequential actions. Avoid demands for precise pointing.
- Respond immediately. Let the changed state confirm success. Show delays and errors near the action. Keep required recovery information visible.
- Do not simulate progress, delay completion, repeat visible success in a toast, or add gratuitous congratulations. Avoid loading indicators for instant operations.

## Motion

- Define timing, easing, and physical behavior as part of the identity. Stillness is valid. Use movement to explain state, preserve spatial continuity, or create an intended experience.
- Keep interactions responsive and interruptible. Do not block work, obscure reading, pulse ordinary controls continuously, or communicate essential information through motion alone.
- Avoid gratuitous entrance sequences, floating elements, exaggerated hover effects, arbitrary bouncing, and wasteful continuous rendering.
- Permit ambient animation, lighting, particles, parallax, and cinematic movement when integral to the experience. Prevent unintended layout shifts. Test performance on target hardware when available.
- Respect reduced motion. Provide an alternative for tasks that depend on motion.

## Content and language

- Say what users need once, directly, at the point of greatest relevance. Omit obvious instructions, redundant subtitles, introductions, and filler. Keep necessary help near the action.
- Do not describe the interface's own design qualities in functional copy. Reserve promotional content for an explicit marketing purpose.
- Do not add gratuitous disclaimers or hedge routine statements. State uncertainty when it changes a decision. Prefer a precise label such as “Estimated cost” to a paragraph of qualifications.
- Use consistent terms and specific verbs. Match expertise and voice to the audience. Allow thematic terms, humor, and personality when meaning remains clear. Avoid forced enthusiasm, greetings, and apologies.
- Do not invent facts, activity, precision, testimonials, or live status. Use appropriate units. Identify sample data in demos. Remove placeholders from production.
- Keep empty states brief. Offer the relevant next action. Identify errors and recovery steps without blame or repeated alerts. Omit raw technical details for nontechnical audiences.
