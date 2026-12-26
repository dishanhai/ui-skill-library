# Direction · Choosing a Microsoft design language

## intent · Identify the user's current task
[M] Fluent 2 provides a cross-platform system for color, spacing, type scales, graphics, motion and interaction. On Windows, the OS and host also constrain window behavior, materials and system controls. Choose the host first, then the work mode.
[D] Identify the product type from the brief, screenshots or actual code. These work modes serve different needs. Microsoft products do not all share a layout.
|Clues|Starting point|Solve first|Avoid|
|---|---|---|---|
|System settings, device management|Windows Settings|Current value, scope, immediate application or explicit save|A large primary button on every row|
|Resources, files, history|Explorer|Where am I? What is selected? What will the next action affect?|An oversized welcome image displacing the list|
|Creation, documents, spreadsheets|Microsoft 365|Content, selection, contextual commands and versions|Moving all commands whenever focus changes|
|Channels, groups, conversations|Teams|Current space, unread position and which message a reply belongs to|Conflating online presence with read status|
|Intelligent assistants, agents|Copilot|Context in use, suggestions and execution state|Polished fake progress and fabricated sources|
|Platform administration, monitoring, diagnostics|Admin console|Scope, time range, anomalies and remedies|A separate card for every number|
|Keep existing branding|host|Change only the specified visual or behavioral layer|Importing the entire Microsoft shell|
If the request gives no design language, choose by product task. A generic request for “Microsoft style” without platform clues ⇒ start with Windows 11 on desktop, Fluent 2 Web in browsers and the host for existing products. Honor explicit historical references such as Windows 95 or Metro without automatically modernizing them.

## hierarchy · Build only the layers you need
- Begin with one sentence identifying what the user is doing, which object it affects and how to verify the result. The window shows location and global state, the sidebar organizes destinations, the page header sets scope, commands offer actions, the body presents objects and the inspector describes the current object. Reserve no space for unused roles.
- Layers ≔ scene backdrop → primary work surface → local controls → transient overlays. Share backgrounds across persistent work surfaces where possible. Avoid giving each minor group its own shadow. A floating surface implies that users can dismiss or move it, or that it occupies space temporarily.
- Information priority ≔ identity and consequences > core action > current value and exceptions > explanation > decoration. Give content priority in reading and editing modes. Keep faults close to the actions that resolve them in diagnostics.
- Establish one primary action per area. When confirmation opens, shift emphasis to that decision. A browsing page with no primary task can use an ordinary command bar. Avoid forcing in a blue button.
- Window relationships, compact spacing, small corner radii, state backgrounds, aligned text and icons, clear keyboard paths and suitable materials make the style recognizable. Remove logos and accent colors for a check. The hierarchy and current state should still be apparent.

## boundaries · Combining styles within constraints
- Assign each layer to one source, e.g. host@layout + Windows@surface + Fluent2@controls. Preserve host navigation direction, button semantics, data order and protocols. Change events only when the request covers interaction.
- Reference images guide structure and mood. Existing code establishes actual capabilities. User specifications take precedence. Do not default to photographic wallpaper, brand logos, real accounts, system permission dialogs or software names.
- Windows apps use a system title area and window model. Browsers generally supply the frame for web content. Never draw an extra set of inert minimize or close buttons. Mark the functional scope of a prototype clearly.
- If a toggle might control a local preference or a remote action, inspect its event handler and persistence path first. Keep effects without supporting evidence as visual examples and explain what is simulated at handoff.
