// Đặt lịch phòng họp tầng 3. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/contract.md.
const { readData, writeData } = require('./store');
const { today, isDate, formatDate, weekday } = require('./dates');

const USAGE = [
  'Cách dùng:',
  '  node src/app.js rooms                                                           danh sách phòng',
  '  node src/app.js schedule [YYYY-MM-DD]                                           lịch đặt của một ngày',
  '  node src/app.js book <mã phòng> <ngày> <giờ> <số phút> <số người> <người đặt>   đặt phòng',
  '  node src/app.js cancel <mã đặt>                                                 hủy một lịch đặt',
  '  node src/app.js available <ngày> <giờ> <số phút> <số người>                    phòng còn trống',
];

function pad2(n) {
  return String(n).padStart(2, '0');
}

function minutesFromTime(time) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

function validTime(time) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return false;
  return time.endsWith(':00') || time.endsWith(':30');
}

function formatTime(total) {
  return `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`;
}

function findRoom(code) {
  return readData('rooms').find(room => room.code.toLowerCase() === String(code).trim().toLowerCase());
}

function isPast(date) {
  return date < today();
}

function overlaps(startA, minutesA, startB, minutesB) {
  const a = minutesFromTime(startA);
  const b = minutesFromTime(startB);
  return a < b + minutesB && b < a + minutesA;
}

function validateBase(date, time, minutesText, peopleText) {
  if (!isDate(date)) return { error: `Ngày không hợp lệ: ${date}` };
  if (!validTime(time)) {
    return { error: `Giờ không hợp lệ: ${time} (cần HH:MM, phút 00 hoặc 30)` };
  }
  const minutes = Number(minutesText);
  if (!Number.isInteger(minutes) || minutes < 30 || minutes > 240 || minutes % 30 !== 0) {
    return { error: `Số phút không hợp lệ: ${minutesText} (bội của 30, từ 30 đến 240)` };
  }
  const people = Number(peopleText);
  if (!Number.isInteger(people) || people < 1) {
    return { error: `Số người không hợp lệ: ${peopleText}` };
  }
  if (isPast(date)) return { error: `Không đặt được ngày đã qua: ${formatDate(date)}` };
  if (['T7', 'CN'].includes(weekday(date))) return { error: 'Phòng chỉ mở thứ Hai đến thứ Sáu' };
  const start = minutesFromTime(time);
  const end = start + minutes;
  if (start < 8 * 60 || end > 18 * 60) return { error: 'Ngoài giờ mở cửa 08:00-18:00' };
  return { date, time, minutes, people, start, end };
}

function rooms() {
  return { code: 0, lines: readData('rooms').map(room => `${room.code} | ${room.name} | ${room.seats} chỗ`) };
}

function schedule(date) {
  const target = date || today();
  if (!isDate(target)) return { code: 1, errors: [`Ngày không hợp lệ: ${target}`] };
  const bookings = readData('bookings');
  const roomByCode = Object.fromEntries(readData('rooms').map(room => [room.code, room]));
  const selected = bookings.filter(item => item.date === target).sort((a, b) => {
    if (a.start !== b.start) return minutesFromTime(a.start) - minutesFromTime(b.start);
    return a.room.localeCompare(b.room);
  });
  if (!selected.length) return { code: 0, lines: [`Ngày ${formatDate(target)} không có lịch đặt`] };
  return {
    code: 0,
    lines: selected.map(item => {
      const room = roomByCode[item.room];
      const end = minutesFromTime(item.start) + item.minutes;
      return `${item.code} | ${item.room} ${room.name} | ${item.start}-${formatTime(end)} | ${item.booked_by} | ${item.people} người`;
    }),
  };
}

