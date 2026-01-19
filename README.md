# funtech-test-app

Тестовое задание

## Технологии

- **React**
- **Vite**
- **TypeScript**
- **Redux Toolkit** — хранение данных
- **Frame Motion** — анимации
- **Swiper** — карусель карточек

## Требования

- Node.js версии 24.x или выше
- npm
- Docker (опционально)

## Установка и запуск

### Локальный запуск

1. Установить зависимости:
```bash
npm install
```

2. Запустить проект в режиме разработки по адресу [http://localhost:5173](http://localhost:5173):
```bash
npm run dev
```

### Запуск с Docker

1. Собрать Docker образ:
```bash
docker build -t funtech-test-app .
```

2. Запустить контейнер:
```bash
docker run -p 5173:5173 funtech-test-app
```

2. Запустить контейнер для разработки:
```bash
docker run -p 5173:5173 -v $(pwd):/app -v /app/node_modules funtech-test-app
```
