import { mkdirSync, writeFileSync } from 'node:fs';

const content = {
  de: {
    privacy: ['Datenschutz', 'LogoMend Web verarbeitet Videos und Bilder mit WebAssembly im Speicher Ihres Browsers. Mediendateien werden nicht an einen LogoMend-Server gesendet.', 'Speichern Sie das Ergebnis, bevor Sie den Tab schließen. Beim Schließen gehen die Sitzungsdaten verloren.', 'Wenn Werbung oder Analysedienste aktiviert sind, können die Anbieter Cookies und technische Daten gemäß ihren eigenen Richtlinien verwenden.'],
    terms: ['Nutzungsbedingungen', 'Bearbeiten Sie nur eigene Videos oder Material, das Sie bearbeiten dürfen. Entfernen Sie keine fremden Urheberhinweise, umgehen Sie keine Schutzmaßnahmen und beachten Sie Urheberrechte, Markenrechte und Plattformregeln.', 'Der Dienst wird ohne Gewähr angeboten. Das Ergebnis hängt vom Format, vom Hintergrund, von Bewegungen und vom Gerät ab. Eine perfekte Wiederherstellung ist nicht garantiert.', 'Bewahren Sie das Original auf. LogoMend erstellt eine Kopie, aber bei Speichermangel kann die Verarbeitung abbrechen.'],
    downloads: ['LogoMend Local für Windows', 'Das Installationsprogramm und die portable Version sind derzeit nicht verfügbar. Sie können den Webeditor ohne Installation verwenden.']
  },
  uk: {
    privacy: ['Приватність', 'LogoMend Web обробляє відео й зображення в пам’яті браузера на вашому пристрої за допомогою WebAssembly. Сервіс не надсилає медіафайли на сервер LogoMend.', 'Збережіть готове відео перед закриттям вкладки. Після її закриття робочі дані редактора втрачаються.', 'Якщо ввімкнено рекламу або аналітику, їхні постачальники можуть використовувати файли cookie та технічні дані відповідно до власних політик.'],
    downloads: ['LogoMend Local для Windows', 'Інсталятор і портативна версія поки недоступні. Ви можете редагувати відео у вебверсії без встановлення.']
  },
  en: {
    privacy: ['Privacy', 'LogoMend Web processes videos and images in browser memory on your device using WebAssembly. Media files are never sent to a LogoMend server.', 'Save your result before closing the tab. Closing it discards the editing session.', 'If ads or analytics are enabled, providers may use cookies and technical data under their respective policies.'],
    terms: ['Terms of use', 'Edit only your own videos or material you have permission to modify. Do not remove third-party attribution, bypass protection or violate copyright, trademark rights or platform terms.', 'The service is provided as is. Results depend on format, movement, background and device capabilities. Perfect restoration is not guaranteed.', 'Keep the original file. LogoMend creates a copy, but processing may stop if memory runs out.'],
    downloads: ['LogoMend Local for Windows', 'The installer and portable version are currently unavailable. You can use the web editor without installing anything.']
  },
  pl: {
    privacy: ['Prywatność', 'LogoMend Web przetwarza filmy i obrazy w pamięci przeglądarki na urządzeniu za pomocą WebAssembly. Pliki nie trafiają na serwer LogoMend.', 'Zapisz wynik przed zamknięciem karty. Po zamknięciu karty sesja edycji zostanie utracona.', 'Jeśli reklamy lub analityka są włączone, dostawcy mogą używać plików cookie i danych technicznych zgodnie ze swoimi zasadami.'],
    terms: ['Warunki korzystania', 'Edytuj tylko własne materiały lub filmy, na których zmianę masz zgodę. Nie usuwaj oznaczeń autorstwa innych osób, nie omijaj zabezpieczeń ani nie naruszaj praw autorskich, praw do znaków towarowych i zasad platform.', 'Usługa jest dostępna w obecnej postaci. Wynik zależy od formatu, ruchu, tła i urządzenia. Nie gwarantujemy idealnego odtworzenia tła.', 'Zachowaj oryginał. LogoMend tworzy kopię, ale brak pamięci może przerwać pracę.'],
    downloads: ['LogoMend Local dla Windows', 'Instalator i wersja przenośna są obecnie niedostępne. Możesz korzystać z edytora w przeglądarce bez instalacji.']
  },
  ru: {
    privacy: ['Конфиденциальность', 'LogoMend Web обрабатывает видео и изображения в памяти браузера на вашем устройстве с помощью WebAssembly. Медиафайлы не передаются на сервер LogoMend.', 'Сохраните результат перед закрытием вкладки. При закрытии данные сеанса теряются.', 'Если включены реклама или аналитика, их поставщики могут использовать файлы cookie и технические данные согласно своим правилам.'],
    terms: ['Условия использования', 'Редактируйте свои видео или материалы, которые вам разрешено изменять. Не удаляйте чужие отметки авторства, не обходите защиту и не нарушайте авторские права, права на товарные знаки и правила платформ.', 'Сервис предоставляется «как есть». Результат зависит от формата, движения, фона и устройства. Идеальное восстановление не гарантируется.', 'Сохраняйте оригинал. LogoMend создаёт копию, но обработка может прерваться при нехватке памяти.'],
    downloads: ['LogoMend Local для Windows', 'Установщик и портативная версия пока недоступны. Вы можете работать в браузере без установки.']
  }
};

for (const [lang, sections] of Object.entries(content)) {
  for (const [section, [title,...paragraphs]] of Object.entries(sections)) {
    const dir = 'public/' + (lang === 'uk' ? '' : lang + '/') + section;
    mkdirSync(dir,{recursive:true});
    writeFileSync(dir+'/index.html', `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | LogoMend</title>
<style>body{max-width:720px;margin:8vh auto;padding:0 24px;background:#f3f5ef;color:#14231d;font:17px/1.65 system-ui}a{color:#1e5a45}h1{line-height:1.2}</style>
</head><body><a href="../">← LogoMend Web</a><h1>${title}</h1>
${paragraphs.map(p=>'<p>'+p+'</p>').join('\n')}
</body></html>\n`);
  }
}
