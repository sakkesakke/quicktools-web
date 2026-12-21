// Public illustration only. No network, storage or real form submission.
const section = document.querySelector('[data-local-intake]');
if (section) {
  const form = section.querySelector('form');
  const preview = section.querySelector('[data-preview]');
  const list = preview.querySelector('dl');
  const heading = preview.querySelector('h3');
  const clear = () => { preview.hidden = true; list.replaceChildren(); };
  form.addEventListener('input', clear);
  form.addEventListener('reset', clear);
  form.addEventListener('submit', event => {
    event.preventDefault();
    clear();
    const fields = [...form.querySelectorAll('label')];
    if (!form.checkValidity() || fields.some(field => !field.querySelector('input').value.trim())) {
      for (const field of fields) {
        const input = field.querySelector('input');
        if (!input.value.trim()) { input.value = ''; input.reportValidity(); input.focus(); break; }
      }
      return;
    }
    for (const field of fields) {
      const term = document.createElement('dt');
      const value = document.createElement('dd');
      term.textContent = field.querySelector('span').textContent;
      value.textContent = field.querySelector('input').value.trim();
      list.append(term, value);
    }
    preview.hidden = false;
    heading.focus();
  });
  section.hidden = false;
}
