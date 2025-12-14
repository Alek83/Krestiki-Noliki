# Настройка Двух Telegram Ботов (Решение 2)

**Статус:** ✅ Реализовано  
**Дата:** 14 декабря 2025  
**Решение:** Кастомные префиксы переменных окружения

---

## 📋 Что Было Изменено

### 1. `vite.config.js`
Добавлена поддержка двух префиксов:
```javascript
envPrefix: ['VITE_', 'KRESTIK_']
```

### 2. `src/utils/telegramNotifier.js`
Переменные изменены с `VITE_*` на `KRESTIK_*`:
```javascript
const BOT_TOKEN = import.meta.env.KRESTIK_TELEGRAM_BOT_TOKEN;
const CHAT_ID = import.meta.env.KRESTIK_TELEGRAM_CHAT_ID;
```

### 3. `src/vite-env.d.ts`
Добавлены TypeScript типы для обоих префиксов:
```typescript
interface ImportMetaEnv {
  // Старые переменные (опционально)
  readonly VITE_TELEGRAM_BOT_TOKEN?: string
  readonly VITE_TELEGRAM_CHAT_ID?: string
  
  // Новые переменные для крестиков-ноликов
  readonly KRESTIK_TELEGRAM_BOT_TOKEN: string
  readonly KRESTIK_TELEGRAM_CHAT_ID: string
}
```

### 4. `.env.example`
Обновлен с новыми переменными и подробными инструкциями

### 5. `README.md`
Обновлены 5 секций:
- Quick Start → Configure Environment Variables
- Deployment (Vercel)
- Deployment (Netlify)
- Troubleshooting → Environment Variables
- Development Notes → Environment Variables

---

## 🚀 Как Использовать (Инструкция для Пользователя)

### Шаг 1: Создайте `.env` файл

```bash
# Windows
copy .env.example .env

# Linux/Mac
cp .env.example .env
```

### Шаг 2: Заполните переменные

Откройте `.env` и замените значения:

```env
# Для проекта "Крестики-Нолики"
KRESTIK_TELEGRAM_BOT_TOKEN=ваш_новый_токен_здесь
KRESTIK_TELEGRAM_CHAT_ID=ваш_новый_chat_id_здесь
```

**Где взять значения:**

1. **Токен бота:**
   - Откройте Telegram, найдите @BotFather
   - Отправьте `/newbot`
   - Следуйте инструкциям
   - Скопируйте токен

2. **Chat ID:**
   - Создайте группу/канал
   - Добавьте бота как администратора
   - Отправьте сообщение в группу
   - Откройте в браузере: `https://api.telegram.org/bot<ВАШ_ТОКЕН>/getUpdates`
   - Найдите `"chat":{"id":...}` в JSON

### Шаг 3: Перезапустите Dev Server

```bash
npm run dev
```

⚠️ **Важно:** Изменения в `.env` требуют полного перезапуска dev сервера!

---

## 🎯 Как Это Работает

### Разделение Ботов

Теперь на одном сервере могут работать оба бота:

```env
# Старый продакшн-бот (другой проект)
VITE_TELEGRAM_BOT_TOKEN=старый_токен
VITE_TELEGRAM_CHAT_ID=старый_chat_id

# Новый бот для крестиков-ноликов (этот проект)
KRESTIK_TELEGRAM_BOT_TOKEN=новый_токен
KRESTIK_TELEGRAM_CHAT_ID=новый_chat_id
```

### Vite конфигурация

В `vite.config.js` указано:
```javascript
envPrefix: ['VITE_', 'KRESTIK_']
```

Это означает, что Vite будет экспортировать переменные с **любым** из этих префиксов в `import.meta.env`.

### В Коде

Проект "Крестики-Нолики" использует только `KRESTIK_*`:
```javascript
import.meta.env.KRESTIK_TELEGRAM_BOT_TOKEN  // ✅ Работает
import.meta.env.VITE_TELEGRAM_BOT_TOKEN     // ❌ Не используется
```

---

## 🧪 Проверка Работы

### 1. Проверка переменных в консоли

Откройте консоль браузера (F12) и выполните:

