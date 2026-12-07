# Material Symbols subset

`material-symbols-subset.woff2` — локальный сабсет [Material Symbols Outlined](https://fonts.google.com/icons)
(Apache 2.0, текст лицензии рядом). В нём только лигатуры, которые реально
используются на сайте, плюс буквы `a–z`, `_` и цифры для сборки лигатур.
Полный вариативный шрифт Google весит ~4 МБ, из-за чего иконки появлялись уже
после загрузки страницы; сабсет — ~55 КБ и подключён через `font-display: block`
в `css/shared.css`.

**Если добавили новую иконку** (в HTML или в JS-шаблоне), её нужно добавить в
сабсет: в шрифте остаются `a–z`, `_` и цифры, поэтому неизвестное имя рендерится
не пустотой, а своими буквами (`made_up_icon` — 288 px текста вместо 24 px
глифа). `font-display: block` тут не спасает — файл-то загружен, просто в нём
нет такой лигатуры.

Пересборка (нужны `python` с `fonttools[brotli]`):

1. Скачать полный вариативный woff2, который отдаёт Google Fonts для десктопного
   Chrome (`https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:...`,
   в CSS будет ссылка на `fonts.gstatic.com/...woff2`, ~4 МБ).
2. Собрать список лигатур: текст из `<span class="material-symbols-outlined">…</span>`
   во всех `*.html` и `*.js`, плюс строковые литералы из JS (`dark_mode`,
   `light_mode`, `content_copy`, `done`, …).
3. Сопоставить имя лигатуры с глифом по таблице `GSUB`: в шрифте `_` — это глиф
   `underscore`, цифры — `digit_two` и т.п., а некоторые имена — алиасы
   (`location_on` → `place`, `error_outline` → `error`, `movie_creation` → `movie`).
4. Запустить `fontTools.subset`:

   ```text
   python -m fontTools.subset <full.woff2> --output-file=material-symbols-subset.woff2 \
       --flavor=woff2 --text="abcdefghijklmnopqrstuvwxyz_0123456789" \
       --glyphs="<глифы из шага 3>" --layout-features="liga,rlig,rclt" --no-layout-closure
   ```

Почему именно так:

- `rlig`/`rclt` — в этом шрифте лигатуры лежат в них, а не в `liga`; без них
  после сабсеттинга останутся голые буквы.
- `--no-layout-closure` обязателен: иначе fontTools тянет все лигатуры, которые
  можно собрать из оставшихся букв, то есть весь шрифт.
- `--text` с алфавитом нужен, потому что лигатура собирается из обычных букв.

Проверка: открыть страницу с иконками и убедиться, что ширина каждого
`.material-symbols-outlined` равна `font-size` (глиф квадратный), а не ширине
текста имени.
