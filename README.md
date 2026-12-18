# AI Game Awards 2026

Для локального просмотра откройте public/index.html. Голоса в этом режиме видны только в браузере. Для общего голосования запустите команду `node server.mjs` в Node.js 24 и откройте http://127.0.0.1:4285/. Настройки HOST, PORT и DB определяют адрес, порт и путь к базе SQLite. По умолчанию используется votes.sqlite.

## Шаблон проекта

Страница public/project.html использует класс ProjectPage из public/app.js. Параметр id соответствует полю slug, например project.html?id=echo&lang=uk. Каталог отображает класс NomineesPage.

Для обновления проекта отредактируйте его объект в public/projects.js. Первым идёт Genesis Infinity Engine. Поля title и studio задают заголовок и автора, url и credit ведут к источнику и обложке. В cover укажите файл карточки, в hero — фоновое изображение, в gallery — пары из имени файла и ссылки на оригинал. Изображения кладите в public, используйте латинские буквы и цифры в именах файлов и расширения jpg, png, gif или webp.

В text расположены языки ru, en, fr, es, de, uk, pl и ja. В каждом блоке есть поля description, features и innovation. Для подписей интерфейса служит public/translations.js. Используйте доверенные тексты и ссылки. Порядок записей связан с номерами в базе и категориями в public/groups.js.

## Материалы и голосование

Источники иллюстраций указаны в данных проектов. В галерее указаны авторы и лицензии фотографий мероприятий. Снимок The Game Awards 2026 на обложке принадлежит Scott Duwe (CC BY-SA 4.0). Снимки отображаются с адаптивным кадрированием. Поле demoVotes в projects.js задаёт вымышленное стартовое число для каждого проекта. Реальные голоса хранятся отдельно. Флаги взяты с https://flagcdn.com/. Лицензия шрифта Barlow Condensed находится в public/LICENSE.txt. Условия публичного использования материалов отдельно не проверялись. В текущей версии голоса учитываются по cookie. Для открытого конкурса нужна защита от повторного голосования.

## Публичное демо

[AI Game Awards](https://toolowfidelity.github.io/ai-game-awards/) · [Genesis Infinity Engine](https://toolowfidelity.github.io/ai-game-awards/project.html?id=genesis-infinity-engine)

GitHub Pages публикует содержимое public из ветки gh-pages. Для обновления после коммита выполните `git push origin main`, затем `git subtree push --prefix public origin gh-pages`. На github.io голосование работает локально в браузере. Общая база SQLite доступна только на сервере Node.js.

Код прототипа Genesis находится в engine.js, интерфейс в genesis.js и genesis.css, тексты в giecopy.js. Пейзажи на странице предоставлены фотографами Unsplash и служат иллюстрациями. Карта атласа вычисляется в браузере на основе исходного прототипа. Модель машинного обучения не подключена.

