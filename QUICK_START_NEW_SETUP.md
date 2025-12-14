# 🚀 БЫСТРЫЙ СТАРТ - Новая Конфигурация

**⚠️ ВАЖНО:** Проект теперь использует префикс `KRESTIK_` для переменных окружения!

---

## 1️⃣ Создайте `.env` файл

```bash
# Скопируйте шаблон
copy .env.example .env
```

## 2️⃣ Заполните переменные

Откройте `.env` и замените:

```env
KRESTIK_TELEGRAM_BOT_TOKEN=ваш_токен_от_BotFather
KRESTIK_TELEGRAM_CHAT_ID=ваш_chat_id_группы
```

### Где взять токен?
1. Telegram → @BotFather
2. Команда `/newbot`
3. Скопируйте токен

### Где взять Chat ID?
```
https://api.telegram.org/bot<ВАШ_ТОКЕН>/getUpdates
```
Найдите `"chat":{"id":...}` в JSON

## 3️⃣ Запустите проект

```bash
npm run dev
```

## 4️⃣ Проверьте работу

Откройте консоль браузера (F12):
```javascript
console.log(import.meta.env.KRESTIK_TELEGRAM_BOT_TOKEN ? '✅ OK' : '❌ Missing');
```

---

## ❓ Почему KRESTIK_ вместо VITE_?

**Проблема:** На сервере уже есть бот с переменными `VITE_TELEGRAM_BOT_TOKEN`

**Решение:** Используем `KRESTIK_` префикс → нет конфликтов!

Теперь оба бота работают одновременно:
- Старый проект: `VITE_*`
- Крестики-Нолики: `KRESTIK_*`

---

## 📚 Подробная документация

- **Полная инструкция:** `TELEGRAM_SETUP_MULTIPLE_BOTS.md`
- **README:** обновлен с новой конфигурацией
- **Troubleshooting:** секция в README

---

**Готово! Теперь ваш бот готов к работе.** 🎉
