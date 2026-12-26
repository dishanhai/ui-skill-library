# Releases and downloads

## index

> Separate Releases and Tags. Date + author + tag → title + state + notes + assets. Use the explicit Latest flag.

- [G] GitHub [separates Releases and Tags at the top of the page](https://docs.github.com/en/repositories/releasing-projects-on-github/viewing-your-repositorys-releases-and-tags). [Latest can be set at publication](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository).
- Put the two tabs on the left and search on the right. Add “Draft a new release” beside search for authorized users. Narrow left rail ≔ release date + author + tag. Thin-bordered right pane ≔ linked title + state + notes + assets. Use a green outlined pill for Latest, warning color for Pre-release and neutral styling for Draft. Label each from the returned state.
- Narrow screens ⇒ move metadata below the title. ≡ Asset expansion state. Tab to the release name. Restore filters and scroll on return. Test badge placement with a new pre-release and an older release still marked Latest. Explain how to create the first release. Offer Clear filters for empty search results.

## detail

> Name + state → publication time + version links → notes + assets. Tag date ≠ release date.

- [G] [GitHub releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) use Git tags pointing to specific positions in repository history. Tag and release dates can differ.
- Heading ≔ release name + state badge, with Edit and More aligned right. Label the next line “Published on” and link author, monospaced tag and short commit ID separately. Order notes by migration warnings ≻ major changes ≻ fixes ≻ acknowledgments. Keep source hierarchy and anchors. Show both tags in the full diff link.
- On narrow screens, wrap long headings and scroll long commands only within code blocks. Move focus from the contents list to the section. Check that sticky navigation leaves the heading visible. Test direct downloads on a release with assets but no notes. Missing comparison endpoint ⇒ omit the broken link.

## assets

> Asset count → file name + platform + size + date. Installer ≠ source archive. Preserve architecture and extension on narrow screens.

- [G] [Release details](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) automatically link ZIP and tarball archives of the tagged source. Each asset shows its creation date.
- Disclosure ≔ chevron + Assets + actual count. Row ≔ file icon → blue file link → size → date, with hairline dividers. Platform installers ≻ checksum files ≻ source archives. Extension alone is ambiguous ⇒ keep the original name and avoid guessing which files are installers.
- On narrow screens, move size and date to line two. Wrap file names while preserving architecture and suffix. Expand with Space and Tab through files sharing a prefix to check full spoken names. Checksums available ⇒ use monospace and confirm copying. Download denied ⇒ identify the affected file and retain other working links.

## publish

> Draft ∨ pre-release ⇒ ¬ Latest. Attach all files before immutable publication. Explain what locks and wait for acknowledgment before navigating.

- [G] For [immutable releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository), GitHub recommends saving a draft, attaching every file and then publishing. Publication prevents adding, deleting or replacing assets. Titles and notes remain editable.
- [G] [Drafts and pre-releases cannot be marked Latest](https://docs.github.com/en/rest/releases/releases#create-a-release).
- Editing order ≔ tag → target for new tags only → title → edit and preview notes → upload queue → release type → actions. Submit a Latest choice only for a full release. Show progress, Cancel and Retry per file. Support keyboard file selection. Preview toggles ≡ notes, selection and uploaded files.
- Use secondary “Save draft” and primary “Publish release”. Failed or pending uploads ⇒ identify blockers. Restate target, visibility and locking consequences at confirmation. Test duplicate tags and timeouts. Keep the draft and verify the remote outcome. Open details only after publication is acknowledged.
