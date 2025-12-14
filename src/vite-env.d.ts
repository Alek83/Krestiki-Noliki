/// <reference types="vite/client" />

interface ImportMetaEnv {
  // Старые переменные (для совместимости, если нужно)
  readonly VITE_TELEGRAM_BOT_TOKEN?: string
  readonly VITE_TELEGRAM_CHAT_ID?: string
  
  // Новые переменные для проекта "Крестики-Нолики"
  // Используют префикс KRESTIK_ для избежания конфликтов
  readonly KRESTIK_TELEGRAM_BOT_TOKEN: string
  readonly KRESTIK_TELEGRAM_CHAT_ID: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
