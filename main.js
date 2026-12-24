const { Plugin } = require("obsidian");

// Obsidian has no setting for this. `view.backlinks` and `setUnlinkedCollapsed` are not part
// of its public API, so an update may remove them. The plugin then does nothing.
module.exports = class ExpandUnlinkedMentions extends Plugin {
	onload() {
		// Last note expanded in each backlinks section. Collapsing it by hand lasts until another note is opened.
		this.expanded = new WeakMap();
		const run = () => this.expandAll();
		this.app.workspace.onLayoutReady(run);
		this.registerEvent(this.app.workspace.on("file-open", run));
		this.registerEvent(this.app.workspace.on("layout-change", run));
	}

	expandAll() {
		for (const { view } of this.app.workspace.getLeavesOfType("markdown")) {
			const section = view.backlinks;
			if (!view.file || typeof section?.setUnlinkedCollapsed !== "function") continue;
			if (this.expanded.get(section) === view.file) continue;
			this.expanded.set(section, view.file);
			section.setUnlinkedCollapsed(false, false);
		}
	}
};
