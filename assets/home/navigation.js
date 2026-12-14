const $ = selector => document.querySelector(selector);
const translate = (es, en) => document.documentElement.lang === 'es' ? es : en;
const nav = $('#menu');
const toggle = $('.toggle');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
}
toggle.addEventListener('click', () => {
  setMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelector('header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});

const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => $(link.hash));
function updateNavigation() {
  const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .36);
  links.forEach((link, i) => {
    if (index === i) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();

function whatsapp(message) {
  return 'https://wa.me/573028289997?text=' + encodeURIComponent(message);
}

// Preserve the selected language across the home and service pages.
function initLanguage(render) {
  const localized = document.querySelectorAll('[data-en]');
  const langButtons = document.querySelectorAll('[data-lang]');
  localized.forEach(el => { el.dataset.es = el.textContent; });

  function setLanguage(lang) {
    document.documentElement.lang = lang;
    langButtons.forEach(button => button.setAttribute('aria-pressed', button.dataset.lang === lang));
    localized.forEach(el => { el.textContent = el.dataset[lang]; });
    toggle.setAttribute('aria-label', translate('Menú', 'Menu'));
    $('#pause').setAttribute('aria-label', translate('Pausar movimiento', 'Pause motion'));
    document.querySelectorAll('a[data-local]').forEach(link => {
      link.search = lang === 'en' ? '?lang=en' : '';
    });
    render();
    updateNavigation();
  }

  langButtons.forEach(button => button.addEventListener('click', () => {
    const lang = button.dataset.lang;
    const url = new URL(location.href);
    if (lang === 'en') url.searchParams.set('lang', lang);
    else url.searchParams.delete('lang');
    history.replaceState(history.state, '', url);
    setLanguage(lang);
  }));
  const urlLanguage = () => new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';
  addEventListener('popstate', () => {
    if (document.documentElement.lang !== urlLanguage()) setLanguage(urlLanguage());
  });
  setLanguage(urlLanguage());
}
