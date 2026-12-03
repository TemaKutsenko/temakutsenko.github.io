document.addEventListener('DOMContentLoaded', () => {
  const supportedLangs = ['ru', 'en', 'jp'];
  const savedLang = localStorage.getItem('garden-lang');
  const initialLang = supportedLangs.includes(savedLang) ? savedLang : 'ru';

  setLanguage(initialLang);

  document.querySelectorAll('.langs span[data-lang]').forEach((btn) => {
    btn.style.cursor = 'pointer';
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang);
    });
  });
});

function setLanguage(lang) {
  localStorage.setItem('garden-lang', lang);
  document.documentElement.lang = lang === 'jp' ? 'ja' : lang;

  // Подсветка активного языка в шапке
  document.querySelectorAll('.langs span[data-lang]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Подмена текста во всех элементах с атрибутами data-ru / data-en / data-jp
  document.querySelectorAll(`[data-${lang}]`).forEach((el) => {
    const translated = el.getAttribute(`data-${lang}`);
    if (translated !== null) {
      el.textContent = translated;
    }
  });
}
