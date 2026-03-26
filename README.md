# 🧪 Playwright автотесты для SauceDemo

Автоматизированные E2E тесты для сайта https://www.saucedemo.com
Проект реализован с использованием Playwright + TypeScript и построен как полноценный тестовый фреймворк.

---

## 🚀 Стек технологий

- Playwright
- TypeScript
- Node.js

---

## 📁 Структура проекта

```
project/
│
├── tests/              # Тесты
│   ├── auth/
│   ├── cart/
│   └── checkout/
│
├── pages/              # Page Object Model
├── fixtures/           # Фикстуры
├── utils/              # Утилиты
├── test-data/          # Тестовые данные
├── config/             # Конфигурация
│
├── playwright.config.ts
├── package.json
└── README.md
```

---

## ⚙️ Установка

```bash
npm install
npx playwright install
```

---

## ▶️ Запуск тестов

### Запуск всех тестов

```bash
npm test
```

### Запуск с UI

```bash
npm run test:ui
```

### Запуск в видимом браузере

```bash
npm run test:headed
```

---

## 📊 Отчёты

После выполнения тестов доступен HTML отчёт:

```bash
npm run report
```

---

## 🧩 Реализовано

- Page Object Model (POM)
- Разделение тестов по модулям (auth, cart, checkout)
- Использование fixtures
- Работа с тестовыми данными
- Конфигурация через .env
- Базовая интеграция с CI (GitHub Actions)

---

## 🔐 Тестовые данные

Используются стандартные пользователи SauceDemo:

- standard_user / secret_sauce

---

## 🤖 CI / CD

Тесты автоматически запускаются через GitHub Actions при:

- push в main
- создании pull request

---

## 🎯 Цель проекта

Демонстрация навыков:

- написания автотестов
- построения тестового фреймворка
- работы с Playwright
- организации структуры проекта

---

## 📌 Планы по развитию

- Добавить Allure отчёты
- Реализовать storageState (авторизация)
- Параллельный запуск тестов
- Поддержка нескольких браузеров
- Линтинг и форматирование (ESLint + Prettier)

---

## 👨‍💻 Автор

Pet-проект для практики автоматизации тестирования
