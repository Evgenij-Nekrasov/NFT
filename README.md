# DiveSea - NFT Marketplace

Адаптивная страница NFT маркетплейса с интеграцией публичного API CoinGecko.

## Технологии

- **React 19** - библиотека для построения пользовательских интерфейсов
- **TypeScript** - статическая типизация
- **Redux Toolkit** - управление состоянием
- **SCSS Modules** - препроцессор стилей с модулями
- **Framer Motion** - анимации
- **Vite** - сборщик проекта
- **Axios** - HTTP-клиент

## Функционал

- Адаптивная вёрстка (desktop / tablet / mobile)
- Слайдер NFT карточек с поддержкой drag & swipe
- Интеграция с CoinGecko API для получения списка NFT
- Плавные анимации с использованием Framer Motion
- Таймер обратного отсчёта на карточках аукциона
- Генерация случайных ставок и времени окончания аукциона

## Установка и запуск

### Локальная разработка

```bash
# Установка зависимостей
npm install

# Запуск dev-сервера
npm run dev

# Сборка проекта
npm run build

# Предпросмотр production-сборки
npm run preview
```

### Запуск через Docker

```bash
# Сборка Docker образа
docker build -t nft-marketplace .

# Запуск контейнера
docker run -p 80:80 nft-marketplace
```

После запуска приложение будет доступно по адресу:
- Локальная разработка: http://localhost:5173
- Docker: http://localhost

## API

Проект использует публичный API CoinGecko:
- Endpoint: `https://api.coingecko.com/api/v3/nfts/list`
- Используется поле `name` из ответа API
- Изображения и данные о ставках генерируются на клиенте

## Дизайн

Дизайн основан на макете DiveSea NFT Marketplace с использованием:
- Светлая цветовая схема (#F8F8F8 фон)
- Шрифты: Poppins, Inter, Public Sans, Outfit
- Карточки с тенями и анимациями при наведении
- Градиентные blur-эффекты на изображениях

## Автор

Evgenij Nekrasov
