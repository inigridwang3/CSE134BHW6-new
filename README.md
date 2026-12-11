# Inigrid Wang — Portfolio

A portfolio for recruiters and hiring managers at creative and entertainment companies, built with **Eleventy (v3)**. One build produces every page.

- **Deployed site:** https://cse134bhw6-new.netlify.app/
- **Project index:** https://cse134bhw6-new.netlify.app/projects/
- **Web Component page:** https://cse134bhw6-new.netlify.app/projects/repo-activity-widget/

## Build and Preview

- **Node version:** Node.js `22` (tested on Node `22`; `netlify.toml` pins `NODE_VERSION = "22"`)
- **Install:** `npm ci`
- **Build:** `npm run build`
- **Preview:** `npm run preview` (Eleventy dev server at `http://localhost:8080/`), or serve the output with any static server, for example `npx http-server _site`
- **Output folder:** `_site/`
- **Hosting (Netlify):** Build command `npm run build`, publish directory `_site` (also configured in `netlify.toml`). Any static host works by uploading the contents of `_site/`.

## Project Structure

```text
eleventy.config.js        generator config, `projects` collection, date filter
package.json / package-lock.json
netlify.toml
src/
  _data/site.js           site name, repo, and navigation items (single source for nav)
  _includes/              base.njk (layout), nav.njk, footer.njk, project.njk (detail template)
  projects/*.md           collection source: one Markdown file per project
  projects/projects.json  gives every project the detail layout and URL pattern
  projects.njk            generated index at /projects/
  index.md about.md contact.md readings.md experiments.md
  assets/css/style.css
  assets/js/              theme.js, repo-activity.js (Web Component), form.js, explorer.js
docs/                     AI review screenshots used in the walkthrough
```

## Rebuild checks (Parts 1 and 2)