function book(args) {
  if (args.length < 6) {
    return { code: 1, errors: ['Cách dùng: node src.app.js book <mã phòng> <ngày> <giờ> <số phút> <số người> <người đặt>'.replace('node src.app.js', 'node src/app.js')] };
  }
  const [roomText, date, time, minutesText, peopleText, ...nameParts] = args;
  const roomTextTrimmed = String(roomText).trim();
  const room = findRoom(roomTextTrimmed);
  if (!room) return { code: 1, errors: [`Không có phòng ${roomTextTrimmed}`] };
  if (!isDate(date)) return { code: 1, errors: [`Ngày không hợp lệ: ${date}`] };
  if (!validTime(time)) {
    return { code: 1, errors: [`Giờ không hợp lệ: ${time} (cần HH:MM, phút 00 hoặc 30)`] };
  }
  const minutes = Number(minutesText);
  if (!Number.isInteger(minutes) || minutes < 30 || minutes > 240 || minutes % 30 !== 0) {
    return { code: 1, errors: [`Số phút không hợp lệ: ${minutesText} (bội của 30, từ 30 đến 240)`] };
  }
  const people = Number(peopleText);
  if (!Number.isInteger(people) || people < 1) {
    return { code: 1, errors: [`Số người không hợp lệ: ${peopleText}`] };
  }
  if (isPast(date)) return { code: 1, errors: [`Không đặt được ngày đã qua: ${formatDate(date)}`] };
  if (['T7', 'CN'].includes(weekday(date))) return { code: 1, errors: ['Phòng chỉ mở thứ Hai đến thứ Sáu'] };
  const start = minutesFromTime(time);
  const end = start + minutes;
  if (start < 8 * 60 || end > 18 * 60) return { code: 1, errors: ['Ngoài giờ mở cửa 08:00-18:00'] };
  if (people > room.seats) return { code: 1, errors: [`Phòng ${room.code} ${room.name} chỉ có ${room.seats} chỗ`] };

  const conflict = readData('bookings')
    .filter(item => item.room === room.code && item.date === date)
    .sort((a, b) => minutesFromTime(a.start) - minutesFromTime(b.start))
    .find(item => overlaps(time, minutes, item.start, item.minutes));
  if (conflict) {
    const conflictEnd = minutesFromTime(conflict.start) + conflict.minutes;
    return { code: 1, errors: [`Trùng lịch ${conflict.code} (${conflict.start}-${formatTime(conflictEnd)}) của ${conflict.booked_by}`] };
  }

  const bookings = readData('bookings');
  const maxCode = bookings.reduce((max, item) => Math.max(max, Number(item.code.slice(1))), 0);
  const code = `D${String(maxCode + 1).padStart(3, '0')}`;
  const bookedBy = nameParts.join(' ');
  bookings.push({ code, room: room.code, date, start: time, minutes, people, booked_by: bookedBy });
  writeData('bookings', bookings);
  return { code: 0, lines: [`Đã đặt ${code}: ${room.code} ${room.name}, ${formatDate(date)} ${time}-${formatTime(end)}, ${people} người`] };
}

function cancel(args) {
  if (!args.length) return { code: 1, errors: ['Cách dùng: node src/app.js cancel <mã đặt>'] };
  const codeText = String(args[0]).trim();
  const upperCode = codeText.toUpperCase();
  const bookings = readData('bookings');
  const booking = bookings.find(item => item.code.toUpperCase() === upperCode);
  if (!booking) return { code: 1, errors: [`Không có lịch đặt ${codeText}`] };
  if (booking.date < today()) return { code: 1, errors: [`Không hủy được lịch đã qua: ${booking.code}`] };
  writeData('bookings', bookings.filter(item => item.code !== booking.code));
  return { code: 0, lines: [`Đã hủy ${booking.code}`] };
}

function available(args) {
  if (args.length < 4) {
    return { code: 1, errors: ['Cách dùng: node src/app.js available <ngày> <giờ> <số phút> <số người>'] };
  }
  const [date, time, minutesText, peopleText] = args;
  const base = validateBase(date, time, minutesText, peopleText);
  if (base.error) return { code: 1, errors: [base.error] };

  const bookings = readData('bookings');
  const matching = readData('rooms').filter(room =>
    room.seats >= base.people &&
    !bookings.some(item =>
      item.room === room.code &&
      item.date === date &&
      overlaps(time, base.minutes, item.start, item.minutes)
    )
  );
  if (!matching.length) return { code: 0, lines: ['Không còn phòng nào'] };
  return { code: 0, lines: matching.map(room => `${room.code} | ${room.name} | ${room.seats} chỗ`) };
}

function run(params) {
  const [command, ...args] = params;
  if (!command || command === 'rooms') {
    if (!command) return { code: 1, errors: USAGE };
    return rooms();
  }
  if (command === 'schedule') return schedule(args[0]);
  if (command === 'book') return book(args);
  if (command === 'cancel') return cancel(args);
  if (command === 'available') return available(args);
  return { code: 1, errors: USAGE };
}

if (require.main === module) {
  const result = run(process.argv.slice(2));
  if (result.lines) console.log(result.lines.join('\n'));
  if (result.errors) console.error(result.errors.join('\n'));
  process.exitCode = result.code;
}

module.exports = { run, USAGE };
