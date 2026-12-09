# Approved styles

## Porcelain

Choose [Porcelain](../assets/styles/porcelain/style-guide.html) for tactile desktop tools, media controls, and editors. Use a light tonal surface with raised actions, inset fields, and serif titles. Keep dense lists flat. See the [Atlas demo](../assets/styles/porcelain/demo.html).

## Meridian

Choose [Meridian](../assets/styles/meridian/style-guide.html) for immersive desktop tools and monitoring or control surfaces. Use dark optical glass, straight polished edges, translucent layers, and selective amber illumination. Use an application-specific background. Keep dense text on sufficiently dark panes. See the [Atlas demo](../assets/styles/meridian/demo.html).

## Arcology

Choose [Arcology](../assets/styles/arcology/style-guide.html) for dense desktop workspaces with a midtone appearance. Keep the data flat and orderly. Use offset concrete planes, folded fins, and reflected light between work areas. Choose fin and liquid colors independently. Keep controls legible across palettes. See the [issue tracker](../assets/styles/arcology/demo.html).

All three styles support compact tables and more spacious controls. Copy the selected folder and the adjacent `layout.css` file together. Include `demo.js` beside the layout file only for the interactive sample.

## Select a style

Use an explicitly named entry when available. If a requested name is missing, check project references. Ask for the missing reference if it determines the result. Never claim to use an unavailable style.

For automatic selection, compare the task, audience, intended experience, device scope, density, and appearance requirements. Prefer a style that preserves its identity with few changes. Read only the selected guide and inspect its demo. Use one coherent identity unless the user requests a combination.

## Add an approved style

1. Use the [guide contract](style-guide-contract.md) to verify the guide and demo. Compare them with existing entries. Give each style a distinct identity beyond a palette change.
2. Store the portable guide, CSS, demo, and permitted assets together under `assets/styles/<name>/` in this skill. Use relative paths. Exclude private data and assets without redistribution rights.
3. For each entry, give the name, intended experience, suitable tasks, density, supported devices and appearances, and defining characteristics. Link to its guide and demo.
4. Open both files from their installed location. Check that fonts, assets, and shared styles load.
