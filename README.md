# Fall 2026 Weekly Schedule

정적 사이트 (index.html + data.js). 열면 이번 주 7일 캘린더가 바로 뜸.

## 배포 (Vercel)
1. GitHub에 새 repo 만들고 이 폴더 내용 push
2. vercel.com → Add New Project → 그 repo 선택 → Framework: Other → Deploy
   (빌드 설정 없음, 그대로 static)

## 일정 수정
`data.js` 만 고치면 됨 (exams / quizzes / deadlines / weekly / holidays).

## Google 캘린더에 넣기
`node make-ics.js` 로 `schedule.ics` 생성 (data.js 바뀌면 다시 실행).
Google 캘린더 → 설정 → 가져오기 및 내보내기 → schedule.ics 가져오기.
같은 UID로 다시 가져오면 중복 없이 갱신됨.
