# Reuse and Publication

## Choose the smallest useful boundary

- For an asset set, keep the models or sprites, materials, textures, rigs, animations, relevant import settings, and reusable scenes together where practical. Document units, orientation, animation names, or attachment points when consumers need them. Keep game-specific settings in the game that uses the set.
- For a system such as a town generator, let the caller provide its configuration and required dependencies. Give the caller the generated result through a small interface. Keep campaign state, game UI, and game-specific content in the caller.
- For a candidate within one game, a feature directory is usually sufficient. Follow the destination project's layout. Avoid moving unrelated files to prepare for a possible release.
- For a separately installable addon or pack, consider `addons/<asset_name>/` as the package root. Use a distinct name that avoids collisions with other addons. Add an `EditorPlugin` and `plugin.cfg` only when editor integration requires them. A standalone demo or template can use its own `project.godot`.

Keep the dependencies directed from game integration to the reusable files. Check explicit and dynamic `res://` references. Check autoloads, input actions, groups, audio buses, renderer requirements, and plugins when they affect portability. Document requirements that consumers must configure. Preserve required source files, UID sidecars, and import settings for the supported engine. Exclude the generated `.godot/` cache from the package.

## Prepare an actual release

1. Identify which files belong in the package. Record the origin and redistribution terms of code, art, fonts, audio, and other third-party files. Preserve required credits. Record AI use for applicable disclosure.
2. Document supported Godot versions, setup steps, dependencies, and a minimal use example. Include the license and required notices in the files consumers receive.
3. Import the exact package into a clean compatible Godot project. For a standalone project, open a clean copy. Run the demo or instantiate the assets. Confirm that resource paths resolve without the original game. Exercise any required editor integration.
4. Check the current [Godot Asset Store submission guidance](https://docs.godotengine.org/en/stable/community/asset_store/submitting_to_asset_store.html). Use the correct asset type. Confirm the current requirements for licensing, packaging, and AI disclosure before submission.

Use the [editor plugin guide](https://docs.godotengine.org/en/stable/tutorials/plugins/editor/making_plugins.html) when the asset extends the Godot editor.
