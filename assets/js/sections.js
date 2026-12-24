(function () {
  const links = Array.from(document.querySelectorAll('.sections a'));
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const header = document.querySelector('.mast');
  let active;
  function update() {
    const boundary = header.offsetHeight + 48;
    let index = 0;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= boundary) index = i;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      index = links.length - 1;
    }
    if (active === links[index]) return;
    if (active) active.removeAttribute('aria-current');
    active = links[index];
    active.setAttribute('aria-current', 'location');
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  update();
})();
