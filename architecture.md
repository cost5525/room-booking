# Архитектура

## Файлдар құрылымы

```
room-booking/
├── data/data.js                  # rooms, bookings массивтері
├── utils/roomUtils.js            # searchRooms, filterByCapacity
├── services/bookingService.js    # isRoomAvailable, createBooking
├── main.js                       # сценарийлерді іске қосу, консольге шығару
├── architecture.md
├── README.md
└── package.json                  # "type": "module"
```

## Модульдердің тәуелділік сызбасы

```
main.js ──► data/data.js
   │
   ├──────► utils/roomUtils.js
   │
   └──────► services/bookingService.js
```

`utils` және `services` бір-бірін импорттамайды, `data.js` ештеңе импорттамайды — циклдік тәуелділік жоқ.

## createBooking алгоритмінің блок-схемасы

```
Кіріс: rooms, bookings, candidate
   │
   ▼
Аудитория rooms ішінде бар ма?      ── жоқ ──► { success:false, error:"Аудитория табылмады" }
   │ иә
   ▼
startTime < endTime ме?             ── жоқ ──► { success:false, error:"Уақыт аралығы дұрыс емес" }
   │ иә
   ▼
candidate.id бос па (қайталанбай ма)? ─ жоқ ──► { success:false, error:"Брондау ID қайталанады" }
   │ иә
   ▼
isRoomAvailable(bookings, candidate) ── false ─► { success:false, error:"Уақыт аралықтары қабаттасады" }
   │ true
   ▼
Нәтиже: { success:true, bookings:[...bookings, candidate], error:null }
```

## Қабылданған шешімдер

- `bookings` ішінде аудитория объектісі көшірілмейді, тек `roomId` сілтемесі сақталады (`rooms.id` байланысы).
- Бизнес-логика (`utils`, `services`) таза функциялар: деректер параметр арқылы беріледі, `console.log` қолданылмайды. Шығару тек `main.js` ішінде.
- `isRoomAvailable` уақытты минутқа айналдырып салыстырады; қабаттасу шарты: `start < басқа.end && end > басқа.start`. Шекаралар сәйкес келсе (11:30–11:30) қабаттасу болмайды.
- `createBooking` тексеруді қайталамай, `isRoomAvailable` функциясын шақырады; сәтсіз болса бастапқы массивті, сәтті болса жаңа массивті (`[...bookings, candidate]`) қайтарады — бастапқы деректер өзгермейді.
