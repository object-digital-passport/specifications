# Карта источников для AI-агентов

[🇬🇧 English](Agent-Guide.md) · **🇷🇺 Русский** · [Главная](Home-ru.md)

**Тип:** Справочник · **Версия:** v0.7 · **Статус:** пояснение стандарта

Актуальный релиз документации: [v0.7.1](https://github.com/object-digital-passport/specifications/releases/tag/v0.7.1); нормативный протокол остаётся v0.7.

Эта страница — маршрут для исследователя, разработчика или AI-агента. Она не добавляет правил протокола и не разрешает транзакции.

## Сначала определите вопрос

- Нормативное поведение: откройте нужный раздел SPEC.
- Реализованное поведение: прочитайте код выбранной версии и тесты; не делайте вывод по README.
- Развёрнутое поведение: подтвердите исходное поколение по манифесту и аутентифицированному состоянию сети.
- Будущая возможность: читайте предложения отдельно от v0.7.

## Карта источников

| Источник | Назначение |
| --- | --- |
| [Protocol rules](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md) | Английские нормативные правила |
| [Deployment identity](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/chain/generations.json) | Сеть, адрес, ABI, байткод и спутники |
| [Approved build](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/review/v07-abi8-release/README.md) | Утверждённый ввод компилятора развёртывания, не только sourceCommit |
| [Data format](https://github.com/object-digital-passport/specifications/tree/664455e981ccbbb62859ea5f78495fee316e32b5/schema) | Схемы данных и структура архива |
| [Conformance](https://github.com/object-digital-passport/specifications/tree/664455e981ccbbb62859ea5f78495fee316e32b5/schema/vectors) | Канонические байты, хеши, тиражи и операции |
| [Implementation](https://github.com/object-digital-passport/specifications/tree/664455e981ccbbb62859ea5f78495fee316e32b5/chain/contracts) | Solidity: читать реализацию |
| [Offline tools](https://github.com/object-digital-passport/specifications/tree/664455e981ccbbb62859ea5f78495fee316e32b5/chain/tools) | Локальные инструменты, не полный верификатор |
| [Client](https://github.com/object-digital-passport/object-digital-passport.github.io) | Читать конкретную ревизию клиента |
| [Roadmap](https://github.com/object-digital-passport/specifications/issues/181) | Планы, не доказательство реализации |

## Будущие версии и исследования

[Дорожная карта](Roadmap-ru.md) · [v0.8](V0.8-ru.md) · [Цели v1.0](V1.0-Goals-ru.md) · [Будущие исследования](Future-Research-ru.md)

Английские Issues [#181](https://github.com/object-digital-passport/specifications/issues/181) и [#202](https://github.com/object-digital-passport/specifications/issues/202) определяют планы и критерии стабильного релиза; #206 описывает исследовательские предложения по NFC. Русский перевод справочный. Не считайте планы нормативными правилами или доказательствами реализации.

## Куда идти за конкретным ответом

| Вопрос | Источник |
| --- | --- |
| Профили и права | [SPEC §3](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#3-profile-id) |
| Отзыв и финализация | [SPEC §8](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#8-immutable-on-chain-record) |
| Канонизация и хеши | [SPEC §10](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#10-hashing-normative) |
| Проверка | [SPEC §11](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#11-verification-algorithm) |
| Архив | [SPEC §15](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#15-odpass-bundle) |
| Тиражи | [SPEC §20](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#20-edition-keys-and-activation) |
| Требования к клиенту | [SPEC §22](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#22-client-application-requirements-normative) |

В ответе указывайте версию, источник и статус утверждения: правило, реализация, подтверждённое развёртывание или предложение. Если доказательств недостаточно, укажите, что не проверено. Не подменяйте неизвестное поколение текущим. Для чтения не нужны секреты и подписи.

## Долговечность: не путать запись и доступ

Реестр v0.7 — неизменяемый контракт в Polygon PoS (chain ID 137), не сервер ODP. Закрытие проекта, приложения, сайта или отдельного RPC не удаляет запись. SPEC §15.3 требует нескольких маршрутов RPC, рекомендует возможность указать свой узел и описывает предел: при остановке самой сети живая проверка прекратится; резервной привязки нет. Сохранившаяся история и ранее аутентифицированные данные не равны подтверждению актуального состояния. Полные файлы хранятся отдельно. Не обещайте вечную доступность и не называйте временную недоступность удалением или отзывом.

[§15.3](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#153-trust-model-and-limitations) · [Долговечность](Storage-and-Hosting-ru.md)

## Связанные страницы

- [Первый тест разработчика](Developer-Quick-Start-ru.md)
- [Версии и релизы](Versions-and-Releases-ru.md)

## Нормативный источник

[SPEC v0.7, закреплённая редакция](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#7-networks-and-generations) · [Актуальная SPEC](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

Этот текст объясняет правила, но не заменяет английскую SPEC. Возможность в стандарте не означает готовность конкретного приложения.
