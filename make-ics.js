// data.js -> schedule.ics  (node make-ics.js)
// Google 캘린더: 설정 > 가져오기 및 내보내기 > schedule.ics 가져오기
const fs = require('fs');
global.window = {};
require('./data.js');
const S = window.SCHEDULE;

const TZ = 'America/Los_Angeles';
const dt = (date, time) => date.replace(/-/g, '') + 'T' + time.replace(':', '') + '00';
const dOnly = date => date.replace(/-/g, '');
const addDays = (date, n) => { const [y, m, d] = date.split('-').map(Number); const x = new Date(Date.UTC(y, m - 1, d + n)); return x.toISOString().slice(0, 10); };
const dow = date => { const [y, m, d] = date.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); };
const BYDAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
const esc = s => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const name = c => S.courses[c].name;
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');

const out = [
  'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//fall2026-schedule//KO', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
  'X-WR-CALNAME:Fall 2026', `X-WR-TIMEZONE:${TZ}`,
  'BEGIN:VTIMEZONE', `TZID:${TZ}`,
  'BEGIN:STANDARD', 'DTSTART:19701101T020000', 'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU', 'TZOFFSETFROM:-0700', 'TZOFFSETTO:-0800', 'TZNAME:PST', 'END:STANDARD',
  'BEGIN:DAYLIGHT', 'DTSTART:19700308T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU', 'TZOFFSETFROM:-0800', 'TZOFFSETTO:-0700', 'TZNAME:PDT', 'END:DAYLIGHT',
  'END:VTIMEZONE',
];
let n = 0;
function ev(uid, lines) { out.push('BEGIN:VEVENT', `UID:${uid}@fall2026-schedule`, `DTSTAMP:${stamp}`, ...lines, 'END:VEVENT'); n++; }

// 매주 수업 (휴일/noClass 날짜는 EXDATE로 제외)
S.weekly.forEach((w, i) => {
  let first = S.semester.start; while (!w.days.includes(dow(first))) first = addDays(first, 1);
  const ex = [];
  for (let d = first; d <= S.lectureEnd; d = addDays(d, 1)) {
    if (!w.days.includes(dow(d))) continue;
    if (S.holidays.some(h => h.date === d) || S.noClass.some(x => x.date === d && x.course === w.course && x.type === w.type)) ex.push(dt(d, w.start));
  }
  ev(`weekly-${i}`, [
    `SUMMARY:${esc(name(w.course) + ' ' + w.type.toUpperCase())}`,
    `DTSTART;TZID=${TZ}:${dt(first, w.start)}`, `DTEND;TZID=${TZ}:${dt(first, w.end)}`,
    // UNTIL은 UTC: 12월(PST, UTC-8) 마지막 수업일 23:59:59 = 다음날 07:59:59Z
    `RRULE:FREQ=WEEKLY;BYDAY=${w.days.map(d => BYDAY[d]).join(',')};UNTIL=${dOnly(addDays(S.lectureEnd, 1))}T075959Z`,
    ...(ex.length ? [`EXDATE;TZID=${TZ}:${ex.join(',')}`] : []),
    ...(w.location ? [`LOCATION:${esc(w.location)}`] : []),
  ]);
});

// 시험
S.exams.forEach((e, i) => ev(`exam-${i}`, [
  `SUMMARY:${esc(name(e.course) + ' ' + e.title)}`,
  `DTSTART;TZID=${TZ}:${dt(e.date, e.start)}`, `DTEND;TZID=${TZ}:${dt(e.date, e.end)}`,
  ...(e.location ? [`LOCATION:${esc(e.location)}`] : []),
  'DESCRIPTION:시험',
]));

// 기간형 시험 (하루 종일, 날짜 미정은 제외)
S.ranges.filter(r => r.from).forEach((r, i) => ev(`range-${i}`, [
  `SUMMARY:${esc(name(r.course) + ' ' + r.title)}`,
  `DTSTART;VALUE=DATE:${dOnly(r.from)}`, `DTEND;VALUE=DATE:${dOnly(addDays(r.to, 1))}`,
  'DESCRIPTION:시험',
]));

// 퀴즈 (시간 있으면 1시간, 없으면 하루 종일)
S.quizzes.forEach((q, i) => ev(`quiz-${i}`, [
  `SUMMARY:${esc(name(q.course) + ' ' + q.title)}`,
  ...(q.start
    ? [`DTSTART;TZID=${TZ}:${dt(q.date, q.start)}`, `DTEND;TZID=${TZ}:${dt(q.date, q.start.replace(/:\d\d$/, ':59'))}`]
    : [`DTSTART;VALUE=DATE:${dOnly(q.date)}`, `DTEND;VALUE=DATE:${dOnly(addDays(q.date, 1))}`]),
  'DESCRIPTION:퀴즈',
]));

// 마감 (마감 시각에 표시)
S.deadlines.forEach((x, i) => ev(`due-${i}`, [
  `SUMMARY:${esc('[Due] ' + name(x.course) + ' ' + x.title)}`,
  `DTSTART;TZID=${TZ}:${dt(x.date, x.time)}`,
  `DESCRIPTION:${esc((x.kind === 'proj' ? '프로젝트' : x.kind === 'misc' ? '기타' : '과제') + ' 마감')}`,
]));

// 휴일
S.holidays.forEach((h, i) => ev(`holiday-${i}`, [
  `SUMMARY:${esc(h.label)}`, `DTSTART;VALUE=DATE:${dOnly(h.date)}`, `DTEND;VALUE=DATE:${dOnly(addDays(h.date, 1))}`,
]));

out.push('END:VCALENDAR');
// RFC 5545: 75바이트 줄 접기 + CRLF
const fold = l => { const parts = []; while (Buffer.byteLength(l) > 73) { let cut = 73; while (Buffer.byteLength(l.slice(0, cut)) > 73) cut--; parts.push(l.slice(0, cut)); l = ' ' + l.slice(cut); } parts.push(l); return parts.join('\r\n'); };
fs.writeFileSync('schedule.ics', out.map(fold).join('\r\n') + '\r\n');
console.log(`schedule.ics: ${n} events`);
