---
layout: base.njk
title: Contact
scripts:
  - /assets/js/form.js
permalink: /contact/index.html
---
<h1>Get in touch</h1>
<p>Recruiters and hiring managers from entertainment or design tech companies are welcome to reach out.</p>

<form action="https://httpbin.org/post" method="post" id="contact-form" novalidate>
  <div id="form-error-summary" class="error-summary" aria-live="polite" role="status"></div>

  <div class="form-group">
    <label for="name">Name <span class="required-indicator" aria-hidden="true">*</span></label>
    <input type="text" id="name" name="name" autocomplete="name" minlength="1" maxlength="100" required aria-describedby="name-error">
    <div id="name-error" class="field-error" aria-live="polite"></div>
  </div>

  <div class="form-group">
    <label for="email">Email address <span class="required-indicator" aria-hidden="true">*</span></label>
    <input type="email" id="email" name="email" autocomplete="email" required aria-describedby="email-error">
    <div id="email-error" class="field-error" aria-live="polite"></div>
  </div>

  <div class="form-group">
    <label for="comments">Message <span class="required-indicator" aria-hidden="true">*</span></label>
    <textarea id="comments" name="comments" rows="5" minlength="10" maxlength="1000" required aria-describedby="comments-error comments-info"></textarea>
    <div id="comments-error" class="field-error" aria-live="polite"></div>
    <div id="comments-info" class="field-info" aria-live="polite">1000 characters remaining</div>
  </div>

  <input type="hidden" name="possible_bot" value="true">
  <input type="hidden" id="form-errors-input" name="form-errors" value="">

  <button type="submit" class="btn-primary">Send message</button>
</form>
<p><small>All fields are required. The form works without JavaScript; with JavaScript it adds inline validation.</small></p>
