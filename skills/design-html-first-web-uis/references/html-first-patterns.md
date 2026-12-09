# HTML-First Patterns

Use this reference to choose an interaction element and define the limits of its enhancement. Verify version-sensitive behavior in the linked primary documentation when you do the work.

## Source hierarchy

1. [WHATWG HTML Living Standard](https://html.spec.whatwg.org/)
2. [MDN HTML reference](https://developer.mozilla.org/en-US/docs/Web/HTML)
3. [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) when native HTML cannot supply the needed semantics
4. Official documentation for the repository's server or partial-update framework

Use native semantics before ARIA. Treat compatibility tables and framework APIs as time-sensitive.

## Primitive selection

| Need | Baseline | Optional enhancement | Validate |
| --- | --- | --- | --- |
| Navigate | Link with a meaningful URL | Prefetch or transition | Destination, history, modified clicks |
| Submit or mutate | Form with server validation | Partial replacement or optimistic presentation | CSRF, errors, duplicate submission, disabled states |
| Reveal adjacent content | `details` and `summary` | Animation | Keyboard operation, announced state |
| Modal task | Dedicated page or in-flow form | `dialog` | Initial focus, focus return, Escape, background behavior |
| Non-modal transient UI | Visible/in-flow controls | Popover | Dismissal, focus order, anchor behavior |
| Choose one value | Radio buttons or `select` | Styled picker | Labels, selected state, form submission |
| Update authoritative state | Full server response | Server-rendered fragment | Direct endpoint behavior, stale responses, history |

Do not choose an element only because it is new. Use the semantic task, baseline behavior, and project browser policy to make the decision.

## Progressive enhancement contract

Define three layers explicitly:

1. **Semantic baseline:** Complete the task with links, forms, server responses, and an understandable document structure.
2. **Native enhancement:** Add browser features only when the baseline continues to work without them.
3. **Scripted enhancement:** Add the minimum event handling for coordination, partial updates, or presentation.

Do not keep separate copies of the same domain state in HTML, JavaScript, and the server. Use the server response and URL as the authoritative state.

## Server-driven updates

- Return meaningful full pages or clearly limited fragments. Follow the established framework conventions.
- Preserve validation messages, focus, loading feedback, and error recovery.
- Decide whether an update creates, replaces, or preserves a history entry.
- Stop polling or streaming after removal of the containing interface.
- Also stop after the process reaches its final state.
- If an enhancement library is unavailable, use navigation or form submission. Do not leave a control that does not work.

## Validation matrix

Apply checks only to target devices and workflows. Check desktop resizing and zoom independently of mobile support. Test mobile layouts and keyboards only for confirmed mobile workflows. Test touch only on target devices that support it. For a review, use the project requirements to determine which workflows must work without JavaScript.

### CSS changes

- Check the affected components and other users of changed shared rules. Test relevant window sizes, themes, and states such as focus, disabled controls, and validation errors.
- If the project compiles CSS, run its existing build. Verify the rendered result with the generated styles.

### Keyboard and assistive technology

- Complete the task with the keyboard. Use the built-in keyboard behavior of native controls.
- Check that sticky headers and fixed footers do not hide the focus indicator. Check focus order after a dialog closes or an update replaces content.
- Check heading order and landmarks. Provide a way to skip repeated navigation.
- Check accessible names for controls, including buttons that contain only an icon. Hide decorative icons from assistive technology.
- Check text alternatives for informative images. Use empty alt text for decorative images.
- Check that assistive technology announces important changes once. Add a live region only if native feedback is insufficient.

### Forms and recovery

- Associate each field with a label. Check that a click on a checkbox or radio label selects the control.
- Check field names, input types, applicable keyboard layouts, and autocomplete values. Permit paste.
- Submit invalid data. Preserve valid entries. Associate each error with its field. Direct focus to the error summary or the first invalid field when necessary.
- Test repeated submission, timeouts, and server errors. Check that users can identify a pending request and retry a failed request safely.
- Check for data loss when users leave an unsaved form. Provide confirmation or an undo action for destructive changes.

### Content and touch

- Test empty results, long labels, and unbroken text at narrow widths and increased zoom. Keep essential content and actions accessible.
- Check touch target size and spacing. Provide a single-pointer alternative and keyboard access for drag or swipe actions.
- Test reduced motion. Check that users can complete the task without animation.

### Navigation and updates

- Test the primary task with scripts disabled and after a script fails to load.
- Test Back, Forward, refresh, copied URLs, and links opened in a new tab.
- Interrupt a request. Check that a late response cannot replace newer content or move focus away from the current task.
- Verify supported browser behavior with current primary documentation.
