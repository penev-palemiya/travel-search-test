## Запуск

```bash
npm install
npm run dev
```

```bash
npm run lint
npm run build
```

## Структура

```
src/
├── app/                  # Next.js App Router (сторінки)
│   ├── page.tsx          # / → HomePage
│   └── tour/page.tsx     # /tour?priceId=&hotelId= → TourPage
│
├── services/
│   ├── api/              # Тонкі обгортки над api.js (типізація, валідація відповіді)
│   ├── searchService.ts  # Бізнес-логіка пошуку: polling, retry, скасування, race conditions
│   ├── hotelsService.ts  # Кеш готелів на рівні модуля (Map)
│   └── geoService.ts     # Нормалізація geo-відповіді в DestinationOption
│
├── models/
│   ├── tour.ts           # TourPrice (Value Object) — форматування, збагачення даними готелю
│   ├── geo.ts            # DestinationOption — уніфікований тип для country/city/hotel
│   └── search.ts         # SearchStatus, SearchPrice та похідні типи
│
├── store/
│   └── searchStore.ts    # Zustand — стан активного пошуку (destination, status, prices, error)
│
├── hooks/
│   ├── useSearch.ts      # Запускає SearchService, пише результат у store
│   ├── useCountryOptions.ts  # TanStack Query — країни (staleTime: Infinity)
│   ├── useGeoSearch.ts   # TanStack Query — пошук з debounce + keepPreviousData
│   └── useTourDetail.ts  # TanStack Query — ціна + готель паралельно
│
├── components/
│   ├── primitives/       # Генерик UI: Button, Card, Field, Input, Popover, Spinner, Icon
│   ├── composed/         # Складніші generic: Combobox (побудований на Popover)
│   └── features/         # Доменні компоненти: SearchForm, SearchResultState, TourCard, HotelImage
│
└── views/                # Сторінки як компоненти: HomePage, TourPage
```

## Ключові рішення

**`api.js` — read-only mock.** Декілька обмежень вплинули на архітектуру:

- `searchGeo` повертає результати за довжиною рядка, а не текстом → країни кешуються окремо і мержаться з результатами пошуку на клієнті
- `getPrice` не повертає `hotelID` → `TourPrice.fromHotelFull` отримує готель напряму, минаючи map-lookup
- Пошук тільки на рівні країни → фільтрація по місту/готелю виконується на клієнті

**TanStack Query** — для всіх серверних даних (geo, ціни, готелі). `staleTime: Infinity` для довідникових даних (країни, деталі готелю). `keepPreviousData` в комбобоксі, щоб не колапсити список під час набору.

**Zustand** — для стану активного пошуку. Розділяє дані для рендеру від технічних деталей (`SearchService` живе в хуку через `useMemo`, результати — в сторі).

**SearchService** — клас, який інкапсулює запуск/зупинку токена, polling з retry та захист від race conditions через `activeRunId`. `StaleSearchError` ігнорується на рівні хука — компоненти про це не знають.

**TourPrice** — Value Object з factory-методами. Форматування (`Intl`) і збагачення даними готелю — відповідальність моделі, не компонента.

**CSS** — design tokens (`--space-*`, `--h1`…`--mm`, `--color-*`), CSS Modules, container queries для адаптивної сітки карток.
