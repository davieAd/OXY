# OXY — Oxygen Worship (build 28)
Netlify: перетягніть вміст цієї теки (не саму теку з ZIP, а файли всередині) на https://app.netlify.com/drop у ваш наявний сайт (Deploys → drag and drop).
Той самий URL — користувачам нічого перевстановлювати не треба: застосунок сам оновиться при наступному відкритті.
Перевірити версію: Профіль → внизу «build N» або кнопка «Перевірити оновлення».
Кожен новий реліз: збільшити число у <meta name="build">, у `const BUILD=` (index.html) та у VERSION (sw.js) — усі три однаково.

Сповіщення з чату: серверна частина вже налаштована в Supabase (функція oxy-push, таблиця push_subscriptions). Кожен учасник вмикає їх у Профіль → Сповіщення; на iPhone — після додавання на екран «Додому».

## Build 19
- Головна більше не «їздить» вверх-вниз, коли контент поміщається на екрані.
- Чат не зсувається вбік; поле вводу без сірих зазорів над клавіатурою; курсор не «тікає».
- Нова версія → зверху банер «Доступна нова версія OXY. Оновіть, будь ласка» + кнопка «Оновити» (без тихого перезавантаження).
- Іконка застосунку чорно-біла (логотип OXY). Щоб iPhone підтягнув нову іконку, видали ярлик і додай на головний екран знову.

## Build 20
- Чат у стилі Telegram: компактні повідомлення з часом у рядку, поле вводу-«пігулка» без плашки навколо.
- Поле вводу точно слідкує за клавіатурою (без transform), курсор більше не «їде» вниз.

## build 23
- Фон: тіло сторінки більше не перекриває власний фон; завантаження фото застосовується одразу; Розмиття/Затемнення.
- Метроном: акценти (1-ша доля / решта долей / поділ), поділ: долі, 1/8, тріолі, 1/16; TAP, повзунок BPM.
- Вигляд: кольори тексту, іконок, акценту, акордів (збереження локально + в профілі).
- Зворотний зв'язок у профілі; адмінка: /admin.html (посилання в профілі для адміна).
- Виправлено: стрибки скролу в профілі, зсув екрана входу.

## Build 26
- Чат: повністю переписано відстеження клавіатури iPhone (раніше накладалось 5 «латок», які накопичували зсув і «підкидали» чат). Тепер одна функція без накопичення: чат завжди дорівнює видимій області екрана.

## Build 27
- Чат на iPhone: кадр-за-кадром слідкування за клавіатурою (без накопичення), відступ над клавіатурою з урахуванням плаваючої панелі iOS (↑ ↓ ✓).
- Діагностика: 5 швидких тапів по заголовку «Чат команди» показують числа (висота екрана, зсув тощо). Якщо чат ще поводиться дивно, зробіть скрін з цими числами.

## Build 28
- Чат на iPhone: при дотику до поля чат одразу зменшується до висоти з клавіатурою (запам'ятовує висоту клавіатури вашого телефона), тому iOS більше не «підкидає» сторінку. Прибрано зайвий відступ над клавіатурою.

## Build 29
- Чат: повернено «рідний» макет без JS-відстеження клавіатури — сторінка скролиться як звичайна, шапка й поле вводу липкі (sticky), iOS сам піднімає поле над клавіатурою. Прибрано стрибки, зменшення висоти при дотику та «політ» вгору.
- Акорди: рядки з німецьким «H» (напр. `Am F C G/H`) тепер розпізнаються як акорди.

## Build 30
- Selected option in segmented controls (invite sheet, language, theme) is highlighted with the accent colour.
- "Delete photo" and "Reset look" sit in one row with equal height.
- "What's new" shortened to the current build.
- Chat shows each author's *current* profile name, also in old messages, quotes and search.
- Service team: photos in "Add from team" and in the added-people list.
- Push: new services (DB trigger `trg_notify_service` → edge function `oxy-push`) and app updates (Netlify deploy hook → `oxy-push?kind=update&key=…&build=NN`; key = edge secret `UPDATE_HOOK_KEY`).

## Build 31
- Chat removed completely (view, nav, home card, team button, keyboard/presence code, push for chat). DB table `messages` is kept (unused); trigger `trg_notify_push` dropped.
- Home: greeting, calmer spacing.
- Push (edge function `oxy-push`): new service, new team member (trigger `trg_notify_member` on `profiles`), app update (GitHub Pages `page_build` webhook).
- Profile photo: crop sheet (drag + zoom) before saving.
