<p align="center"><img src="https://raw.githubusercontent.com/object-digital-passport/design-kit/a72e506b0c89c1cbc6474db59439c172b122c91d/brand/odp-mark-black.png" width="160" alt="ODP"></p>

<h2 align="center">Object Digital Passport — Specification</h2>

<p align="center">Открытые правила создания, регистрации и проверки цифровых паспортов объектов.</p>

<p align="center">
  <a href="https://github.com/object-digital-passport/specifications/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-24292f?style=flat-square" alt="License: MIT"></a>
  <a href="https://github.com/object-digital-passport/specifications/releases/tag/v0.7"><img src="https://img.shields.io/badge/Protocol-v0.7-0969da?style=flat-square" alt="Protocol: v0.7"></a>
  <a href="https://github.com/object-digital-passport/specifications/releases/tag/v0.7.1"><img src="https://img.shields.io/badge/Release-v0.7.1-6746a0?style=flat-square" alt="Pre-release: v0.7.1"></a>
  <a href="https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json"><img src="https://img.shields.io/badge/Network-Polygon%20Mainnet-8247e5?style=flat-square" alt="Network: Polygon Mainnet"></a>
</p>

<p align="center"><a href="README.md">🇬🇧 English</a> · <strong>🇷🇺 Русский</strong><br><a href="docs/add-language.ru.md">＋ Хотите добавить язык?</a></p>

## Зачем нужен этот репозиторий?

У цифрового паспорта должна быть одна понятная система правил, даже если его создают и читают разные приложения. ODP позволяет документировать объект, регистрировать сведения о нём и независимо проверять полученные материалы. Этот репозиторий описывает, как это должно работать.

Мы отделяем стандарт от конкретного сервиса: разработчик может создать собственное приложение, а автор, бренд или музей — самостоятельно выбрать, где хранить свои материалы.