**Shared layout edit.** The footer lives in `src/_includes/footer.njk` (navigation in `src/_includes/nav.njk` and `src/_data/site.js`). Change the footer text, run `npm run build`, and the change appears on every page, for example:
[Home](https://cse134bhw6-new.netlify.app/), [Projects](https://cse134bhw6-new.netlify.app/projects/), [About](https://cse134bhw6-new.netlify.app/about/), [Contact](https://cse134bhw6-new.netlify.app/contact/), [Readings](https://cse134bhw6-new.netlify.app/readings/).

**Add a collection entry.** The collection source is `src/projects/*.md` (front matter: `title`, `date`, `summary`, `role`, `stack`, `topics`). Add a new `.md` file there and rebuild. Nothing else needs to change:
- [Index](https://cse134bhw6-new.netlify.app/projects/) lists the new entry.
- Its detail page appears at `/projects/<file-name>/`, for example [AquaQuest](https://cse134bhw6-new.netlify.app/projects/aquaquest/).

## Portfolio Walkthrough

### 1. Visitor task and design decisions

- **Visitor and task:** A recruiter or hiring manager wants to see what I've built and decide whether I'm worth contacting. The component supports a specific sub-task: judging whether a project is actively maintained.
- **Path from the homepage** (https://cse134bhw6-new.netlify.app/): the "See my projects" button or the **Projects** link in the nav leads to `/projects/`; from there the visitor opens "Repository Activity Widget" (or "Portfolio Eleventy Migration" / "Responsive Layout and Theme Polish", which also include it). The visitor uses the **Compact view** button, then **Try again** if the request failed.
- **Placement:** `<repo-activity>` sits at the bottom of project detail pages under the heading "Is this project still active?". That is where a visitor has just read about a project and wonders whether it is current. It lists the latest commits and links to the full history.
- **Files:** shared layout `src/_includes/base.njk` with `nav.njk` and `footer.njk`; page content in `src/*.md` and `src/projects/*.md`; the detail template `src/_includes/project.njk`; the component `src/assets/js/repo-activity.js`; its styles at the end of `src/assets/css/style.css`.
- **Build time vs. browser:** At build time Eleventy generates all HTML: the nav, the index, each detail page, and the component's tag with a fallback link. In the browser, `repo-activity.js` fetches commits from `https://api.github.com/repos/<repo>/commits?per_page=5`, renders them, and handles the toggle and retry. Only the commit list depends on the network.

### 2. Testing and failure recovery

On the deployed site at `/projects/repo-activity-widget/`:

- **Success:** the panel shows "Loading latest commits…", then a list of the latest five commits with author and date (rendered in `update()` with `textContent`).
- **Blocked request:** with the request blocked in DevTools (Network → block `api.github.com`) and the page reloaded, the status line reads "Couldn't load commits (…). Check your connection and try again." and a **Try again** button appears. The error comes from the `catch` in `load()`.
- **Unblock and retry:** after unblocking, pressing **Try again** calls `load()` again and the list appears without a page reload.
- **Keyboard:** the Compact view button and Try again button are real `<button>` elements with a visible focus outline (`:focus-visible` in `style.css`).
- **JavaScript disabled:** the nav, project index, and detail pages are plain generated HTML. Inside `<repo-activity>` the markup in `project.njk` contains a paragraph with a link to the GitHub commit history. `build()` replaces it only when JavaScript runs. (The theme and compact buttons depend on JS and are not shown or needed.)

### 3. Technical explanation — Option A (static rendering)

Take `/projects/aquaquest/`. Its HTML is generated when I run `npm run build` (on Netlify, during the deploy), not when the visitor requests it. Eleventy reads `src/projects/aquaquest.md`, applies `src/_includes/project.njk`, which uses `base.njk`, and writes `_site/projects/aquaquest/index.html`. Before any JavaScript runs, a visitor can already read the title, summary, date, role, stack, the Markdown body, the full navigation, the footer, and the "Back to all projects" link. The only thing added by JavaScript is the theme toggle button (`theme.js`); this page has no Web Component.

### 4. Changed requirement — Option B (a teammate who knows Markdown adds entries)

- **Design decision:** The teammate should only need to create one `.md` file and get clear feedback if something is missing. Today, a missing field silently produces a blank summary or a blank date.
- **Technical approach:** Define the required fields in one place: `eleventy.config.js`. Add a `projects` collection step that checks each entry's `data` for `title`, `summary`, `date`, `role`, and `topics` and throws an error naming the file and the missing field, so `npm run build` fails with a readable message instead of publishing an incomplete page. I would also add a `src/projects/_template.md.example` showing the fields. The index (`src/projects.njk`) and template (`src/_includes/project.njk`) would not change.
- **Tradeoff:** A strict build can block a deploy over a small mistake, and the validation is custom code I'd have to maintain. A schema library or Eleventy's data validation would be more standard but adds a dependency.
- **Verification:** add a test entry without `summary` and confirm the build fails with the file name; add the field and confirm the build passes and the entry shows up on `/projects/`.

### 5. AI code review

The screenshots below show the AI's review of my earlier Web Component (`project-panel.js` from HW5, which I replaced with `src/assets/js/repo-activity.js` in this version):

![AI review, part 1](docs/AIReview1.png)
![AI review, part 2](docs/AIReview2.png)

- **What it recommended:** It praised building the DOM once and updating it afterwards, and suggested separating state/data logic from DOM and storage side effects, for example a single state-update helper instead of calling `this.render(); this.setupListeners();` after each fetch.
- **Against my code:** In the earlier version `setupListeners()` was an empty method that was still called after every render, which supports the criticism. In the current `repo-activity.js`, that redundancy is gone: `build()` runs once, and `update()` is the only place that touches the DOM. Preference reading and writing are already isolated in `loadPreference()` and `savePreference()`.
- **Decision: revise.** I already adopted the main point (removed the empty method and the repeated calls). I would not add a larger state-management abstraction because the component has one fetch and one attribute, so it would add indirection without a real benefit. Before changing anything further, I would check: (1) the build passes; (2) the commits load; (3) the toggle button flips `compact` and the choice survives a reload; (4) a blocked request shows the error and Try again recovers.

## Extra credit — Project topic filter (single-page app)

Live at https://cse134bhw6-new.netlify.app/experiments/ (source `src/experiments.md` + `src/assets/js/explorer.js`).

- **Submit handler:** `form.addEventListener("submit", …)` in `explorer.js` calls `event.preventDefault()`, then `submitInputs()`.
- **Request:** `fetch("https://api.oq-134b.site/validate-inputs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ inputs: { topic, project } }) })`.
- **Result:** the code checks `response.ok`, reads the JSON, uses `data.inputs.topic` in `renderMatches()`, and switches views with `showView("result")` without a reload. HTTP 400 and network failures show a message and a **Retry request** button.
- **URL and history:** `?topic=…&project=…` is kept in sync with `history.pushState`; `restoreFromLocation()` runs on load and on `popstate` so refresh, a pasted link, and Back/Forward restore the view. An empty result shows a "No portfolio projects matched" message.
- **The project catalog** is generated at build time from `src/projects/*.md` into a JSON block in the page, so new entries are searchable automatically.
- **Without `preventDefault()`:** the browser would perform its default form submission, a full navigation to the form's URL, so the page would reload and the `fetch()` result view would never be shown.
