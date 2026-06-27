import { useState, useEffect } from "react";

// ═══════════════════════════════════════════════════════
// D-DAY 스케줄 (오늘: 6/27 토 ~ 시험일: 7/5 일, 총 8일)
// ═══════════════════════════════════════════════════════
const SCHEDULE = [
  {
    day: 1, date: "6/27 (토)", dday: "D-8",
    title: "단어 스퍼트 ①", focus: "명사 + 동사 1그룹",
    tasks: [
      "단어장: 명사 (사람/신체/장소) 80개 암기",
      "단어장: 동사 1그룹(う동사) 50개 암기",
      "예상문제: もんだい1(한자읽기) 10문제 풀기",
    ],
  },
  {
    day: 2, date: "6/28 (일)", dday: "D-7",
    title: "단어 스퍼트 ②", focus: "명사 나머지 + 동사 2,3그룹",
    tasks: [
      "단어장: 명사 (사물/음식/시간/교통) 80개 암기",
      "단어장: 동사 2그룹(る동사)+3그룹 60개 암기",
      "예상문제: もんだい2(표기) 8문제 풀기",
    ],
  },
  {
    day: 3, date: "6/29 (월)", dday: "D-6",
    title: "형용사 + 조사", focus: "い/な형용사 + 핵심 조사",
    tasks: [
      "단어장: 형용사 전체 60개 암기",
      "조사 정리표 복습 (は が を に で へ と も の)",
      "예상문제: もんだい5(문법) 12문제 풀기",
    ],
  },
  {
    day: 4, date: "6/30 (화)", dday: "D-5",
    title: "부사 + 청해 시작", focus: "부사/접속사 + 청해 감 잡기",
    tasks: [
      "단어장: 부사·접속사 30개 + 의문사·인사말 40개 암기",
      "청해 MP3 20분 듣기 (자막 없이 1회 → 스크립트 보며 1회)",
      "예상문제: 청해형 즉시응답 6문제 풀기",
    ],
  },
  {
    day: 5, date: "7/1 (수)", dday: "D-4",
    title: "1차 전체 복습", focus: "지금까지 누적 단어 전체 1바퀴",
    tasks: [
      "단어장 전체 모드로 빠르게 1바퀴 (모르는 것만 체크)",
      "오답 노트 작성: 헷갈렸던 단어만 따로 정리",
      "예상문제: もんだい3(문맥구성) 8문제 풀기",
    ],
  },
  {
    day: 6, date: "7/2 (목)", dday: "D-3",
    title: "문법 집중 + 약점 보강", focus: "문법 전체 + 약점 단어 재암기",
    tasks: [
      "예상문제 전체 50문제 중 '문법' 유형 다시 풀기",
      "오답노트에 적은 단어 다시 암기 (반복이 핵심)",
      "예상문제: もんだい4(유의표현) 6문제 풀기",
    ],
  },
  {
    day: 7, date: "7/3 (금)", dday: "D-2",
    title: "실전 모의 + 청해 마무리", focus: "전 영역 실전 감각",
    tasks: [
      "예상문제 50문제 전체 시간 재고 풀기 (목표 정답률 80%)",
      "청해 MP3 전체 구간 다시 듣기",
      "틀린 문제 유형만 골라서 재도전",
    ],
  },
  {
    day: 8, date: "7/4 (토)", dday: "D-1",
    title: "최종 마무리", focus: "가볍게 훑기만, 무리하지 않기",
    tasks: [
      "단어장 '오답노트 표시한 것만' 모드로 최종 점검",
      "예상문제 빠르게 1바퀴 (정답 확인 위주, 새로 틀리면 그냥 넘어가기)",
      "준비물 체크 (신분증·샤프·지우개·아날로그시계) + 일찍 취침",
    ],
  },
];

