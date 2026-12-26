# Worked decisions

These are illustrative applications of the skill. Each scenario changes one constraint that should change the design.

## Sonora

Open [index.html](../assets/sonora/index.html) in a browser with its sibling files intact. No server, package manager or network is needed. Choose Play to start locally synthesized sound. The interface is in English. Use the sliders icon at the top right to open display settings.

**Apply** · Treat the landscape as content. Keep the title and scene description in the open sky where possible. Put only playback commands on the floating surface. The selected thumbnail has an outline and a sound mark, independent of color. Settings use a stable reading surface. The glass is a CSS approximation.

Inspect [style.css](../assets/sonora/style.css) for material, responsive layout and contrast, or [player.js](../assets/sonora/player.js) for input, audio and state. Try these changes one at a time.

**Sheet palette** · Sonora initializes the sheet from the system appearance. Select Dark to compare a charcoal base (`#1C1C1E`), raised groups (`#2C2C2E`) and white labels. Gray secondary text separates hints from choices. Orange marks completion or the selected timer. Green and thumb position indicate an enabled switch. These values belong to this demo. Use the host's semantic styles for a native implementation.

| Input | Observable result |
|---|---|
| Switch from Dusk to Forest and back with the arrow keys | The title changes contrast, the scene selection follows, and the control positions remain stable. |
| Drag horizontally across the landscape, then press Escape or release before the threshold | The preview clears. The selected scene and its audio stay unchanged. A longer drag commits on release. Buttons offer the same destinations. |
| Start playback, open the speaker, mute and dismiss the volume control | The output meter settles to a line. Pause remains available. Restoring sound restores the previous level. |
| On a narrow screen, drag the sheet header down slightly, then farther | A short pull restores the sheet. A longer pull dismisses it. The close or completion button also dismisses it. |
| Compare Glass and Solid, then choose Large | The surface changes independently of text scale. Check a narrow viewport and long titles for overlap. |
| Enable Reduce Motion during playback | Background drift and meter updates stop. Audio, explicit controls and the countdown still work. |
| Set the timer to one minute | Remaining time and a ring count down. At expiry, the audio fades and the Play action returns. |

For other hosts, keep these state transitions where useful. Choose their own typography, spacing, input thresholds and rendering costs. Photographs are linked in the settings panel and used under the [Unsplash License](https://unsplash.com/license).

## A library on iPhone, iPad and Mac

**Brief** · People browse saved recordings and create a playlist. The draft uses three identical tabs labeled Library, New Playlist and Favorites.

**Decision** · Library ∧ Favorites are places. New Playlist is a command. Move it to the library toolbar. Open a short naming sheet with Cancel and Create. Leave Favorites available when empty and explain how to favorite a recording.

- Compact ⇒ list → recording detail → Back to the same row. The title wraps above the duration at large type.
- Wide ⇒ sidebar selection → list → detail as space permits. Collapse columns without losing the current recording. On Mac expose the command through the menu and support keyboard selection.
- Save failure ⇒ keep the draft name, announce the problem and offer Retry. On success, return focus to a useful destination.

**Test** · Select a recording, narrow the window, return, enlarge text, then retry a failed save. Expect the selected item to remain identifiable, the full title to be reachable and only one playlist to be created.

## Media player with changing light

**Brief** · Playback controls float over a video. A transcript and chapter list appear beside it.

**Decision** · Video stays unobstructed where possible. Keep the transcript and chapters readable on stable surfaces. Start with system playback controls. For custom controls over media, compare clear and regular material on bright subtitles, a white frame and a dark scene. If contrast varies too much, strengthen separation locally. Resist adding blur to each chapter.

**Test** · Pause on the worst frame. Enable reduced transparency and motion. Verify Play, elapsed time and selection remain legible and operable with no animated cue.

## Apple-inspired machine panel in a game

**Brief** · The host requires its own fonts, a dark palette, keyboard navigation and no glass. The panel contains a machine name, availability, power, a start action and a fault message.

**Decision** · Use a single aligned heading and status line. Keep values and units in stable columns. Put the corrective action beside a fault. Use the existing focus treatment, controls and type metrics. Keep the host's opaque surfaces. Use a text label with the warning symbol.

**State** · Start → immediate pressed state → awaiting server → running only after acknowledgment. Rejection ⇒ show the reason and restore available actions. A local animation never supplies a reading or confirms work.

**Test** · At the largest supported UI scale, use a long translated fault message and keyboard-only input. Check that the action remains reachable, focus returns after dismissal and a rejected start never displays Running. Record a prototype check separately from an in-game test.
