---
layout: base.njk
title: Experiments
permalink: /experiments/index.html
scripts:
  - /assets/js/explorer.js
---
<h1>Experiments</h1>
<p>Small demos from the quarter, kept separate from the main portfolio. They show HTML features and the HTTP request pattern behind the project filter below.</p>

<section aria-labelledby="explorer-heading">
  <h2 id="explorer-heading">Project topic filter (extra credit single-page app)</h2>
  <p>Demonstrates <code>fetch()</code> with a JSON <code>POST</code>, loading/error/retry states, and shareable URLs (<code>?topic=eleventy</code>) with Back/Forward support. It needs JavaScript; without it, use the <a href="{{ '/projects/' | url }}">project index</a>.</p>

  <div id="explorer-view">
    <form id="project-filter-form">
      <label for="topic-input">Topic or focus area</label>
      <input id="topic-input" name="topic" type="text" placeholder="e.g. eleventy, keyboard, widget" required>

      <label for="project-select">Optional featured project</label>
      <select id="project-select" name="projectSlug">
        <option value="">Any matching project</option>
        {%- for project in collections.projects %}
        <option value="{{ project.fileSlug }}">{{ project.data.title }}</option>
        {%- endfor %}
      </select>

      <button type="submit">Explore topic</button>
    </form>
  </div>

  <div id="status-area" role="status" aria-live="polite"></div>

  <div id="result-view" hidden>
    <div class="result-toolbar">
      <button type="button" id="back-to-form-btn">&larr; Back to explorer</button>
      <button type="button" id="retry-btn" hidden>Retry request</button>
    </div>
    <h3 id="result-heading">Validated topic matches</h3>
    <p id="validated-summary"></p>
    <ul id="matching-projects"></ul>
  </div>
</section>

<section aria-labelledby="html-heading">
  <h2 id="html-heading">HTML feature showcase</h2>
  <h3>SVG</h3>
  <svg width="100" height="50" role="img" aria-label="Black rectangle"><rect width="100" height="50" fill="currentColor"/></svg>

  <h3>MathML</h3>
  <math xmlns="http://www.w3.org/1998/Math/MathML"><mi>E</mi><mo>=</mo><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup></math>
  <p>MathML took a long time to become usable because browsers had fragmented or missing support, which pushed developers toward libraries like MathJax or images. Native cross-browser rendering is now widely available.</p>
</section>

<script type="application/json" id="catalog-data">
[{% for p in collections.projects %}{"slug":{{ p.fileSlug | dump | safe }},"title":{{ p.data.title | dump | safe }},"url":{{ p.url | url | dump | safe }},"summary":{{ p.data.summary | dump | safe }},"topics":{{ p.data.topics | dump | safe }}}{% if not loop.last %},{% endif %}{% endfor %}]
</script>
