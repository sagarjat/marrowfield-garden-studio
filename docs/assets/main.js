// Mobile menu and the demo contact form. No network requests are made anywhere in this file.

// --- Mobile menu (without JavaScript the links simply stay visible) ---
const toggle = document.querySelector('.nav-toggle');
const header = document.querySelector('.site-header');
if (toggle) {
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('nav-open', open);
  };
  toggle.hidden = false;
  header.classList.add('has-toggle');
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('nav-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
}

// --- Demo contact form ---
const form = document.getElementById('contact-form');
if (form) {
  const summary = document.getElementById('error-summary');
  const result = document.getElementById('result');
  const rules = {
    name: (v) => (v ? '' : 'Enter your name.'),
    email: (v, el) => (!v ? 'Enter your email address.' : el.validity.valid ? '' : 'Enter an email address such as name@example.com.'),
    service: (v) => (v ? '' : 'Choose a service.'),
    message: (v) => (v.length >= 10 ? '' : 'Write at least 10 characters about your space.'),
  };

  const check = (id) => {
    const el = document.getElementById(id);
    const message = rules[id](el.value.trim(), el);
    const error = document.getElementById(`${id}-error`);
    error.textContent = message;
    error.hidden = !message;
    if (message) {
      el.setAttribute('aria-invalid', 'true');
    } else {
      el.removeAttribute('aria-invalid');
    }
    // Keep any permanent hint linked to the field, and add the error while there is one.
    const hint = document.getElementById(`${id}-hint`);
    const described = [hint && hint.id, message && error.id].filter(Boolean).join(' ');
    if (described) el.setAttribute('aria-describedby', described);
    else el.removeAttribute('aria-describedby');
    return message;
  };

  // The list of errors at the top of the form.
  const showSummary = (errors) => {
    const list = summary.querySelector('ul');
    list.replaceChildren();
    summary.hidden = errors.length === 0;
    for (const [id, message] of errors) {
      const link = document.createElement('a');
      link.href = `#${id}`;
      link.textContent = message;
      link.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById(id).focus();
      });
      const item = document.createElement('li');
      item.append(link);
      list.append(item);
    }
  };

  // Once a field has been flagged, update its error as the visitor corrects it.
  const recheck = ({ target }) => {
    if (!(target.id in rules) || target.getAttribute('aria-invalid') !== 'true') return;
    check(target.id);
    if (summary.hidden) return;
    const remaining = Object.keys(rules)
      .map((id) => [id, document.getElementById(`${id}-error`).textContent])
      .filter(([, m]) => m);
    showSummary(remaining);
  };
  form.addEventListener('input', recheck);
  form.addEventListener('change', recheck);

  form.noValidate = true;
  form.querySelector('[type="submit"]').disabled = false;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const errors = Object.keys(rules).map((id) => [id, check(id)]).filter(([, m]) => m);
    showSummary(errors);
    if (errors.length) {
      summary.focus();
      return;
    }

    const preview = result.querySelector('dl');
    preview.replaceChildren();
    for (const el of form.querySelectorAll('input, select, textarea')) {
      const term = document.createElement('dt');
      term.textContent = el.labels[0].textContent;
      const value = document.createElement('dd');
      value.textContent = el.value.trim() || '(left blank)';
      preview.append(term, value);
    }
    form.hidden = true;
    result.hidden = false;
    result.focus();
  });

  document.getElementById('reset-form').addEventListener('click', () => {
    form.reset();
    result.querySelector('dl').replaceChildren();
    result.hidden = true;
    form.hidden = false;
    document.getElementById('name').focus();
  });
}
