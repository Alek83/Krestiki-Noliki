# Крестики-Нолики (Tic-Tac-Toe)

Игра в крестики-нолики против компьютера с интеграцией Telegram для уведомлений и выдачи промокодов.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18.3-61dafb)
![Vite](https://img.shields.io/badge/Vite-6.0-646cff)

## 🎮 Features

- ✅ Игра против **легкого AI противника** (Easy Random алгоритм, ~70% побед)
- ✅ Генерация 5-значных промокодов при победе
- ✅ Уведомления в Telegram о результатах игры
- ✅ Адаптивный дизайн для мобильных устройств
- ✅ Оптимизированная производительность (React.memo, useCallback)
- ✅ **Premium UI/UX** с Material Design 3 для женской аудитории 25-40 лет
- ✅ **Психология цвета** применена (мягкие оттенки, градиенты)
- ✅ **Выразительные анимации** (glassmorphism, shimmer, sparkles)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Telegram Bot

1. Откройте Telegram, найдите **@BotFather**
2. Отправьте команду `/newbot`
3. Следуйте инструкциям:
   - Введите название бота (например: "Крестики Нолики Бот")
   - Введите username бота (должен заканчиваться на "bot", например: "tictactoe_promo_bot")
4. Сохраните токен бота (формат: `110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw`)

### 3. Create Telegram Group/Channel

1. Создайте публичный канал или группу в Telegram
2. Добавьте вашего бота в группу/канал
3. Сделайте бота администратором

### 4. Get Chat ID

**Вариант 1 - через API (рекомендуется):**

1. Отправьте любое сообщение в ваш канал/группу
2. Откройте в браузере:
   ```
   https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates
   ```
   Замените `<YOUR_BOT_TOKEN>` на ваш токен
3. Найдите в JSON поле `"chat":{"id":...}`
4. Скопируйте значение `id` (может быть отрицательным числом, например: `-1001234567890`)

**Вариант 2 - через @userinfobot:**

1. Найдите в Telegram бот **@userinfobot**
2. Перешлите любое сообщение из вашего канала/группы этому боту
3. Бот покажет Chat ID

**Вариант 3 - программный способ (для отладки):**

```javascript
// Откройте консоль браузера на странице игры и выполните:
const BOT_TOKEN = 'your_token';
fetch(`https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`)
  .then(r => r.json())
  .then(data => console.log(data));
// Ищите chat.id в выводе
```

### 5. Configure Environment Variables

Создайте файл `.env` в корне проекта:

```env
# Используем префикс KRESTIK_ для этого проекта
KRESTIK_TELEGRAM_BOT_TOKEN=110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw
KRESTIK_TELEGRAM_CHAT_ID=-1001234567890
```

⚠️ **Важно:** 
- **Этот проект использует префикс `KRESTIK_`** (не `VITE_`) для избежания конфликтов с другими ботами
- Для групп/каналов Chat ID обычно **отрицательный**
- Не коммитьте `.env` в Git (уже в .gitignore)
- Используйте `.env.example` как шаблон

📝 **Зачем KRESTIK_ префикс?**

Если на вашем сервере уже работает другой проект с Telegram ботом, использующим стандартные переменные `VITE_TELEGRAM_BOT_TOKEN` и `VITE_TELEGRAM_CHAT_ID`, этот проект не будет конфликтовать благодаря кастомному префиксу `KRESTIK_`.

Оба бота могут работать одновременно:
```env
# Старый проект (если есть)
VITE_TELEGRAM_BOT_TOKEN=старый_токен
VITE_TELEGRAM_CHAT_ID=старый_chat_id

# Крестики-Нолики (этот проект)
KRESTIK_TELEGRAM_BOT_TOKEN=новый_токен
KRESTIK_TELEGRAM_CHAT_ID=новый_chat_id
```

### 6. Run Development Server

```bash
npm run dev
```

Откроется браузер на `http://localhost:3000/`

### 7. Build for Production

```bash
npm run build
npm run preview  # Тестирование production build
```

---

## 🏗️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3 | UI Framework |
| **Vite** | 6.0 | Build Tool & Dev Server |
| **CSS Modules** | - | Scoped Styling |
| **Telegram Bot API** | - | Notifications |

### Key Libraries
- `react` - JavaScript library for building user interfaces
- `react-dom` - React rendering for web
- `vite` - Next-generation frontend tooling
- `@vitejs/plugin-react` - Official Vite plugin for React

### Performance Optimizations (Context7)
- ✅ **React.memo** - Prevents unnecessary Cell re-renders
- ✅ **useCallback** - Stable function references
- ✅ **Custom Hook (useGameState)** - Encapsulated logic
- ✅ **Code Splitting** - Vendor chunks in production build
- ✅ **CSS Modules** - Optimized CSS loading

---

## 📁 Project Structure

```
src/
├── components/           # React компоненты
│   ├── GameBoard/       # Игровое поле (3x3)
│   │   ├── Cell.jsx     # Отдельная ячейка (с React.memo)
│   │   └── GameBoard.jsx
│   ├── StatusDisplay/   # Статус игры
│   ├── PromoCodeDisplay/ # Отображение промокода
│   └── ReplayButton/    # Кнопка повтора
├── hooks/               # Custom React hooks
│   └── useGameState.js  # Управление состоянием игры
├── utils/               # Утилиты
│   ├── gameLogic.js     # Правила игры, проверка победы
│   ├── computerAI.js    # Алгоритм AI (Smart Random)
│   ├── promoCodeGenerator.js # Генерация промокодов
│   └── telegramNotifier.js   # Отправка в Telegram
├── styles/              # Глобальные стили
│   ├── global.css       # CSS Reset, базовые стили
│   └── theme.css        # CSS переменные (цвета, отступы)
├── App.jsx              # Главный компонент
├── main.jsx             # Точка входа
└── vite-env.d.ts        # TypeScript типы для env vars
```

---

## 🎨 Design System

### Color Palette (Female 25-40 Audience)

```css
--color-primary: #e91e63;      /* Rose/Pink - Player (X) */
--color-secondary: #9c27b0;    /* Purple - Computer (O) */
--color-accent: #00bcd4;       /* Cyan - Accents */
```

### Typography
- **Font Family:** Poppins (Google Fonts)
- **Weights:** 300, 400, 500, 600, 700

### Spacing Scale
```css
--spacing-xs: 8px
--spacing-sm: 16px
--spacing-md: 24px
--spacing-lg: 32px
--spacing-xl: 48px
```

---

## 🤖 AI Algorithm

**Easy Random Strategy:**

```
1. Check if computer can win → Take winning move (70% chance)
2. If center (cell 4) is empty → Take center (50% chance)
3. Otherwise → Random available move
```

**❌ Компьютер НЕ блокирует выигрышные ходы игрока!**

**Уровень сложности:** Легкий - разработан для казуальной игры и частых побед  
**Ожидаемый процент побед:** ~70% (идеально для получения промокодов)  
**Целевая аудитория:** Женщины 25-40 лет, казуальные игроки

---

## 🚀 Deployment

### Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Add Environment Variables:**
   - Go to Vercel Dashboard → Settings → Environment Variables
   - Add `KRESTIK_TELEGRAM_BOT_TOKEN` (не VITE_!)
   - Add `KRESTIK_TELEGRAM_CHAT_ID` (не VITE_!)

5. **Redeploy:**
   ```bash
   vercel --prod
   ```

### Netlify

1. Push code to GitHub/GitLab
2. Connect repository to Netlify
3. **Build Settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **Environment Variables:**
   - Add `KRESTIK_TELEGRAM_BOT_TOKEN` in Site Settings (не VITE_!)
   - Add `KRESTIK_TELEGRAM_CHAT_ID` (не VITE_!)
5. Deploy

---

## 🐛 Troubleshooting

### Telegram уведомления не работают

**Проблема:** Сообщения не приходят в Telegram

**Решения:**
1. Проверьте `.env` файл - токен и chat_id должны быть правильными
2. Убедитесь, что бот добавлен в группу/канал как **администратор**
3. Проверьте консоль браузера на ошибки (F12)
4. Используйте `getUpdates` API для отладки:
   ```
   https://api.telegram.org/bot<TOKEN>/getUpdates
   ```
5. Попробуйте отправить тестовое сообщение через API:
   ```bash
   curl -X POST https://api.telegram.org/bot<TOKEN>/sendMessage \
     -H "Content-Type: application/json" \
     -d '{"chat_id":"<CHAT_ID>","text":"Test"}'
   ```

**Лог ошибок в консоли:**
- `❌ Telegram configuration missing` - Проверьте .env файл
- `❌ Telegram API error: Chat not found` - Неправильный Chat ID
- `❌ Telegram API error: Forbidden` - Бот не администратор

---

### Игра не запускается

**Проблема:** `npm run dev` выдаёт ошибку

**Решения:**
1. Проверьте версию Node.js:
   ```bash
   node --version  # Требуется >= 14
   ```
2. Очистите кэш и переустановите:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```
3. Проверьте порт 3000:
   ```bash
   # Windows
   netstat -ano | findstr :3000
   
   # Если занят, измените порт в vite.config.js
   ```

---

### Environment Variables не загружаются

**Проблема:** `import.meta.env.KRESTIK_*` возвращает `undefined`

**Решения:**
1. **Убедитесь, что используете правильный префикс:** `KRESTIK_` (не `VITE_`)
   ```env
   # ✅ Правильно
   KRESTIK_TELEGRAM_BOT_TOKEN=ваш_токен
   
   # ❌ Неправильно для этого проекта
   VITE_TELEGRAM_BOT_TOKEN=ваш_токен
   ```
2. Перезапустите dev server (изменения `.env` требуют перезапуска)
3. Проверьте, что `.env` в корне проекта (не в `src/`)
4. В production проверьте настройки Vercel/Netlify (используйте `KRESTIK_` префикс!)

---

### CSS стили не применяются

**Проблема:** Компоненты выглядят без стилей

**Решения:**
1. Проверьте импорт в `main.jsx`:
   ```javascript
   import './styles/global.css'
   ```
2. Проверьте, что файлы `.module.css` импортируются в компонентах
3. Очистите кэш браузера (Ctrl+Shift+R)

---

## 📝 Development Notes

### Hot Module Replacement (HMR)

Изменения автоматически применяются без перезагрузки страницы:
- ✅ React components
- ✅ CSS/CSS Modules
- ❌ `.env` файл (требует перезапуска)

### Environment Variables

**⚠️ Этот проект использует кастомный префикс `KRESTIK_`** для избежания конфликтов:

```javascript
// ✅ Правильно для этого проекта - префикс KRESTIK_
console.log(import.meta.env.KRESTIK_TELEGRAM_BOT_TOKEN);

// ❌ Неправильно - старый префикс VITE_
console.log(import.meta.env.VITE_TELEGRAM_BOT_TOKEN); // undefined

// ❌ Неправильно - без префикса
console.log(import.meta.env.TELEGRAM_BOT_TOKEN); // undefined
```

**Почему KRESTIK_?**

Vite настроен на поддержку двух префиксов (`vite.config.js`):
```javascript
envPrefix: ['VITE_', 'KRESTIK_']  // Оба префикса работают
```

Это позволяет:
- ✅ Использовать `KRESTIK_*` для этого проекта
- ✅ Сохранить `VITE_*` для других проектов на том же сервере
- ✅ Избежать конфликтов переменных окружения

### TypeScript IntelliSense

Типы для env переменных определены в `src/vite-env.d.ts`:
```typescript
interface ImportMetaEnv {
  // Старые переменные (для совместимости)
  readonly VITE_TELEGRAM_BOT_TOKEN?: string
  readonly VITE_TELEGRAM_CHAT_ID?: string
  
  // Новые переменные для "Крестики-Нолики"
  readonly KRESTIK_TELEGRAM_BOT_TOKEN: string
  readonly KRESTIK_TELEGRAM_CHAT_ID: string
}
```

Это даёт автокомплит даже в JavaScript проектах!

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] Игра запускается и отображается корректно
- [ ] Можно кликнуть любую пустую ячейку
- [ ] Компьютер ходит после игрока
- [ ] Проверены все 8 комбинаций победы игрока
- [ ] Проверены все 8 комбинаций победы компьютера
- [ ] Ничья определяется правильно (заполнена доска, нет победителя)
- [ ] Промокод отображается при победе (5 цифр)
- [ ] Telegram уведомление приходит при победе (с кодом)
- [ ] Telegram уведомление приходит при проигрыше
- [ ] Кнопка "Сыграть ещё раз" работает
- [ ] Нельзя кликнуть занятую ячейку
- [ ] Нельзя кликать во время хода компьютера
- [ ] Hover эффекты работают на доступных ячейках
- [ ] Адаптивный дизайн работает на мобильных
- [ ] Работает в Chrome, Firefox, Safari, Edge

### Test Game Scenarios

**Scenario 1: Player Win**
```
X | O | X
---------
O | X | 
---------
  |   | X
```
Expected: Promo code displayed + Telegram notification

**Scenario 2: Computer Win**
```
X | O | X
---------
  | O | X
---------
  | O |  
```
Expected: Lose message + Telegram notification

**Scenario 3: Draw**
```
X | O | X
---------
X | X | O
---------
O | X | O
```
Expected: Draw message, no Telegram notification

---

## 📚 Documentation

### Official Links
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Telegram Bot API](https://core.telegram.org/bots/api)

### Internal Documentation
- [Context7 Changes Summary](memory-bank/CONTEXT7_CHANGES_SUMMARY.md)
- [Implementation Checklist](memory-bank/IMPLEMENTATION_CHECKLIST.md)
- [Detailed Plan](memory-bank/tasks.md)

---

## 🤝 Contributing

Этот проект был создан с использованием best practices из официальной документации (React, Vite, Telegram API) через Context7.

### Performance Optimizations Applied
- React.memo для Cell компонента
- useCallback для обработчиков событий
- Custom hook useGameState для инкапсуляции логики
- Code splitting в production build

---

## 📄 License

MIT License - feel free to use this project as you wish!

---

## 🎯 Future Enhancements (Out of Scope for v1)

- [ ] Уровни сложности AI (Easy, Medium, Hard)
- [ ] Статистика игрока (победы/поражения)
- [ ] Leaderboard (таблица лидеров)
- [ ] Множественные темы оформления
- [ ] Звуковые эффекты
- [ ] Режим игрок против игрока
- [ ] Отслеживание использования промокодов
- [ ] Server-side валидация промокодов

---

**Made with ❤️ using React + Vite + Context7 Best Practices**
