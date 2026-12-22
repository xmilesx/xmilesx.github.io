/* Superlative* hub site (draft): state filter, free-sheet sign-up placeholder, copy link, held checkout buttons. */
{
  const $ = id => document.getElementById(id);

  // Phone header: the Menu button opens and closes the page links. Escape closes it.
  const nav = $('nav'), menu = nav?.querySelector('.menu');
  if (menu) {
    menu.hidden = false;
    const set = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    menu.addEventListener('click', () => set(!nav.classList.contains('open')));
    addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); menu.focus(); } });
  }

  // Shop by state: filter the list as the parent types.
  const q = $('q'), list = $('slist'), none = $('none');
  if (q && list) {
    const run = () => {
      const v = q.value.trim().toLowerCase();
      let shown = 0;
      for (const li of list.children) {
        const hit = !v || li.dataset.n.includes(v);
        li.hidden = !hit;
        if (hit) shown++;
      }
      if (none) none.hidden = shown > 0;
    };
    q.addEventListener('input', run);
    run();
  }

  // Free sheets: no backend yet. Check the email, then show the thank-you. Nothing is sent or saved.
  const form = $('sign'), thanks = $('thanks');
  if (form && thanks) {
    const email = $('email'), err = $('email-err');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
      err.textContent = ok ? '' : 'Enter an email address such as name@example.com.';
      email.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok) { email.focus(); return; }
      form.hidden = true;
      thanks.hidden = false;
      thanks.focus();
      form.reset();
    });
    $('again')?.addEventListener('click', () => { thanks.hidden = true; form.hidden = false; email.focus(); });
  }

  // Copy this page's link (works only from a click; some viewers refuse it).
  const copy = $('copy'), copied = $('copied');
  if (copy) {
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(location.href); copied.textContent = 'Link copied.'; }
      catch { copied.textContent = 'Copy did not work here. The link is in the address bar.'; }
    });
  }

  // Checkout buttons are placeholders until the store opens.
  for (const b of document.querySelectorAll('[data-hold]')) {
    b.addEventListener('click', () => {
      b.textContent = 'Draft: the store is not open yet';
    });
  }
}
