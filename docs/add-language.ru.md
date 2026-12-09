# Переведите ODP на свой язык

[🇬🇧 English](add-language.md) · **🇷🇺 Русский**

**[Скопируйте промпт для ИИ](translation-prompt.md) и начните перевод.** Не нужно заранее писать комментарий, получать разрешение или создавать задачу для языка.

## 1. Переведите

Вставьте [весь промпт](translation-prompt.md) в ИИ-ассистент. Измените язык в первой строке.

**Хотите одну страницу?** Выберите её в таблице. Ссылки открывают английские оригиналы.

| Страница | Скопируйте эту строку в промпт |
| --- | --- |
| [Добро пожаловать в ODP](wiki/Home.md) | `PAGE = docs/wiki/Home.md` |
| [Быстрый старт](wiki/Quick-Start.md) | `PAGE = docs/wiki/Quick-Start.md` |
| [Вопросы и ответы](wiki/FAQ.md) | `PAGE = docs/wiki/FAQ.md` |
| [Я художник: зачем мне ODP?](wiki/For-Artists.md) | `PAGE = docs/wiki/For-Artists.md` |

Например, для перевода FAQ на испанский замените первые три строки промпта на:

```text
TARGET_LANGUAGE = Spanish
MODE = ONE
PAGE = docs/wiki/FAQ.md
```

Остальной промпт оставьте без изменений. Можно также вставить полную ссылку на английскую страницу после `PAGE =`.

**Не хотите выбирать?** Оставьте `PAGE = AUTO` — ИИ сам найдёт следующую свободную страницу.

**Хотите перевести всё?** Укажите `MODE = ALL` и `PAGE = AUTO`. ИИ обработает оставшуюся документацию Specifications по частям; другие репозитории и интерфейс сайта — отдельно.

