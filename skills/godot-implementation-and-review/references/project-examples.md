# Godot Project Examples

## Godot guidance

- [Project organization](https://docs.godotengine.org/en/stable/tutorials/best_practices/project_organization.html) explains why teams often group assets with their scenes. Choose the grouping that makes the feature and its dependencies easy to find.
- [Scene organization](https://docs.godotengine.org/en/stable/tutorials/best_practices/scene_organization.html) explains how to assemble scenes and supply dependencies. Use it to review reusable scenes and their callers.
- [Resources](https://docs.godotengine.org/en/stable/tutorials/scripting/resources.html) explains resource loading and reuse. Use it when two scene instances can reference the same resource.
- [Autoloads versus regular nodes](https://docs.godotengine.org/en/stable/tutorials/best_practices/autoloads_versus_regular_nodes.html) explains how global access affects ownership.
- [Command line tutorial](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html) documents import, headless, scene, and export options. Match the options to the installed engine and the check.

## Public projects

Inspect a small part of each project. Use the examples to compare choices. Check the source revision and applicable license before adopting anything.

| Project | What to inspect |
| --- | --- |
| [Godot 2D Platformer Demo](https://github.com/godotengine/godot-demo-projects/tree/master/2d/platformer) | Compare the `player/`, `enemy/`, and `level/` directories with the single-player and split-screen entry scenes. Look for feature files shared by both entry points. |
| [GDQuest Open RPG](https://github.com/gdquest-demos/godot-open-rpg) | Compare the `combat/` and `overworld/` directories with shared assets. Use this example to identify feature boundaries in a larger demo. |
| [Kenney Starter Kit 3D Platformer](https://github.com/KenneyNL/Starter-Kit-3D-Platformer) | Compare `objects/`, `scenes/`, and `models/` in a standalone project. Its README also identifies separate terms for code and media. |
| [Godot XR Tools](https://github.com/GodotVR/godot-xr-tools) | Compare `addons/godot-xr-tools/` with the project that demonstrates it. Use this example to see what a consumer can install. |

## Local case study

An aircraft game examined for this skill has a small launch scene. Its root script assembles game systems in code. Its aircraft model loader instantiates imported GLB scenes. The loader has separate paths for gameplay models and showcase models, and applies optional propeller behavior after instantiation.

This case shows why a review must follow script-created nodes and dynamic resource paths. A scene-only review would miss those dependencies. If a model set becomes a publication candidate, start by finding the files and import settings it needs. Decide which model behavior belongs in the package. Leave game-specific controls, combat logic, and menus in the game. Check the model set in a separate viewer before making a portability claim.

This observation guides the review. It does not establish that the layout is a general Godot convention or that the assets are ready for publication.
