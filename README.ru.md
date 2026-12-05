# Object Digital Passport

**Открытый стандарт документирования и независимой проверки физических и цифровых объектов.**

[**Проверить паспорт**](https://object-digital-passport.github.io/verify-07.html) · [Спецификация](SPEC.md) · [Как помочь проекту](docs/ru/CONTRIBUTING.md) · [English](README.md)

[![Лицензия MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE) [![v0.7 alpha](https://img.shields.io/badge/spec-v0.7%20alpha-orange.svg)](SPEC.md) [![CI](https://github.com/object-digital-passport/specifications/actions/workflows/ci.yml/badge.svg)](https://github.com/object-digital-passport/specifications/actions/workflows/ci.yml)

<p align="center">
  <img src="https://raw.githubusercontent.com/object-digital-passport/design-kit/a72e506b0c89c1cbc6474db59439c172b122c91d/brand/odp-mark-black.png" alt="ODP — original white mark on black" width="320">
</p>

## Что такое ODP?

У произведения искусства, коллекционного предмета, товара или архивного объекта может быть собственный цифровой паспорт. Каждый может проверить:

- Когда зарегистрировано описание.
- Какой публичный профиль его зарегистрировал.
- Соответствуют ли файлы зарегистрированным криптографическим отпечаткам.

Паспорт фиксирует свидетельство. Он сам по себе не доказывает подлинность объекта, личность издателя, факт владения или право собственности.

Обязательного NFT нет. Для проверки не нужны аккаунт ODP и комиссия протокола. Для выпуска нужен кошелёк и оплата сетевой комиссии.

## Попробовать

1. [Проверить паспорт](https://object-digital-passport.github.io/verify-07.html) — кошелёк не нужен.
2. [Зарегистрировать профиль](https://object-digital-passport.github.io/profile-07.html) — выберите тип профиля и используйте свой кошелёк.
3. [Выпустить паспорт](https://object-digital-passport.github.io/issue-07.html) — опишите объект, зарегистрируйте его и сохраните файл `.odpass`.

Пока протокол в альфа-версии, используйте отдельный тестовый кошелёк и нечувствительные тестовые данные. Для ранних поколений есть [старый сервис проверки](https://object-digital-passport.github.io/verify.html).

## Как это работает

| Этап | Что происходит |
| --- | --- |
| Описание | Издатель фиксирует фотографии, размеры, материалы и отличительные признаки физического объекта. |
| Регистрация | Реестр сохраняет профиль издателя, краткую карточку и криптографические обязательства, включая `dataHash` и `anchorsHash`. |
| Хранение | Переносимый файл `.odpass` содержит описание, файлы и квитанцию регистрации. |
| Проверка | Читатель обращается к исходному реестру, сравнивает хеши и отдельно оценивает личность издателя и физические свидетельства. |

```mermaid
flowchart TB
    ID["ID паспорта и исходный реестр"] --> REG["Найти запись и статус"]
    FILE[".odpass"] --> HASH["Пересчитать хеши"]
    REG --> MATCH["Сравнить обязательства"]
    HASH --> MATCH
    MATCH --> OUT["Отдельные результаты проверки"]
    OUT --> HUMAN["Оценить издателя и объект отдельно"]
```

Если файл недоступен, реестр можно прочитать, но целостность файлов не подтверждена.

ODP опирается на принципы [ICOM Object ID](https://icom.museum/en/resources/standards-guidelines/objectid/) для описания физических объектов. Исходная запись неизменяема; ограниченный срок отзыва издателем и отдельные подписанные заявления позволяют вносить исправления и дополнительные свидетельства. Бренды также могут регистрировать тиражи.

Развёрнутое ядро v0.7 не имеет администратора, прокси или глобальной остановки. Девять вспомогательных контрактов добавляют отдельные функции, не изменяя ядро. Независимые реализации могут читать публичный реестр напрямую. Долгосрочная проверка зависит от сохранения исходных файлов и доступности исходной сети; конкретный срок не гарантируется.

```mermaid
flowchart TB
    APP["Приложения и SDK"]
    CORE["ODP Core<br/>Карточка, хеши, срок отзыва"]
    subgraph SAT["Девять независимых вспомогательных контрактов"]
        direction TB
        S1["Тиражи · Заявления · Экспертиза"]
        S2["Замечания · Подпись автора · Связи"]
        S3["Хостинг · Каталог · Хеши документов"]
    end
    APP --> CORE
    APP --> SAT
    SAT -. "Только чтение" .-> CORE
```

## Состояние проекта

| Версия | Статус |
| --- | --- |
| [v0.7](docs/releases/v0.7.md) | В основной сети Polygon с 25 сентября 2026; альфа, независимый аудит ещё не проведён |
| [v0.7.1](https://github.com/object-digital-passport/specifications/releases/tag/v0.7.1) | Предрелиз документации и инструментов для того же реестра |
| [v0.8](https://github.com/object-digital-passport/specifications/releases/tag/v0.8) | Предложения, не развёрнута |
| v1.0 | Планирование стабильной спецификации |

[Манифест развёртывания](chain/generations.json) · [Верифицированный контракт v0.7](https://polygonscan.com/address/0x3281492981DCD492cc2F7c17398134e1D3B5CA1F#code) · [Дорожная карта](https://github.com/object-digital-passport/specifications/issues/181) · [Готовность v1.0](https://github.com/object-digital-passport/specifications/issues/202)

Аппаратная NFC-проверка — исследование, не выпущенная функция v0.7. Приватный сопровождающий файл `.odpseal` изучается в [Playground](https://github.com/object-digital-passport/playground/tree/main/scenarios/private-nfc).

## Сборка и спецификация

```bash
cd chain && npm ci && npx hardhat clean && npm run check
```

| Ресурс | Содержание |
| --- | --- |
| [SPEC.md](SPEC.md) | Нормативный протокол, проверка, роли и границы безопасности |
| [chain/](chain/) | Контракты Solidity, ABI и тесты |
| [schema/](schema/) | JSON-схемы, примеры и тестовые векторы |
| [Модель безопасности](docs/ru/SECURITY.md) | Угрозы и ответственное раскрытие уязвимостей |
| [Документация](docs/ru/README-docs.md) | Руководства, история версий и структура репозитория |

[Эталонное веб-приложение](https://github.com/object-digital-passport/object-digital-passport.github.io) находится отдельно. Другие реализации и исследования — в [профиле организации](https://github.com/object-digital-passport).

## Присоединиться

ODP основал Андрей Черников, художник и архивист без формального образования в программировании. Начальная реализация создана с помощью ИИ; независимая инженерная проверка и аудит безопасности особенно важны.

- [Выберите первую задачу](https://github.com/object-digital-passport/specifications/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) или [задачу, где нужна помощь](https://github.com/object-digital-passport/specifications/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22).
- [Обсудите предложение](https://github.com/object-digital-passport/specifications/discussions) или изучите [NFC-исследование](https://github.com/object-digital-passport/specifications/issues/119).
- Прочитайте [правила участия](docs/ru/CONTRIBUTING.md) перед созданием pull request.

Приглашаем разработчиков, исследователей безопасности, инженеров аппаратных решений, дизайнеров, переводчиков, художников и организации. Вступать в организацию необязательно.

[Лицензия MIT](LICENSE)

Английский текст спецификации является нормативным; русский перевод — информационный.