```javascript
console.log('BOT_TOKEN:', import.meta.env.KRESTIK_TELEGRAM_BOT_TOKEN ? 'configured' : 'missing');
console.log('CHAT_ID:', import.meta.env.KRESTIK_TELEGRAM_CHAT_ID ? 'configured' : 'missing');
```

Ожидаемый результат:
```
BOT_TOKEN: configured
CHAT_ID: configured
```

### 2. Тест отправки сообщения

Сыграйте в игру и:
- **При победе:** Проверьте, что сообщение с промокодом пришло в Telegram
- **При проигрыше:** Проверьте, что уведомление о проигрыше пришло

### 3. Логи в консоли

При отправке сообщения в консоли должны быть логи:
```
📤 Sending Telegram message: Победа! Промокод выдан: 12345
✅ Telegram message sent successfully
```

Если ошибка:
```
❌ Telegram configuration missing
KRESTIK_TELEGRAM_BOT_TOKEN: missing
```

Значит `.env` файл не создан или dev server не перезапущен.

---

## 🐛 Troubleshooting

### Проблема 1: Переменные undefined

**Симптомы:**
```javascript
console.log(import.meta.env.KRESTIK_TELEGRAM_BOT_TOKEN); // undefined
```

**Решение:**
1. Убедитесь, что `.env` файл создан в **корне проекта** (не в `src/`)
2. Убедитесь, что используете префикс `KRESTIK_` (не `VITE_`)
3. **Перезапустите dev server** (Ctrl+C и `npm run dev` снова)

---

### Проблема 2: Сообщения не приходят в Telegram

**Симптомы:**
- В консоли: `✅ Telegram message sent successfully`
- Но сообщение не приходит в группу

**Решение:**
1. Убедитесь, что бот добавлен в группу как **администратор**
2. Проверьте Chat ID (должен быть **отрицательным** для групп)
3. Отправьте тестовое сообщение через API:
   ```bash
   curl -X POST https://api.telegram.org/bot<TOKEN>/sendMessage \
     -H "Content-Type: application/json" \
     -d '{"chat_id":"<CHAT_ID>","text":"Test"}'
   ```

---

### Проблема 3: Конфликт со старым проектом

**Симптомы:**
- Оба проекта используют одни и те же переменные

**Решение:**
Убедитесь, что:
- **Старый проект** использует `VITE_TELEGRAM_BOT_TOKEN` и `VITE_TELEGRAM_CHAT_ID`
- **Крестики-Нолики** использует `KRESTIK_TELEGRAM_BOT_TOKEN` и `KRESTIK_TELEGRAM_CHAT_ID`

В `.env` должны быть **обе пары** переменных, если оба проекта на одном сервере.

---

## 📝 Production Deployment

### Vercel

1. Добавьте переменные в Dashboard:
   - `KRESTIK_TELEGRAM_BOT_TOKEN` = ваш_токен
   - `KRESTIK_TELEGRAM_CHAT_ID` = ваш_chat_id

2. Redeploy:
   ```bash
   vercel --prod
   ```

### Netlify

1. Site Settings → Environment Variables
2. Добавьте:
   - `KRESTIK_TELEGRAM_BOT_TOKEN`
   - `KRESTIK_TELEGRAM_CHAT_ID`

3. Redeploy через Dashboard или Git push

---

## ✅ Проверочный Чеклист

- [ ] Создан `.env` файл в корне проекта
- [ ] Заполнены `KRESTIK_TELEGRAM_BOT_TOKEN` и `KRESTIK_TELEGRAM_CHAT_ID`
- [ ] Dev server перезапущен (`npm run dev`)
- [ ] В консоли переменные показывают "configured"
- [ ] Тестовая игра: победа отправляет сообщение в Telegram
- [ ] Тестовая игра: проигрыш отправляет сообщение в Telegram
- [ ] Production: переменные добавлены в Vercel/Netlify
- [ ] Production: приложение задеплоено и работает

---

## 📚 Дополнительные Ресурсы

- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Context7 Documentation](/vitejs/vite)

---

**Made with ❤️ using Vite Best Practices from Context7**