const VOCAB = [
  // ══════════ 명사 - 사람/가족 (1-25) ══════════
  { word: "私", read: "わたし", mean: "나, 저", cat: "명사" },
  { word: "あなた", read: "あなた", mean: "당신", cat: "명사" },
  { word: "人", read: "ひと", mean: "사람", cat: "명사" },
  { word: "男", read: "おとこ", mean: "남자", cat: "명사" },
  { word: "女", read: "おんな", mean: "여자", cat: "명사" },
  { word: "男の子", read: "おとこのこ", mean: "남자아이", cat: "명사" },
  { word: "女の子", read: "おんなのこ", mean: "여자아이", cat: "명사" },
  { word: "子ども", read: "こども", mean: "어린이", cat: "명사" },
  { word: "大人", read: "おとな", mean: "어른", cat: "명사" },
  { word: "友だち", read: "ともだち", mean: "친구", cat: "명사" },
  { word: "先生", read: "せんせい", mean: "선생님", cat: "명사" },
  { word: "学生", read: "がくせい", mean: "학생", cat: "명사" },
  { word: "家族", read: "かぞく", mean: "가족", cat: "명사" },
  { word: "父", read: "ちち", mean: "(나의)아버지", cat: "명사" },
  { word: "母", read: "はは", mean: "(나의)어머니", cat: "명사" },
  { word: "お父さん", read: "おとうさん", mean: "아버지(호칭)", cat: "명사" },
  { word: "お母さん", read: "おかあさん", mean: "어머니(호칭)", cat: "명사" },
  { word: "兄", read: "あに", mean: "(나의)형/오빠", cat: "명사" },
  { word: "姉", read: "あね", mean: "(나의)누나/언니", cat: "명사" },
  { word: "弟", read: "おとうと", mean: "남동생", cat: "명사" },
  { word: "妹", read: "いもうと", mean: "여동생", cat: "명사" },
  { word: "おじいさん", read: "おじいさん", mean: "할아버지", cat: "명사" },
  { word: "おばあさん", read: "おばあさん", mean: "할머니", cat: "명사" },
  { word: "名前", read: "なまえ", mean: "이름", cat: "명사" },
  { word: "外国人", read: "がいこくじん", mean: "외국인", cat: "명사" },
  // ══════════ 명사 - 신체 (26-35) ══════════
  { word: "目", read: "め", mean: "눈", cat: "명사" },
  { word: "耳", read: "みみ", mean: "귀", cat: "명사" },
  { word: "口", read: "くち", mean: "입", cat: "명사" },
  { word: "手", read: "て", mean: "손", cat: "명사" },
  { word: "足", read: "あし", mean: "발/다리", cat: "명사" },
  { word: "頭", read: "あたま", mean: "머리", cat: "명사" },
  { word: "顔", read: "かお", mean: "얼굴", cat: "명사" },
  { word: "体", read: "からだ", mean: "몸", cat: "명사" },
  { word: "声", read: "こえ", mean: "목소리", cat: "명사" },
  { word: "病気", read: "びょうき", mean: "병", cat: "명사" },
  // ══════════ 명사 - 장소/건물 (36-60) ══════════
  { word: "家", read: "いえ", mean: "집", cat: "명사" },
  { word: "うち", read: "うち", mean: "(우리)집", cat: "명사" },
  { word: "学校", read: "がっこう", mean: "학교", cat: "명사" },
  { word: "会社", read: "かいしゃ", mean: "회사", cat: "명사" },
  { word: "病院", read: "びょういん", mean: "병원", cat: "명사" },
  { word: "銀行", read: "ぎんこう", mean: "은행", cat: "명사" },
  { word: "郵便局", read: "ゆうびんきょく", mean: "우체국", cat: "명사" },
  { word: "図書館", read: "としょかん", mean: "도서관", cat: "명사" },
  { word: "公園", read: "こうえん", mean: "공원", cat: "명사" },
  { word: "店", read: "みせ", mean: "가게", cat: "명사" },
  { word: "駅", read: "えき", mean: "역", cat: "명사" },
  { word: "道", read: "みち", mean: "길", cat: "명사" },
  { word: "部屋", read: "へや", mean: "방", cat: "명사" },
  { word: "教室", read: "きょうしつ", mean: "교실", cat: "명사" },
  { word: "国", read: "くに", mean: "나라", cat: "명사" },
  { word: "町", read: "まち", mean: "마을, 시내", cat: "명사" },
  { word: "外", read: "そと", mean: "밖", cat: "명사" },
  { word: "中", read: "なか", mean: "안, 속", cat: "명사" },
  { word: "上", read: "うえ", mean: "위", cat: "명사" },
  { word: "下", read: "した", mean: "아래", cat: "명사" },
  { word: "前", read: "まえ", mean: "앞, 전", cat: "명사" },
  { word: "後ろ", read: "うしろ", mean: "뒤", cat: "명사" },
  { word: "右", read: "みぎ", mean: "오른쪽", cat: "명사" },
  { word: "左", read: "ひだり", mean: "왼쪽", cat: "명사" },
  { word: "近く", read: "ちかく", mean: "근처", cat: "명사" },
  // ══════════ 명사 - 사물 (61-95) ══════════
  { word: "本", read: "ほん", mean: "책", cat: "명사" },
  { word: "雑誌", read: "ざっし", mean: "잡지", cat: "명사" },
  { word: "新聞", read: "しんぶん", mean: "신문", cat: "명사" },
  { word: "ノート", read: "ノート", mean: "노트", cat: "명사" },
  { word: "辞書", read: "じしょ", mean: "사전", cat: "명사" },
  { word: "ペン", read: "ペン", mean: "펜", cat: "명사" },
  { word: "鉛筆", read: "えんぴつ", mean: "연필", cat: "명사" },
  { word: "机", read: "つくえ", mean: "책상", cat: "명사" },
  { word: "椅子", read: "いす", mean: "의자", cat: "명사" },
  { word: "ドア", read: "ドア", mean: "문", cat: "명사" },
  { word: "窓", read: "まど", mean: "창문", cat: "명사" },
  { word: "かばん", read: "かばん", mean: "가방", cat: "명사" },
  { word: "傘", read: "かさ", mean: "우산", cat: "명사" },
  { word: "靴", read: "くつ", mean: "신발", cat: "명사" },
  { word: "服", read: "ふく", mean: "옷", cat: "명사" },
  { word: "時計", read: "とけい", mean: "시계", cat: "명사" },
  { word: "写真", read: "しゃしん", mean: "사진", cat: "명사" },
  { word: "電話", read: "でんわ", mean: "전화", cat: "명사" },
  { word: "テレビ", read: "テレビ", mean: "텔레비전", cat: "명사" },
  { word: "ラジオ", read: "ラジオ", mean: "라디오", cat: "명사" },
  { word: "カメラ", read: "カメラ", mean: "카메라", cat: "명사" },
  { word: "コンピューター", read: "コンピューター", mean: "컴퓨터", cat: "명사" },
  { word: "テーブル", read: "テーブル", mean: "테이블", cat: "명사" },
  { word: "箱", read: "はこ", mean: "상자", cat: "명사" },
  { word: "切手", read: "きって", mean: "우표", cat: "명사" },
  { word: "手紙", read: "てがみ", mean: "편지", cat: "명사" },
  { word: "鍵", read: "かぎ", mean: "열쇠", cat: "명사" },
  { word: "お金", read: "おかね", mean: "돈", cat: "명사" },
  { word: "荷物", read: "にもつ", mean: "짐", cat: "명사" },
  { word: "薬", read: "くすり", mean: "약", cat: "명사" },
  { word: "花", read: "はな", mean: "꽃", cat: "명사" },
  { word: "木", read: "き", mean: "나무", cat: "명사" },
  { word: "石", read: "いし", mean: "돌", cat: "명사" },
  { word: "紙", read: "かみ", mean: "종이", cat: "명사" },
  { word: "地図", read: "ちず", mean: "지도", cat: "명사" },
  // ══════════ 명사 - 음식 (96-115) ══════════
  { word: "ご飯", read: "ごはん", mean: "밥, 식사", cat: "명사" },
  { word: "水", read: "みず", mean: "물", cat: "명사" },
  { word: "お茶", read: "おちゃ", mean: "차", cat: "명사" },
  { word: "牛乳", read: "ぎゅうにゅう", mean: "우유", cat: "명사" },
  { word: "パン", read: "パン", mean: "빵", cat: "명사" },
  { word: "肉", read: "にく", mean: "고기", cat: "명사" },
  { word: "魚", read: "さかな", mean: "물고기, 생선", cat: "명사" },
  { word: "野菜", read: "やさい", mean: "채소", cat: "명사" },
  { word: "果物", read: "くだもの", mean: "과일", cat: "명사" },
  { word: "卵", read: "たまご", mean: "달걀", cat: "명사" },
  { word: "塩", read: "しお", mean: "소금", cat: "명사" },
  { word: "砂糖", read: "さとう", mean: "설탕", cat: "명사" },
  { word: "料理", read: "りょうり", mean: "요리", cat: "명사" },
  { word: "朝ご飯", read: "あさごはん", mean: "아침밥", cat: "명사" },
  { word: "昼ご飯", read: "ひるごはん", mean: "점심밥", cat: "명사" },
  { word: "晩ご飯", read: "ばんごはん", mean: "저녁밥", cat: "명사" },
  { word: "コーヒー", read: "コーヒー", mean: "커피", cat: "명사" },
  { word: "レストラン", read: "レストラン", mean: "레스토랑", cat: "명사" },
  { word: "コップ", read: "コップ", mean: "컵", cat: "명사" },
  { word: "お酒", read: "おさけ", mean: "술", cat: "명사" },
  // ══════════ 명사 - 시간 (116-140) ══════════
  { word: "今日", read: "きょう", mean: "오늘", cat: "명사" },
  { word: "明日", read: "あした", mean: "내일", cat: "명사" },
  { word: "昨日", read: "きのう", mean: "어제", cat: "명사" },
  { word: "今", read: "いま", mean: "지금", cat: "명사" },
  { word: "朝", read: "あさ", mean: "아침", cat: "명사" },
  { word: "昼", read: "ひる", mean: "낮", cat: "명사" },
  { word: "夜", read: "よる", mean: "밤", cat: "명사" },
  { word: "今晩", read: "こんばん", mean: "오늘 밤", cat: "명사" },
  { word: "今朝", read: "けさ", mean: "오늘 아침", cat: "명사" },
  { word: "今週", read: "こんしゅう", mean: "이번 주", cat: "명사" },
  { word: "来週", read: "らいしゅう", mean: "다음 주", cat: "명사" },
  { word: "先週", read: "せんしゅう", mean: "지난 주", cat: "명사" },
  { word: "今月", read: "こんげつ", mean: "이번 달", cat: "명사" },
  { word: "来月", read: "らいげつ", mean: "다음 달", cat: "명사" },
  { word: "去年", read: "きょねん", mean: "작년", cat: "명사" },
  { word: "来年", read: "らいねん", mean: "내년", cat: "명사" },
  { word: "毎日", read: "まいにち", mean: "매일", cat: "명사" },
  { word: "毎週", read: "まいしゅう", mean: "매주", cat: "명사" },
  { word: "毎月", read: "まいつき", mean: "매달", cat: "명사" },
  { word: "毎年", read: "まいとし", mean: "매년", cat: "명사" },
  { word: "週末", read: "しゅうまつ", mean: "주말", cat: "명사" },
  { word: "時間", read: "じかん", mean: "시간", cat: "명사" },
  { word: "午前", read: "ごぜん", mean: "오전", cat: "명사" },
  { word: "午後", read: "ごご", mean: "오후", cat: "명사" },
  { word: "誕生日", read: "たんじょうび", mean: "생일", cat: "명사" },
  // ══════════ 명사 - 교통/활동 (141-160) ══════════
  { word: "電車", read: "でんしゃ", mean: "전철", cat: "명사" },
  { word: "車", read: "くるま", mean: "자동차", cat: "명사" },
  { word: "バス", read: "バス", mean: "버스", cat: "명사" },
  { word: "飛行機", read: "ひこうき", mean: "비행기", cat: "명사" },
  { word: "自転車", read: "じてんしゃ", mean: "자전거", cat: "명사" },
  { word: "タクシー", read: "タクシー", mean: "택시", cat: "명사" },
  { word: "旅行", read: "りょこう", mean: "여행", cat: "명사" },
  { word: "仕事", read: "しごと", mean: "일, 업무", cat: "명사" },
  { word: "宿題", read: "しゅくだい", mean: "숙제", cat: "명사" },
  { word: "勉強", read: "べんきょう", mean: "공부", cat: "명사" },
  { word: "試験", read: "しけん", mean: "시험", cat: "명사" },
  { word: "授業", read: "じゅぎょう", mean: "수업", cat: "명사" },
  { word: "音楽", read: "おんがく", mean: "음악", cat: "명사" },
  { word: "映画", read: "えいが", mean: "영화", cat: "명사" },
  { word: "スポーツ", read: "スポーツ", mean: "스포츠", cat: "명사" },
  { word: "野球", read: "やきゅう", mean: "야구", cat: "명사" },
  { word: "天気", read: "てんき", mean: "날씨", cat: "명사" },
  { word: "雨", read: "あめ", mean: "비", cat: "명사" },
  { word: "雪", read: "ゆき", mean: "눈", cat: "명사" },
  { word: "風", read: "かぜ", mean: "바람", cat: "명사" },
  // ══════════ 동사 - 그룹1 (う동사) (161-210) ══════════
  { word: "会う", read: "あう", mean: "만나다", cat: "동사" },
  { word: "開く", read: "あく", mean: "열리다", cat: "동사" },
  { word: "開ける", read: "あける", mean: "열다", cat: "동사" },
  { word: "歩く", read: "あるく", mean: "걷다", cat: "동사" },
  { word: "言う", read: "いう", mean: "말하다", cat: "동사" },
  { word: "行く", read: "いく", mean: "가다", cat: "동사" },
  { word: "急ぐ", read: "いそぐ", mean: "서두르다", cat: "동사" },
  { word: "歌う", read: "うたう", mean: "노래하다", cat: "동사" },
  { word: "売る", read: "うる", mean: "팔다", cat: "동사" },
  { word: "置く", read: "おく", mean: "두다, 놓다", cat: "동사" },
  { word: "送る", read: "おくる", mean: "보내다", cat: "동사" },
  { word: "押す", read: "おす", mean: "누르다, 밀다", cat: "동사" },
  { word: "踊る", read: "おどる", mean: "춤추다", cat: "동사" },
  { word: "買う", read: "かう", mean: "사다", cat: "동사" },
  { word: "返す", read: "かえす", mean: "돌려주다", cat: "동사" },
  { word: "帰る", read: "かえる", mean: "돌아가다", cat: "동사" },
  { word: "かかる", read: "かかる", mean: "걸리다(시간/돈)", cat: "동사" },
  { word: "書く", read: "かく", mean: "쓰다", cat: "동사" },
  { word: "かぶる", read: "かぶる", mean: "(모자를)쓰다", cat: "동사" },
  { word: "消す", read: "けす", mean: "끄다, 지우다", cat: "동사" },
  { word: "知る", read: "しる", mean: "알다", cat: "동사" },
  { word: "吸う", read: "すう", mean: "(담배)피우다, 들이쉬다", cat: "동사" },
  { word: "住む", read: "すむ", mean: "살다", cat: "동사" },
  { word: "座る", read: "すわる", mean: "앉다", cat: "동사" },
  { word: "出す", read: "だす", mean: "내다, 꺼내다", cat: "동사" },
  { word: "立つ", read: "たつ", mean: "서다", cat: "동사" },
  { word: "使う", read: "つかう", mean: "사용하다", cat: "동사" },
  { word: "作る", read: "つくる", mean: "만들다", cat: "동사" },
  { word: "つける", read: "つける", mean: "켜다, 붙이다", cat: "동사" },
  { word: "勤める", read: "つとめる", mean: "근무하다", cat: "동사" },
  { word: "止まる", read: "とまる", mean: "멈추다", cat: "동사" },
  { word: "取る", read: "とる", mean: "잡다, 취하다", cat: "동사" },
  { word: "撮る", read: "とる", mean: "(사진)찍다", cat: "동사" },
  { word: "鳴く", read: "なく", mean: "울다(동물)", cat: "동사" },
  { word: "習う", read: "ならう", mean: "배우다", cat: "동사" },
  { word: "脱ぐ", read: "ぬぐ", mean: "벗다", cat: "동사" },
  { word: "登る", read: "のぼる", mean: "오르다", cat: "동사" },
  { word: "飲む", read: "のむ", mean: "마시다", cat: "동사" },
  { word: "履く", read: "はく", mean: "(신발/바지)신다,입다", cat: "동사" },
  { word: "話す", read: "はなす", mean: "말하다", cat: "동사" },
  { word: "働く", read: "はたらく", mean: "일하다", cat: "동사" },
  { word: "走る", read: "はしる", mean: "달리다", cat: "동사" },
  { word: "弾く", read: "ひく", mean: "(악기)연주하다", cat: "동사" },
  { word: "降る", read: "ふる", mean: "(비/눈)내리다", cat: "동사" },
  { word: "曲がる", read: "まがる", mean: "돌다, 굽다", cat: "동사" },
  { word: "待つ", read: "まつ", mean: "기다리다", cat: "동사" },
  { word: "持つ", read: "もつ", mean: "들다, 가지다", cat: "동사" },
  { word: "やる", read: "やる", mean: "하다, 주다", cat: "동사" },
  { word: "呼ぶ", read: "よぶ", mean: "부르다", cat: "동사" },
  { word: "読む", read: "よむ", mean: "읽다", cat: "동사" },
  // ══════════ 동사 - 그룹2 (る동사) (211-245) ══════════
  { word: "起きる", read: "おきる", mean: "일어나다", cat: "동사" },
  { word: "教える", read: "おしえる", mean: "가르치다", cat: "동사" },
  { word: "覚える", read: "おぼえる", mean: "외우다, 기억하다", cat: "동사" },
  { word: "降りる", read: "おりる", mean: "내리다", cat: "동사" },
  { word: "借りる", read: "かりる", mean: "빌리다", cat: "동사" },
  { word: "考える", read: "かんがえる", mean: "생각하다", cat: "동사" },
  { word: "聞く", read: "きく", mean: "듣다, 묻다", cat: "동사" },
  { word: "切る", read: "きる", mean: "자르다", cat: "동사" },
  { word: "着る", read: "きる", mean: "(옷)입다", cat: "동사" },
  { word: "答える", read: "こたえる", mean: "대답하다", cat: "동사" },
  { word: "閉める", read: "しめる", mean: "닫다", cat: "동사" },
  { word: "食べる", read: "たべる", mean: "먹다", cat: "동사" },
  { word: "違う", read: "ちがう", mean: "다르다", cat: "동사" },
  { word: "疲れる", read: "つかれる", mean: "지치다, 피곤하다", cat: "동사" },
  { word: "出る", read: "でる", mean: "나가다, 나오다", cat: "동사" },
  { word: "始める", read: "はじめる", mean: "시작하다", cat: "동사" },
  { word: "見る", read: "みる", mean: "보다", cat: "동사" },
  { word: "見せる", read: "みせる", mean: "보여주다", cat: "동사" },
  { word: "起きる", read: "おきる", mean: "(사건이) 일어나다", cat: "동사" },
  { word: "寝る", read: "ねる", mean: "자다", cat: "동사" },
  { word: "忘れる", read: "わすれる", mean: "잊다", cat: "동사" },
  { word: "生まれる", read: "うまれる", mean: "태어나다", cat: "동사" },
  { word: "晴れる", read: "はれる", mean: "(날씨)맑다", cat: "동사" },
  { word: "浴びる", read: "あびる", mean: "(샤워)하다", cat: "동사" },
  { word: "捨てる", read: "すてる", mean: "버리다", cat: "동사" },
  { word: "調べる", read: "しらべる", mean: "조사하다", cat: "동사" },
  { word: "伝える", read: "つたえる", mean: "전하다", cat: "동사" },
  { word: "出かける", read: "でかける", mean: "외출하다", cat: "동사" },
  { word: "並べる", read: "ならべる", mean: "나란히 놓다", cat: "동사" },
  { word: "乗せる", read: "のせる", mean: "태우다", cat: "동사" },
  { word: "決める", read: "きめる", mean: "정하다, 결정하다", cat: "동사" },
  { word: "信じる", read: "しんじる", mean: "믿다", cat: "동사" },
  { word: "感じる", read: "かんじる", mean: "느끼다", cat: "동사" },
  { word: "続ける", read: "つづける", mean: "계속하다", cat: "동사" },
  // ══════════ 동사 - 불규칙/3그룹 (246-260) ══════════
  { word: "する", read: "する", mean: "하다", cat: "동사" },
  { word: "来る", read: "くる", mean: "오다", cat: "동사" },
  { word: "勉強する", read: "べんきょうする", mean: "공부하다", cat: "동사" },
  { word: "練習する", read: "れんしゅうする", mean: "연습하다", cat: "동사" },
  { word: "電話する", read: "でんわする", mean: "전화하다", cat: "동사" },
  { word: "結婚する", read: "けっこんする", mean: "결혼하다", cat: "동사" },
  { word: "散歩する", read: "さんぽする", mean: "산책하다", cat: "동사" },
  { word: "質問する", read: "しつもんする", mean: "질문하다", cat: "동사" },
  { word: "心配する", read: "しんぱいする", mean: "걱정하다", cat: "동사" },
  { word: "掃除する", read: "そうじする", mean: "청소하다", cat: "동사" },
  { word: "洗濯する", read: "せんたくする", mean: "세탁하다", cat: "동사" },
  { word: "出発する", read: "しゅっぱつする", mean: "출발하다", cat: "동사" },
  { word: "旅行する", read: "りょこうする", mean: "여행하다", cat: "동사" },
  { word: "案内する", read: "あんないする", mean: "안내하다", cat: "동사" },
  { word: "運転する", read: "うんてんする", mean: "운전하다", cat: "동사" },
  // ══════════ 동사 - 존재/상태 (261-270) ══════════
  { word: "いる", read: "いる", mean: "있다(사람/동물)", cat: "동사" },
  { word: "ある", read: "ある", mean: "있다(사물)", cat: "동사" },
  { word: "分かる", read: "わかる", mean: "알다, 이해하다", cat: "동사" },
  { word: "できる", read: "できる", mean: "할 수 있다", cat: "동사" },
  { word: "なる", read: "なる", mean: "되다", cat: "동사" },
  
  { word: "要る", read: "いる", mean: "필요하다(한자)", cat: "동사" },
  { word: "立つ", read: "たつ", mean: "서다(중복확인)", cat: "동사" },
  { word: "入る", read: "はいる", mean: "들어가다", cat: "동사" },
  { word: "終わる", read: "おわる", mean: "끝나다", cat: "동사" },
  // ══════════ い형용사 (271-310) ══════════
  { word: "大きい", read: "おおきい", mean: "크다", cat: "형용사" },
  { word: "小さい", read: "ちいさい", mean: "작다", cat: "형용사" },
  { word: "高い", read: "たかい", mean: "높다, 비싸다", cat: "형용사" },
  { word: "安い", read: "やすい", mean: "싸다", cat: "형용사" },
  { word: "新しい", read: "あたらしい", mean: "새롭다", cat: "형용사" },
  { word: "古い", read: "ふるい", mean: "오래되다", cat: "형용사" },
  { word: "いい", read: "いい", mean: "좋다", cat: "형용사" },
  { word: "悪い", read: "わるい", mean: "나쁘다", cat: "형용사" },
  { word: "多い", read: "おおい", mean: "많다", cat: "형용사" },
  { word: "少ない", read: "すくない", mean: "적다", cat: "형용사" },
  { word: "暑い", read: "あつい", mean: "덥다", cat: "형용사" },
  { word: "寒い", read: "さむい", mean: "춥다", cat: "형용사" },
  { word: "熱い", read: "あつい", mean: "뜨겁다", cat: "형용사" },
  { word: "冷たい", read: "つめたい", mean: "차갑다", cat: "형용사" },
  { word: "難しい", read: "むずかしい", mean: "어렵다", cat: "형용사" },
  { word: "易しい", read: "やさしい", mean: "쉽다", cat: "형용사" },
  { word: "面白い", read: "おもしろい", mean: "재미있다", cat: "형용사" },
  { word: "つまらない", read: "つまらない", mean: "재미없다, 시시하다", cat: "형용사" },
  { word: "忙しい", read: "いそがしい", mean: "바쁘다", cat: "형용사" },
  { word: "楽しい", read: "たのしい", mean: "즐겁다", cat: "형용사" },
  { word: "嬉しい", read: "うれしい", mean: "기쁘다", cat: "형용사" },
  { word: "悲しい", read: "かなしい", mean: "슬프다", cat: "형용사" },
  { word: "美しい", read: "うつくしい", mean: "아름답다", cat: "형용사" },
  { word: "かわいい", read: "かわいい", mean: "귀엽다", cat: "형용사" },
  { word: "きれい", read: "きれい", mean: "예쁘다, 깨끗하다", cat: "형용사" },
  { word: "汚い", read: "きたない", mean: "더럽다", cat: "형용사" },
  { word: "速い", read: "はやい", mean: "빠르다", cat: "형용사" },
  { word: "遅い", read: "おそい", mean: "느리다, 늦다", cat: "형용사" },
  { word: "長い", read: "ながい", mean: "길다", cat: "형용사" },
  { word: "短い", read: "みじかい", mean: "짧다", cat: "형용사" },
  { word: "強い", read: "つよい", mean: "강하다", cat: "형용사" },
  { word: "弱い", read: "よわい", mean: "약하다", cat: "형용사" },
  { word: "重い", read: "おもい", mean: "무겁다", cat: "형용사" },
  { word: "軽い", read: "かるい", mean: "가볍다", cat: "형용사" },
  { word: "広い", read: "ひろい", mean: "넓다", cat: "형용사" },
  { word: "狭い", read: "せまい", mean: "좁다", cat: "형용사" },
  { word: "近い", read: "ちかい", mean: "가깝다", cat: "형용사" },
  { word: "遠い", read: "とおい", mean: "멀다", cat: "형용사" },
  { word: "明るい", read: "あかるい", mean: "밝다", cat: "형용사" },
  { word: "暗い", read: "くらい", mean: "어둡다", cat: "형용사" },
  // ══════════ な형용사 (311-330) ══════════
  { word: "好き", read: "すき", mean: "좋아하다", cat: "형용사" },
  { word: "嫌い", read: "きらい", mean: "싫어하다", cat: "형용사" },
  { word: "上手", read: "じょうず", mean: "잘하다", cat: "형용사" },
  { word: "下手", read: "へた", mean: "못하다", cat: "형용사" },
  { word: "大丈夫", read: "だいじょうぶ", mean: "괜찮다", cat: "형용사" },
  { word: "元気", read: "げんき", mean: "건강하다, 활기차다", cat: "형용사" },
  { word: "静か", read: "しずか", mean: "조용하다", cat: "형용사" },
  { word: "賑やか", read: "にぎやか", mean: "활기차다, 번화하다", cat: "형용사" },
  { word: "便利", read: "べんり", mean: "편리하다", cat: "형용사" },
  { word: "親切", read: "しんせつ", mean: "친절하다", cat: "형용사" },
  { word: "大切", read: "たいせつ", mean: "중요하다, 소중하다", cat: "형용사" },
  { word: "大変", read: "たいへん", mean: "힘들다, 큰일이다", cat: "형용사" },
  { word: "有名", read: "ゆうめい", mean: "유명하다", cat: "형용사" },
  { word: "簡単", read: "かんたん", mean: "간단하다", cat: "형용사" },
  { word: "暇", read: "ひま", mean: "한가하다", cat: "형용사" },
  { word: "色々", read: "いろいろ", mean: "다양하다", cat: "형용사" },
  { word: "同じ", read: "おなじ", mean: "같다", cat: "형용사" },
  { word: "特別", read: "とくべつ", mean: "특별하다", cat: "형용사" },
  { word: "自由", read: "じゆう", mean: "자유롭다", cat: "형용사" },
  { word: "丈夫", read: "じょうぶ", mean: "튼튼하다, 건강하다", cat: "형용사" },
  // ══════════ 부사/접속사 (331-360) ══════════
  { word: "とても", read: "とても", mean: "매우", cat: "부사" },
  { word: "あまり", read: "あまり", mean: "그다지(부정과 함께)", cat: "부사" },
  { word: "少し", read: "すこし", mean: "조금", cat: "부사" },
  { word: "たくさん", read: "たくさん", mean: "많이", cat: "부사" },
  { word: "全部", read: "ぜんぶ", mean: "전부", cat: "부사" },
  { word: "全然", read: "ぜんぜん", mean: "전혀(부정과 함께)", cat: "부사" },
  { word: "もう", read: "もう", mean: "이미, 벌써", cat: "부사" },
  { word: "まだ", read: "まだ", mean: "아직", cat: "부사" },
  { word: "もっと", read: "もっと", mean: "더, 더욱", cat: "부사" },
  { word: "すぐ", read: "すぐ", mean: "곧, 바로", cat: "부사" },
  { word: "ちょっと", read: "ちょっと", mean: "조금, 잠깐", cat: "부사" },
  { word: "いつも", read: "いつも", mean: "항상", cat: "부사" },
  { word: "時々", read: "ときどき", mean: "때때로", cat: "부사" },
  { word: "よく", read: "よく", mean: "자주, 잘", cat: "부사" },
  { word: "ゆっくり", read: "ゆっくり", mean: "천천히", cat: "부사" },
  { word: "すぐに", read: "すぐに", mean: "즉시", cat: "부사" },
  { word: "もう一度", read: "もういちど", mean: "한 번 더", cat: "부사" },
  { word: "いっしょに", read: "いっしょに", mean: "함께", cat: "부사" },
  { word: "本当に", read: "ほんとうに", mean: "정말로", cat: "부사" },
  { word: "それから", read: "それから", mean: "그리고, 그 다음", cat: "부사" },
  { word: "でも", read: "でも", mean: "그러나, 하지만", cat: "부사" },
  { word: "そして", read: "そして", mean: "그리고", cat: "부사" },
  { word: "だから", read: "だから", mean: "그래서", cat: "부사" },
  { word: "ですから", read: "ですから", mean: "그러므로", cat: "부사" },
  { word: "しかし", read: "しかし", mean: "그러나", cat: "부사" },
  { word: "または", read: "または", mean: "또는", cat: "부사" },
  { word: "例えば", read: "たとえば", mean: "예를 들면", cat: "부사" },
  { word: "初めて", read: "はじめて", mean: "처음으로", cat: "부사" },
  { word: "もちろん", read: "もちろん", mean: "물론", cat: "부사" },
  { word: "だんだん", read: "だんだん", mean: "점점", cat: "부사" },
  // ══════════ 의문사/지시어/인사 (361-400) ══════════
  { word: "何", read: "なに/なん", mean: "무엇", cat: "기타" },
  { word: "誰", read: "だれ", mean: "누구", cat: "기타" },
  { word: "どこ", read: "どこ", mean: "어디", cat: "기타" },
  { word: "いつ", read: "いつ", mean: "언제", cat: "기타" },
  { word: "どう", read: "どう", mean: "어떻게", cat: "기타" },
  { word: "どうして", read: "どうして", mean: "왜", cat: "기타" },
  { word: "どれ", read: "どれ", mean: "어느 것", cat: "기타" },
  { word: "どの", read: "どの", mean: "어느", cat: "기타" },
  { word: "どちら", read: "どちら", mean: "어느 쪽", cat: "기타" },
  { word: "どんな", read: "どんな", mean: "어떤", cat: "기타" },
  { word: "いくつ", read: "いくつ", mean: "몇 개", cat: "기타" },
  { word: "いくら", read: "いくら", mean: "얼마", cat: "기타" },
  { word: "これ", read: "これ", mean: "이것", cat: "기타" },
  { word: "それ", read: "それ", mean: "그것", cat: "기타" },
  { word: "あれ", read: "あれ", mean: "저것", cat: "기타" },
  { word: "ここ", read: "ここ", mean: "여기", cat: "기타" },
  { word: "そこ", read: "そこ", mean: "거기", cat: "기타" },
  { word: "あそこ", read: "あそこ", mean: "저기", cat: "기타" },
  { word: "おはようございます", read: "おはようございます", mean: "안녕하세요(아침)", cat: "기타" },
  { word: "こんにちは", read: "こんにちは", mean: "안녕하세요(낮)", cat: "기타" },
  { word: "こんばんは", read: "こんばんは", mean: "안녕하세요(밤)", cat: "기타" },
  { word: "さようなら", read: "さようなら", mean: "안녕히 가세요", cat: "기타" },
  { word: "おやすみなさい", read: "おやすみなさい", mean: "안녕히 주무세요", cat: "기타" },
  { word: "ありがとう", read: "ありがとう", mean: "감사합니다", cat: "기타" },
  { word: "すみません", read: "すみません", mean: "죄송합니다, 실례합니다", cat: "기타" },
  { word: "ごめんなさい", read: "ごめんなさい", mean: "미안합니다", cat: "기타" },
  { word: "はじめまして", read: "はじめまして", mean: "처음 뵙겠습니다", cat: "기타" },
  { word: "よろしくお願いします", read: "よろしくおねがいします", mean: "잘 부탁합니다", cat: "기타" },
  { word: "いただきます", read: "いただきます", mean: "잘 먹겠습니다", cat: "기타" },
  { word: "ごちそうさまでした", read: "ごちそうさまでした", mean: "잘 먹었습니다", cat: "기타" },
  { word: "いってきます", read: "いってきます", mean: "다녀오겠습니다", cat: "기타" },
  { word: "ただいま", read: "ただいま", mean: "다녀왔습니다", cat: "기타" },
  { word: "お元気で", read: "おげんきで", mean: "건강하세요", cat: "기타" },
  { word: "お疲れ様", read: "おつかれさま", mean: "수고하셨습니다", cat: "기타" },
  { word: "失礼します", read: "しつれいします", mean: "실례합니다", cat: "기타" },
  { word: "どうぞ", read: "どうぞ", mean: "여기요, 부디", cat: "기타" },
  { word: "どういたしまして", read: "どういたしまして", mean: "천만에요", cat: "기타" },
  { word: "お願いします", read: "おねがいします", mean: "부탁합니다", cat: "기타" },
  { word: "わかりました", read: "わかりました", mean: "알겠습니다", cat: "기타" },
  { word: "結構です", read: "けっこうです", mean: "괜찮습니다(사양)", cat: "기타" },
];
// 중복 단어 제거 (word+read 기준)
const VOCAB_CLEAN = VOCAB.filter(
  (v, i, arr) => arr.findIndex(x => x.word === v.word && x.read === v.read) === i
);
// ───────────────────────────────────────────────
// QUESTIONS — もんだい별 예상문제 (50문제)
// ───────────────────────────────────────────────
const ALL_QUESTIONS = [
  // ═══════ もんだい1 — 한자읽기 (10문제) ═══════
  { id: "m1-1", type: "もんだい1", typeLabel: "한자읽기",
    q: "今日は ＿学校＿ に行きません。", hint: "밑줄 친 부분의 읽는 법을 고르세요.",
    choices: ["がっこう", "がくこう", "がっかい", "がくかい"], answer: 0,
    explain: "学校(がっこう)=학교. がく+こう에서 촉음(っ)으로 변화" },
  { id: "m1-2", type: "もんだい1", typeLabel: "한자읽기",
    q: "＿電車＿ で来てください。", hint: "밑줄 친 부분의 읽는 법을 고르세요.",
    choices: ["でんちゃ", "でんしゃ", "でんじゃ", "でんざ"], answer: 1,
    explain: "電車(でんしゃ)=전철. 車는 음독으로 しゃ" },
  { id: "m1-3", type: "もんだい1", typeLabel: "한자읽기",
    q: "母は ＿毎日＿ 料理します。", hint: "밑줄 친 부분의 읽는 법을 고르세요.",
    choices: ["まいにち", "まいび", "めいにち", "めいび"], answer: 0,
    explain: "毎日(まいにち)=매일" },
  { id: "m1-4", type: "もんだい1", typeLabel: "한자읽기",
    q: "＿先生＿ はとても親切です。", hint: "밑줄 친 부분의 읽는 법을 고르세요.",
    choices: ["せんせい", "せいせん", "さんせい", "さんさい"], answer: 0,
    explain: "先生(せんせい)=선생님" },
  { id: "m1-5", type: "もんだい1", typeLabel: "한자읽기",
    q: "＿山＿ に登りたいです。", hint: "밑줄 친 부분의 읽는 법을 고르세요.",
    choices: ["かわ", "やま", "うみ", "もり"], answer: 1,
    explain: "山(やま)=산. 훈독" },
  { id: "m1-6", type: "もんだい1", typeLabel: "한자읽기",
    q: "＿右＿ に曲がってください。", hint: "밑줄 친 부분의 읽는 법을 고르세요.",
    choices: ["ひだり", "した", "みぎ", "うえ"], answer: 2,
    explain: "右(みぎ)=오른쪽" },
  { id: "m1-7", type: "もんだい1", typeLabel: "한자읽기",
    q: "＿水＿ を一杯ください。", hint: "밑줄 친 부분의 읽는 법을 고르세요.",
    choices: ["みず", "おゆ", "おちゃ", "むぎ"], answer: 0,
    explain: "水(みず)=물" },
  { id: "m1-8", type: "もんだい1", typeLabel: "한자읽기",
    q: "＿病院＿ で働いています。", hint: "밑줄 친 부분의 읽는 법을 고르세요.",
    choices: ["びょういん", "びょうき", "ひょういん", "びょいん"], answer: 0,
    explain: "病院(びょういん)=병원. 病気(びょうき)=병 과 구분!" },
  { id: "m1-9", type: "もんだい1", typeLabel: "한자읽기",
    q: "＿今朝＿ は寒かったです。", hint: "밑줄 친 부분의 읽는 법을 고르세요.",
    choices: ["こんあさ", "いまあさ", "けさ", "こんちょう"], answer: 2,
    explain: "今朝(けさ)=오늘 아침. 특수 읽기 주의!" },
  { id: "m1-10", type: "もんだい1", typeLabel: "한자읽기",
    q: "＿誕生日＿ おめでとうございます。", hint: "밑줄 친 부분의 읽는 법을 고르세요.",
    choices: ["たんじょうび", "たんせいび", "だんじょうび", "たんじょうひ"], answer: 0,
    explain: "誕生日(たんじょうび)=생일" },
  // ═══════ もんだい2 — 표기 (8문제) ═══════
  { id: "m2-1", type: "もんだい2", typeLabel: "표기",
    q: "この問題は ＿むずかしい＿ です。", hint: "밑줄 친 히라가나를 한자로 바르게 쓴 것은?",
    choices: ["難しい", "易しい", "楽しい", "正しい"], answer: 0,
    explain: "むずかしい=難しい(어렵다)" },
  { id: "m2-2", type: "もんだい2", typeLabel: "표기",
    q: "図書館で本を ＿かります＿。", hint: "밑줄 친 히라가나를 한자로 바르게 쓴 것은?",
    choices: ["貸ります", "借ります", "返ります", "売ります"], answer: 1,
    explain: "かります=借ります(빌리다). 貸す(빌려주다)와 혼동 주의" },
  { id: "m2-3", type: "もんだい2", typeLabel: "표기",
    q: "毎朝 ＿しんぶん＿ を読みます。", hint: "밑줄 친 히라가나를 한자로 바르게 쓴 것은?",
    choices: ["新文", "新聞", "親文", "真聞"], answer: 1,
    explain: "しんぶん=新聞(신문)" },
  { id: "m2-4", type: "もんだい2", typeLabel: "표기",
    q: "＿えき＿ まで歩いて行きます。", hint: "밑줄 친 히라가나를 한자로 바르게 쓴 것은?",
    choices: ["役", "訳", "駅", "易"], answer: 2,
    explain: "えき=駅(역)" },
  { id: "m2-5", type: "もんだい2", typeLabel: "표기",
    q: "部屋の ＿まど＿ を開けます。", hint: "밑줄 친 히라가나를 한자로 바르게 쓴 것은?",
    choices: ["戸", "扉", "門", "窓"], answer: 3,
    explain: "まど=窓(창문)" },
  { id: "m2-6", type: "もんだい2", typeLabel: "표기",
    q: "＿てがみ＿ を書きました。", hint: "밑줄 친 히라가나를 한자로 바르게 쓴 것은?",
    choices: ["手帳", "手紙", "手本", "手術"], answer: 1,
    explain: "てがみ=手紙(편지)" },
  { id: "m2-7", type: "もんだい2", typeLabel: "표기",
    q: "明日 ＿びょういん＿ へ行きます。", hint: "밑줄 친 히라가나를 한자로 바르게 쓴 것은?",
    choices: ["病院", "美容院", "病気", "美院"], answer: 0,
    explain: "びょういん=病院(병원)" },
  { id: "m2-8", type: "もんだい2", typeLabel: "표기",
    q: "彼は ＿しんせつ＿ な人です。", hint: "밑줄 친 히라가나를 한자로 바르게 쓴 것은?",
    choices: ["親切", "新切", "親接", "新接"], answer: 0,
    explain: "しんせつ=親切(친절하다)" },
  // ═══════ もんだい3 — 문맥구성 (8문제) ═══════
  { id: "m3-1", type: "もんだい3", typeLabel: "문맥구성",
    q: "A：すみません、駅は（　　）ですか。\nB：あそこです。", hint: "( )에 들어갈 가장 적절한 말을 고르세요.",
    choices: ["どこ", "どれ", "どの", "どんな"], answer: 0,
    explain: "どこ=어디. 장소를 물을 때" },
  { id: "m3-2", type: "もんだい3", typeLabel: "문맥구성",
    q: "もう少し（　　）話してください。", hint: "( )에 들어갈 가장 적절한 말을 고르세요.",
    choices: ["ゆっくり", "たくさん", "あまり", "ちょっと"], answer: 0,
    explain: "ゆっくり=천천히" },
  { id: "m3-3", type: "もんだい3", typeLabel: "문맥구성",
    q: "明日、雨が（　　）と思います。", hint: "( )에 들어갈 가장 적절한 말을 고르세요.",
    choices: ["降る", "降って", "降り", "降った"], answer: 0,
    explain: "〜と思います 앞은 사전형. 降る=비가 내리다" },
  { id: "m3-4", type: "もんだい3", typeLabel: "문맥구성",
    q: "A：コーヒーと紅茶、（　　）がいいですか。\nB：コーヒーをお願いします。", hint: "( )에 들어갈 가장 적절한 말을 고르세요.",
    choices: ["どれ", "どちら", "どこ", "だれ"], answer: 1,
    explain: "どちら=둘 중 어느 쪽. 2개 비교엔 どちら" },
  { id: "m3-5", type: "もんだい3", typeLabel: "문맥구성",
    q: "財布を（　　）しまいました。", hint: "( )에 들어갈 가장 적절한 말을 고르세요.",
    choices: ["なくして", "なくなって", "なくする", "なくなる"], answer: 0,
    explain: "なくして=잃어버려서(타동사 なくす)" },
  { id: "m3-6", type: "もんだい3", typeLabel: "문맥구성",
    q: "この映画は（　　）おもしろいです。", hint: "( )에 들어갈 가장 적절한 말을 고르세요.",
    choices: ["とても", "あまり", "ぜんぜん", "すこし"], answer: 0,
    explain: "とても=매우. あまり/ぜんぜん은 부정형과 함께 씀" },
  { id: "m3-7", type: "もんだい3", typeLabel: "문맥구성",
    q: "彼女は今年、大学を（　　）。", hint: "( )에 들어갈 가장 적절한 말을 고르세요.",
    choices: ["卒業します", "出席します", "勉強します", "練習します"], answer: 0,
    explain: "卒業する=졸업하다. 문맥상 '대학을 ~한다'에 자연스러움" },
  { id: "m3-8", type: "もんだい3", typeLabel: "문맥구성",
    q: "風邪を引いたので、（　　）を飲みました。", hint: "( )에 들어갈 가장 적절한 말을 고르세요.",
    choices: ["薬", "水", "お茶", "牛乳"], answer: 0,
    explain: "薬(くすり)=약. 감기에 걸려서 약을 먹었다" },
  // ═══════ もんだい4 — 유의표현 (6문제) ═══════
  { id: "m4-1", type: "もんだい4", typeLabel: "유의표현",
    q: "この問題は ＿やさしい＿ です。", hint: "밑줄 친 말과 가장 가까운 의미를 고르세요.",
    choices: ["難しいです", "簡単です", "大変です", "複雑です"], answer: 1,
    explain: "やさしい(쉽다)=簡単(かんたん)です" },
  { id: "m4-2", type: "もんだい4", typeLabel: "유의표현",
    q: "＿もう一度＿ 言ってください。", hint: "밑줄 친 말과 가장 가까운 의미를 고르세요.",
    choices: ["また言ってください", "ゆっくり言ってください", "大きく言ってください", "早く言ってください"], answer: 0,
    explain: "もう一度(한 번 더)=また(다시)" },
  { id: "m4-3", type: "もんだい4", typeLabel: "유의표현",
    q: "彼女は ＿げんき＿ です。", hint: "밑줄 친 말과 가장 가까운 의미를 고르세요.",
    choices: ["病気ではありません", "かわいいです", "頭がいいです", "背が高いです"], answer: 0,
    explain: "元気(건강함) → 병에 걸리지 않은 상태" },
  { id: "m4-4", type: "もんだい4", typeLabel: "유의표현",
    q: "その仕事は ＿たいへん＿ でした。", hint: "밑줄 친 말과 가장 가까운 의미를 고르세요.",
    choices: ["楽しかったです", "やさしかったです", "むずかしかったです", "きれいでした"], answer: 2,
    explain: "大変(힘들다)≒むずかしい(어렵다)" },
  { id: "m4-5", type: "もんだい4", typeLabel: "유의표현",
    q: "駅は ＿ちかい＿ です。", hint: "밑줄 친 말과 가장 가까운 의미를 고르세요.",
    choices: ["遠いです", "歩いて5分です", "歩いて1時間です", "高いです"], answer: 1,
    explain: "近い(가깝다)→ 걸어서 짧은 시간(5분)이 가장 가까운 의미" },
  { id: "m4-6", type: "もんだい4", typeLabel: "유의표현",
    q: "田中さんは ＿しんせつ＿ な人です。", hint: "밑줄 친 말과 가장 가까운 의미를 고르세요.",
    choices: ["こわい人です", "やさしい人です", "つよい人です", "わかい人です"], answer: 1,
    explain: "親切(친절하다)≒やさしい(상냥하다)" },
  // ═══════ もんだい5 — 문법형식 판단 (12문제) ═══════
  { id: "m5-1", type: "もんだい5", typeLabel: "문법",
    q: "昨日、映画（　　）見ました。", hint: "( )에 들어갈 조사를 고르세요.",
    choices: ["に", "で", "を", "が"], answer: 2,
    explain: "を=목적어 조사. 映画を見る(영화를 보다)" },
  { id: "m5-2", type: "もんだい5", typeLabel: "문법",
    q: "日本語（　　）話すことができますか。", hint: "( )에 들어갈 조사를 고르세요.",
    choices: ["が", "を", "に", "で"], answer: 0,
    explain: "できる 앞은 が. 〜ができる=~을 할 수 있다" },
  { id: "m5-3", type: "もんだい5", typeLabel: "문법",
    q: "宿題が終わった（　　）、遊びましょう。", hint: "( )에 들어갈 접속표현을 고르세요.",
    choices: ["から", "けど", "でも", "そして"], answer: 0,
    explain: "〜から=~니까. 숙제가 끝났으니까 놀자" },
  { id: "m5-4", type: "もんだい5", typeLabel: "문법",
    q: "ここに 入（　　）いけません。", hint: "( )에 들어갈 표현을 고르세요.",
    choices: ["ってはも", "ってはいも", "ってはいけ", "っては"], answer: 2,
    explain: "〜てはいけません=~하면 안 됩니다" },
  { id: "m5-5", type: "もんだい5", typeLabel: "문법",
    q: "A：明日、映画を見に行きませんか。\nB：ええ、（　　）。", hint: "B의 대답으로 가장 자연스러운 것을 고르세요.",
    choices: ["行きたくないです", "行きましょう", "行きません", "行きたいです"], answer: 1,
    explain: "〜ませんか(권유)의 승낙=〜ましょう(~합시다)" },
  { id: "m5-6", type: "もんだい5", typeLabel: "문법",
    q: "この 荷物（　　）持ってください。", hint: "( )에 들어갈 조사를 고르세요.",
    choices: ["が", "で", "に", "を"], answer: 3,
    explain: "を=목적어. 荷物を持つ(짐을 들다)" },
  { id: "m5-7", type: "もんだい5", typeLabel: "문법",
    q: "私は 毎日 学校（　　）行きます。", hint: "( )에 들어갈 조사를 고르세요.",
    choices: ["を", "に", "が", "で"], answer: 1,
    explain: "に=방향/목적지. 学校に行く" },
  { id: "m5-8", type: "もんだい5", typeLabel: "문법",
    q: "田中さんは 今 何（　　）していますか。", hint: "( )에 들어갈 조사를 고르세요.",
    choices: ["が", "に", "を", "で"], answer: 2,
    explain: "何を=무엇을. 무엇을 하고 있는지 묻는 표현" },
  { id: "m5-9", type: "もんだい5", typeLabel: "문법",
    q: "お腹が 空いた（　　）、何か食べましょう。", hint: "( )에 들어갈 접속표현을 고르세요.",
    choices: ["けど", "から", "でも", "が"], answer: 1,
    explain: "〜から=~니까" },
  { id: "m5-10", type: "もんだい5", typeLabel: "문법",
    q: "この薬を 飲（　　）ください。", hint: "( )에 들어갈 표현을 고르세요.",
    choices: ["んで", "めで", "んでも", "みて"], answer: 0,
    explain: "飲む→飲んで+ください. て형 연결: む→んで" },
  { id: "m5-11", type: "もんだい5", typeLabel: "문법",
    q: "電車（　　）会社へ行きます。", hint: "( )에 들어갈 조사를 고르세요.",
    choices: ["を", "に", "で", "が"], answer: 2,
    explain: "で=수단/방법. 電車で行く(전철로 가다)" },
  { id: "m5-12", type: "もんだい5", typeLabel: "문법",
    q: "テストの 前に、もっと 勉強（　　）ほうがいいです。", hint: "( )에 들어갈 표현을 고르세요.",
    choices: ["する", "した", "して", "します"], answer: 1,
    explain: "〜たほうがいい=~하는 게 좋다. した(과거형)+ほうがいい" },
  // ═══════ 청해형 — 즉시응답 (6문제) ═══════
  { id: "ch-1", type: "청해형", typeLabel: "즉시응답",
    q: "「ありがとうございます。」\nどう 答えますか。", hint: "감사인사에 대한 적절한 대답을 고르세요.",
    choices: ["おねがいします", "どういたしまして", "はじめまして", "よろしくおねがいします"], answer: 1,
    explain: "ありがとう→どういたしまして(천만에요)" },
  { id: "ch-2", type: "청해형", typeLabel: "즉시응답",
    q: "「この近くにコンビニは ありますか。」\nどう 答えますか。", hint: "사물의 존재를 묻는 질문에 알맞은 대답은?",
    choices: ["はい、あそこにあります", "はい、います", "いいえ、いません", "はい、あそこにいます"], answer: 0,
    explain: "사물의 존재: ある(あります). 편의점은 사물이므로 あります" },
  { id: "ch-3", type: "청해형", typeLabel: "즉시응답",
    q: "「今日は 何曜日ですか。」\n（오늘은 화요일입니다）どう 答えますか。", hint: "오늘이 무슨 요일이냐는 질문, 화요일일 때 대답은?",
    choices: ["月曜日です", "火曜日です", "水曜日です", "木曜日です"], answer: 1,
    explain: "火曜日(かようび)=화요일" },
  { id: "ch-4", type: "청해형", typeLabel: "즉시응답",
    q: "「すみません、ちょっと 待ってください。」\nどう 答えますか。", hint: "잠깐 기다려달라는 말에 적절한 대답은?",
    choices: ["はい、どうぞ", "はい、わかりました", "いいえ、どうぞ", "はい、おねがいします"], answer: 1,
    explain: "わかりました=알겠습니다. 요청 수락 표현" },
  { id: "ch-5", type: "청해형", typeLabel: "즉시응답",
    q: "「お名前は 何ですか。」\nどう 答えますか。", hint: "이름을 묻는 질문에 대한 대답은?",
    choices: ["私は 学生です", "私は 田中です", "私は 東京です", "私は 元気です"], answer: 1,
    explain: "名前(이름)을 묻고 있으므로 이름으로 대답" },
  { id: "ch-6", type: "청해형", typeLabel: "즉시응답",
    q: "「お先に 失礼します。」\nどう 答えますか。", hint: "먼저 실례한다는 인사(퇴근 등)에 적절한 대답은?",
    choices: ["お疲れ様でした", "はじめまして", "いただきます", "ただいま"], answer: 0,
    explain: "お先に失礼します(먼저 가보겠습니다)→お疲れ様でした(수고하셨습니다)" },
];
const TYPES = ["전체", "もんだい1", "もんだい2", "もんだい3", "もんだい4", "もんだい5", "청해형"];
const CATS = ["전체", "명사", "동사", "형용사", "부사", "기타"];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// ───────────────────────────────────────────────
// 진도 저장 (localStorage)
// ───────────────────────────────────────────────
const STORAGE_KEY = "jlpt_n5_progress_v1";

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { doneTasks: {}, wrongWords: {}, quizHistory: [] };
    return JSON.parse(raw);
  } catch {
    return { doneTasks: {}, wrongWords: {}, quizHistory: [] };
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // storage unavailable, ignore
  }
}

