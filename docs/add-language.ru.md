# Переведите ODP на свой язык

[🇬🇧 English](add-language.md) · **🇷🇺 Русский**

**[Скопируйте промпт для ИИ](translation-prompt.md) и начните перевод.** Не нужно заранее писать комментарий, получать разрешение или создавать задачу для языка.

## 1. Переведите

Вставьте [весь промпт](translation-prompt.md) в ИИ-ассистент. Измените язык в первой строке.

| Что хотите перевести | Настройки промпта |
| --- | --- |
| Одну страницу на выбор ИИ | `MODE = ONE`, `PAGE = AUTO` |
| Конкретный документ или задачу | `MODE = ONE`, `PAGE =` и путь или ссылка из каталога ниже |
| Весь основной план Specifications | `MODE = ALL`, `PAGE = AUTO` |

Откройте нужную категорию в [каталоге переводов](#каталог-переводов). Скопируйте значение из правой колонки и замените `AUTO` в строке `PAGE = AUTO`. Остальной промпт не меняйте. Для других репозиториев и интерфейса сайта действуют отдельные правила, указанные в каталоге.

Можно переводить вручную: откройте английский оригинал по ссылке. ИИ проверяет существующие переводы и открытые PR, чтобы не повторять работу. Ориентир для короткой страницы — 15–30 минут с проверкой.

## 2. Проверьте перевод

Сравните его с английским оригиналом. Убедитесь, что сохранены смысл, предупреждения и технические термины. Перевод ИИ остаётся черновиком, пока его не проверит человек, свободно владеющий языком.

## 3. Сделайте коммит и откройте Pull Request

Для документа используйте репозиторий, в котором находится оригинал. Если ваш ИИ-ассистент работает с GitHub, попросите его подготовить файлы и сделать коммит в вашем форке или рабочей ветке. Для Specifications [создайте форк репозитория](https://github.com/object-digital-passport/specifications/fork), добавьте в него файлы перевода, сделайте коммит и [откройте Pull Request](https://github.com/object-digital-passport/specifications/compare) в ветку `main` исходного репозитория. На странице сравнения выберите **compare across forks**, затем свой форк и ветку. Нажмите **Create pull request**. Если шаблон не появился автоматически, скопируйте [шаблон PR для перевода](../.github/PULL_REQUEST_TEMPLATE/translation.md) в описание.

Для другого репозитория откройте его страницу и используйте **Fork** и **Pull requests** там. Для перевода отдельной задачи отправьте текст для проверки, не создавая коммит к Issue.

В PR укажите язык, страницы оригинала и статус проверки; заголовок и служебное описание — по-английски (ИИ может помочь). Сопровождающий проверит и примет перевод после проверки человеком. Создавать отдельную задачу перед отправкой PR не нужно.

**Не умеете работать с Git?** Отправьте сам перевод текстом или файлом в [задачу переводчиков](https://github.com/object-digital-passport/specifications/issues/116), указав язык, ссылку на оригинал и статус проверки. Мы поможем оформить PR. Заранее сообщать о намерении переводить не нужно.

## Каталог переводов

Все варианты скрыты в пяти категориях. Откройте нужную. `ALL` по умолчанию охватывает 35 основных позиций: 3 главные страницы, 22 страницы Wiki, 4 задачи и 6 технических документов. Дополнительные материалы и другие репозитории — по согласованию.

<details>
<summary><strong>1. Главные страницы (3)</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [Главная страница проекта](../README.md) | `README.md` |
| [Главная страница организации](../.github/profile/README.md) | `.github/profile/README.md` |
| [Руководство переводчика](add-language.md) | `docs/add-language.md` |

</details>

<details>
<summary><strong>2. Wiki — все страницы (22)</strong></summary>

<details>
<summary><strong>Знакомство и помощь</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [Добро пожаловать в ODP](wiki/Home.md) | `docs/wiki/Home.md` |
| [Быстрый старт](wiki/Quick-Start.md) | `docs/wiki/Quick-Start.md` |
| [Вопросы и ответы](wiki/FAQ.md) | `docs/wiki/FAQ.md` |
| [Словарь простыми словами](wiki/Glossary.md) | `docs/wiki/Glossary.md` |

</details>

<details>
<summary><strong>Паспорта и проверка</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [Подготовить и выпустить паспорт](wiki/Issue-a-Passport.md) | `docs/wiki/Issue-a-Passport.md` |
| [Как работает проверка](wiki/How-Verification-Works.md) | `docs/wiki/How-Verification-Works.md` |
| [Хранение и публикация](wiki/Storage-and-Hosting.md) | `docs/wiki/Storage-and-Hosting.md` |
| [Физическая защита и NFC](wiki/NFC-Seals.md) | `docs/wiki/NFC-Seals.md` |

</details>

<details>
<summary><strong>Объекты и профили</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [Профили и описание объекта](wiki/Object-ID-Profile.md) | `docs/wiki/Object-ID-Profile.md` |
| [Тиражи и активация](wiki/Editions.md) | `docs/wiki/Editions.md` |
| [Заключения и возражения](wiki/Statements-and-Concerns.md) | `docs/wiki/Statements-and-Concerns.md` |
| [Версии и релизы](wiki/Versions-and-Releases.md) | `docs/wiki/Versions-and-Releases.md` |

</details>

<details>
<summary><strong>Для разных читателей</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [Я художник: зачем мне ODP?](wiki/For-Artists.md) | `docs/wiki/For-Artists.md` |
| [Я покупатель: как проверить вещь?](wiki/For-Buyers.md) | `docs/wiki/For-Buyers.md` |
| [Я выпускаю товары или тиражи](wiki/For-Brands.md) | `docs/wiki/For-Brands.md` |
| [Я работаю с коллекцией или экспертизой](wiki/For-Museums.md) | `docs/wiki/For-Museums.md` |

</details>

<details>
<summary><strong>Будущие версии</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [Дорожная карта ODP](wiki/Roadmap.md) | `docs/wiki/Roadmap.md` |
| [v0.8 — следующее поколение](wiki/V0.8.md) | `docs/wiki/V0.8.md` |
| [v1.0 — цели стабильного стандарта](wiki/V1.0-Goals.md) | `docs/wiki/V1.0-Goals.md` |
| [Будущие исследования](wiki/Future-Research.md) | `docs/wiki/Future-Research.md` |

</details>

<details>
<summary><strong>Для разработчиков и агентов</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [Первый тест разработчика](wiki/Developer-Quick-Start.md) | `docs/wiki/Developer-Quick-Start.md` |
| [Карта источников для AI-агентов](wiki/Agent-Guide.md) | `docs/wiki/Agent-Guide.md` |

</details>

</details>

<details>
<summary><strong>3. Другие публичные репозитории (7) и интерфейс сайта</strong></summary>

Выберите README репозитория и скопируйте полную ссылку. Для других репозиториев согласуйте объём с сопровождающим; PR отправляется в соответствующий репозиторий. Swift Core — только после утверждения английского оригинала; Directory v0.6 — исторический материал.

<details>
<summary><strong>Репозитории проекта</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [Playground](https://github.com/object-digital-passport/playground/blob/main/README.md) | `https://github.com/object-digital-passport/playground/blob/main/README.md` |
| [Research](https://github.com/object-digital-passport/research/blob/main/README.md) | `https://github.com/object-digital-passport/research/blob/main/README.md` |
| [Design Kit](https://github.com/object-digital-passport/design-kit/blob/main/README.md) | `https://github.com/object-digital-passport/design-kit/blob/main/README.md` |
| [Profile Directory](https://github.com/object-digital-passport/odp-profile-directory/blob/main/README.md) | `https://github.com/object-digital-passport/odp-profile-directory/blob/main/README.md` |

</details>

<details>
<summary><strong>Библиотеки и сайт</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [Swift Core](https://github.com/object-digital-passport/swift-core/blob/main/README.md) | `https://github.com/object-digital-passport/swift-core/blob/main/README.md` |
| [Directory v0.6](https://github.com/object-digital-passport/odp-directory-v0.6/blob/main/README.md) | `https://github.com/object-digital-passport/odp-directory-v0.6/blob/main/README.md` |
| [Эталонный сайт](https://github.com/object-digital-passport/object-digital-passport.github.io/blob/main/README.md) | `https://github.com/object-digital-passport/object-digital-passport.github.io/blob/main/README.md` |

</details>

[Перевод интерфейса сайта — отдельная задача #8](https://github.com/object-digital-passport/object-digital-passport.github.io/issues/8). Это перевод интерфейсных строк, не Markdown; следуйте инструкции задачи. Не включается в ALL по умолчанию.

</details>

<details>
<summary><strong>4. Важные отдельные задачи (4)</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [Дорожная карта проекта](https://github.com/object-digital-passport/specifications/issues/181) | `https://github.com/object-digital-passport/specifications/issues/181` |
| [Чек-лист готовности v1.0](https://github.com/object-digital-passport/specifications/issues/202) | `https://github.com/object-digital-passport/specifications/issues/202` |
| [Исследование NFC-меток](https://github.com/object-digital-passport/specifications/issues/119) | `https://github.com/object-digital-passport/specifications/issues/119` |
| [Безопасность NFC и критерии релиза](https://github.com/object-digital-passport/specifications/issues/206) | `https://github.com/object-digital-passport/specifications/issues/206` |

Перевод подготовьте отдельным текстом для проверки; публикацию в существующем Issue выполнит сопровождающий.

</details>

<details>
<summary><strong>5. Техническая и дополнительная документация (6 основных + 19 дополнительных)</strong></summary>

<details>
<summary><strong>Участие и безопасность</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [Руководство участника](CONTRIBUTING.md) | `docs/CONTRIBUTING.md` |
| [Кодекс поведения](CODE_OF_CONDUCT.md) | `docs/CODE_OF_CONDUCT.md` |
| [Безопасность](SECURITY.md) | `docs/SECURITY.md` |

</details>

<details>
<summary><strong>Справочники и стандарт</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [Технический словарь](GLOSSARY.md) | `docs/GLOSSARY.md` |
| [Указатель документации](README.md) | `docs/README.md` |
| [Спецификация (сложный документ)](../SPEC.md) | `SPEC.md` |

</details>

Дополнительные документы из реестра переводов: согласуйте актуальность и объём перед работой. Некоторые материалы исторические; не выдавайте их за актуальную спецификацию.

<details>
<summary><strong>Дополнительные файлы 1</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [CHANGELOG.md](../CHANGELOG.md) | `CHANGELOG.md` |
| [ANDROID_NTAG424DNA_TAGTAMPER.md](ANDROID_NTAG424DNA_TAGTAMPER.md) | `docs/ANDROID_NTAG424DNA_TAGTAMPER.md` |
| [ANDROID_VERIFIER_MVP.md](ANDROID_VERIFIER_MVP.md) | `docs/ANDROID_VERIFIER_MVP.md` |
| [EDITION_ISSUER_TOOL.md](EDITION_ISSUER_TOOL.md) | `docs/EDITION_ISSUER_TOOL.md` |
| [EDITION_UNIT_KEYS.md](EDITION_UNIT_KEYS.md) | `docs/EDITION_UNIT_KEYS.md` |

</details>

<details>
<summary><strong>Дополнительные файлы 2</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [EIP170_STRATEGY.md](EIP170_STRATEGY.md) | `docs/EIP170_STRATEGY.md` |
| [GUIDE.md](GUIDE.md) | `docs/GUIDE.md` |
| [ISSUER_NFC_FLOW.md](ISSUER_NFC_FLOW.md) | `docs/ISSUER_NFC_FLOW.md` |
| [OBJECTID_PROFILE.md](OBJECTID_PROFILE.md) | `docs/OBJECTID_PROFILE.md` |
| [ORG_NAMING_AND_SITE.md](ORG_NAMING_AND_SITE.md) | `docs/ORG_NAMING_AND_SITE.md` |

</details>

<details>
<summary><strong>Дополнительные файлы 3</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [PROTOCOL_TRACKS.md](PROTOCOL_TRACKS.md) | `docs/PROTOCOL_TRACKS.md` |
| [RELEASE_v0.4.1.md](RELEASE_v0.4.1.md) | `docs/RELEASE_v0.4.1.md` |
| [RELEASE_v0.6.md](RELEASE_v0.6.md) | `docs/RELEASE_v0.6.md` |
| [REPOSITORY_LAYOUT.md](REPOSITORY_LAYOUT.md) | `docs/REPOSITORY_LAYOUT.md` |
| [V0.3.md](V0.3.md) | `docs/V0.3.md` |

</details>

<details>
<summary><strong>Дополнительные файлы 4</strong></summary>

| Английский оригинал | Скопируйте после `PAGE =` |
| --- | --- |
| [V0.4.md](V0.4.md) | `docs/V0.4.md` |
| [V0.5.md](V0.5.md) | `docs/V0.5.md` |
| [V0.6.md](V0.6.md) | `docs/V0.6.md` |
| [VERSIONING_AND_RELEASES.md](VERSIONING_AND_RELEASES.md) | `docs/VERSIONING_AND_RELEASES.md` |

</details>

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
