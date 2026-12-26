# Commands · Command surfaces and action density

## priority · Decide what stays visible
[D] Record verb, target, scope, enabledWhen, effect, shortcut and recoverability for each command. Never imply that an entry without a handler works. Specify an action contract for new designs. In existing projects, reuse the original Command and validation.
- Global commands belong to the window or product. Object commands follow the selection set. Text commands follow the text selection. A local Clear action belongs to its field. When neighboring verbs have unclear scopes, include the object name or count.
- Frequent and essential ⇒ keep visible at the first level. High risk and infrequent ⇒ move to a named menu and retain a recovery path pending acknowledgment. Mutually exclusive options ⇒ radio group. Use a split button only for a real default action with related variants.
- Space budget ≔ available command bar width − fixed host controls − required actions − estimated overflow control width. Move whole logical groups into “More” and keep separators away from both ends. Each item must have exactly one reachable entry before and after the move. Preserve keyboard access and visible names.
- Show default commands with no selection and commands available for the object with a single selection. For multiple objects, find shared capabilities first. If only some objects qualify, show the actual scope clearly. Never silently expand or narrow it. Explain why an action is unavailable.
- Keep frequent actions in place when context changes the command bar. Avoid swapping in a risky button under the pointer as selection changes. Compact icons can use a Tooltip for the action and shortcut. Keep a visible equivalent available for touch.
- Always demonstrate whether users can find the most common action on the current object directly. If a persistent primary action loses too much space, rearrange search, metadata and infrequent commands first.

## keys · Keyboard, mouse and touch
[M] Keyboard accelerators invoke commands directly. Access keys help users discover commands through the UI hierarchy. Host key bindings take precedence.
[D] Implement each command once. Menus, buttons and shortcuts must call the same guard. Declaring a shortcut alone leaves it unimplemented.
- Tab/Shift+Tab moves focus between groups. Arrow keys move within a fully implemented composite group. The Menu key or Shift+F10 can open contextual actions. Each Esc closes the topmost transient layer. Declare an ARIA toolbar only after implementing its complete interaction pattern.
- Check Ctrl+S, Ctrl+F, Ctrl+P and Ctrl+W against product conventions. On the web, let the browser handle its own keys unless an explicit override has a usable alternative. Check localized Alt mnemonics for conflicts. Derive displayed hints and actual bindings from one source.
- Editors, code areas, IMEs and screen readers have priority keys of their own. Before handling a key combination, check the active element, isComposing, repeat, defaultPrevented, active modal and read-only permissions. Enter during IME composition must never send a message.
- Set a drag threshold and cancel the candidate click once it is crossed. Indicate move, copy or prohibited before release. Esc / pointercancel / lost capture ⇒ restore the original state. Provide equivalent menu or keyboard actions.

## menus · Menus and flyouts
- Use menu for actions, listbox/combobox for choosing values, popover/flyout for a local form and dialog only for decisions. Ordinary navigation links can use disclosure. Avoid unnecessary menu semantics.
- The anchor and overlay belong to the same target. Flip or offset near display edges and define a maximum height and scroll area. Allow diagonal pointer movement into hover submenus. Keep them open once focus enters.
- On open, show checks, radio choices, shortcuts and availability. Follow native behavior for arrow keys, Home/End, Enter and Esc. Restore focus to the trigger on close. If it moved to overflow, focus its new equivalent.
- Make the target clear when right-clicking a row. Clicking a selected member usually preserves the set. For an unselected member, update context according to the product contract first. Show the real target in the menu title or count. Offer only container actions in empty space.
