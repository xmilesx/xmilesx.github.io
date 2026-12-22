/* Phone header: the Menu button opens and closes the page links. Escape closes it. (From the hub site's site.js.) */
{
  const nav = document.getElementById('nav'), menu = nav && nav.querySelector('.menu');
  if (menu) {
    menu.hidden = false;
    const set = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    menu.addEventListener('click', () => set(!nav.classList.contains('open')));
    addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); menu.focus(); } });
  }
}
