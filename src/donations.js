const labels = {
  uk: ['Підтримати LogoMend', 'Сайт працює завдяки добровільним донатам. Редактор безкоштовний для всіх.', 'Копіювати', 'Скопійовано', 'Перейти', 'Виділіть і скопіюйте вручну'],
  en: ['Support LogoMend', 'Voluntary donations keep this site running. The editor is free for everyone.', 'Copy', 'Copied', 'Open', 'Select and copy manually'],
  pl: ['Wesprzyj LogoMend', 'Strona działa dzięki dobrowolnym wpłatom. Edytor jest bezpłatny dla wszystkich.', 'Kopiuj', 'Skopiowano', 'Otwórz', 'Zaznacz i skopiuj ręcznie'],
  ru: ['Поддержать LogoMend', 'Сайт работает благодаря добровольным донатам. Редактор бесплатен для всех.', 'Копировать', 'Скопировано', 'Перейти', 'Выделите и скопируйте вручную'],
  de: ['LogoMend unterstützen', 'Freiwillige Spenden halten diese Website am Laufen. Der Editor ist für alle kostenlos.', 'Kopieren', 'Kopiert', 'Öffnen', 'Bitte manuell markieren und kopieren']
};

export async function initializeDonations(language, base) {
  const [title, description, copy, copied, open, manual] = labels[language];
  const section = document.querySelector('#support');
  section.querySelector('h2').textContent = title;
  section.querySelector('p').textContent = description;
  const list = section.querySelector('.support-list');
  let text;
  try {
    const response = await fetch(new URL('donations.txt', base), {cache: 'no-store'});
    if (!response.ok) return;
    text = await response.text();
  } catch { return; }

  for (const line of text.split(/\r?\n/)) {
    if (line.trimStart().startsWith('#')) continue;
    const divider = line.indexOf('|');
    if (divider < 1) continue;
    const name = line.slice(0, divider).trim();
    const value = line.slice(divider + 1).trim();
    if (!name || !value) continue;
    const row = document.createElement('div');
    const caption = document.createElement('strong');
    caption.textContent = name;
    row.append(caption);
    const detail = document.createElement('span');
    if (/^https:\/\//i.test(value)) {
      let url;
      try { url = new URL(value); } catch { continue; }
      if (url.username || url.password || !url.hostname.includes('.') || !/[a-z0-9]$/i.test(url.hostname)) continue;
      detail.textContent = url.hostname;
      const link = document.createElement('a');
      link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = open + ' ↗';
      link.setAttribute('aria-label', open + ' · ' + name);
      row.append(detail, link);
    } else {
      if (!/^[+A-Za-z0-9 .()-]+$/.test(value) || !/\d/.test(value)) continue;
      detail.textContent = value;
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = copy;
      button.setAttribute('aria-live', 'polite');
      let timer;
      button.onclick = async () => {
        try {
          await navigator.clipboard.writeText(value);
          button.textContent = copied + ' ✓';
        } catch {
          const range = document.createRange();
          range.selectNodeContents(detail);
          window.getSelection().removeAllRanges();
          window.getSelection().addRange(range);
          button.textContent = manual;
        }
        clearTimeout(timer);
        timer = setTimeout(() => { button.textContent = copy; }, 3000);
      };
      row.append(detail, button);
    }
    list.append(row);
  }
  if (list.childElementCount) {
    const shortcut = document.querySelector('#supportShortcut');
    shortcut.textContent = '♡ ' + title;
    shortcut.hidden = false;
  }
}
