# Settings and access management

## shell

> Object path + grouped navigation on the left + main settings. Collapse navigation on narrow screens and keep the current name. Cancel restores focus.

- [G] [Primer NavList](https://primer.style/product/components/nav-list/) stacks links vertically and identifies the current view. Give settings navigation a heading.
- First row ≔ avatar + full account, organization or repository name + link back to the object. Left rail ≈ 240px with muted group headings. Mark the current page with a tinted fill + short side bar + `aria-current="page"`. Add a thin rule below the right-hand title. Space groups ≈ 24px apart and align labels, fields and descriptions on one left edge.
- Main column too narrow for full fields ⇒ collapse navigation into “Settings menu” at the top. ≡ Current page name beside the button. Open by keyboard → choose page → focus the new heading. Cancel returns to the button. Switch objects between identically named settings pages. Check synchronized path, heading and selection, visible focus on return and no stale fields.

## save

> Choose explicit save or autosave per form. Focus the first validation error. Late acknowledgments ⇒ ¬ overwrite newer edits.

- [G] [Primer saving patterns](https://primer.style/product/ui-patterns/saving/) keep autosave and explicit save separate within a form. Save remains focusable and actionable on unchanged or invalid forms. Standard forms place Save at bottom left with Cancel beside it on the right. Dialogs place Cancel then Save at bottom right.
- Explicit save ≔ primary “Save profile” + secondary “Cancel”. Validation failure ⇒ explain fixes below fields, associate each description and focus the first error. During submission ≡ button width. Block duplicate requests and update saved values only on success.
- Group instant toggles separately. Failure ⇒ restore the last confirmed value + offer inline Retry. Simulate delayed saving and type again while waiting. Verify an old acknowledgment preserves the newer Δ and leaving still prompts about unsaved changes.

## permissions

> Identity × grant source × role → effective permissions. Removing direct access ≠ losing all access. Recheck after submission.

- [G] [Organization repository roles](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization) in ascending order of access are Read, Triage, Moderate, Write, Maintain and Admin.
- Access list ≔ search and type filters → avatar + name + unique handle → grant source → role menu → More. Give each role one sentence on its key capability and check the current role. List only roles the server permits granting. Preserve full custom names and link sources for inherited grants. ¬ editable ⇒ static text explaining why.
- On narrow screens, place source and role below the name. Tab should announce “Change Taylor's role”. Explain the Δ and remaining access paths before a downgrade. Cancel ≡ original value. Simulate direct and team grants together. Remove direct access, recompute effective permissions and avoid reporting total loss when one source disappears.

## danger

> Full object name + consequences + recovery limits → verify → cancellable confirmation. Keep initial focus off destructive actions.

- [G] [Delete a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/deleting-a-repository) starts in the Danger Zone at the bottom of General settings. Users read warnings and enter the repository name. Deletion permanently removes team permissions and deletes forks of private repositories.
- Use a thin red outline with neutral row dividers. Put action and consequences on the left and the danger button on the right. Narrow screens ⇒ stack each button under its description. Press → dialog with full object name, recovery limits and affected objects → verify name as required → explicit “Delete this repository” button.
- Initially focus the explanation or Cancel. Enter in the field must never delete directly. Test similar names, Esc and timeouts. Cancel before submission ⇒ return to the trigger without side effects. Unknown outcome ⇒ verify state before enabling Retry.
