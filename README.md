# Expand Unlinked Mentions

An Obsidian plugin that expands *Unlinked mentions* below a note when the note is opened. Obsidian keeps this section collapsed in new tabs and has no setting for it.

Collapsing the section by hand lasts until another note is opened in the same tab. The plugin has no settings and makes no network requests.

## Requirements

- Obsidian 1.13.0 or newer. Tested on the desktop with 1.16.2, not tested on mobile.
- *Settings → Backlinks → Backlinks in document* turned on.

## Install

1. Copy `main.js` and `manifest.json` to `<vault>/.obsidian/plugins/expand-unlinked-mentions/`.
2. Restart Obsidian and turn the plugin on in *Settings → Community plugins*.

## How it works

The plugin runs when the layout is ready, a note is opened or the layout changes. For each open note it calls `view.backlinks.setUnlinkedCollapsed(false)` once.

`view.backlinks` is not part of Obsidian's public API. If an update removes it, the plugin does nothing and the section stays collapsed.

There is no build step: `main.js` is the source.

## Release

Set `version` in `manifest.json`, then create a GitHub release whose tag equals that version, without a `v` prefix. Attach `main.js` and `manifest.json`.