[Посмотреть все страницы и документы](#все-страницы-и-документы)



Можно переводить вручную. ИИ проверяет существующие переводы и открытые PR, чтобы не повторять работу. Ориентир для короткой страницы — 15–30 минут с проверкой.

## 2. Проверьте перевод

Сравните его с английским оригиналом. Убедитесь, что сохранены смысл, предупреждения и технические термины. Перевод ИИ остаётся черновиком, пока его не проверит человек, свободно владеющий языком.

## 3. Сделайте коммит и откройте Pull Request

Если ваш ИИ-ассистент работает с GitHub, попросите его подготовить файлы и сделать коммит в вашем форке или рабочей ветке. Иначе [создайте форк репозитория](https://github.com/object-digital-passport/specifications/fork), добавьте в него файлы перевода, сделайте коммит и [откройте Pull Request](https://github.com/object-digital-passport/specifications/compare) в ветку `main` исходного репозитория. На странице сравнения выберите **compare across forks**, затем свой форк и ветку. Нажмите **Create pull request**. Если шаблон не появился автоматически, скопируйте [шаблон PR для перевода](../.github/PULL_REQUEST_TEMPLATE/translation.md) в описание.

В PR укажите язык, страницы оригинала и статус проверки; заголовок и служебное описание — по-английски (ИИ может помочь). Сопровождающий проверит и примет перевод после проверки человеком. Создавать отдельную задачу перед отправкой PR не нужно.

**Не умеете работать с Git?** Отправьте сам перевод текстом или файлом в [задачу переводчиков](https://github.com/object-digital-passport/specifications/issues/116), указав язык, ссылку на оригинал и статус проверки. Мы поможем оформить PR. Заранее сообщать о намерении переводить не нужно.

## Все страницы и документы

Откройте нужную группу. Скопируйте путь или ссылку в `PAGE`. Для `ALL` ничего выбирать не нужно. Ссылки ведут к английским оригиналам.

<details>
<summary><strong>Проект и первые шаги (5)</strong></summary>

| Английский оригинал | Значение после `PAGE =` |
| --- | --- |
| [Главная страница проекта](../README.md) | `README.md` |
| [Профиль организации](../.github/profile/README.md) | `.github/profile/README.md` |
| [Инструкция переводчика](add-language.md) | `docs/add-language.md` |
| [Добро пожаловать в ODP](wiki/Home.md) | `docs/wiki/Home.md` |
| [Быстрый старт](wiki/Quick-Start.md) | `docs/wiki/Quick-Start.md` |

</details>

<details>
<summary><strong>Работа с паспортом (5)</strong></summary>

| Английский оригинал | Значение после `PAGE =` |
| --- | --- |
| [Подготовить и выпустить паспорт](wiki/Issue-a-Passport.md) | `docs/wiki/Issue-a-Passport.md` |
| [Как работает проверка](wiki/How-Verification-Works.md) | `docs/wiki/How-Verification-Works.md` |
| [Хранение и публикация](wiki/Storage-and-Hosting.md) | `docs/wiki/Storage-and-Hosting.md` |
| [Физическая защита и NFC](wiki/NFC-Seals.md) | `docs/wiki/NFC-Seals.md` |
| [Вопросы и ответы](wiki/FAQ.md) | `docs/wiki/FAQ.md` |

</details>

<details>
<summary><strong>Описание объекта и термины (5)</strong></summary>

| Английский оригинал | Значение после `PAGE =` |
| --- | --- |
| [Профили и описание объекта](wiki/Object-ID-Profile.md) | `docs/wiki/Object-ID-Profile.md` |
| [Тиражи и активация](wiki/Editions.md) | `docs/wiki/Editions.md` |
| [Заключения и возражения](wiki/Statements-and-Concerns.md) | `docs/wiki/Statements-and-Concerns.md` |
| [Словарь простыми словами](wiki/Glossary.md) | `docs/wiki/Glossary.md` |
| [Версии и релизы](wiki/Versions-and-Releases.md) | `docs/wiki/Versions-and-Releases.md` |

</details>

<details>
<summary><strong>Для кого ODP (4)</strong></summary>

| Английский оригинал | Значение после `PAGE =` |
| --- | --- |
| [Я художник: зачем мне ODP?](wiki/For-Artists.md) | `docs/wiki/For-Artists.md` |
| [Я покупатель: как проверить вещь?](wiki/For-Buyers.md) | `docs/wiki/For-Buyers.md` |
| [Я выпускаю товары или тиражи](wiki/For-Brands.md) | `docs/wiki/For-Brands.md` |
| [Я работаю с коллекцией или экспертизой](wiki/For-Museums.md) | `docs/wiki/For-Museums.md` |

</details>

<details>
<summary><strong>Планы и исследования (4)</strong></summary>

| Английский оригинал | Значение после `PAGE =` |
| --- | --- |
| [Дорожная карта ODP](wiki/Roadmap.md) | `docs/wiki/Roadmap.md` |
| [v0.8 — следующее поколение](wiki/V0.8.md) | `docs/wiki/V0.8.md` |
| [v1.0 — цели стабильного стандарта](wiki/V1.0-Goals.md) | `docs/wiki/V1.0-Goals.md` |
| [Будущие исследования](wiki/Future-Research.md) | `docs/wiki/Future-Research.md` |

</details>

<details>
<summary><strong>Техническая документация (5)</strong></summary>

| Английский оригинал | Значение после `PAGE =` |
| --- | --- |
| [Первый тест разработчика](wiki/Developer-Quick-Start.md) | `docs/wiki/Developer-Quick-Start.md` |
| [Карта источников для AI-агентов](wiki/Agent-Guide.md) | `docs/wiki/Agent-Guide.md` |
| [Руководство участника](CONTRIBUTING.md) | `docs/CONTRIBUTING.md` |
| [Кодекс поведения](CODE_OF_CONDUCT.md) | `docs/CODE_OF_CONDUCT.md` |
| [Безопасность](SECURITY.md) | `docs/SECURITY.md` |

</details>

<details>
<summary><strong>Справочная документация (3)</strong></summary>

| Английский оригинал | Значение после `PAGE =` |
| --- | --- |
| [Технический словарь](GLOSSARY.md) | `docs/GLOSSARY.md` |
| [Указатель документации](README.md) | `docs/README.md` |
| [Спецификация (сложный документ)](../SPEC.md) | `SPEC.md` |

</details>

<details>
<summary><strong>Задачи по планам и исследованиям (4)</strong></summary>

| Английский оригинал | Значение после `PAGE =` |
| --- | --- |
| [Дорожная карта проекта](https://github.com/object-digital-passport/specifications/issues/181) | `https://github.com/object-digital-passport/specifications/issues/181` |
| [Чек-лист v1.0](https://github.com/object-digital-passport/specifications/issues/202) | `https://github.com/object-digital-passport/specifications/issues/202` |
| [Исследование NFC-меток](https://github.com/object-digital-passport/specifications/issues/119) | `https://github.com/object-digital-passport/specifications/issues/119` |
| [Безопасность NFC и критерии релиза](https://github.com/object-digital-passport/specifications/issues/206) | `https://github.com/object-digital-passport/specifications/issues/206` |

</details>

<details>
<summary><strong>Другие репозитории и интерфейс сайта (отдельный объём)</strong></summary>

Другие репозитории переводятся отдельными PR после согласования объёма. [План публичных переводов](../.github/ISSUE_TEMPLATE/translation-language.md) содержит их перечень. [Перевод интерфейса сайта](https://github.com/object-digital-passport/object-digital-passport.github.io/issues/8) — отдельная задача. ALL по умолчанию относится только к плану документации Specifications.

</details>

<details>
<summary><strong>Технические инструкции для агентов и сопровождающих</strong></summary>

### Объём и прогресс

Задачи по языкам ведутся при необходимости; начинать перевод и отправлять PR можно без отдельной задачи. Проверяйте существующие переводы и соблюдайте публичный план. В задаче сгруппированы вводные страницы, Wiki для читателей, будущие версии и исследования, технические руководства и другие публичные репозитории. У других репозиториев и [интерфейса сайта](https://github.com/object-digital-passport/object-digital-passport.github.io/issues/8) отдельные процессы публикации. Полный перевод не должен автоматически охватывать приватные или несогласованные материалы.

Этапы: не начато → в работе → черновик готов → проверка человеком → опубликовано. Если английский источник изменился, отметьте необходимость обновления. Отмечайте только проверенные и опубликованные пункты.

### Перед публикацией

1. Прочитайте утверждённый английский оригинал в точной редакции. Английская SPEC нормативна; переводы справочные. Сохраняйте смысл, предупреждения, технические идентификаторы и авторский голос; вопросы выносите отдельно.
2. Следуйте [правилам документации](documentation-rules.md) и [каталогу Wiki](wiki-catalogue.json). Используйте существующие имена языковых файлов, взаимные ссылки, локализованные SVG и alt-тексты, записи каталога и бокового меню. Сохраняйте английский оригинал Issue и его рабочие чекбоксы; переводы размещайте в сворачиваемых блоках без дублирования чекбоксов.
3. Запишите точные редакции и пути переводов. Обновите [список файлов переводов](TRANSLATIONS.md), указав канонический код языка и точный SHA-256 английского оригинала (с окончательной навигацией); этим занимаются агенты и сопровождающие, а не обычные волонтёры. Не снимайте предупреждения legacy без проверки.
4. Укажите реальные результаты проверок: ссылки, Markdown, отображение на мобильном устройстве и в светлой/тёмной теме, если доступно, а также команды репозитория `node --test tools/check-translations.test.mjs`, `node tools/check-translations.mjs --all` и `node docs/check-wiki.mjs`. Не отмечайте незапущенные проверки как пройденные.
5. Зафиксируйте проверку человеком, свободно владеющим языком, и решите или обозначьте вопросы в PR. Сопровождающие объединяют согласованные переводы и отдельно координируют публикацию Wiki и профиля организации.

</details>
