---
name: property-based-testing
description: >-
  Add or extend property-based tests in the regular test suite for a named feature or functional area. Use for requests such as "test the uploading system" or "test the UI rendering code" when a rule must hold across many inputs, operation sequences, or state changes. Also use for explicit requests for property tests, invariants, round trips, or comparisons with a reference model. Skip requests limited to running existing tests, checking one specified example, reviewing visual design, or measuring performance.
---

# Property-Based Testing

## Select the property

1. Identify the feature or functional area in the request. Follow its behavior across modules when necessary.
2. Read the acceptance criteria, public interfaces, and tests for that behavior. Find the command that runs those tests in the regular suite.
3. Compare the existing assertions and generated cases with the expected behavior. Select a missing rule or a missing interaction. If existing tests already cover the request, run them and report the evidence.
4. State the rule in terms of an observable result. Derive the expected result from the contract. Use a simple independent model when the result depends on prior operations. Avoid computing the expected result with the production helper under test.

## Extend the regular suite

- Start with the existing tests on every run. Extend a generator, model, or assertion when it serves the same property. Add a test beside the existing tests when it checks a different rule. Preserve useful examples and regression cases.
- Use the project's test runner and property-testing tools. If the input space is small, the existing runner can enumerate it. Keep the test in the normal test discovery path.
- Generate cases that reach the behavior in the rule. For a resumable upload, vary the interruption point and retry the same upload. Compare the completed bytes with the original input when the contract promises recovery.
- For a list that updates after edits, generate insertions, changes, and removals. Compare the visible rows and their order with the expected list. Use the public rendering interface.
- Inspect sample cases for the interactions the rule requires. Adjust the generator if those interactions occur too rarely. Isolate state between cases. Bound case size and execution time for the regular suite.

## Verify the result

Run the focused tests during development. Reduce a failure to a small input or sequence that reproduces it. Check the contract and the test assumptions before reporting a defect. Retain a confirmed case in the regular suite so it runs on future changes. If the request includes a fix, verify that the case fails before the fix and passes after it.

Run the regular suite command that includes the new or changed tests. Report the property, the coverage added, the command and result, and any relevant behavior that still needs a test.
