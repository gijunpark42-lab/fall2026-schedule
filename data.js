// ===== Fall 2026 schedule data =====
// 여기만 고치면 됨. 날짜는 "YYYY-MM-DD", 시간은 "HH:MM" (24h).

window.SCHEDULE = {
  semester: { start: "2026-08-26", end: "2026-12-18" },
  lectureEnd: "2026-12-04", // 마지막 수업일 (RRR week 부터 수업 없음)

  courses: {
    "61A": { name: "CS 61A", color: "#2563eb" },
    "61B": { name: "CS 61B", color: "#16a34a" },
    "126": { name: "EECS 126", color: "#d97706" },
    "113": { name: "Math 113", color: "#9333ea" },
  },

  // 수업 없는 날
  holidays: [
    { date: "2026-09-07", label: "Labor Day (No lecture)" },
    { date: "2026-11-11", label: "Veterans Day (No lecture)" },
    { date: "2026-11-25", label: "No lecture (Thanksgiving)" },
    { date: "2026-11-26", label: "Thanksgiving" },
    { date: "2026-11-27", label: "Thanksgiving Break" },
  ],
  // 특정 날짜에 특정 과목만 수업 없음
  noClass: [
    { date: "2026-11-23", course: "113", type: "dis" },
  ],

  // 매주 반복 (days: 0=Sun 1=Mon ... 6=Sat)
  weekly: [
    { course: "61A", type: "lec", days: [1,3,5], start: "12:00", end: "12:59", location: "" },
    { course: "113", type: "dis", days: [1,3],   start: "12:00", end: "12:59", location: "" },
    { course: "61B", type: "lec", days: [1,3,5], start: "14:00", end: "14:59", location: "Wheeler 150" },
    { course: "61B", type: "dis", days: [2],     start: "10:00", end: "10:59", location: "Gateway B1023" },
    { course: "61B", type: "lab", days: [5],     start: "09:00", end: "10:59", location: "Social Sciences 180" },
    { course: "113", type: "lec", days: [2,4],   start: "14:00", end: "15:29", location: "Undergrad Academic Bldg 100" },
    { course: "126", type: "lec", days: [2,4],   start: "17:00", end: "18:29", location: "Gateway 1210" },
  ],

  // 시험 (시간 있는 것)
  exams: [
    { course: "61A", title: "Midterm 1",       date: "2026-09-14", start: "19:00", end: "21:00", location: "" },
    { course: "61B", title: "Mini-Midterm 1",  date: "2026-09-23", start: "20:00", end: "21:20", location: "" },
    { course: "113", title: "Midterm (in lecture)", date: "2026-10-13", start: "14:00", end: "15:29", location: "Undergrad Academic Bldg 100" },
    { course: "61A", title: "Midterm 3",       date: "2026-10-27", start: "19:00", end: "21:00", location: "" },
    { course: "61B", title: "Midterm 2",       date: "2026-11-04", start: "20:00", end: "22:00", location: "" },
    { course: "113", title: "FINAL",           date: "2026-12-15", start: "08:00", end: "11:00", location: "TBD" },
    { course: "126", title: "FINAL",           date: "2026-12-17", start: "11:30", end: "14:30", location: "TBD" },
    { course: "61B", title: "FINAL",           date: "2026-12-17", start: "15:00", end: "18:00", location: "TBD" },
    { course: "61A", title: "FINAL",           date: "2026-12-18", start: "11:30", end: "14:30", location: "TBD" },
  ],

  // 기간형 시험 / 배너 (하루 종일 표시)
  ranges: [
    { course: "61A", title: "Midterm 2 — CBTF (1hr slot 예약)", from: "2026-10-05", to: "2026-10-09" },
    { course: "61A", title: "Midterm 2 Retake", from: "2026-11-06", to: "2026-11-06" },
    { course: "126", title: "Midterm — 날짜 미정", from: "", to: "" },
  ],

  // 퀴즈 (그 날 표시)
  quizzes: [
    ...["2026-09-07","2026-09-21","2026-09-28","2026-10-12","2026-10-19","2026-11-09","2026-11-16","2026-11-30"]
      .map((d,i)=>({ course:"61A", title:`Quiz ${i+1} (in lab)`, date:d })),
    { course:"113", title:"Quiz 1 (in DIS, §0,2,3)", date:"2026-09-02", start:"12:00" },
    { course:"113", title:"Quiz 2 (in DIS, §4–7)",   date:"2026-09-16", start:"12:00" },
    { course:"113", title:"Quiz 3 (in DIS, §8–11)",  date:"2026-09-30", start:"12:00" },
    { course:"113", title:"Quiz 4 (in DIS, §18,19)", date:"2026-10-28", start:"12:00" },
    { course:"113", title:"Quiz 5 (in DIS, §20–23)", date:"2026-11-09", start:"12:00" },
    { course:"113", title:"Quiz 6 (in DIS, §26,27,29)", date:"2026-11-23", start:"12:00" },
  ],

  // 마감 (HW / Project / 기타)
  deadlines: [
    // CS 61A — HW Thu 23:59
    { course:"61A", title:"HW1",  date:"2026-09-03", time:"23:59" },
    { course:"61A", title:"HW2",  date:"2026-09-10", time:"23:59" },
    { course:"61A", title:"Proj 1: Hog", date:"2026-09-17", time:"23:59", kind:"proj" },
    { course:"61A", title:"HW3",  date:"2026-09-24", time:"23:59" },
    { course:"61A", title:"Proj 2: Typing", date:"2026-10-02", time:"23:59", kind:"proj" },
    { course:"61A", title:"HW4",  date:"2026-10-08", time:"23:59" },
    { course:"61A", title:"HW5",  date:"2026-10-15", time:"23:59" },
    { course:"61A", title:"HW6",  date:"2026-10-22", time:"23:59" },
    { course:"61A", title:"Proj 3: Ants", date:"2026-10-23", time:"23:59", kind:"proj" },
    { course:"61A", title:"HW7",  date:"2026-11-05", time:"23:59" },
    { course:"61A", title:"HW8",  date:"2026-11-12", time:"23:59" },
    { course:"61A", title:"Proj 4: Animator", date:"2026-11-23", time:"23:59", kind:"proj" },
    { course:"61A", title:"HW9",  date:"2026-11-25", time:"23:59" },
    { course:"61A", title:"Proj 4: Animator (TS)", date:"2026-12-01", time:"23:59", kind:"proj" },
    { course:"61A", title:"HW10", date:"2026-12-10", time:"23:59" },

    // CS 61B — 23:59
    { course:"61B", title:"HW1: Setup", date:"2026-08-28", time:"23:59" },
    { course:"61B", title:"Pre-Semester Survey", date:"2026-08-28", time:"23:59", kind:"misc" },
    { course:"61B", title:"HW2: Java Intro", date:"2026-09-01", time:"23:59" },
    { course:"61B", title:"Proj 0: Particle Sim", date:"2026-09-08", time:"23:59", kind:"proj" },
    { course:"61B", title:"HW3: IntLists", date:"2026-09-08", time:"23:59" },
    { course:"61B", title:"Proj 1: LinkedListDeque", date:"2026-09-15", time:"23:59", kind:"proj" },
    { course:"61B", title:"Proj 2: ArrayDeque", date:"2026-09-22", time:"23:59", kind:"proj" },
    { course:"61B", title:"HW4: CBTF Practice", date:"2026-09-25", time:"23:59" },
    { course:"61B", title:"Proj 3: Percolation", date:"2026-10-06", time:"23:59", kind:"proj" },
    { course:"61B", title:"HW5: Asymptotics", date:"2026-10-09", time:"23:59" },
    { course:"61B", title:"Proj 4A: NGramMap", date:"2026-10-13", time:"23:59", kind:"proj" },
    { course:"61B", title:"HW6: BSTMaps", date:"2026-10-16", time:"23:59" },
    { course:"61B", title:"Proj 4B: Wordnet Design", date:"2026-10-20", time:"23:59", kind:"proj" },
    { course:"61B", title:"Proj 4C: Wordnet k==0", date:"2026-11-03", time:"23:59", kind:"proj" },
    { course:"61B", title:"Proj 4D: Wordnet k!=0", date:"2026-11-06", time:"23:59", kind:"proj" },
    { course:"61B", title:"HW7: Midterm Review", date:"2026-11-10", time:"23:59" },
    { course:"61B", title:"Proj 5A: Partnerships", date:"2026-11-13", time:"23:59", kind:"proj" },
    { course:"61B", title:"Proj 5A: BYOW Design", date:"2026-11-18", time:"23:59", kind:"proj" },
    { course:"61B", title:"HW8: HashMaps", date:"2026-11-20", time:"23:59" },
    { course:"61B", title:"Proj 5B: BYOW World Gen", date:"2026-11-24", time:"23:59", kind:"proj" },
    { course:"61B", title:"Proj 5C: BYOW Interactivity", date:"2026-12-01", time:"23:59", kind:"proj" },
    { course:"61B", title:"HW9: LLRB Set", date:"2026-12-04", time:"23:59" },
    { course:"61B", title:"HW10: Final Review", date:"2026-12-11", time:"23:59" },

    // EECS 126 — 23:59 (Gradescope)
    { course:"126", title:"HW0 (diagnostic, 30min)", date:"2026-08-31", time:"23:59" },
    { course:"126", title:"HW1", date:"2026-09-02", time:"23:59" },

    // Math 113 — 14:00
    { course:"113", title:"HW1",  date:"2026-09-01", time:"14:00" },
    { course:"113", title:"HW2",  date:"2026-09-08", time:"14:00" },
    { course:"113", title:"HW3",  date:"2026-09-15", time:"14:00" },
    { course:"113", title:"HW4",  date:"2026-09-22", time:"14:00" },
    { course:"113", title:"HW5",  date:"2026-09-29", time:"14:00" },
    { course:"113", title:"HW6",  date:"2026-10-06", time:"14:00" },
    { course:"113", title:"HW7",  date:"2026-10-22", time:"14:00" },
    { course:"113", title:"HW8",  date:"2026-10-29", time:"14:00" },
    { course:"113", title:"HW9",  date:"2026-11-03", time:"14:00" },
    { course:"113", title:"HW10", date:"2026-11-10", time:"14:00" },
    { course:"113", title:"HW11", date:"2026-11-17", time:"14:00" },
    { course:"113", title:"HW12", date:"2026-12-01", time:"14:00" },
  ],
};
