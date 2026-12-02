---
name: make-repo-agent-legible
description: >-
  Audit or repair missing, obsolete, or hard-to-find guidance for coding agents in a repository. Use when agents repeatedly miss an authoritative source, architecture boundary, workflow, or check.
---

# Make Repository Agent Legible

## Workflow

1. Establish the repository scale and type. Preserve effective documentation conventions. Do not add a large document tree to a small package.
2. Read the entry documents, instructions, document indexes, build configuration, test configuration, CI configuration, and a representative code sample.
3. Use the rubric to audit navigation, authoritative-source ownership, architecture, enforcement, task history, runtime inspection, and maintenance controls.
4. Separate roles:
   - `README.md`: purpose, audience, minimum useful workflow, boundaries, and links to detailed information.
   - `AGENTS.md`: short coding-agent guide, repository constraints, validation commands, and task routing.
   - Detailed repository documents: maintained architecture, operations, quality, decisions, and plans. Add them only when the repository needs them.
5. Select the smallest artifact or check that prevents the most repeated search work. Link to the authoritative source instead of duplicating it.
6. Move important knowledge from outside the repository into versioned artifacts only when verified. Mark inaccessible or uncertain knowledge as unknown. Do not reconstruct it from assumptions.
7. Use automated enforcement for repeated constraints when the verified benefit is greater than the cost. Make each failure message explain the recovery action.
8. Validate links, commands, ownership boundaries, and relevant runtime paths. Report what remains outside the repository or unenforced.

For an audit-only request, inspect and report without editing. For implementation, keep changes proportional to the repository and preserve unrelated documentation.

For Markdown, report any missing Perfect Doc configuration or offline check. Read [documentation checks](references/documentation-checks.md) when setup, repair, or verification is in scope.

## Decisions

- Prefer a short repository guide to a long instruction document.
- Add architecture, operations, decision, or plan artifacts only when the repository's scale and work patterns justify maintaining them.
- Keep each fact in one authoritative location. Use indexes and cross-links for discovery.
- Move recurring rules from prose only when enforcement has a verified net benefit. Use helpers, structural tests, linters, or CI.
- Include runnable commands, repeatable reproductions, logs, and inspectable state when static documents are not sufficient.

## Resources

- Read [references/legibility-rubric.md](references/legibility-rubric.md) when auditing and prioritizing gaps.
- Read [references/artifact-patterns.md](references/artifact-patterns.md) only when you select or implement repository artifacts and enforcement.
- Read [examples/legibility-audit-output.md](examples/legibility-audit-output.md) when preparing a concrete audit report.
