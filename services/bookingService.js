// Қолжетімділікті тексеру және брондау жасау (console.log жоқ)

// "HH:mm" -> минут саны
function toMinutes(time) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

// true - қабаттаспайды (бос), false - қабаттасады.
// Тек бір аудитория және бір күн үшін тексеріледі.
export function isRoomAvailable(bookings, candidate) {
  const start = toMinutes(candidate.startTime);
  const end = toMinutes(candidate.endTime);

  return !bookings.some((b) => {
    if (b.roomId !== candidate.roomId || b.date !== candidate.date) {
      return false;
    }
    // Қабаттасу шарты (шекаралар сәйкес келсе - рұқсат):
    return start < toMinutes(b.endTime) && end > toMinutes(b.startTime);
  });
}

export function createBooking(rooms, bookings, candidate) {
  const fail = (error) => ({ success: false, bookings, error });

  if (!rooms.some((room) => room.id === candidate.roomId)) {
    return fail("Аудитория табылмады");
  }
  if (toMinutes(candidate.startTime) >= toMinutes(candidate.endTime)) {
    return fail("Уақыт аралығы дұрыс емес");
  }
  if (bookings.some((b) => b.id === candidate.id)) {
    return fail("Брондау ID қайталанады");
  }
  if (!isRoomAvailable(bookings, candidate)) {
    return fail("Уақыт аралықтары қабаттасады");
  }

  // Бастапқы массив өзгермейді - жаңа массив қайтарылады
  return { success: true, bookings: [...bookings, { ...candidate }], error: null };
}