[Обзор ODP](https://github.com/object-digital-passport) · [Нормативная спецификация](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

## Начните с того, что вам нужно

<table width="100%">
<thead>
<tr><th width="32%" align="left">Задача</th><th width="68%" align="left">Куда перейти</th></tr>
</thead>
<tbody>
<tr><td><strong>Понять ODP без технических знаний</strong></td><td><a href="docs/wiki/Home-ru.md">Wiki — знакомство с ODP с нуля</a></td></tr>
<tr><td><strong>Посмотреть существующий паспорт</strong></td><td><a href="https://object-digital-passport.github.io/verify-07.html">Веб-верификатор — без кошелька</a></td></tr>
<tr><td><strong>Создать паспорт</strong></td><td><a href="docs/wiki/Issue-a-Passport-ru.md">Пошаговое руководство и предупреждения</a></td></tr>
<tr><td><strong>Разработать приложение</strong></td><td><a href="https://github.com/object-digital-passport/specifications/blob/main/SPEC.md">SPEC.md</a> · <a href="https://github.com/object-digital-passport/specifications/tree/main/schema/vectors">Эталонные примеры для проверки приложений</a></td></tr>
<tr><td><strong>Исследовать технологию или предложить улучшение</strong></td><td><a href="https://github.com/object-digital-passport/research">Research</a> · <a href="https://github.com/object-digital-passport/playground">Playground</a> · <a href="https://github.com/object-digital-passport/specifications/discussions">Discussions</a></td></tr>
</tbody>
</table>

---

## От объекта к проверяемой записи

Автор, бренд, профессионал или музей описывает объект. При регистрации реестр присваивает паспорту ID и сохраняет краткую карточку, сведения об издателе, дату и цифровые отпечатки (хеши) данных.

<p align="center"><img src="docs/assets/hash-verification-ru.svg" width="550" alt="При регистрации одни и те же материалы хешируют для Polygon и сохраняют в .odpass, дополняя архив квитанцией после подтверждения. При проверке заново вычисляют хеши и сравнивают с зарегистрированными значениями."></p>

До регистрации приложение вычисляет хеши подготовленного описания и файлов. После подтверждения транзакции оно формирует `.odpass`, сохраняя те же материалы и добавляя квитанцию и служебные файлы. [Что внутри архива?](docs/wiki/Storage-and-Hosting-ru.md#что-находится-внутри-архива-odpass)

**Главный принцип ODP:** неважно, откуда получены материалы — с сайта или из архива `.odpass`. Приложение заново вычисляет хеши описания и доступных зарегистрированных файлов и сверяет их с соответствующими хешами в блокчейне. Совпадение подтверждает целостность проверенных данных; несовпадение означает, что сверка не пройдена. Если материала нет, его целостность остаётся непроверенной.

<table width="100%">
<thead>
<tr><th width="32%" align="left">Где хранятся данные</th><th width="68%" align="left">Что это даёт</th></tr>
</thead>
<tbody>
<tr><td><strong>Публичный реестр</strong></td><td>Карточка, статус, хеши и сведения о регистрации доступны без архива.</td></tr>
<tr><td><strong>Архив .odpass</strong></td><td>Полное описание, оригинальные файлы и квитанция для самостоятельного хранения и передачи.</td></tr>
<tr><td><strong>Независимый хостинг</strong></td><td>Необязательная публикация материалов. Адреса можно менять без изменения зарегистрированных хешей.</td></tr>
</tbody>
</table>

Хостинг — только источник получения данных, а не источник доверия. Совместимый клиент сверяет полученные материалы с реестром и не показывает несовпадающие данные как проверенные. Без сети можно проверить внутреннюю согласованность архива, но не подтвердить регистрацию и актуальный статус.

[Подробнее о проверке](docs/wiki/How-Verification-Works-ru.md) · [Хранение и публикация](docs/wiki/Storage-and-Hosting-ru.md)

---

**Долговечность.** Реестр — неизменяемый контракт в Polygon, а не сервис команды ODP. Записи не требуют продления и не исчезают при закрытии приложения или сайта. Независимые клиенты могут обращаться к собственным или сторонним узлам сети; хостинги материалов заменяемы. [Модель долговечности и её границы](docs/wiki/Storage-and-Hosting-ru.md#почему-паспорт-не-зависит-от-одного-сервиса).

## Архитектура

В центре текущего поколения находится неизменяемое ядро. Девять вспомогательных контрактов добавляют функции, не имея права переписывать исходную карточку.

<p align="center"><img src="docs/assets/architecture-ru.svg" width="550" alt="Приложения обращаются к ядру и девяти расширениям; расширения читают ядро."></p>

<table width="100%">
<thead>
<tr><th width="36%" align="left">Контракт</th><th width="64%" align="left">За что отвечает</th></tr>
</thead>
<tbody>
<tr><td><strong>Editions</strong></td><td>Тиражи, отдельные экземпляры и их активация.</td></tr>
<tr><td><strong>Author Attestation</strong></td><td>Подписанное подтверждение авторства.</td></tr>
<tr><td><strong>Concerns</strong></td><td>Возражения и сообщения о несоответствиях от профессионалов и музеев.</td></tr>
<tr><td><strong>Hosting</strong></td><td>Публикация и обновление адресов хранения материалов.</td></tr>
<tr><td><strong>Profile Directory</strong></td><td>Привязка доменных имён к профилям.</td></tr>
<tr><td><strong>Relations</strong></td><td>Связи между профилями и организациями.</td></tr>
<tr><td><strong>Institutional Proofs</strong></td><td>Заключения профессионалов и музеев.</td></tr>
<tr><td><strong>Document Anchor</strong></td><td>Регистрация цифровых отпечатков отдельных документов.</td></tr>
<tr><td><strong>Statement Journal</strong></td><td>Дополнительные заявления, уточнения и история их изменений.</td></tr>
</tbody>
</table>

Все девять контрактов расширяют возможности ODP, не изменяя исходные записи в ядре.

- **Независимость:** нет администратора, владельца, прокси или глобальной остановки ядра.
- **Расширяемость:** тиражи, заявления, возражения, связи, хостинг и другие функции работают отдельно.
- **Доступность:** нет комиссии ODP; сеть взимает плату за обработку и запись операции, чтение не требует транзакции.
- **Совместимость:** ODP дополняет существующие каталоги и стандарты, а не требует их замены.
- **Проверяемость:** результаты проверки разделены; подлинность предмета и личность издателя требуют независимых свидетельств.

[Архитектура и правила ядра](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#8-immutable-on-chain-record) · [Вспомогательные контракты](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#13-sdk-and-satellite-requirements)

---

## Текущая версия и развитие

<p align="center"><img src="docs/assets/roadmap-aligned-ru.svg" width="550" alt="v0.7.1 (протокол v0.7), v0.8, возможные промежуточные версии, v1.0 — цель 2027"></p>

[v0.7.1](https://github.com/object-digital-passport/specifications/releases/tag/v0.7.1) — актуальный предпрелиз документации и инструментов (обновлён 9 декабря 2026 года); развёрнутый протокол остаётся v0.7. v0.7 развёрнута в основной сети Polygon. После v0.8 возможны промежуточные версии. При смене поколения появляется новый контракт; старые записи остаются в исходном реестре. Патчи документации и приложений не требуют нового ядра. Цель v1.0 — долгосрочное ядро без плановой смены поколений.

> [!NOTE]
> Проект находится в активной разработке. Планы, функции будущих версий и приоритеты могут меняться в зависимости от обратной связи.

[История релизов](https://github.com/object-digital-passport/specifications/releases) · [Дорожная карта](https://github.com/object-digital-passport/specifications/issues/181) · [Готовность v1.0](https://github.com/object-digital-passport/specifications/issues/202) · [Принцип версий](docs/wiki/Versions-and-Releases-ru.md)

---

## Разработчикам

[Карта источников для AI-агентов](docs/wiki/Agent-Guide-ru.md) · [llms.txt](llms.txt) · [Первый локальный тест](docs/wiki/Developer-Quick-Start-ru.md)

1. Прочитайте английский [SPEC.md](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md) — он определяет нормативные правила.
2. Выберите поколение по [манифесту развёртывания](https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json), а не по одному номеру версии.
3. Запустите [проверку на эталонных примерах](https://github.com/object-digital-passport/specifications/tree/main/schema/vectors). Это готовые наборы данных с заранее известными правильными результатами — например, описание объекта и ожидаемый хеш. Они помогают убедиться, что разные приложения обрабатывают одинаковые данные по одним правилам. Один успешный тест не подтверждает полное соответствие стандарту.

```bash
cd chain
npm ci
npx hardhat clean
npm run check
```

<table width="100%">
<thead>
<tr><th width="32%" align="left">Ресурс</th><th width="68%" align="left">Назначение</th></tr>
</thead>
<tbody>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/tree/main/chain">chain/</a></strong></td><td>Контракты, интерфейсы, тесты и инструменты</td></tr>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/tree/main/schema">schema/</a></strong></td><td>Схемы данных и эталонные примеры</td></tr>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/blob/main/review/v07-abi8-release/README.md">Материалы развёртывания</a></strong></td><td>Утверждённый ввод компилятора для воспроизведения развёрнутого байткода; sourceCommit обозначает базовую ревизию, не заменяет этот ввод.</td></tr>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/blob/main/docs/ru/SECURITY.md">Модель безопасности</a></strong></td><td>Границы доверия и угрозы</td></tr>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/blob/main/docs/ru/README-docs.md">Документация</a></strong></td><td>Технические материалы и исторические версии</td></tr>
</tbody>
</table>

---

## Участие

> [!IMPORTANT]
> Мы рады абсолютно любой помощи. Неважно, кто вы: разработчик, исследователь, художник, дизайнер, представитель организации или человек, который впервые узнал об ODP. Даже если вы просто прочитали документацию и что-то показалось непонятным, ваш отзыв важен.
>
> Нам также важны независимая инженерная проверка, аудит безопасности и альтернативные реализации. Начальная реализация проекта создана с помощью ИИ.

Не знаете, чем можете помочь? Откройте [Issues](https://github.com/object-digital-passport/specifications/issues) или [Discussions](https://github.com/object-digital-passport/specifications/discussions) и просто напишите: «Хочу помочь, но не знаю чем». Вместе найдём подходящую задачу. Вступать в организацию необязательно.

<p align="center"><a href="https://github.com/object-digital-passport/specifications/issues">Открытые задачи</a> · <a href="https://github.com/object-digital-passport/specifications/discussions">Обсуждения</a> · <a href="https://github.com/object-digital-passport/specifications/blob/main/docs/ru/CONTRIBUTING.md">Правила участия</a> · <a href="https://github.com/object-digital-passport/specifications/security/advisories/new">Приватно сообщить об уязвимости</a></p>

<p align="center">Стандарт и контракты — <a href="https://github.com/object-digital-passport/specifications/blob/main/LICENSE">MIT</a>. Английский SPEC.md является нормативным, переводы — информационные.</p>
