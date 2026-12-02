---
name: perform-clean-refactors
description: >-
  Remove or replace an interface when its old callers can move and its old contract can end. Update affected code, tests, configuration, and documentation together. Use for authorized retirement of existing behavior.
---

# Perform Clean Refactors

## Refactor Directly

1. Confirm that the requested end state permits retiring the old interface. Inspect references, external consumers, stored data, and applicable compatibility policies.
2. Remove or replace the old implementation completely, including obsolete callers, exports, configuration, documentation, fixtures, and tests.
3. Keep a compatibility path only when the user requests it or a demonstrated external or persisted contract requires it. Remove obsolete shims, aliases, and fallbacks when callers can move together.
4. Use one clear concept and code path after the refactor.
5. Preserve tests for behavior that remains. Update tests affected by the new design.
6. Delete tests for removed behavior. Do not add tests whose sole purpose is proving that a removed symbol, command, file, or behavior no longer exists.
7. Run the repository's relevant validation. Report each intentional breaking change.

If an external contract, stored data, or an applicable policy requires continuity, preserve it. When the conflict cannot be resolved within the request, ask for direction before removing the interface.
