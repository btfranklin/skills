---
name: godot-implementation-and-review
description: >-
  Implement, debug, or review a Godot game, addon, or asset pack when Godot-specific behavior matters. Use for scene and node wiring, scripts and signals, shared resource state, runtime lifecycle, asset import, export behavior, or preparation of reusable Godot assets. Skip game design or art creation alone, mechanical edits, and development of the Godot engine itself.
---

# Godot Implementation and Review

## Trace the feature

- Find the relevant `project.godot`. Confirm the project's Godot version, scripting language, and documented checks. Use documentation for that engine version. Confirm the installed editor version before running checks.
- Start with the launch scene or the entry point for the affected feature. Trace one existing interaction through its scene tree, scripts, resources, and callers. Include nodes and connections created by code.
- For an import, export, or packaging problem, start with the failing file or package and the relevant settings. Trace how Godot loads the affected resources.
- Read affected scene instances and their overrides. Inspect exported properties, node paths, signals, groups, and animation tracks when they affect the change. Check relevant project settings such as input actions, autoloads, collision layers, or audio buses.
- Use the closest comparable feature to identify the established pattern. Explain where the change belongs and which existing behavior must continue. Explain a departure from the pattern when the current pattern cannot meet the requirement.

For official guidance and examples, read [Godot project examples](references/project-examples.md).

## Implement or review the change

- Give each scene a clear responsibility. Keep scene-specific state with the scene that owns it. Use an autoload for a system with project-wide responsibility or state that must survive scene changes.
- Check dependencies across scene boundaries. A reusable child can expose a method, signal, or property. Let its caller supply the dependencies. Check for paths that depend on a particular parent or sibling.
- Check resource identity before mutating a resource. Determine whether instances must share the change or each instance needs its own state. Verify the intended ownership with two instances when relevant.
- Check when the engine calls the affected code. Consider initialization order, input handling, physics ticks, pause, and scene changes when they affect behavior. Check what happens to callbacks, timers, or pending work when the responsible node leaves the tree.
- Review the scene and script changes together. Include affected resource references and import settings. Check references before removing or moving files. Include dynamic paths and animation targets when they can refer to the changed item.

When implementing, make the smallest change that fits the architecture and verify it. When diagnosing, reproduce the symptom when possible and trace it to an observed cause. When reviewing, report findings without editing unless authorized. Give each finding a location, the condition that triggers it, and the effect on the game or addon.

## Organize for reuse

Group reusable scenes, scripts, resources, and assets by feature or asset set when this fits the project. Keep game-specific integration in the game. Prefer a small public interface that lets the game pass settings and receive results. Preserve the existing layout when no extraction is needed.

When a feature or asset set has a clear reuse or publication goal, read [Reuse and publication](references/reuse-and-publication.md). Establish the dependency boundary now. Add packaging, an editor plugin, or a separate repository when the work calls for it.

## Verify in Godot

1. Run the project's documented checks. Use its existing test runner. Check engine output for script, resource import, and scene load errors.
2. Exercise the changed behavior from the entry point that uses it. Add an isolated scene check when it can identify a wiring or resource error. Use two instances, a scene reload, or a restart when ownership or lifetime changes.
3. Use a graphical run for changes to controls, visuals, or audio that require direct observation. Use the relevant target export when the change depends on export settings or platform behavior.
4. Report the checks, the observed results, and any verification that remains. Treat an import or a headless launch as evidence only for the behavior that it exercises.
