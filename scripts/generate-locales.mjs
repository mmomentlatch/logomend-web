import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import './secondary-pages.mjs';
import { dictionaries } from '../src/i18n.js';

const source = readFileSync('index.html', 'utf8');
const root = 'https://mmomentlatch.github.io/logomend-web/';
const pages = {
  de: ['Logo oder Wasserzeichen aus Video entfernen', 'Entfernen Sie Wasserzeichen mit Pinsel oder Rahmen, fügen Sie Ihr Logo ein und kürzen Sie Videos kostenlos im Browser. MP4, MOV, WebM und Intro- oder Outro-Bilder.'],
  uk: ['Видалити логотип або водяний знак з відео онлайн', 'Безкоштовно видаляйте водяні знаки з відео, додавайте власний логотип, обрізайте відео за часом та вставляйте заставки. MP4, MOV і WebM у браузері.'],
  en: ['Remove a Logo or Watermark from Video Online', 'Remove video watermarks with a brush or rectangle, add your logo, trim by time and insert intro or outro images for free. Edit MP4, MOV and WebM in your browser.'],
  pl: ['Usuń logo lub znak wodny z filmu online', 'Usuń znak wodny pędzlem lub ramką, dodaj własne logo, przytnij film i wstaw planszę. Bezpłatna edycja MP4, MOV i WebM w przeglądarce.'],
  ru: ['Удалить логотип или водяной знак с видео онлайн', 'Бесплатно удаляйте водяные знаки с видео кистью или рамкой, добавляйте логотип, обрезайте видео по времени и вставляйте заставки. MP4, MOV и WebM в браузере.']
};
const labels = {
  de: ['Hauptnavigation','Sprache','Werbung','Abspielen','Videoposition','Stummschalten','Startzeit in Minuten','Startzeit in Sekunden','Endzeit in Minuten','Endzeit in Sekunden','Bildvorschau'],
  en: ['Main navigation','Language','Advertisement','Play','Video position','Mute','Start minutes','Start seconds','End minutes','End seconds','Image preview'],
  pl: ['Nawigacja główna','Język','Reklama','Odtwórz','Pozycja filmu','Wycisz','Minuty początku','Sekundy początku','Minuty końca','Sekundy końca','Podgląd planszy'],
  ru: ['Основное меню','Язык','Реклама','Воспроизвести','Позиция видео','Выключить звук','Минуты начала','Секунды начала','Минуты конца','Секунды конца','Предпросмотр заставки']
};
const original = ['Основна навігація','Мова','Реклама','Відтворити','Час відео','Вимкнути звук','Хвилини початку','Секунди початку','Хвилини кінця','Секунди кінця','Попередній перегляд заставки'];
const urls = [];
for (const [lang, [headline, description]] of Object.entries(pages)) {
  const dir = lang === 'uk' ? '' : lang + '/';
  const url = root + dir;
  urls.push(url);
  const title = headline + ' | LogoMend';
  const dict = dictionaries[lang];
  const visible = {};
  let html = source.replace(/(<([\w-]+)[^>]*\sdata-i18n(-html)?="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/gi,
    (_, open, tag, rich, key, fallback, close) => {
      const value = dict[key] ?? (dir ? null : fallback);
      if (!value) throw Error(lang + ' missing ' + key);
      visible[key] = value;
      return open + (rich ? value : value.replaceAll('&','&amp;').replaceAll('<','&lt;')) + close;
    });
  if (dir) {
    original.forEach((text,i) => { html = html.replaceAll('="' + text + '"', '="' + labels[lang][i] + '"'); });
    html = html.replace(/(href|src)="\.\/(favicon.svg|ads-config.js)"/g, '$1="../$2"');
    mkdirSync(dir, { recursive: true });
  }
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type':'WebSite', '@id':root+'#website', url:root, name:'LogoMend', inLanguage:Object.keys(pages) },
      { '@type':'WebApplication', '@id':url+'#webapp', url, name:'LogoMend Web', description, inLanguage:lang,
        applicationCategory:'MultimediaApplication', operatingSystem:'Any', browserRequirements:'WebAssembly',
        isAccessibleForFree:true, offers:{ '@type':'Offer', price:'0', priceCurrency:'USD' } },
      { '@type':'FAQPage', inLanguage:lang, mainEntity:Array.from({length:6}, (_,i) => ({
        '@type':'Question', name:visible['faq.q'+(i+1)], acceptedAnswer:{'@type':'Answer', text:visible['faq.a'+(i+1)]}
      })) }
    ]
  };
  html = html.replace('3.0 с', dict['cover.seconds'].replace('{value}', '3.0')).replace('<html lang="uk">','<html lang="'+lang+'">')
    .replace(/<title>.*?<\/title>/,'<title>'+title+'</title>')
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]+"/g, '$1'+description+'"')
    .replace(/(<meta property="og:title" content=")[^"]+"/,'$1'+title+'"')
    .replace(/(<link rel="canonical" href="|<meta property="og:url" content=")[^"]+"/g,'$1'+url+'"')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,'<script type="application/ld+json">'+JSON.stringify(schema)+'</script>');
  writeFileSync(dir+'index.html',html);
}
writeFileSync('public/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n');
