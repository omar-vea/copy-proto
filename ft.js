(() => {
  const ext =
    '<svg class="f-ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const li = (h, t, x) =>
    `<li><a href="${h}"${x ? ' target="_blank" rel="noopener"' : ''}>${t}${x ? ext : ''}</a></li>`;
  const col = (n, items) =>
    `<details class="f-d"><summary>${n}</summary><nav aria-label="${n}"><ul>${items.join('')}</ul></nav></details>`;
  document.currentScript.insertAdjacentHTML(
    'beforebegin',
    `<footer><div class="wrap">
<a class="f-logo" href="home.html" aria-label="COPY.RU, на главную"><svg viewBox="69 33.6 480 128.8" aria-hidden="true"><use href="#wm" width="618" height="196"/></svg></a>
<div class="f-cols">
  ${col('Заказ', [li('catalog.html', 'Каталог'), li('gifts/', 'Сувениры'), li('skidki-i-akczii/', 'Скидки и акции'), li('status-zakaza/', 'Статус заказа'), li('payment-delivery/', 'Оплата и доставка'), li('technical-requirements/', 'Требования к макетам')])}
  ${col('Компания', [li('about/', 'О нас'), li('contacts/', 'Копицентры'), li('vakansii/', 'Вакансии'), li('franchise/', 'Франшиза', 1), li('blog/', 'Блог'), li('news/', 'Новости'), li('director/', 'Написать директору'), li('brand/', 'Брендбук')])}
  ${col(
    'Сервисы',
    [
      ['https://ai.copy.ru/', 'ИИ-Дизайн'],
      ['https://copy.ru/pro/', 'Дизайнерам'],
      ['https://copy.ru/b2b/', 'Бизнесу'],
      ['https://bridge.copy.ru/', 'Разработчикам'],
    ].map(([h, t]) => li(h, t, 1)),
  )}
  <nav class="f-ct" aria-label="Связь"><b>Связь</b><ul><li class="f-tel"><a data-ct="tel" href="tel:+74951561000"><span data-ct="tel-t">+7 495 156-10-00</span></a></li><li><a data-ct="mail" href="mailto:zakaz@copy.ru"><span data-ct="mail-t">zakaz@copy.ru</span></a></li><li><a href="#" data-todo="бот Telegram">Telegram</a></li><li><a href="#" data-todo="WhatsApp" aria-label="WhatsApp, продукт Meta" data-tip="WhatsApp принадлежит компании Meta, признанной в России экстремистской организацией; её деятельность в России запрещена.">WhatsApp<span aria-hidden="true">*</span></a></li><li><a href="#" data-todo="чат MAX">MAX</a></li></ul></nav>
</div>

<div class="f-app">
  <a href="https://apps.apple.com/ru/app/copy-ru/id6764291912"><img src="img/badge-appstore.svg?v=2" width="120" height="40" alt="Загрузите в App Store" loading="lazy"></a>
  <a href="https://play.google.com/store/apps/details?id=com.copyru.loyaltyapp"><img src="img/badge-gplay.webp?v=1" width="135" height="40" alt="Доступно в Google Play" loading="lazy"></a>
  <nav class="f-soc" aria-label="Соцсети"><a href="https://t.me/copyru" aria-label="Telegram-канал" title="Telegram-канал"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg></a><a href="https://www.youtube.com/@Copy.ru.official" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a><a href="https://dzen.ru/a/ZdRcOrw492zRlMjA" aria-label="Дзен" title="Дзен"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.2 6.6 5.4 11.8 12 12-6.6.2-11.8 5.4-12 12-.2-6.6-5.4-11.8-12-12C6.6 11.8 11.8 6.6 12 0z"/></svg></a><a href="https://ru.pinterest.com/copyru" aria-label="Pinterest" title="Pinterest"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/></svg></a><a href="https://vk.com/copyru" aria-label="ВКонтакте" title="ВКонтакте"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.489.004.729-.003h3.564l.73.003.914.01.433.007.418.011.403.014.388.016.374.021.36.025.345.03.333.033c1.74.196 2.933.616 3.833 1.516.9.9 1.32 2.092 1.516 3.833l.034.333.029.346.025.36.02.373.025.588.012.41.013.644.009.915.004.98-.001 3.313-.003.73-.01.914-.007.433-.011.418-.014.403-.016.388-.021.374-.025.36-.03.345-.033.333c-.196 1.74-.616 2.933-1.516 3.833-.9.9-2.092 1.32-3.833 1.516l-.333.034-.346.029-.36.025-.373.02-.588.025-.41.012-.644.013-.915.009-.98.004-3.313-.001-.73-.003-.914-.01-.433-.007-.418-.011-.403-.014-.388-.016-.374-.021-.36-.025-.345-.03-.333-.033c-1.74-.196-2.933-.616-3.833-1.516-.9-.9-1.32-2.092-1.516-3.833l-.034-.333-.029-.346-.025-.36-.02-.373-.025-.588-.012-.41-.013-.644-.009-.915-.004-.98.001-3.313.003-.73.01-.914.007-.433.011-.418.014-.403.016-.388.021-.374.025-.36.03-.345.033-.333c.196-1.74.616-2.933 1.516-3.833.9-.9 2.092-1.32 3.833-1.516l.333-.034.346-.029.36-.025.373-.02.588-.025.41-.012.644-.013.915-.009ZM6.79 7.3H4.05c.13 6.24 3.25 9.99 8.72 9.99h.31v-3.57c2.01.2 3.53 1.67 4.14 3.57h2.84c-.78-2.84-2.83-4.41-4.11-5.01 1.28-.74 3.08-2.54 3.51-4.98h-2.58c-.56 1.98-2.22 3.78-3.8 3.95V7.3H10.5v6.92c-1.6-.4-3.62-2.34-3.71-6.92Z"/></svg></a><a href="https://tenchat.ru/copyru" aria-label="TenChat" title="TenChat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2h14a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-5l-4 3.5V19H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zm2 4v2.6h3.6V16h2.8V8.6H17V6z"/></svg></a></nav>
</div>
<div class="f-legal">
  <details class="f-d f-dd"><summary>Документы</summary><nav class="f-docs" aria-label="Документы">
    <a href="terms/">Публичная оферта</a>
    <a href="vozvrat/">Возврат и претензии</a>
    <a href="politika-konfidenczialnosti/">Политика обработки персональных данных</a>
    <a href="soglasie-na-obrabotku-personalnyh-dannyh/">Согласие на обработку персональных данных</a>
    <a href="polozhenie-ob-obrabotke-fajlov-cookies/">Файлы cookie</a>
    <a href="rekomendatelnye-tehnologii/">Рекомендательные технологии</a>
  </nav></details>
  <div class="f-req">
    <p><span>© 2010–2026 COPY.RU</span><span>ООО «ДЖЕНЕРАЛ МЕНЕДЖМЕНТ КОПИ.РУ»</span><span><span class="f-nw">ИНН 7707283363</span> · <span class="f-nw">ОГРН 1027739654469</span></span><span>109428, Москва, Рязанский пр-кт, <span class="f-nw">д. 10, стр. 18, оф. 8.3/866, пом. 10/8</span></span><span class="f-meta">* WhatsApp принадлежит компании Meta, признанной в России экстремистской организацией; её деятельность в России запрещена.</span></p>
    <span>Разработка сайта: vea</span>
  </div>
</div>
</div></footer>`,
  );
  const ds = [...document.querySelectorAll('footer details.f-d')],
    mq = matchMedia('(max-width:560px)');
  const sync = () =>
    ds.forEach(d => {
      if (mq.matches) {
        d.open = false;
        d.name = 'ft';
      } else {
        d.removeAttribute('name');
        d.open = true;
      }
    });
  sync();
  mq.addEventListener('change', sync);
})();
(() => {
  let ok = false;
  try {
    ok = !!localStorage.getItem('copy-ck');
  } catch (e) {}
  if (ok) return;
  const d = document.createElement('div');
  d.className = 'ck';
  d.innerHTML =
    '<p>Используем <a href="polozhenie-ob-obrabotke-fajlov-cookies/">файлы cookie</a> для работы сайта и Яндекс Метрику для статистики.</p><button class="btn btn-g btn-sm" type="button">Принять</button>';
  d.querySelector('button').onclick = () => {
    d.hidden = true;
    ro && ro.disconnect();
    try {
      localStorage.setItem('copy-ck', '1');
    } catch (e) {}
  };
  document.body.appendChild(d);
  const ro =
    window.ResizeObserver &&
    new ResizeObserver(() => document.documentElement.style.setProperty('--ck-h', d.offsetHeight + 'px'));
  ro && ro.observe(d);
})();
