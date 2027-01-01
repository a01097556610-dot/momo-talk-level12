// Canonical supplemental intermediate curriculum, aligned with Sites v22 bank.
(function(root){
'use strict';
const lessons=[
 {
  "n": 101,
  "stage": 18,
  "day": 1,
  "topic": "가족 모임 조정",
  "scenario": "손님 한 명이 취소해 음식량을 조정한 가족 모임",
  "model": "I had planned a family dinner, but one relative could not come. I adjusted the order, and there was enough food for everyone.",
  "patterns": [
   "had planned to",
   "when someone canceled",
   "adjust the order",
   "enough for everyone",
   "as a result"
  ],
  "bankId": "MID6-01",
  "source": "approved-video"
 },
 {
  "n": 102,
  "stage": 18,
  "day": 2,
  "topic": "세탁기 사용법",
  "scenario": "건조기 설정을 이해하지 못해 안내서를 읽고 빨래를 말린 상황",
  "model": "At first I could not understand the dryer settings. After reading the manual, I selected the right program and dried my clothes.",
  "patterns": [
   "at first",
   "after reading",
   "figure out",
   "select the right",
   "successfully"
  ],
  "bankId": "MID6-02",
  "source": "new-lesson"
 },
 {
  "n": 103,
  "stage": 18,
  "day": 3,
  "topic": "행사 음식 준비",
  "scenario": "빵집이 문을 닫아 다른 가게에서 간식을 사서 행사에 제시간 도착",
  "model": "The bakery was closed, so I stopped at another shop for snacks and reached the event on time.",
  "patterns": [
   "had promised to",
   "was closed",
   "so I",
   "instead",
   "on time"
  ],
  "bankId": "MID6-03",
  "source": "new-lesson"
 },
 {
  "n": 104,
  "stage": 18,
  "day": 4,
  "topic": "손님맞이 방 준비",
  "scenario": "손님이 오기 전 방 청소, 수건 교체, 난방 확인",
  "model": "First I tidied the room, then I replaced the towels and tested the heating so our guest would be comfortable.",
  "patterns": [
   "first",
   "then",
   "before the guest arrived",
   "check whether",
   "so that"
  ],
  "bankId": "MID6-04",
  "source": "new-lesson"
 },
 {
  "n": 105,
  "stage": 18,
  "day": 5,
  "topic": "다회용품 선택",
  "scenario": "가격을 비교하고 다회용 도시락통을 사서 일회용 포장을 줄임",
  "model": "I compared several lunch boxes and chose a reusable one. I take it to work, which reduces packaging waste.",
  "patterns": [
   "compare prices",
   "choose a reusable",
   "every day",
   "which reduces",
   "instead of"
  ],
  "bankId": "MID6-05",
  "source": "new-lesson"
 },
 {
  "n": 106,
  "stage": 18,
  "day": 6,
  "topic": "지역 봉사 과정",
  "scenario": "봉사에 앞서 집게를 받고 공원 쓰레기를 분류",
  "model": "Before the clean-up, we collected litter pickers. We gathered the waste and separated cans from general rubbish.",
  "patterns": [
   "before starting",
   "collect the equipment",
   "pick up",
   "sort into",
   "for recycling"
  ],
  "bankId": "MID6-06",
  "source": "new-lesson"
 },
 {
  "n": 107,
  "stage": 18,
  "day": 7,
  "topic": "분실 서류 찾기",
  "scenario": "영수증을 잃어버린 줄 알았으나 가방 안에서 발견",
  "model": "I thought I had lost the receipt. After checking the drawer, I found it in my bag and decided to keep receipts together.",
  "patterns": [
   "thought I had lost",
   "after checking",
   "turn out to be",
   "decide to",
   "from now on"
  ],
  "bankId": "MID6-07",
  "source": "new-lesson"
 },
 {
  "n": 108,
  "stage": 18,
  "day": 8,
  "topic": "친구에게 기능 가르치기",
  "scenario": "친구에게 사진 전송을 단계별로 알려주고 스스로 보냄",
  "model": "I demonstrated how to send a photo, one step at a time. My friend managed to send the next picture without help.",
  "patterns": [
   "show how to",
   "one step at a time",
   "let someone try",
   "manage to",
   "without help"
  ],
  "bankId": "MID6-08",
  "source": "new-lesson"
 },
 {
  "n": 109,
  "stage": 18,
  "day": 9,
  "topic": "야외 계획 변경",
  "scenario": "야외 카페가 만석이라 조용한 실내 공간으로 변경",
  "model": "The terrace was full, so we found a quiet indoor café where we could talk and enjoy our drinks together.",
  "patterns": [
   "was too crowded",
   "move to",
   "find somewhere",
   "where we could",
   "in the end"
  ],
  "bankId": "MID6-09",
  "source": "new-lesson"
 },
 {
  "n": 110,
  "stage": 18,
  "day": 10,
  "topic": "일정 순서 정하기",
  "scenario": "은행과 우체국 등 볼일의 이동 시간을 확인하고 가까운 곳부터 방문",
  "model": "I checked the travel times and visited the closest place first. That allowed me to finish all my errands before lunch.",
  "patterns": [
   "check travel times",
   "closest first",
   "put in order",
   "allow me to",
   "before lunch"
  ],
  "bankId": "MID6-10",
  "source": "new-lesson"
 },
 {
  "n": 111,
  "stage": 18,
  "day": 11,
  "topic": "자료 복구",
  "scenario": "공유 발표 파일이 사라져 이전 버전을 찾아 회의 전에 전송",
  "model": "When the presentation disappeared, I recovered an earlier copy and sent it to the group before the meeting began.",
  "patterns": [
   "when it disappeared",
   "recover a copy",
   "share with",
   "before the deadline",
   "prevent a repeat"
  ],
  "bankId": "MID6-11",
  "source": "new-lesson"
 },
 {
  "n": 112,
  "stage": 18,
  "day": 12,
  "topic": "조리 순서 설명",
  "scenario": "과일 샐러드를 만들기 위해 씻고 자르고 섞는 순서",
  "model": "Wash the fruit thoroughly, cut it into small pieces, and then mix everything in a large bowl.",
  "patterns": [
   "wash thoroughly",
   "cut into",
   "then combine",
   "in a bowl",
   "make sure"
  ],
  "bankId": "MID6-12",
  "source": "new-lesson"
 },
 {
  "n": 113,
  "stage": 18,
  "day": 13,
  "topic": "수업 장소 변경",
  "scenario": "세미나 장소 변경 공지를 확인하고 새 장소에 도착",
  "model": "The seminar moved to a different floor. I checked the notice, found the new room and arrived before it started.",
  "patterns": [
   "had been moved",
   "check the notice",
   "find the new room",
   "before it started",
   "arrive in time"
  ],
  "bankId": "MID6-13",
  "source": "new-lesson"
 },
 {
  "n": 114,
  "stage": 18,
  "day": 14,
  "topic": "물건 고쳐 쓰기",
  "scenario": "느슨해진 책상 다리를 고쳐 새로 사지 않고 사용",
  "model": "I tightened the loose table leg instead of replacing the whole table, so I saved money and avoided waste.",
  "patterns": [
   "instead of replacing",
   "tighten",
   "make it usable",
   "save money",
   "avoid waste"
  ],
  "bankId": "MID6-14",
  "source": "new-lesson"
 },
 {
  "n": 115,
  "stage": 18,
  "day": 15,
  "topic": "안내문 만들기",
  "scenario": "동호회 공지를 위해 시간과 장소를 확인하고 게시",
  "model": "I gathered the event details, confirmed the time with the organizer, and posted the notice for members.",
  "patterns": [
   "gather details",
   "confirm with",
   "check for errors",
   "post the notice",
   "make sure"
  ],
  "bankId": "MID6-15",
  "source": "new-lesson"
 },
 {
  "n": 116,
  "stage": 18,
  "day": 16,
  "topic": "서비스 지연 대응",
  "scenario": "수리 방문이 늦어져 진행 상황을 물어보고 잠시 기다린 뒤 수리받음",
  "model": "The technician was delayed. I asked for an update, waited fifteen minutes and finally had the equipment repaired.",
  "patterns": [
   "was delayed",
   "ask for an update",
   "wait for",
   "finally",
   "get it repaired"
  ],
  "bankId": "MID6-16",
  "source": "new-lesson"
 },
 {
  "n": 117,
  "stage": 18,
  "day": 17,
  "topic": "불명확한 설명 해결",
  "scenario": "온라인 양식의 한 항목을 이해하지 못해 작성 예시를 요청하고 제출",
  "model": "One part of the online form was confusing, so I requested an example and completed the application.",
  "patterns": [
   "one part was unclear",
   "ask for an example",
   "clarify",
   "complete the form",
   "submit"
  ],
  "bankId": "MID6-17",
  "source": "new-lesson"
 },
 {
  "n": 118,
  "stage": 18,
  "day": 18,
  "topic": "접근 가능한 활동",
  "scenario": "계단 이용이 어려운 참가자를 위해 평탄한 길로 변경",
  "model": "We switched to a level path rather than using the stairs, so every member could take part in the outing.",
  "patterns": [
   "switch to",
   "rather than",
   "accessible route",
   "so everyone could",
   "take part"
  ],
  "bankId": "MID6-18",
  "source": "new-lesson"
 },
 {
  "n": 119,
  "stage": 18,
  "day": 19,
  "topic": "업무 인수인계",
  "scenario": "새 직원에게 마감 절차를 기록하고 시범 후 직접 수행시킴",
  "model": "I wrote down the closing steps, demonstrated them, and asked the new employee to do the procedure independently.",
  "patterns": [
   "write down",
   "demonstrate",
   "ask someone to",
   "repeat the steps",
   "independently"
  ],
  "bankId": "MID6-19",
  "source": "new-lesson"
 },
 {
  "n": 120,
  "stage": 18,
  "day": 20,
  "topic": "영업시간 변경 대응",
  "scenario": "도서관 휴관으로 다른 일을 먼저 하고 다음 날 다시 방문",
  "model": "The library was closed unexpectedly. I checked its reopening time, rearranged my errands and returned the following day.",
  "patterns": [
   "unexpectedly closed",
   "check reopening",
   "rearrange errands",
   "return the next day",
   "adapt to"
  ],
  "bankId": "MID6-20",
  "source": "new-lesson"
 },
 {
  "n": 121,
  "stage": 19,
  "day": 1,
  "topic": "숙소 입실 대기",
  "scenario": "숙소 방 준비가 끝나지 않아 준비 시간과 짐 보관 가능 여부 확인",
  "model": "When will the apartment be ready? Could we leave our suitcases at reception until then?",
  "patterns": [
   "when will",
   "could we leave",
   "until then",
   "is it possible",
   "please confirm"
  ],
  "bankId": "MID7-01",
  "source": "new-lesson"
 },
 {
  "n": 122,
  "stage": 19,
  "day": 2,
  "topic": "대여 물품 교환",
  "scenario": "대여한 스쿠터의 브레이크가 작동하지 않아 다른 것으로 교체 요청",
  "model": "The brakes on this scooter are not working properly. Could you provide another one before we leave?",
  "patterns": [
   "not working properly",
   "could you provide",
   "replace with",
   "before we leave",
   "is there another"
  ],
  "bankId": "MID7-02",
  "source": "new-lesson"
 },
 {
  "n": 123,
  "stage": 19,
  "day": 3,
  "topic": "예약 인원 변경",
  "scenario": "카페 예약을 3명에서 5명으로 변경하고 시간 확인",
  "model": "Could you change our reservation from three to five people and confirm the available time?",
  "patterns": [
   "change from",
   "to five people",
   "confirm the time",
   "is there availability",
   "would that be possible"
  ],
  "bankId": "MID7-03",
  "source": "new-lesson"
 },
 {
  "n": 124,
  "stage": 19,
  "day": 4,
  "topic": "주소 오류 수정",
  "scenario": "택배 배송지의 건물 번호가 16 대신 61로 적혀 수정 확인",
  "model": "The building number should be sixteen, not sixty-one. Could you correct it and read the address back to me?",
  "patterns": [
   "should be",
   "not",
   "correct the number",
   "read it back",
   "confirm the address"
  ],
  "bankId": "MID7-04",
  "source": "new-lesson"
 },
 {
  "n": 125,
  "stage": 19,
  "day": 5,
  "topic": "관람 대안 확인",
  "scenario": "박물관 특별 전시가 취소되어 다른 전시 및 입장권 적용 여부 문의",
  "model": "Is there another exhibition you would recommend? Can I use the same admission ticket for it?",
  "patterns": [
   "would you recommend",
   "another exhibition",
   "can I use",
   "included in",
   "does it cover"
  ],
  "bankId": "MID7-05",
  "source": "new-lesson"
 },
 {
  "n": 126,
  "stage": 19,
  "day": 6,
  "topic": "숙소 시설 문제",
  "scenario": "숙소 에어컨이 작동하지 않아 점검 가능 시간 문의",
  "model": "The air conditioner is not cooling the room. When could a technician come to check it?",
  "patterns": [
   "not cooling",
   "when could",
   "come to check",
   "could someone",
   "how long"
  ],
  "bankId": "MID7-06",
  "source": "new-lesson"
 },
 {
  "n": 127,
  "stage": 19,
  "day": 7,
  "topic": "수업 예약 변경",
  "scenario": "화요일 요가 예약을 목요일로 옮기고 추가 비용 확인",
  "model": "May I move my Tuesday yoga booking to Thursday? Would there be an additional charge?",
  "patterns": [
   "move my booking",
   "from Tuesday",
   "to Thursday",
   "additional charge",
   "could you confirm"
  ],
  "bankId": "MID7-07",
  "source": "new-lesson"
 },
 {
  "n": 128,
  "stage": 19,
  "day": 8,
  "topic": "만남 장소 확인",
  "scenario": "쇼핑몰 북쪽 출입구에서 기다리는 친구와 위치 확인",
  "model": "I am waiting at the north entrance of the shopping mall. Which entrance are you near?",
  "patterns": [
   "waiting at",
   "the north entrance",
   "which entrance",
   "where exactly",
   "let us meet"
  ],
  "bankId": "MID7-08",
  "source": "new-lesson"
 },
 {
  "n": 129,
  "stage": 19,
  "day": 9,
  "topic": "예약 자료 찾기",
  "scenario": "예약한 물품을 매장에서 찾을 수 없어 상태와 다음 조치 문의",
  "model": "My reserved item is not on the collection shelf. Could you check its status and explain my options?",
  "patterns": [
   "reserved item",
   "check its status",
   "not on the shelf",
   "explain the options",
   "next step"
  ],
  "bankId": "MID7-09",
  "source": "new-lesson"
 },
 {
  "n": 130,
  "stage": 19,
  "day": 10,
  "topic": "주문 오류 교정",
  "scenario": "기념품에 새겨진 이름을 수정하고 수령 시간 확인",
  "model": "The engraving has the wrong name. Could you change it to Jisoo and tell me when it will be ready?",
  "patterns": [
   "wrong name",
   "change it to",
   "when will it be ready",
   "check the spelling",
   "collect the item"
  ],
  "bankId": "MID7-10",
  "source": "new-lesson"
 },
 {
  "n": 131,
  "stage": 19,
  "day": 11,
  "topic": "교통편 비교 확인",
  "scenario": "두 버스 중 더 빠른 출발과 목적지 정차 확인",
  "model": "Which of these buses leaves first, and do both stop near the hospital?",
  "patterns": [
   "which leaves first",
   "do both stop",
   "near the destination",
   "could you check",
   "which route"
  ],
  "bankId": "MID7-11",
  "source": "new-lesson"
 },
 {
  "n": 132,
  "stage": 19,
  "day": 12,
  "topic": "공간 예약 연장",
  "scenario": "스터디룸 이용을 45분 연장하고 가능 여부 및 방법 문의",
  "model": "Is the study room available after two? How can we extend our reservation by forty-five minutes?",
  "patterns": [
   "available after",
   "extend by",
   "how can we",
   "extra time",
   "confirm availability"
  ],
  "bankId": "MID7-12",
  "source": "new-lesson"
 },
 {
  "n": 133,
  "stage": 19,
  "day": 13,
  "topic": "물품 보관 시간 연장",
  "scenario": "오후에야 매장에 갈 수 있어 예약 신발을 더 오래 보관 요청",
  "model": "I will not reach the shop until four. Could you keep the shoes for me until then?",
  "patterns": [
   "will not reach until",
   "hold for me",
   "until then",
   "arrive later",
   "would you mind"
  ],
  "bankId": "MID7-13",
  "source": "new-lesson"
 },
 {
  "n": 134,
  "stage": 19,
  "day": 14,
  "topic": "추가 비용 확인",
  "scenario": "수선 추가 비용의 이유와 사전 동의 요청",
  "model": "Could you explain why the tailoring charge has increased? Please contact me before carrying out any extra work.",
  "patterns": [
   "why has",
   "additional charge",
   "before carrying out",
   "contact me",
   "ask for approval"
  ],
  "bankId": "MID7-14",
  "source": "new-lesson"
 },
 {
  "n": 135,
  "stage": 19,
  "day": 15,
  "topic": "체험 준비물 문의",
  "scenario": "체험 미술 수업에서 도구 대여 및 준비물 확인",
  "model": "May I borrow brushes for the trial lesson? Is there anything else I need to bring?",
  "patterns": [
   "may I borrow",
   "trial lesson",
   "anything else",
   "need to bring",
   "provided equipment"
  ],
  "bankId": "MID7-15",
  "source": "new-lesson"
 },
 {
  "n": 136,
  "stage": 19,
  "day": 16,
  "topic": "배송 일정 변경",
  "scenario": "외출과 배송 시간이 겹쳐 다음 날 오전으로 재예약",
  "model": "Could you deliver the package tomorrow morning instead? Please confirm the new time slot.",
  "patterns": [
   "instead",
   "tomorrow morning",
   "reschedule",
   "confirm the slot",
   "would that work"
  ],
  "bankId": "MID7-16",
  "source": "new-lesson"
 },
 {
  "n": 137,
  "stage": 19,
  "day": 17,
  "topic": "설명 다시 듣기",
  "scenario": "전시 해설 중 예약 설명을 놓쳐 천천히 반복 요청",
  "model": "I missed the part about reservations. Could you go over that section a little more slowly?",
  "patterns": [
   "missed the part",
   "go over",
   "that section",
   "more slowly",
   "could you repeat"
  ],
  "bankId": "MID7-17",
  "source": "new-lesson"
 },
 {
  "n": 138,
  "stage": 19,
  "day": 18,
  "topic": "연속 좌석 요청",
  "scenario": "극장 좌석이 떨어져 있어 같은 공연에서 붙은 좌석 요청",
  "model": "Could we sit next to each other while keeping the same performance time?",
  "patterns": [
   "next to each other",
   "while keeping",
   "same performance",
   "available seats",
   "could we switch"
  ],
  "bankId": "MID7-18",
  "source": "new-lesson"
 },
 {
  "n": 139,
  "stage": 19,
  "day": 19,
  "topic": "온라인 음성 문제",
  "scenario": "화상회의에서 소리가 전달되지 않아 채팅으로 의견 전달 제안",
  "model": "My microphone is not picking up my voice. May I put my comments in the chat instead?",
  "patterns": [
   "not picking up",
   "my voice",
   "in the chat",
   "instead",
   "can you hear"
  ],
  "bankId": "MID7-19",
  "source": "new-lesson"
 },
 {
  "n": 140,
  "stage": 19,
  "day": 20,
  "topic": "관광 동선 확인",
  "scenario": "두 전시관 폐관 시간과 먼저 방문할 장소 문의",
  "model": "What time do the two galleries close, and which one should we visit first?",
  "patterns": [
   "what time",
   "do they close",
   "which one",
   "visit first",
   "before closing"
  ],
  "bankId": "MID7-20",
  "source": "new-lesson"
 },
 {
  "n": 141,
  "stage": 20,
  "day": 1,
  "topic": "공용 공간 절충",
  "scenario": "우산 꽂이 위치를 두고 통로 확보와 사용 편의 조율",
  "model": "I suggest placing the umbrella stand beside the wall rather than the doorway, so it stays convenient without blocking access.",
  "patterns": [
   "I suggest placing",
   "rather than",
   "without blocking",
   "both sides",
   "so that"
  ],
  "bankId": "MID8-01",
  "source": "new-lesson"
 },
 {
  "n": 142,
  "stage": 20,
  "day": 2,
  "topic": "회의 시간 합의",
  "scenario": "오후 참석이 어려운 구성원이 있어 오전 회의와 회의록 공유 제안",
  "model": "We could meet at ten because most members are free then, and send a summary to anyone who cannot attend.",
  "patterns": [
   "we could",
   "because most",
   "send a summary",
   "anyone who",
   "include everyone"
  ],
  "bankId": "MID8-02",
  "source": "new-lesson"
 },
 {
  "n": 143,
  "stage": 20,
  "day": 3,
  "topic": "가족 일정 절충",
  "scenario": "가족이 박물관과 카페에 모두 가고 싶어 먼저 관람 후 휴식 제안",
  "model": "I recommend visiting the museum first and having coffee afterward, so we can enjoy both activities without rushing.",
  "patterns": [
   "first and afterward",
   "so we can",
   "without rushing",
   "both activities",
   "recommend"
  ],
  "bankId": "MID8-03",
  "source": "new-lesson"
 },
 {
  "n": 144,
  "stage": 20,
  "day": 4,
  "topic": "예산 우선순위",
  "scenario": "공부방에 의자와 새 책장이 필요하나 하나만 가능",
  "model": "I would buy comfortable chairs first because everyone uses them, then reconsider the bookcase when more funds become available.",
  "patterns": [
   "I would prioritize",
   "because everyone",
   "reconsider",
   "when funds",
   "limited budget"
  ],
  "bankId": "MID8-04",
  "source": "new-lesson"
 },
 {
  "n": 145,
  "stage": 20,
  "day": 5,
  "topic": "보고 방식 합의",
  "scenario": "긴 회의 대신 간단한 격주 보고를 시험 운영",
  "model": "I propose trying brief updates every two weeks for a month, since they may reduce meeting time without losing key information.",
  "patterns": [
   "propose trying",
   "for a month",
   "since",
   "without losing",
   "review the trial"
  ],
  "bankId": "MID8-05",
  "source": "new-lesson"
 },
 {
  "n": 146,
  "stage": 20,
  "day": 6,
  "topic": "교통비 분담",
  "scenario": "두 사람이 함께 갔다가 한 명은 일찍 돌아와 교통비 공정 분담",
  "model": "We could travel together in the morning, return separately and split the cost of the outward trip equally.",
  "patterns": [
   "travel together",
   "return separately",
   "split the cost",
   "equally",
   "fair arrangement"
  ],
  "bankId": "MID8-06",
  "source": "new-lesson"
 },
 {
  "n": 147,
  "stage": 20,
  "day": 7,
  "topic": "새 회원 배려",
  "scenario": "새로 온 사람을 소개하고 모임 절차를 안내",
  "model": "We should introduce new members and explain how the meetings work, so they feel included and can participate confidently.",
  "patterns": [
   "introduce new members",
   "explain how",
   "feel included",
   "participate confidently",
   "we should"
  ],
  "bankId": "MID8-07",
  "source": "new-lesson"
 },
 {
  "n": 148,
  "stage": 20,
  "day": 8,
  "topic": "수리와 교체 비교",
  "scenario": "오래된 의자를 수리할지 새로 살지 비교",
  "model": "Repairing the chair is cheaper, while buying a new one might be more durable. I would get a repair estimate first.",
  "patterns": [
   "while",
   "cheaper",
   "more durable",
   "get an estimate",
   "I would"
  ],
  "bankId": "MID8-08",
  "source": "new-lesson"
 },
 {
  "n": 149,
  "stage": 20,
  "day": 9,
  "topic": "봉사 행사 규모 결정",
  "scenario": "한 번의 큰 모금 행사와 여러 소규모 모임 비교",
  "model": "I favor several smaller fundraisers because they require fewer volunteers at once, although they may raise less money per event.",
  "patterns": [
   "I favor",
   "because",
   "although",
   "fewer volunteers",
   "per event"
  ],
  "bankId": "MID8-09",
  "source": "new-lesson"
 },
 {
  "n": 150,
  "stage": 20,
  "day": 10,
  "topic": "역할 공정 배분",
  "scenario": "팀이 문서와 발표를 각자의 강점에 따라 분담 후 업무량 검토",
  "model": "We should assign writing and presentation tasks according to strengths, then compare workloads to ensure nobody is overloaded.",
  "patterns": [
   "assign tasks",
   "according to",
   "compare workloads",
   "ensure",
   "fairly"
  ],
  "bankId": "MID8-10",
  "source": "new-lesson"
 },
 {
  "n": 151,
  "stage": 20,
  "day": 11,
  "topic": "공용 공간 청소",
  "scenario": "휴게실을 돌아가며 청소하는 규칙 제안",
  "model": "I recommend a rotating cleaning schedule so each person contributes equally and the same colleague does not always do the work.",
  "patterns": [
   "rotating schedule",
   "take turns",
   "contribute equally",
   "so no one",
   "recommend"
  ],
  "bankId": "MID8-11",
  "source": "new-lesson"
 },
 {
  "n": 152,
  "stage": 20,
  "day": 12,
  "topic": "행사 장소 위험 대응",
  "scenario": "실내 강연과 야외 체험 중 하나를 선택하고 악천후 대책 마련",
  "model": "I would choose the outdoor activity because it offers more space, but reserve an indoor room in case the weather changes.",
  "patterns": [
   "I would choose",
   "because",
   "but reserve",
   "in case",
   "main risk"
  ],
  "bankId": "MID8-12",
  "source": "new-lesson"
 },
 {
  "n": 153,
  "stage": 20,
  "day": 13,
  "topic": "불만 해결 관점 차이",
  "scenario": "즉시 환불과 원인 조사 사이에서 존중하며 개선 조치 제안",
  "model": "I understand that a refund may satisfy the customer, but I suggest investigating the cause first to prevent similar complaints.",
  "patterns": [
   "I understand that",
   "but I suggest",
   "investigate the cause",
   "prevent",
   "similar complaints"
  ],
  "bankId": "MID8-13",
  "source": "new-lesson"
 },
 {
  "n": 154,
  "stage": 20,
  "day": 14,
  "topic": "좁은 공간 모임",
  "scenario": "좁은 회의실에 여러 사람 대신 두 그룹으로 나누어 운영",
  "model": "We could hold two shorter meetings rather than one crowded session, which would give everyone enough room to participate.",
  "patterns": [
   "two smaller",
   "rather than",
   "which would",
   "enough room",
   "participate"
  ],
  "bankId": "MID8-14",
  "source": "new-lesson"
 },
 {
  "n": 155,
  "stage": 20,
  "day": 15,
  "topic": "수준별 학습 조율",
  "scenario": "초보자와 숙련자가 함께하는 독서 모임의 활동과 피드백 조율",
  "model": "Beginners could discuss short summaries, while experienced readers analyze arguments and provide supportive feedback afterward.",
  "patterns": [
   "beginners could",
   "while experienced",
   "analyze",
   "provide feedback",
   "afterward"
  ],
  "bankId": "MID8-15",
  "source": "new-lesson"
 },
 {
  "n": 156,
  "stage": 20,
  "day": 16,
  "topic": "비용과 신뢰성 비교",
  "scenario": "고장 위험이 있는 중고 장비와 보증 있는 새 장비 비교",
  "model": "I would choose the new equipment at one hundred fifty dollars because the sixty-dollar repair might fail again, and a warranty reduces the risk.",
  "patterns": [
   "compare costs",
   "may fail again",
   "comes with a warranty",
   "reduce the risk",
   "I would choose"
  ],
  "bankId": "MID8-16",
  "source": "new-lesson"
 },
 {
  "n": 157,
  "stage": 20,
  "day": 17,
  "topic": "여행 계획 절충",
  "scenario": "계획적인 친구와 즉흥적인 친구를 위해 오전 일정과 오후 자유시간 배정",
  "model": "We could schedule the morning visits but keep the afternoons open, giving one friend structure and the other flexibility.",
  "patterns": [
   "schedule the morning",
   "keep open",
   "giving both",
   "structure",
   "flexibility"
  ],
  "bankId": "MID8-17",
  "source": "new-lesson"
 },
 {
  "n": 158,
  "stage": 20,
  "day": 18,
  "topic": "운영 시간 시범 운영",
  "scenario": "공용 공부방의 야간 개방 요일 선택 및 한 달 뒤 이용자 반응 확인",
  "model": "I recommend opening on Wednesday evening and collecting feedback after a month to see whether the hours meet local needs.",
  "patterns": [
   "recommend opening",
   "collect feedback",
   "after a month",
   "see whether",
   "meet local needs"
  ],
  "bankId": "MID8-18",
  "source": "new-lesson"
 },
 {
  "n": 159,
  "stage": 20,
  "day": 19,
  "topic": "발표자 선택",
  "scenario": "경험 많은 진행자와 새로운 관점을 가진 진행자 비교",
  "model": "The experienced host understands the audience, whereas the new host offers a different perspective. I would invite the new host for variety.",
  "patterns": [
   "whereas",
   "understands the audience",
   "different perspective",
   "I would invite",
   "for variety"
  ],
  "bankId": "MID8-19",
  "source": "new-lesson"
 },
 {
  "n": 160,
  "stage": 20,
  "day": 20,
  "topic": "속도와 품질 균형",
  "scenario": "빨리 초안을 만들고 마지막 시간에 검토하는 일정 제안",
  "model": "I suggest completing the draft by Thursday and reserving Friday for careful review, so we meet the deadline without sacrificing quality.",
  "patterns": [
   "complete by",
   "reserve time for",
   "meet the deadline",
   "without sacrificing",
   "balance"
  ],
  "bankId": "MID8-20",
  "source": "new-lesson"
 },
 {
  "n": 161,
  "stage": 21,
  "day": 1,
  "topic": "등록과 좌석 제한",
  "scenario": "강연 등록 오전 8시 30분 시작, 9시 강연, 25석 한정, 8시 55분 도착 예정",
  "model": "Registration opens at eight thirty and the lecture starts at nine. Only twenty-five seats are available, so arrive before eight fifty-five.",
  "patterns": [
   "registration opens",
   "starts at",
   "only seats",
   "arrive before",
   "limited availability"
  ],
  "bankId": "MID9-01",
  "source": "new-lesson"
 },
 {
  "n": 162,
  "stage": 21,
  "day": 2,
  "topic": "운행 간격 변경",
  "scenario": "전철 셔틀이 오후 5시까지 15분마다, 이후 30분마다 운행, 6시 이용",
  "model": "The shuttle runs every fifteen minutes until five, then every thirty minutes. At six, check the next departure before heading out.",
  "patterns": [
   "every fifteen minutes",
   "until five",
   "then every",
   "check the departure",
   "before heading out"
  ],
  "bankId": "MID9-02",
  "source": "new-lesson"
 },
 {
  "n": 163,
  "stage": 21,
  "day": 3,
  "topic": "시설 대안 안내",
  "scenario": "금요일 야외 코트 공사, 실내 코트 사용 가능",
  "model": "The outdoor courts are closed on Friday for repairs, but the indoor courts remain open, so you can still play inside.",
  "patterns": [
   "closed for",
   "remain open",
   "but",
   "so you can",
   "alternative option"
  ],
  "bankId": "MID9-03",
  "source": "new-lesson"
 },
 {
  "n": 164,
  "stage": 21,
  "day": 4,
  "topic": "수령 기한 확인",
  "scenario": "보관 물품이 수요일 오후 7시까지, 인증번호 필요, 목요일 귀가",
  "model": "You must collect the item by Wednesday at seven using the code. Since you return Thursday, ask if they can extend the deadline.",
  "patterns": [
   "must collect by",
   "using a code",
   "since",
   "extend the deadline",
   "ask whether"
  ],
  "bankId": "MID9-04",
  "source": "new-lesson"
 },
 {
  "n": 165,
  "stage": 21,
  "day": 5,
  "topic": "출발과 도착 안내",
  "scenario": "산책 코스가 시청에서 시작해 공원에서 끝나며 60분 소요",
  "model": "The walk begins at city hall and finishes at the park after sixty minutes. I recommend parking near the park for an easier return.",
  "patterns": [
   "begins at",
   "finishes at",
   "lasts sixty minutes",
   "recommend parking",
   "for an easier return"
  ],
  "bankId": "MID9-05",
  "source": "new-lesson"
 },
 {
  "n": 166,
  "stage": 21,
  "day": 6,
  "topic": "준비물 안내",
  "scenario": "행사에서 간식 직접 준비, 물 제공, 추가 준비물 확인",
  "model": "Bring your own snacks because water will be provided. Check with the organizer whether you need any other supplies.",
  "patterns": [
   "bring your own",
   "will be provided",
   "check with",
   "whether you need",
   "other supplies"
  ],
  "bankId": "MID9-06",
  "source": "new-lesson"
 },
 {
  "n": 167,
  "stage": 21,
  "day": 7,
  "topic": "입장 마감 계산",
  "scenario": "오후 6시 공연, 10분 전 입장 마감, 친구 5시 55분 도착 예정",
  "model": "The doors close at five fifty, ten minutes before the six o'clock show. Five fifty-five is too late, so arrive earlier.",
  "patterns": [
   "doors close at",
   "minutes before",
   "too late",
   "arrive earlier",
   "cutoff"
  ],
  "bankId": "MID9-07",
  "source": "new-lesson"
 },
 {
  "n": 168,
  "stage": 21,
  "day": 8,
  "topic": "봉사 도착시간 계산",
  "scenario": "오후 2시 활동 시작, 20분 전 교육, 새 봉사자 도착 안내",
  "model": "Please arrive at one forty because the briefing takes place twenty minutes before the two o'clock volunteer shift.",
  "patterns": [
   "arrive at",
   "briefing takes place",
   "minutes before",
   "shift starts",
   "because"
  ],
  "bankId": "MID9-08",
  "source": "new-lesson"
 },
 {
  "n": 169,
  "stage": 21,
  "day": 9,
  "topic": "자료 준비 상태 전달",
  "scenario": "보고서 초안은 오늘 제출 가능하나 고객명 확인 필요",
  "model": "The report draft will be ready today, but the customer names still need checking. Please verify them before submitting the final copy.",
  "patterns": [
   "will be ready",
   "still need checking",
   "verify",
   "before submitting",
   "final copy"
  ],
  "bankId": "MID9-09",
  "source": "new-lesson"
 },
 {
  "n": 170,
  "stage": 21,
  "day": 10,
  "topic": "수업 준비물 조건",
  "scenario": "수업에 자와 연필만 준비, 다른 재료 제공, 연필 종류 확인",
  "model": "You only need a ruler and a pencil, as the other materials are supplied. Check which type of pencil the instructor wants.",
  "patterns": [
   "only need",
   "other materials",
   "are supplied",
   "check which type",
   "instructor wants"
  ],
  "bankId": "MID9-10",
  "source": "new-lesson"
 },
 {
  "n": 171,
  "stage": 21,
  "day": 11,
  "topic": "모호한 위치 확인",
  "scenario": "공원에 남쪽과 북쪽 입구가 있어 정확한 위치 질문",
  "model": "There are two entrances to the park, one north and one south. Which entrance should we meet at?",
  "patterns": [
   "there are two",
   "one north and one south",
   "which entrance",
   "meet at",
   "clarify"
  ],
  "bankId": "MID9-11",
  "source": "new-lesson"
 },
 {
  "n": 172,
  "stage": 21,
  "day": 12,
  "topic": "셔틀과 체류시간",
  "scenario": "셔틀 오전 10시와 정오 출발, 오후 2시 마지막 복귀, 4시간 체류 희망",
  "model": "Take the ten o'clock shuttle because the last return is at two, giving you four hours to spend there.",
  "patterns": [
   "take the shuttle",
   "last return",
   "giving you",
   "four hours",
   "because"
  ],
  "bankId": "MID9-12",
  "source": "new-lesson"
 },
 {
  "n": 173,
  "stage": 21,
  "day": 13,
  "topic": "시설 이동과 시간 제한",
  "scenario": "공동 세탁실이 지하에서 1층으로 이전, 오전 7시~오후 9시, 10시 방문 희망",
  "model": "The laundry room is now on the ground floor rather than in the basement. It closes at nine, so ten is too late.",
  "patterns": [
   "now on",
   "rather than",
   "closes at",
   "too late",
   "opening hours"
  ],
  "bankId": "MID9-13",
  "source": "new-lesson"
 },
 {
  "n": 174,
  "stage": 21,
  "day": 14,
  "topic": "지각 대응",
  "scenario": "교통 정체로 늦을 수 있고 20분 뒤 예약, 지연 확인 및 연락 시점",
  "model": "Ask how long the traffic delay will last, and call the clinic if your friend cannot arrive within twenty minutes.",
  "patterns": [
   "ask how long",
   "delay will last",
   "within twenty minutes",
   "if they cannot",
   "call the office"
  ],
  "bankId": "MID9-14",
  "source": "new-lesson"
 },
 {
  "n": 175,
  "stage": 21,
  "day": 15,
  "topic": "예약과 취소 조건",
  "scenario": "예약 화요일 5시 마감, 월요일 이후 취소 환불 불확실",
  "model": "Book by five on Tuesday. If you cancel after Monday, a refund may not be available, so check the conditions before booking.",
  "patterns": [
   "book by",
   "if you cancel",
   "after Monday",
   "may not be available",
   "check conditions"
  ],
  "bankId": "MID9-15",
  "source": "new-lesson"
 },
 {
  "n": 176,
  "stage": 21,
  "day": 16,
  "topic": "접근 가능한 장소 요청",
  "scenario": "엘리베이터 90분 점검, 지상층 좌석 가능",
  "model": "The elevator is out of service for ninety minutes, but ground-floor seating is available. Could we arrange a seat downstairs?",
  "patterns": [
   "out of service",
   "for ninety minutes",
   "is available",
   "could we arrange",
   "ground-floor"
  ],
  "bankId": "MID9-16",
  "source": "new-lesson"
 },
 {
  "n": 177,
  "stage": 21,
  "day": 17,
  "topic": "필수와 선택 구별",
  "scenario": "수업에 노트북 권장, 휴대전화도 가능, 노트북 필수라는 오해 정정",
  "model": "A laptop is recommended, not required. A phone is also acceptable, so you do not have to bring a computer.",
  "patterns": [
   "recommended",
   "not required",
   "also acceptable",
   "do not have to",
   "correct the misunderstanding"
  ],
  "bankId": "MID9-17",
  "source": "new-lesson"
 },
 {
  "n": 178,
  "stage": 21,
  "day": 18,
  "topic": "일반 이용과 별도 예약",
  "scenario": "도서관 9시 개관, 작가 강연 10시 30분, 별도 등록",
  "model": "The library opens at nine, but the author talk begins at ten thirty and requires separate registration. Register for the talk in advance.",
  "patterns": [
   "opens at",
   "but begins at",
   "requires separate",
   "register in advance",
   "make the distinction"
  ],
  "bankId": "MID9-18",
  "source": "new-lesson"
 },
 {
  "n": 179,
  "stage": 21,
  "day": 19,
  "topic": "최신 공지 확인",
  "scenario": "옛 공지 2층 2시, 최신 공지 3층 2시 15분, 담당자 확인",
  "model": "The latest notice says the third floor at two fifteen, not the second floor at two. I would confirm the change with the organizer.",
  "patterns": [
   "latest notice",
   "not the old",
   "confirm the change",
   "with the organizer",
   "tell the team"
  ],
  "bankId": "MID9-19",
  "source": "new-lesson"
 },
 {
  "n": 180,
  "stage": 21,
  "day": 20,
  "topic": "여행 동선 종합",
  "scenario": "시장 9시 개장, 미술관 11시 개관, 오후 2시 버스, 선호도 확인",
  "model": "Visit the market in the morning, go to the gallery when it opens at eleven, and catch the two o'clock bus. Which activity would you prefer?",
  "patterns": [
   "in the morning",
   "when it opens",
   "catch the bus",
   "before departure",
   "which would you prefer"
  ],
  "bankId": "MID9-20",
  "source": "new-lesson"
 }
];
const levels={18:{name:'중급 6단계',desc:'사건·과정·변경·결과 연결'},19:{name:'중급 7단계',desc:'실전 문제 해결 및 후속 확인'},20:{name:'중급 8단계',desc:'의견 조율·비교·대안 제시'},21:{name:'중급 9단계',desc:'복합 정보 전달과 즉석 대응'}};
const cues={
18:[['What happened first?','처음 상황과 계획을 말해 보세요.'],['What changed, and why?','어떤 문제가 생겼는지 이유와 함께 설명하세요.'],['What did you do next?','다음에 취한 행동을 순서대로 말하세요.'],['What was the outcome?','행동의 결과를 정확히 말하세요.'],['What would you do differently next time?','다음번에는 무엇을 다르게 할지 설명하세요.'],['Can you describe the entire process?','상황·변경·행동·결과를 자연스럽게 연결하세요.']],
19:[['What is the problem?','문제나 변경 내용을 상대방에게 구체적으로 알리세요.'],['How would you make a polite request?','필요한 변경이나 해결을 정중하게 요청하세요.'],['What detail should you confirm?','상대에게 확인할 핵심 정보를 질문하세요.'],['What if the first option is unavailable?','첫 대안이 불가능할 때 다른 방법을 요청하세요.'],['How would you confirm the final arrangement?','상대의 조치와 조건을 마지막으로 확인하세요.'],['Could you handle the whole situation in two or three sentences?','문제·요청·확인을 두세 문장으로 연결하세요.']],
20:[['What does each person need?','서로 다른 요구와 장점을 비교하세요.'],['What would you recommend?','구체적인 대안을 말하세요.'],['Why would that option be fair or useful?','선택의 근거를 설명하세요.'],['What is the main drawback?','대안의 단점이나 위험을 인정하세요.'],['How could you check whether your plan works?','합의가 잘 작동하는지 확인할 방법을 말하세요.'],['Can you propose a compromise with a reason?','절충안과 이유를 자연스럽게 연결하세요.']],
21:[['What are the most important details?','상황의 수치·시간·조건을 빠짐없이 전달하세요.'],['What restriction or change should the listener know?','이전 정보와 변경 사항 또는 제한 조건을 구분하세요.'],['What should the listener do next?','정보를 바탕으로 실제 행동을 권하세요.'],['What needs to be clarified?','모호한 정보나 누락된 조건을 확인하는 질문을 하세요.'],['What would you tell someone who misunderstood?','잘못 이해한 부분을 정정하고 정확한 조건을 알려 주세요.'],['Can you relay the full information and recommend the next step?','핵심 정보와 조건·조치를 정확히 연결하세요.']]
};
function get(level,day){return lessons.find(x=>x.stage===level&&x.day===day);}
function turns(level,day,phase){
 const l=get(level,day);if(!l)return [];
 const c=cues[level];
 const mk=(pattern,korean,mission,english,example,extra={})=>({pattern,korean,mission,english,example,topic:l.topic,scenario:l.scenario,bankId:l.bankId,...extra});
 if(phase===1)return l.patterns.map((pattern,i)=>i===0?
 mk(l.model,'오늘 상황: '+l.scenario+'. 먼저 전체 영어 예문을 듣고 핵심 뜻을 이해한 뒤 말해 보세요.','상황 전체 예문 연습',l.model,l.model,{targetPattern:pattern}):
 mk(pattern+' ...','오늘 상황: '+l.scenario+'. '+(i+1)+'번째 핵심 표현을 이용해 관련 문장을 만들어 보세요.','핵심 표현 응용',undefined,pattern+' ...',{targetPattern:pattern}));
 if(phase===2)return l.patterns.map((pattern,i)=>mk(pattern+' ...','오늘 상황: '+l.scenario+'. '+c[i][1]+' 필요하면 핵심 표현을 사용하되 자신의 문장을 만드세요.','변형 상황 표현 '+(i+1),c[i][0],l.model,{targetPattern:pattern}));
 if(phase===3)return c.map(([q,ko],i)=>mk(q,'상황: '+l.scenario+'. '+ko,'시다와 상황 대화 '+(i+1),q,l.model));
 if(phase===4)return [mk(c[5][0],'상황: '+l.scenario+'. 예문에 의존하지 말고 필요한 정보를 포함해 독립적으로 답하세요.','독립 말하기',c[5][0],l.model),mk('How would you adapt your response if one important detail changed?','상황: '+l.scenario+'. 핵심 조건 하나를 직접 바꾸고 그에 맞는 새 답변을 영어로 말하세요.','새 상황 전이','How would you adapt your response if one important detail changed?',l.model)];
 return [];
}
root.MomoMiddleExtension=Object.freeze({lessons,levels,get,turns});
})(globalThis);