// ───────────────────────────────────────────────
// D-DAY 스케줄 탭
// ───────────────────────────────────────────────
function ScheduleMode({ progress, setProgress }) {
  const [openDay, setOpenDay] = useState(SCHEDULE[0].day);

  const toggleTask = (dayNum, taskIdx) => {
    const key = `${dayNum}-${taskIdx}`;
    setProgress(p => {
      const doneTasks = { ...p.doneTasks, [key]: !p.doneTasks[key] };
      return { ...p, doneTasks };
    });
  };

  const dayDoneCount = (day) => day.tasks.filter((_, i) => progress.doneTasks[`${day.day}-${i}`]).length;
  const totalDone = SCHEDULE.reduce((sum, d) => sum + dayDoneCount(d), 0);
  const totalTasks = SCHEDULE.reduce((sum, d) => sum + d.tasks.length, 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* 전체 진행률 */}
      <div style={{
        background: "linear-gradient(135deg, #1a1a2e, #16162a)", border: "1px solid #2a2a4a",
        borderRadius: 14, padding: "16px 18px"
      }}>
        <div style={{ fontSize: 12, color: "#7c83fd", fontWeight: 700, marginBottom: 6 }}>전체 진행률</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span style={{ fontSize: 28, fontWeight: 800, color: "#fff" }}>{totalDone}</span>
          <span style={{ fontSize: 14, color: "#666" }}>/ {totalTasks} 항목 완료</span>
        </div>
        <div style={{ background: "#0d0d1a", borderRadius: 4, height: 6, marginTop: 8 }}>
          <div style={{
            width: `${(totalDone / totalTasks) * 100}%`, background: "#7c83fd",
            height: 6, borderRadius: 4, transition: "width 0.3s"
          }} />
        </div>
      </div>

      {/* 날짜별 카드 */}
      {SCHEDULE.map(day => {
        const done = dayDoneCount(day);
        const isOpen = openDay === day.day;
        const isComplete = done === day.tasks.length;
        return (
          <div key={day.day} style={{
            background: "#141414", border: `1px solid ${isComplete ? "#2d5a3d" : "#2a2a2a"}`,
            borderRadius: 12, overflow: "hidden"
          }}>
            <button onClick={() => setOpenDay(isOpen ? -1 : day.day)} style={{
              width: "100%", padding: "14px 16px", background: "transparent", border: "none",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between",
              textAlign: "left"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{
                  fontSize: 13, fontWeight: 800, color: day.dday === "D-1" ? "#E8474C" : "#7c83fd",
                  background: day.dday === "D-1" ? "#2d0a0a" : "#1a1a2e",
                  padding: "3px 9px", borderRadius: 8
                }}>{day.dday}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{day.title}</div>
                  <div style={{ fontSize: 11, color: "#666" }}>{day.date} · {day.focus}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 12, color: isComplete ? "#4ade80" : "#666" }}>
                  {isComplete ? "✓ 완료" : `${done}/${day.tasks.length}`}
                </span>
                <span style={{ color: "#555", fontSize: 12 }}>{isOpen ? "▲" : "▼"}</span>
              </div>
            </button>
            {isOpen && (
              <div style={{ padding: "0 16px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
                {day.tasks.map((task, i) => {
                  const checked = !!progress.doneTasks[`${day.day}-${i}`];
                  return (
                    <div key={i} onClick={() => toggleTask(day.day, i)} style={{
                      display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer",
                      padding: "9px 11px", background: checked ? "#0f1a0f" : "#1a1a1a",
                      borderRadius: 8, border: `1px solid ${checked ? "#2d5a3d" : "#262626"}`
                    }}>
                      <span style={{
                        width: 18, height: 18, borderRadius: 5, flexShrink: 0, marginTop: 1,
                        border: `1.5px solid ${checked ? "#4ade80" : "#444"}`,
                        background: checked ? "#4ade80" : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, color: "#0d0d0d", fontWeight: 900
                      }}>{checked ? "✓" : ""}</span>
                      <span style={{
                        fontSize: 13, color: checked ? "#7a9a82" : "#ccc",
                        textDecoration: checked ? "line-through" : "none", lineHeight: 1.5
                      }}>{task}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ───────────────────────────────────────────────
// VOCAB MODE (오답 체크 + 기록)
// ───────────────────────────────────────────────
function VocabMode({ progress, setProgress }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [cards, setCards] = useState(() => shuffle(VOCAB_CLEAN));
  const [filter, setFilter] = useState("전체");
  const [onlyWrong, setOnlyWrong] = useState(false);

  const wrongList = VOCAB_CLEAN.filter(v => progress.wrongWords[v.word]);
  const base = onlyWrong ? wrongList : cards;
  const filtered = filter === "전체" ? base : base.filter(c => c.cat === filter);
  const card = filtered.length > 0 ? filtered[idx % filtered.length] : null;

  const next = () => { setFlipped(false); setTimeout(() => setIdx(i => (i + 1) % Math.max(filtered.length, 1)), 150); };
  const prev = () => { setFlipped(false); setTimeout(() => setIdx(i => (i - 1 + filtered.length) % Math.max(filtered.length, 1)), 150); };

  const toggleWrong = (word) => {
    setProgress(p => {
      const wrongWords = { ...p.wrongWords };
      if (wrongWords[word]) delete wrongWords[word];
      else wrongWords[word] = true;
      return { ...p, wrongWords };
    });
  };

  const wrongCount = Object.keys(progress.wrongWords).length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {CATS.map(c => (
          <button key={c} onClick={() => { setFilter(c); setIdx(0); setFlipped(false); }}
            style={{
              padding: "6px 14px", borderRadius: 20, border: "none", cursor: "pointer",
              background: filter === c ? "#E8474C" : "#2a2a2a",
              color: filter === c ? "#fff" : "#aaa", fontWeight: filter === c ? 700 : 400,
              fontSize: 13
            }}>
            {c}
          </button>
        ))}
        <button onClick={() => { setCards(shuffle(VOCAB_CLEAN)); setIdx(0); setFlipped(false); }}
          style={{ padding: "6px 14px", borderRadius: 20, border: "none", cursor: "pointer", background: "#1a1a2e", color: "#7c83fd", fontSize: 13 }}>
          🔀 셔플
        </button>
      </div>

      <button onClick={() => { setOnlyWrong(o => !o); setIdx(0); setFlipped(false); }} style={{
        padding: "9px 14px", borderRadius: 10, border: `1px solid ${onlyWrong ? "#E8474C" : "#2a2a2a"}`,
        cursor: "pointer", background: onlyWrong ? "#2d0a0a" : "#141414",
        color: onlyWrong ? "#E8474C" : "#888", fontSize: 13, fontWeight: 600,
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <span>⭐ 오답노트만 보기</span>
        <span style={{ fontSize: 12 }}>{wrongCount}개 체크됨</span>
      </button>

      {!card ? (
        <div style={{ textAlign: "center", color: "#666", padding: "40px 0", fontSize: 14 }}>
          오답노트가 비어있어요! 단어를 보다가 ⭐를 눌러 헷갈리는 단어를 체크해보세요.
        </div>
      ) : (
        <>
          <div style={{ fontSize: 12, color: "#666" }}>
            {idx % filtered.length + 1} / {filtered.length}
            <span style={{ marginLeft: 8, color: "#555" }}>({filter})</span>
          </div>

          <div style={{ position: "relative" }}>
            <button onClick={() => toggleWrong(card.word)} style={{
              position: "absolute", top: 10, right: 10, zIndex: 2,
              background: "transparent", border: "none", cursor: "pointer", fontSize: 22,
              filter: progress.wrongWords[card.word] ? "none" : "grayscale(1) opacity(0.4)"
            }}>⭐</button>
            <div onClick={() => setFlipped(f => !f)} style={{
              background: flipped ? "#1a1a2e" : "#141414",
              border: `2px solid ${flipped ? "#7c83fd" : "#2a2a2a"}`,
              borderRadius: 16, padding: "40px 24px", textAlign: "center",
              cursor: "pointer", transition: "all 0.3s", minHeight: 180,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12
            }}>
              {!flipped ? (
                <>
                  <div style={{ fontSize: 38, fontWeight: 700, color: "#fff", letterSpacing: 1 }}>{card.word}</div>
                  <div style={{ fontSize: 12, color: "#555", marginTop: 8 }}>탭하면 읽기/뜻 확인</div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: 20, color: "#7c83fd", fontWeight: 600 }}>{card.read}</div>
                  <div style={{ fontSize: 26, color: "#fff", fontWeight: 700 }}>{card.mean}</div>
                  <div style={{ fontSize: 11, color: "#555", marginTop: 4 }}>{card.cat}</div>
                </>
              )}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={prev} style={{
              flex: 1, padding: "12px 0", background: "#1a1a1a", border: "1px solid #2a2a2a",
              color: "#aaa", borderRadius: 10, cursor: "pointer", fontSize: 16
            }}>◀ 이전</button>
            <button onClick={next} style={{
              flex: 1, padding: "12px 0", background: "#E8474C", border: "none",
              color: "#fff", borderRadius: 10, cursor: "pointer", fontSize: 16, fontWeight: 700
            }}>다음 ▶</button>
          </div>
        </>
      )}
    </div>
  );
}

// ───────────────────────────────────────────────
// QUIZ MODE (히스토리 기록)
// ───────────────────────────────────────────────
function QuizMode({ progress, setProgress }) {
  const [typeFilter, setTypeFilter] = useState("전체");
  const [questions, setQuestions] = useState(() => shuffle(ALL_QUESTIONS));
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExplain, setShowExplain] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [done, setDone] = useState(false);

  const filtered = typeFilter === "전체" ? questions : questions.filter(q => q.type === typeFilter);
  const q = filtered[qIdx];

  const handleSelect = (i) => {
    if (selected !== null) return;
    setSelected(i);
    setShowExplain(true);
    setScore(s => ({ correct: s.correct + (i === q.answer ? 1 : 0), total: s.total + 1 }));
  };

  const finishQuiz = (finalScore) => {
    setProgress(p => ({
      ...p,
      quizHistory: [
        ...p.quizHistory,
        { date: new Date().toISOString(), type: typeFilter, correct: finalScore.correct, total: finalScore.total }
      ].slice(-30) // keep last 30 records
    }));
  };

  const next = () => {
    if (qIdx + 1 >= filtered.length) {
      setDone(true);
      finishQuiz(score);
      return;
    }
    setSelected(null);
    setShowExplain(false);
    setQIdx(i => i + 1);
  };

  const reset = () => {
    setQuestions(shuffle(ALL_QUESTIONS));
    setQIdx(0); setSelected(null); setShowExplain(false);
    setScore({ correct: 0, total: 0 }); setDone(false);
  };

  const changeType = (t) => {
    setTypeFilter(t); setQIdx(0); setSelected(null); setShowExplain(false);
    setScore({ correct: 0, total: 0 }); setDone(false);
  };

  if (!q) return null;

  if (done) {
    const pct = Math.round((score.correct / score.total) * 100);
    return (
      <div style={{ textAlign: "center", padding: "32px 0" }}>
        <div style={{ fontSize: 48 }}>{pct >= 80 ? "🎉" : pct >= 60 ? "😊" : "😅"}</div>
        <div style={{ fontSize: 28, fontWeight: 800, color: "#fff", margin: "12px 0 4px" }}>
          {score.correct} / {score.total}
        </div>
        <div style={{ fontSize: 14, color: pct >= 80 ? "#4ade80" : pct >= 60 ? "#facc15" : "#E8474C" }}>
          정답률 {pct}% — {pct >= 80 ? "합격권!" : pct >= 60 ? "조금만 더!" : "복습 필요"}
        </div>
        <div style={{ fontSize: 11, color: "#555", marginTop: 8 }}>기록이 저장되었어요 (진도 탭에서 확인)</div>
        <button onClick={reset} style={{
          marginTop: 24, padding: "14px 32px", background: "#E8474C",
          color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer"
        }}>다시 풀기 🔄</button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {TYPES.map(t => (
          <button key={t} onClick={() => changeType(t)}
            style={{
              padding: "5px 11px", borderRadius: 16, border: "none", cursor: "pointer",
              background: typeFilter === t ? "#7c83fd" : "#1e1e1e",
              color: typeFilter === t ? "#fff" : "#888",
              fontSize: 11, fontWeight: typeFilter === t ? 700 : 400
            }}>
            {t}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#555" }}>
        <span>{qIdx + 1} / {filtered.length}</span>
        <span style={{ color: "#4ade80" }}>✓ {score.correct} / {score.total}</span>
      </div>

      <div style={{ background: "#1a1a1a", borderRadius: 4, height: 4 }}>
        <div style={{ width: `${((qIdx) / filtered.length) * 100}%`, background: "#7c83fd", height: 4, borderRadius: 4, transition: "width 0.3s" }} />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ background: "#1a1a2e", color: "#7c83fd", fontSize: 11, padding: "3px 10px", borderRadius: 20, fontWeight: 700 }}>
          {q.type}
        </span>
        <span style={{ color: "#555", fontSize: 11 }}>{q.typeLabel}</span>
      </div>

      <div style={{ fontSize: 12, color: "#666", fontStyle: "italic" }}>{q.hint}</div>

      <div style={{
        background: "#141414", border: "1px solid #2a2a2a", borderRadius: 12,
        padding: "20px 16px", fontSize: 17, color: "#fff", lineHeight: 1.7,
        whiteSpace: "pre-line", letterSpacing: 0.5
      }}>
        {q.q.split("＿").map((part, i) =>
          i % 2 === 1
            ? <span key={i} style={{ borderBottom: "2px solid #E8474C", color: "#E8474C", fontWeight: 700, padding: "0 2px" }}>{part}</span>
            : <span key={i}>{part}</span>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {q.choices.map((c, i) => {
          let bg = "#1a1a1a", border = "1px solid #2a2a2a", color = "#ccc";
          if (selected !== null) {
            if (i === q.answer) { bg = "#052e16"; border = "1px solid #4ade80"; color = "#4ade80"; }
            else if (i === selected && selected !== q.answer) { bg = "#2d0a0a"; border = "1px solid #E8474C"; color = "#E8474C"; }
          }
          return (
            <button key={i} onClick={() => handleSelect(i)} style={{
              padding: "13px 16px", background: bg, border, borderRadius: 10,
              color, cursor: selected !== null ? "default" : "pointer",
              textAlign: "left", fontSize: 15, display: "flex", alignItems: "center", gap: 10,
              transition: "all 0.2s"
            }}>
              <span style={{ fontWeight: 700, minWidth: 20 }}>{"①②③④"[i]}</span>
              {c}
              {selected !== null && i === q.answer && <span style={{ marginLeft: "auto" }}>✓</span>}
              {selected !== null && i === selected && selected !== q.answer && <span style={{ marginLeft: "auto" }}>✗</span>}
            </button>
          );
        })}
      </div>

      {showExplain && (
        <div style={{
          background: "#0f1a0f", border: "1px solid #4ade80", borderRadius: 10,
          padding: "12px 14px", fontSize: 13, color: "#86efac", lineHeight: 1.6
        }}>
          💡 {q.explain}
        </div>
      )}

      {selected !== null && (
        <button onClick={next} style={{
          padding: "14px 0", background: "#E8474C", border: "none",
          color: "#fff", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer"
        }}>
          {qIdx + 1 >= filtered.length ? "결과 보기 🏁" : "다음 문제 ▶"}
        </button>
      )}
    </div>
  );
}

// ───────────────────────────────────────────────
// 진도 기록 탭 (히스토리 + 요약)
// ───────────────────────────────────────────────
function StatsMode({ progress }) {
  const history = [...progress.quizHistory].reverse();
  const wrongCount = Object.keys(progress.wrongWords).length;
  const doneCount = Object.values(progress.doneTasks).filter(Boolean).length;
  const totalTasks = SCHEDULE.reduce((s, d) => s + d.tasks.length, 0);

  const avgRecent = history.slice(0, 5);
  const avgPct = avgRecent.length
    ? Math.round(avgRecent.reduce((s, h) => s + (h.correct / h.total) * 100, 0) / avgRecent.length)
    : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div style={{ background: "#141414", border: "1px solid #2a2a2a", borderRadius: 12, padding: "14px" }}>
          <div style={{ fontSize: 11, color: "#666" }}>일정 완료</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#7c83fd" }}>{doneCount}/{totalTasks}</div>
        </div>
        <div style={{ background: "#141414", border: "1px solid #2a2a2a", borderRadius: 12, padding: "14px" }}>
          <div style={{ fontSize: 11, color: "#666" }}>오답노트</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#E8474C" }}>{wrongCount}개</div>
        </div>
        <div style={{ background: "#141414", border: "1px solid #2a2a2a", borderRadius: 12, padding: "14px" }}>
          <div style={{ fontSize: 11, color: "#666" }}>총 풀이 회차</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#fff" }}>{history.length}회</div>
        </div>
        <div style={{ background: "#141414", border: "1px solid #2a2a2a", borderRadius: 12, padding: "14px" }}>
          <div style={{ fontSize: 11, color: "#666" }}>최근 5회 평균</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: avgPct >= 80 ? "#4ade80" : avgPct >= 60 ? "#facc15" : "#E8474C" }}>
            {avgPct !== null ? `${avgPct}%` : "—"}
          </div>
        </div>
      </div>

      <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginTop: 4 }}>📜 풀이 기록</div>
      {history.length === 0 ? (
        <div style={{ textAlign: "center", color: "#555", padding: "30px 0", fontSize: 13 }}>
          아직 기록이 없어요. 예상문제를 풀면 여기에 기록돼요!
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {history.map((h, i) => {
            const pct = Math.round((h.correct / h.total) * 100);
            const d = new Date(h.date);
            const dateStr = `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
            return (
              <div key={i} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                background: "#141414", border: "1px solid #232323", borderRadius: 8, padding: "9px 12px"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 11, color: "#555" }}>{dateStr}</span>
                  <span style={{ fontSize: 11, color: "#7c83fd", background: "#1a1a2e", padding: "2px 7px", borderRadius: 10 }}>{h.type}</span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: pct >= 80 ? "#4ade80" : pct >= 60 ? "#facc15" : "#E8474C" }}>
                  {h.correct}/{h.total} ({pct}%)
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ───────────────────────────────────────────────
// MAIN APP
// ───────────────────────────────────────────────
export default function App() {
  const [mode, setMode] = useState("schedule");
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const examDate = new Date(2026, 6, 5); // 7/5/2026
  const today = new Date(2026, 5, 27); // 시연 기준 6/27, 실제로는 new Date()를 쓰되 여기선 고정
  const dDay = Math.max(0, Math.ceil((examDate - new Date()) / (1000 * 60 * 60 * 24)));

  return (
    <div style={{
      minHeight: "100vh", background: "#0d0d0d", color: "#fff",
      fontFamily: "'Noto Sans KR', 'Hiragino Sans', sans-serif",
      padding: "0 0 40px"
    }}>
      <div style={{ background: "#111", borderBottom: "1px solid #1e1e1e", padding: "16px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 11, color: "#E8474C", fontWeight: 700, letterSpacing: 2, marginBottom: 2 }}>JLPT N5</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>8일 압축 대비</div>
            <div style={{ fontSize: 11, color: "#555", marginTop: 2 }}>단어 {VOCAB_CLEAN.length}개 · 문제 {ALL_QUESTIONS.length}개</div>
          </div>
          <div style={{
            background: "#2d0a0a", border: "1px solid #5a1a1a", borderRadius: 10,
            padding: "8px 14px", textAlign: "center"
          }}>
            <div style={{ fontSize: 10, color: "#E8474C", fontWeight: 700 }}>시험일 7/5</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#fff" }}>D-{dDay > 0 ? dDay : "DAY"}</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", borderBottom: "1px solid #1e1e1e", overflowX: "auto" }}>
        {[["schedule", "📅 일정"], ["quiz", "📝 문제"], ["vocab", "📚 단어"], ["stats", "📊 진도"]].map(([m, label]) => (
          <button key={m} onClick={() => setMode(m)} style={{
            flex: 1, padding: "14px 0", border: "none", cursor: "pointer", minWidth: 70,
            background: mode === m ? "#0d0d0d" : "#111",
            color: mode === m ? "#fff" : "#555",
            fontWeight: mode === m ? 700 : 400,
            fontSize: 13,
            borderBottom: mode === m ? "2px solid #E8474C" : "2px solid transparent"
          }}>
            {label}
          </button>
        ))}
      </div>

      <div style={{ padding: "20px 16px" }}>
        {mode === "schedule" && <ScheduleMode progress={progress} setProgress={setProgress} />}
        {mode === "quiz" && <QuizMode progress={progress} setProgress={setProgress} />}
        {mode === "vocab" && <VocabMode progress={progress} setProgress={setProgress} />}
        {mode === "stats" && <StatsMode progress={progress} />}
      </div>
    </div>
  );
}
