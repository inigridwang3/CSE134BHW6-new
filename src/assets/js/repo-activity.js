/**
 * <repo-activity repo="owner/name">
 * Shows the latest commits of a GitHub repository so a visitor can judge
 * whether a project is maintained.
 *
 * Observed attribute: `compact` (set by #toggle-compact-btn on the page).
 *   compact  -> latest 3 commit titles
 *   expanded -> latest 5 commits with author and date
 * The preference is stored in localStorage and restored on load.
 */
const PREF_KEY = "repo-activity-compact";

class RepoActivity extends HTMLElement {
  static get observedAttributes() {
    return ["compact"];
  }

  constructor() {
    super();
    this.commits = [];
    this.state = "idle"; // idle | loading | success | error
    this.errorMessage = "";
    this.built = false;
  }

  connectedCallback() {
    // Restore saved preference before first render
    this.toggleAttribute("compact", this.loadPreference());
    this.build();
    this.update();
    this.syncExternalToggle();
    this.load();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name !== "compact" || oldValue === newValue) return;
    this.savePreference(this.hasAttribute("compact"));
    this.syncExternalToggle();
    if (this.built) this.update();
  }

  loadPreference() {
    try {
      return localStorage.getItem(PREF_KEY) === "true";
    } catch {
      return false;
    }
  }

  savePreference(isCompact) {
    try {
      localStorage.setItem(PREF_KEY, String(isCompact));
    } catch {
      /* storage blocked: preference just won't persist */
    }
  }

  syncExternalToggle() {
    const btn = document.querySelector("#toggle-compact-btn");
    if (!btn) return;
    const compact = this.hasAttribute("compact");
    btn.setAttribute("aria-pressed", String(compact));
    btn.textContent = compact ? "Show details" : "Compact view";
  }

  async load() {
    if (this.state === "loading") return;
    this.state = "loading";
    this.update();
    const repo = this.getAttribute("repo");
    try {
      const response = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=5`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      // fetch() only rejects on network failure, so HTTP errors are checked by hand
      if (!response.ok) throw new Error(`GitHub responded with HTTP ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) throw new Error("No commits were returned.");
      this.commits = data.map((c) => ({
        message: String(c?.commit?.message ?? "").split("\n")[0] || "(no message)",
        author: String(c?.commit?.author?.name ?? "Unknown"),
        date: String(c?.commit?.author?.date ?? ""),
        url: String(c?.html_url ?? ""),
      }));
      this.state = "success";
    } catch (err) {
      this.errorMessage = err instanceof Error ? err.message : "The request failed.";
      this.state = "error";
    }
    this.update();
  }

  build() {
    if (this.built) return;
    this.innerHTML = ""; // replaces the no-JS fallback
    const repo = this.getAttribute("repo");

    this.statusEl = document.createElement("p");
    this.statusEl.className = "status-message";
    this.statusEl.setAttribute("role", "status");
    this.statusEl.setAttribute("aria-live", "polite");

    this.listEl = document.createElement("ol");
    this.listEl.className = "commit-list";

    this.retryBtn = document.createElement("button");
    this.retryBtn.type = "button";
    this.retryBtn.textContent = "Try again";
    this.retryBtn.addEventListener("click", () => this.load());

    this.linkEl = document.createElement("a");
    this.linkEl.href = `https://github.com/${repo}/commits`;
    this.linkEl.textContent = "View full commit history on GitHub";

    this.append(this.statusEl, this.listEl, this.retryBtn, this.linkEl);
    this.built = true;
  }

  update() {
    const compact = this.hasAttribute("compact");
    this.classList.toggle("is-compact", compact);

    this.retryBtn.hidden = this.state !== "error";
    this.listEl.hidden = this.state !== "success";

    if (this.state === "loading") {
      this.statusEl.textContent = "Loading latest commits…";
    } else if (this.state === "error") {
      this.statusEl.textContent = `Couldn't load commits (${this.errorMessage}). Check your connection and try again.`;
    } else if (this.state === "success") {
      this.statusEl.textContent = compact ? "Latest 3 commits" : "Latest 5 commits";
    }

    this.listEl.replaceChildren();
    if (this.state !== "success") return;
    for (const c of this.commits.slice(0, compact ? 3 : 5)) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.textContent = c.message;
      if (c.url.startsWith("https://github.com/")) a.href = c.url;
      li.append(a);
      if (!compact) {
        const meta = document.createElement("span");
        meta.className = "commit-meta";
        const d = new Date(c.date);
        const when = isNaN(d) ? "" : d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
        meta.textContent = ` · ${c.author}${when ? " · " + when : ""}`;
        li.append(meta);
      }
      this.listEl.append(li);
    }
  }
}

customElements.define("repo-activity", RepoActivity);

// Surrounding page control toggles the observed attribute
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector("#toggle-compact-btn");
  const el = document.querySelector("repo-activity");
  if (btn && el) btn.addEventListener("click", () => el.toggleAttribute("compact"));
});
