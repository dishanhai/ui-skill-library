# Worked decisions

These are illustrative applications of the skill. Each scenario changes one constraint that should change the design.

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
