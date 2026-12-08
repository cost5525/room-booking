import { rooms, bookings } from "./data/data.js";
import { searchRooms, filterByCapacity } from "./utils/roomUtils.js";
import { isRoomAvailable, createBooking } from "./services/bookingService.js";

const names = (list) => list.map((r) => r.name).join(", ") || "-";
let passed = 0;
let total = 0;

function check(title, expected, actual) {
  total++;
  const ok = expected === actual;
  if (ok) passed++;
  console.log(`${ok ? "[OK]  " : "[FAIL]"} ${title}`);
  console.log(`       Күтілетін: ${expected}`);
  console.log(`       Нақты:     ${actual}`);
}

const base = { studentName: "Test", date: "2026-12-10" };
const describe = (r) => (r.success ? "Сәтті: жаңа брондау жасалды" : `Бас тарту: ${r.error}`);

console.log("=== Аудиторияларды брондау жүйесі: тестілеу ===\n");

// 1. Іздеу және сүзгілеу
check("1a. Іздеу: «301»", "301", names(searchRooms(rooms, "301")));
check("1b. Сыйымдылық >= 30", "301, 502", names(filterByCapacity(rooms, 30)));

// 2. Қабаттасу
const r2 = createBooking(rooms, bookings, { ...base, id: 2, roomId: 1, startTime: "09:30", endTime: "10:30" });
check("2. №301, 09:30-10:30", "Бас тарту: Уақыт аралықтары қабаттасады", describe(r2));

// 3. Шекара сәйкес келеді
const r3 = createBooking(rooms, bookings, { ...base, id: 3, roomId: 1, startTime: "11:30", endTime: "12:00" });
check("3. №301, 11:30-12:00", "Сәтті: жаңа брондау жасалды", describe(r3));

// 4. Басқа аудитория
const r4 = createBooking(rooms, bookings, { ...base, id: 4, roomId: 2, startTime: "10:00", endTime: "11:30" });
check("4. №405, 10:00-11:30", "Сәтті: жаңа брондау жасалды", describe(r4));

// 5. Қате уақыт аралығы
const r5 = createBooking(rooms, bookings, { ...base, id: 5, roomId: 1, startTime: "11:00", endTime: "10:00" });
check("5. №301, 11:00-10:00", "Бас тарту: Уақыт аралығы дұрыс емес", describe(r5));

// 6. Жоқ аудитория
const r6 = createBooking(rooms, bookings, { ...base, id: 6, roomId: 999, startTime: "10:00", endTime: "11:00" });
check("6. roomId: 999", "Бас тарту: Аудитория табылмады", describe(r6));

// Қосымша: isRoomAvailable және бастапқы деректердің өзгермеуі
check("7. isRoomAvailable (қабаттасу)", "false",
  String(isRoomAvailable(bookings, { roomId: 1, date: "2026-12-10", startTime: "10:30", endTime: "11:00" })));
check("8. Бастапқы массив өзгермеді", "1", String(bookings.length));

console.log(`\nНәтиже: ${passed}/${total} тест сәтті өтті`);
