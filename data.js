// 100% 자체 작성 저작권-안전 집밥 메뉴 데이터베이스 v3 — 기본 1개월 무료 팩
// (밥 8 · 국/찌개 16 · 메인 30 · 반찬 26 = 기본 80가지 + packs_ko.js 해금 시 3개월치 총 171가지 / 메인 86가지)
// + 식재료 카테고리 자동 분류 & 신선도/낭비 방지 가이드

window.FRESHNESS_META = {
  "early": { icon: "🔥", label: "초반(1~3일) 먼저 소진", desc: "신선도가 빨리 떨어져 1~3일차에 먼저 드세요" },
  "freeze": { icon: "❄️", label: "소분 냉동 보관 추천", desc: "고기·생선류는 1끼씩 소분 냉동하면 낭비 0%" },
  "keep": { icon: "📦", label: "일주일 내내 거뜬", desc: "냉장·실온에서 일주일 이상 신선하게 유지됩니다" }
};

// 재료명 키워드 기반 카테고리 & 신선도 자동 분류 (사용자가 추가한 새 재료에도 자동 적용)
window.classifyIngredient = function(name, cat) {
  const n = String(name || "");
  let resolvedCat = cat || "";
  if (!resolvedCat) {
    if (/소고기|돼지고기|닭고기|닭다리|닭가슴|닭안심|닭봉|차돌박이|삼겹살|목살|갈비|등심|다진|고등어|삼치|연어|오징어|새우|갈치|꽁치|대구|동태|명태|조기|바지락|홍합|쭈꾸미|낙지|문어|꽃게|베이컨|소시지|햄|스팸|오리고기/.test(n)) {
      resolvedCat = "고기·생선";
    } else if (/두부|순두부|계란|메추리알|어묵|김치|깍두기|버터|치즈|마요네즈|우유|생크림|요거트|만두|떡|유부|청국장|낫토|게맛살/.test(n)) {
      resolvedCat = "두부·계란·냉장";
    } else if (/쌀|현미|잡곡|서리태|귀리|퀴노아|간장|된장|고추장|고춧가루|참기름|들기름|올리브오일|굴소스|올리고당|카레|미소|들깨|건미역|황태|멸치|진미채|김|마늘|소금|설탕|아몬드|호두|케첩|식초|당면|파스타|스파게티|국수|우동|또띠아|참치캔|옥수수캔|토마토소스|코코넛밀크|빵가루|부침가루|밀가루|전분|후추|깨|꿀|짜장/.test(n)) {
      resolvedCat = "쌀·양념·건어물";
    } else {
      resolvedCat = "채소·과일";
    }
  }

  let freshness = "keep";
  if (/고등어|삼치|갈치|대구|조기|오징어|바지락|홍합|쭈꾸미|낙지|콩나물|숙주|시금치|양상추|상추|깻잎|부추|미나리|느타리|팽이|순두부|두부|아스파라거스|오이|아보카도|방울토마토|가지/.test(n)) {
    freshness = "early";
  } else if (/소고기|돼지고기|닭고기|닭다리|닭가슴|닭안심|차돌박이|삼겹살|목살|갈비|다진|연어|새우|동태|명태|만두|떡|대파|오리고기/.test(n)) {
    freshness = "freeze";
  }
  return { cat: resolvedCat, freshness };
};

window.MEAL_DATA = {
  rice: [
    {
      id: "r_multigrain", name: "잡곡밥", tag: "한식",
      ingredients: [
        { name: "쌀", qty: 1.5, unit: "컵", cat: "쌀·양념·건어물" },
        { name: "혼합잡곡", qty: 0.5, unit: "컵", cat: "쌀·양념·건어물" }
      ],
      steps: "쌀과 잡곡을 깨끗이 씻어 30분 불린 뒤, 물을 평소보다 살짝 넉넉히 잡아 취사합니다."
    },
    {
      id: "r_brown", name: "현미밥", tag: "건강",
      ingredients: [
        { name: "쌀", qty: 1, unit: "컵", cat: "쌀·양념·건어물" },
        { name: "현미", qty: 1, unit: "컵", cat: "쌀·양념·건어물" }
      ],
      steps: "현미는 1시간 이상 충분히 불린 뒤 백미와 섞어 부드럽게 지어 냅니다."
    },
    {
      id: "r_white", name: "흰쌀밥", tag: "기본",
      ingredients: [
        { name: "쌀", qty: 2, unit: "컵", cat: "쌀·양념·건어물" }
      ],
      steps: "쌀을 3번 가볍게 씻어 20분 불린 뒤 1:1.1 비율로 물을 맞춰 고슬고슬하게 짓습니다."
    },
    {
      id: "r_beansprout", name: "콩나물밥", tag: "별미",
      ingredients: [
        { name: "쌀", qty: 2, unit: "컵", cat: "쌀·양념·건어물" },
        { name: "콩나물", qty: 150, unit: "g", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
        { name: "간장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "씻은 쌀 위에 콩나물을 얹어 평소보다 물을 조금 적게 잡고 밥을 지은 뒤 달래·파 간장 양념을 곁들입니다."
    },
    {
      id: "r_mushroom", name: "표고버섯 영양밥", tag: "별미",
      ingredients: [
        { name: "쌀", qty: 2, unit: "컵", cat: "쌀·양념·건어물" },
        { name: "표고버섯", qty: 4, unit: "개", cat: "채소·과일" },
        { name: "당근", qty: 0.25, unit: "개", cat: "채소·과일" }
      ],
      steps: "표고버섯과 당근을 얇게 썰어 쌀 위에 올리고 다시마 물로 밥을 지어 향긋하게 완성합니다."
    },
    {
      id: "r_blackbean", name: "서리태 콩밥", tag: "건강",
      ingredients: [
        { name: "쌀", qty: 1.5, unit: "컵", cat: "쌀·양념·건어물" },
        { name: "서리태(검은콩)", qty: 0.3, unit: "컵", cat: "쌀·양념·건어물" }
      ],
      steps: "서리태는 3시간 불려 쌀과 함께 넣고 소금 한 꼬집을 더해 고소하게 밥을 짓습니다."
    },
    {
      id: "r_oat_quinoa", name: "귀리 퀴노아밥", tag: "건강",
      ingredients: [
        { name: "쌀", qty: 1.5, unit: "컵", cat: "쌀·양념·건어물" },
        { name: "귀리·퀴노아", qty: 0.5, unit: "컵", cat: "쌀·양념·건어물" }
      ],
      steps: "쌀과 귀리·퀴노아를 함께 씻어 20분 불린 뒤 고슬고슬하게 밥을 지어 톡톡 터지는 식감을 즐깁니다."
    },
    {
      id: "r_sweetpotato", name: "고구마 영양밥", tag: "별미",
      ingredients: [
        { name: "쌀", qty: 2, unit: "컵", cat: "쌀·양념·건어물" },
        { name: "고구마", qty: 1, unit: "개", cat: "채소·과일" }
      ],
      steps: "깍둑 썬 고구마를 씻은 쌀 위에 얹어 평소 물량대로 밥을 지어 달큰하게 즐깁니다."
    }
  ],

  soup: [
    {
      id: "s_doenjang", name: "두부 된장찌개", tag: "찌개",
      ingredients: [
        { name: "두부", qty: 0.5, unit: "모", cat: "두부·계란·냉장" },
        { name: "애호박", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "감자", qty: 1, unit: "개", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
        { name: "된장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "멸치다시마 육수에 된장을 풀고 감자·양파·애호박을 넣어 끓이다가 두부와 대파를 넣고 3분 더 끓입니다."
    },
    {
      id: "s_kimchi", name: "돼지고기 김치찌개", tag: "찌개",
      ingredients: [
        { name: "배추김치", qty: 250, unit: "g", cat: "두부·계란·냉장" },
        { name: "돼지고기(찌개용)", qty: 150, unit: "g", cat: "고기·생선" },
        { name: "두부", qty: 0.5, unit: "모", cat: "두부·계란·냉장" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" }
      ],
      steps: "돼지고기와 신김치를 볶다가 물을 붓고 15분 푹 끓인 뒤 두부와 대파를 올려 마무리합니다."
    },
    {
      id: "s_miyeok", name: "소고기 미역국", tag: "국",
      ingredients: [
        { name: "소고기(국거리)", qty: 120, unit: "g", cat: "고기·생선" },
        { name: "건미역", qty: 15, unit: "g", cat: "쌀·양념·건어물" },
        { name: "다진마늘", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "국간장", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "참기름", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "불린 미역과 소고기를 참기름에 볶은 뒤 물을 붓고 20분 끓여 국간장과 마늘로 간합니다."
    },
    {
      id: "s_beansprout", name: "시원한 콩나물국", tag: "국",
      ingredients: [
        { name: "콩나물", qty: 200, unit: "g", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
        { name: "다진마늘", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "국간장", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "육수에 씻은 콩나물을 넣고 뚜껑을 열어 6~7분 끓인 뒤 다진마늘·대파·국간장·소금으로 깔끔하게 간합니다."
    },
    {
      id: "s_sundubu", name: "순두부찌개", tag: "찌개",
      ingredients: [
        { name: "순두부", qty: 1, unit: "봉", cat: "두부·계란·냉장" },
        { name: "계란", qty: 1, unit: "개", cat: "두부·계란·냉장" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
        { name: "고춧가루", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "파·고춧가루 기름에 육수를 붓고 끓으면 순두부를 크게 숟가락으로 떠 넣고 마지막에 계란을 올립니다."
    },
    {
      id: "s_beefradish", name: "소고기 무국", tag: "국",
      ingredients: [
        { name: "소고기(국거리)", qty: 150, unit: "g", cat: "고기·생선" },
        { name: "무", qty: 200, unit: "g", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
        { name: "국간장", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "나박 썬 무와 소고기를 참기름에 볶다가 물을 붓고 무가 투명해질 때까지 푹 끓입니다."
    },
    {
      id: "s_pollack", name: "황태 북엇국", tag: "국",
      ingredients: [
        { name: "황태채", qty: 40, unit: "g", cat: "쌀·양념·건어물" },
        { name: "무", qty: 100, unit: "g", cat: "채소·과일" },
        { name: "계란", qty: 1, unit: "개", cat: "두부·계란·냉장" },
        { name: "두부", qty: 0.3, unit: "모", cat: "두부·계란·냉장" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" }
      ],
      steps: "물에 살짝 적신 황태채와 무를 볶은 뒤 물을 부어 뽀얗게 끓이고 두부와 푼 계란을 둘러 마무리합니다."
    },
    {
      id: "s_potato", name: "담백한 감자국", tag: "국",
      ingredients: [
        { name: "감자", qty: 2, unit: "개", cat: "채소·과일" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "계란", qty: 1, unit: "개", cat: "두부·계란·냉장" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" }
      ],
      steps: "멸치 육수에 채 썬 감자와 양파를 넣어 부드럽게 익힌 뒤 계란을 풀어 부드럽게 끓여 냅니다."
    },
    {
      id: "s_fishcake", name: "따뜻한 어묵국", tag: "국",
      ingredients: [
        { name: "어묵", qty: 150, unit: "g", cat: "두부·계란·냉장" },
        { name: "무", qty: 120, unit: "g", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
        { name: "국간장", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "무와 다시마로 육수를 낸 뒤 먹기 좋게 썬 어묵을 넣고 5분 끓여 파를 듬뿍 올립니다."
    },
    {
      id: "s_egg", name: "부드러운 계란국", tag: "국",
      ingredients: [
        { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" },
        { name: "양파", qty: 0.3, unit: "개", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" }
      ],
      steps: "멸치 육수가 팔팔 끓을 때 푼 계란을 빙 둘러 붓고 10초 뒤 살살 저어 부드럽게 완성합니다."
    },
    {
      id: "s_perilla", name: "들깨 버섯국", tag: "건강국",
      ingredients: [
        { name: "느타리버섯", qty: 150, unit: "g", cat: "채소·과일" },
        { name: "무", qty: 100, unit: "g", cat: "채소·과일" },
        { name: "들깨가루", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" }
      ],
      steps: "무와 버섯을 육수에 끓이다가 들깨가루를 풀어 걸쭉하고 고소하게 끓여 냅니다."
    },
    {
      id: "s_miso", name: "부드러운 미소된장국", tag: "세계·일식",
      ingredients: [
        { name: "두부", qty: 0.5, unit: "모", cat: "두부·계란·냉장" },
        { name: "건미역", qty: 8, unit: "g", cat: "쌀·양념·건어물" },
        { name: "미소된장", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "대파", qty: 0.3, unit: "대", cat: "채소·과일" }
      ],
      steps: "다시마 육수에 깍둑 썬 두부와 미역을 넣고 불을 약하게 줄인 뒤 미소된장을 곱게 풀어 냅니다."
    },
    {
      id: "s_spinach_doenjang", name: "시금치 된장국", tag: "국",
      ingredients: [
        { name: "시금치", qty: 150, unit: "g", cat: "채소·과일" },
        { name: "두부", qty: 0.3, unit: "모", cat: "두부·계란·냉장" },
        { name: "된장", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "대파", qty: 0.3, unit: "대", cat: "채소·과일" }
      ],
      steps: "멸치 육수에 된장을 풀고 손질한 시금치와 두부를 넣어 3~4분 구수하게 끓여 냅니다."
    },
    {
      id: "s_cheonggukjang", name: "구수한 청국장찌개", tag: "찌개",
      ingredients: [
        { name: "청국장", qty: 120, unit: "g", cat: "두부·계란·냉장" },
        { name: "두부", qty: 0.5, unit: "모", cat: "두부·계란·냉장" },
        { name: "배추김치", qty: 80, unit: "g", cat: "두부·계란·냉장" },
        { name: "애호박", qty: 0.3, unit: "개", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" }
      ],
      steps: "송송 썬 김치와 애호박을 육수에 끓이다가 청국장과 두부를 넣고 한소끔만 구수하게 끓입니다."
    },
    {
      id: "s_cabbage_doenjang", name: "배추 된장국", tag: "국",
      ingredients: [
        { name: "알배추", qty: 200, unit: "g", cat: "채소·과일" },
        { name: "된장", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "다진마늘", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" }
      ],
      steps: "먹기 좋게 썬 알배추를 된장 푼 멸치육수에 부드럽게 끓여 달큰하고 시원하게 완성합니다."
    },
    {
      id: "s_clam_seaweed", name: "바지락 미역국", tag: "국",
      ingredients: [
        { name: "바지락(해감)", qty: 200, unit: "g", cat: "고기·생선" },
        { name: "건미역", qty: 15, unit: "g", cat: "쌀·양념·건어물" },
        { name: "다진마늘", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "국간장", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "불린 미역을 볶다가 물을 붓고 10분 끓인 뒤 바지락을 넣어 입이 벌어질 때까지 시원하게 끓입니다."
    }
  ],

  // 기본 1개월 무료 팩: 메인 30가지 (저녁 중심 주 7끼 기준 4주+ 중복 없음)
  main: [
    {
      id: "m_jeyuk", name: "매콤 제육볶음", tag: "한식·고기",
      ingredients: [
        { name: "돼지고기(앞다리/삼겹)", qty: 300, unit: "g", cat: "고기·생선" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
        { name: "고추장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "고춧가루", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "간장", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "돼지고기에 고추장·간장·다진마늘 양념을 버무려 20분 재운 뒤 양파·대파와 센 불에 볶아 냅니다."
    },
    {
      id: "m_bulgogi", name: "달콤 소불고기", tag: "한식·고기",
      ingredients: [
        { name: "소고기(불고기용)", qty: 300, unit: "g", cat: "고기·생선" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "당근", qty: 0.3, unit: "개", cat: "채소·과일" },
        { name: "느타리버섯", qty: 100, unit: "g", cat: "채소·과일" },
        { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "참기름", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "간장·설탕·배즙(또는 양파즙)·마늘·참기름에 고기를 재웠다가 채소·버섯과 함께 촉촉하게 볶습니다."
    },
    {
      id: "m_mackerel", name: "노릇한 고등어구이", tag: "한식·생선",
      ingredients: [
        { name: "고등어(손질)", qty: 2, unit: "토막", cat: "고기·생선" },
        { name: "레몬", qty: 0.5, unit: "개", cat: "채소·과일" }
      ],
      steps: "고등어 물기를 닦고 껍질 쪽에 칼집을 내어 팬이나 에어프라이어(180도 15분)에 노릇하게 구워 냅니다."
    },
    {
      id: "m_dakbokkeum", name: "얼큰 닭볶음탕", tag: "한식·고기", isSoupy: true,
      ingredients: [
        { name: "닭고기(볶음탕용)", qty: 500, unit: "g", cat: "고기·생선" },
        { name: "감자", qty: 2, unit: "개", cat: "채소·과일" },
        { name: "당근", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "양파", qty: 1, unit: "개", cat: "채소·과일" },
        { name: "고추장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "데친 닭고기에 감자·당근과 양념장, 물을 넣고 국물이 자작해질 때까지 25분 졸여 냅니다."
    },
    {
      id: "m_salmon_kor", name: "간장 버터 연어구이", tag: "생선",
      ingredients: [
        { name: "연어 필렛", qty: 2, unit: "토막", cat: "고기·생선" },
        { name: "아스파라거스", qty: 100, unit: "g", cat: "채소·과일" },
        { name: "버터", qty: 1, unit: "큰술", cat: "두부·계란·냉장" },
        { name: "간장", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "연어에 소금·후추를 뿌려 앞뒤로 노릇하게 구운 뒤 버터와 간장을 살짝 둘러 채소와 곁들입니다."
    },
    {
      id: "m_squid", name: "오징어 채소볶음", tag: "한식·해물",
      ingredients: [
        { name: "오징어", qty: 1, unit: "마리", cat: "고기·생선" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "양배추", qty: 120, unit: "g", cat: "채소·과일" },
        { name: "당근", qty: 0.3, unit: "개", cat: "채소·과일" },
        { name: "고추장", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "손질한 오징어를 살짝 데친 뒤 양파·양배추·매콤 양념과 센 불에서 빠르게 볶아 쫄깃하게 완성합니다."
    },
    {
      id: "m_braised_fish", name: "무 삼치조림", tag: "한식·생선",
      ingredients: [
        { name: "삼치(또는 고등어)", qty: 2, unit: "토막", cat: "고기·생선" },
        { name: "무", qty: 200, unit: "g", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
        { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "고춧가루", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "냄비 바닥에 납작 썬 무를 깔고 생선과 양념장, 물을 부어 18분 은근하게 조려 냅니다."
    },
    {
      id: "m_jangjorim", name: "소고기 메추리알 장조림", tag: "한식·고기",
      ingredients: [
        { name: "소고기(홍두깨/양지)", qty: 250, unit: "g", cat: "고기·생선" },
        { name: "메추리알(깐 것)", qty: 150, unit: "g", cat: "두부·계란·냉장" },
        { name: "꽈리고추", qty: 6, unit: "개", cat: "채소·과일" },
        { name: "간장", qty: 4, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "소고기를 푹 삶아 결대로 찢고 간장 육수에 메추리알과 함께 조린 뒤 마지막에 고추를 넣습니다."
    },
    {
      id: "m_dakgalbi", name: "춘천식 닭갈비", tag: "한식·고기",
      ingredients: [
        { name: "닭다리살(순살)", qty: 300, unit: "g", cat: "고기·생선" },
        { name: "양배추", qty: 150, unit: "g", cat: "채소·과일" },
        { name: "고구마", qty: 1, unit: "개", cat: "채소·과일" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "고추장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "닭다리살을 고추장·카레가루 살짝 넣은 양념에 재워 양배추·고구마와 함께 노릇하게 볶습니다."
    },
    {
      id: "m_suyuk", name: "부드러운 돼지 수육", tag: "한식·고기",
      ingredients: [
        { name: "돼지고기(수육용)", qty: 400, unit: "g", cat: "고기·생선" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "대파", qty: 1, unit: "대", cat: "채소·과일" },
        { name: "된장", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "물에 된장·대파·양파·마늘을 넣고 돼지고기를 중약불에서 45분 삶아 얇게 썰어 냅니다."
    },
    {
      id: "m_tofu_meat", name: "두부 돼지고기 두루치기", tag: "한식·고기",
      ingredients: [
        { name: "두부", qty: 1, unit: "모", cat: "두부·계란·냉장" },
        { name: "돼지고기(앞다리/삼겹)", qty: 200, unit: "g", cat: "고기·생선" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "고추장", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "노릇하게 부친 두부와 매콤하게 볶은 돼지고기 양파를 한 접시에 담아 함께 즐깁니다."
    },
    {
      id: "m_chicken_breast_salad", name: "구운 닭가슴살 샐러드", tag: "건강·양식",
      ingredients: [
        { name: "닭가슴살", qty: 250, unit: "g", cat: "고기·생선" },
        { name: "양상추(어린잎)", qty: 120, unit: "g", cat: "채소·과일" },
        { name: "방울토마토", qty: 10, unit: "개", cat: "채소·과일" },
        { name: "올리브오일", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "올리브오일과 허브소금으로 구운 촉촉한 닭가슴살을 신선한 채소·방울토마토 위에 올립니다."
    },
    {
      id: "m_herb_salmon", name: "허브 레몬 연어 스테이크", tag: "양식·생선",
      ingredients: [
        { name: "연어 필렛", qty: 2, unit: "토막", cat: "고기·생선" },
        { name: "레몬", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "브로콜리", qty: 0.5, unit: "송이", cat: "채소·과일" },
        { name: "버터", qty: 1.5, unit: "큰술", cat: "두부·계란·냉장" },
        { name: "올리브오일", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "팬에 올리브오일과 버터를 녹여 연어를 겉바속촉으로 굽고 레몬즙과 구운 브로콜리를 곁들입니다."
    },
    {
      id: "m_teriyaki", name: "일식 치킨 데리야끼", tag: "세계·일식",
      ingredients: [
        { name: "닭다리살(순살)", qty: 300, unit: "g", cat: "고기·생선" },
        { name: "브로콜리", qty: 0.5, unit: "송이", cat: "채소·과일" },
        { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "올리고당(또는 꿀)", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "닭다리살을 껍질부터 바삭하게 구운 뒤 간장·꿀 소스를 부어 윤기 나게 졸여 냅니다."
    },
    {
      id: "m_hamburg", name: "수제 함박스테이크", tag: "양식·고기",
      ingredients: [
        { name: "다진 소고기·돼지고기", qty: 300, unit: "g", cat: "고기·생선" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" },
        { name: "케첩·우스터소스", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "볶은 양파와 다진 고기·계란을 치대어 도톰하게 구운 뒤 달콤한 소스와 반숙 계란후라이를 올립니다."
    },
    {
      id: "m_curry", name: "일본식 야채 카레", tag: "세계·일식",
      ingredients: [
        { name: "소고기(카레용)", qty: 200, unit: "g", cat: "고기·생선" },
        { name: "감자", qty: 2, unit: "개", cat: "채소·과일" },
        { name: "양파", qty: 1, unit: "개", cat: "채소·과일" },
        { name: "당근", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "고형 카레", qty: 4, unit: "조각", cat: "쌀·양념·건어물" }
      ],
      steps: "양파를 갈색빛이 돌게 볶은 뒤 고기·감자·당근을 넣고 끓이다가 고형 카레를 풀어 진하게 완성합니다."
    },
    {
      id: "m_beef_broccoli", name: "비프 브로콜리 볶음", tag: "세계·중식",
      ingredients: [
        { name: "소고기(불고기용)", qty: 250, unit: "g", cat: "고기·생선" },
        { name: "브로콜리", qty: 1, unit: "송이", cat: "채소·과일" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "굴소스", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "살짝 데친 브로콜리와 소고기를 다진마늘·굴소스·간장으로 센 불에서 빠르게 볶아 냅니다."
    },
    {
      id: "m_garlic_shrimp", name: "레몬 갈릭 새우볶음", tag: "양식·해물",
      ingredients: [
        { name: "새우(손질)", qty: 250, unit: "g", cat: "고기·생선" },
        { name: "마늘(통마늘)", qty: 6, unit: "쪽", cat: "채소·과일" },
        { name: "레몬", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "버터", qty: 1.5, unit: "큰술", cat: "두부·계란·냉장" },
        { name: "올리브오일", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "올리브오일에 편 마늘 향을 낸 뒤 새우와 버터를 넣어 노릇하게 볶고 레몬즙으로 상큼하게 마무리합니다."
    },
    // === v3 기본 1개월 완성용 추가 메인 12가지 (총 30가지) ===
    {
      id: "m_jjimdak", name: "간장 안동찜닭", tag: "한식·고기",
      ingredients: [
        { name: "닭고기(볶음탕용)", qty: 450, unit: "g", cat: "고기·생선" },
        { name: "감자", qty: 2, unit: "개", cat: "채소·과일" },
        { name: "당근", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "불린 당면", qty: 80, unit: "g", cat: "쌀·양념·건어물" },
        { name: "간장", qty: 4, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "데친 닭고기에 간장·설탕·마늘 양념과 채소를 넣고 20분 졸인 뒤 마지막 5분에 불린 당면을 넣어 완성합니다."
    },
    {
      id: "m_ganjang_pork", name: "간장 돼지불고기", tag: "한식·고기",
      ingredients: [
        { name: "돼지고기(앞다리/대패)", qty: 300, unit: "g", cat: "고기·생선" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
        { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "올리고당(또는 꿀)", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "간장·올리고당·다진마늘·후추에 재운 돼지고기를 양파·대파와 센 불에 노릇하고 짭조름하게 볶아 냅니다."
    },
    {
      id: "m_chadol_sukju", name: "차돌박이 숙주볶음", tag: "한식·고기",
      ingredients: [
        { name: "차돌박이(소고기)", qty: 250, unit: "g", cat: "고기·생선" },
        { name: "숙주", qty: 250, unit: "g", cat: "채소·과일" },
        { name: "부추", qty: 60, unit: "g", cat: "채소·과일" },
        { name: "굴소스", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "차돌박이를 센 불에 구워 기름을 살짝 닦고 숙주·부추·굴소스·후추를 넣어 1분간 아삭하게 볶아 냅니다."
    },
    {
      id: "m_galchi_jorim", name: "칼칼한 무 갈치조림", tag: "한식·생선",
      ingredients: [
        { name: "갈치(손질)", qty: 4, unit: "토막", cat: "고기·생선" },
        { name: "무", qty: 200, unit: "g", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
        { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "고춧가루", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "납작 썬 무를 먼저 10분 익힌 뒤 갈치와 양념장을 얹어 국물을 끼얹어 가며 15분 조려 냅니다."
    },
    {
      id: "m_kimchi_jjim", name: "묵은지 돼지고기 김치찜", tag: "한식·고기", isSoupy: true,
      ingredients: [
        { name: "배추김치", qty: 350, unit: "g", cat: "두부·계란·냉장" },
        { name: "돼지고기(목살/앞다리)", qty: 300, unit: "g", cat: "고기·생선" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" }
      ],
      steps: "냄비에 돼지고기와 배추김치, 멸치육수를 넣고 뚜껑을 닫아 중약불에서 35분 푹 쪄 부드럽게 완성합니다."
    },
    {
      id: "m_japchae", name: "소고기 버섯 잡채", tag: "한식·별미",
      ingredients: [
        { name: "불린 당면", qty: 150, unit: "g", cat: "쌀·양념·건어물" },
        { name: "소고기(잡채용)", qty: 120, unit: "g", cat: "고기·생선" },
        { name: "시금치", qty: 100, unit: "g", cat: "채소·과일" },
        { name: "당근", qty: 0.3, unit: "개", cat: "채소·과일" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "삶은 당면에 간장·설탕·참기름을 버무린 뒤 볶은 고기·당근·양파와 데친 시금치를 고루 섞어 냅니다."
    },
    {
      id: "m_bibimbap", name: "나물 소고기 비빔밥", tag: "한식·일품",
      ingredients: [
        { name: "소고기(다짐육)", qty: 120, unit: "g", cat: "고기·생선" },
        { name: "애호박", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "콩나물", qty: 100, unit: "g", cat: "채소·과일" },
        { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" },
        { name: "고추장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "볶은 소고기와 애호박·콩나물을 밥 위에 예쁘게 올리고 반숙 계란후라이와 고추장·참기름을 곁들입니다."
    },
    {
      id: "m_mapo_tofu", name: "부드러운 마파두부 덮밥", tag: "세계·중식",
      ingredients: [
        { name: "두부", qty: 1, unit: "모", cat: "두부·계란·냉장" },
        { name: "다진 돼지고기", qty: 150, unit: "g", cat: "고기·생선" },
        { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
        { name: "된장·고추장", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "굴소스", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "파기름에 다진 고기와 양념을 볶고 물과 깍둑 썬 두부를 넣어 끓인 뒤 전분물로 걸쭉하게 마무리합니다."
    },
    {
      id: "m_oyakodon", name: "촉촉한 닭고기 계란덮밥", tag: "세계·일식",
      ingredients: [
        { name: "닭다리살(순살)", qty: 250, unit: "g", cat: "고기·생선" },
        { name: "계란", qty: 3, unit: "개", cat: "두부·계란·냉장" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "간장", qty: 2.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "간장·미림 육수에 양파와 닭다리살을 익힌 뒤 푼 계란을 반숙으로 부드럽게 부어 밥 위에 올립니다."
    },
    {
      id: "m_tomato_pasta", name: "미트볼 토마토 파스타", tag: "양식·면",
      ingredients: [
        { name: "스파게티면", qty: 180, unit: "g", cat: "쌀·양념·건어물" },
        { name: "다진 소고기·돼지고기", qty: 200, unit: "g", cat: "고기·생선" },
        { name: "토마토소스", qty: 250, unit: "g", cat: "쌀·양념·건어물" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" }
      ],
      steps: "동그랗게 구운 미트볼에 토마토소스를 붓고 10분 끓인 뒤 알덴테로 삶은 파스타면과 함께 버무립니다."
    },
    {
      id: "m_jjajang", name: "집밥 야채 짜장밥", tag: "세계·중식",
      ingredients: [
        { name: "돼지고기(카레용)", qty: 200, unit: "g", cat: "고기·생선" },
        { name: "감자", qty: 1.5, unit: "개", cat: "채소·과일" },
        { name: "양파", qty: 1, unit: "개", cat: "채소·과일" },
        { name: "양배추", qty: 100, unit: "g", cat: "채소·과일" },
        { name: "짜장가루", qty: 4, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "깍둑 썬 고기·감자·양파·양배추를 볶다가 물을 붓고 익힌 뒤 짜장가루를 풀어 진하게 끓여 냅니다."
    },
    {
      id: "m_duck_chives", name: "훈제오리 부추 볶음", tag: "한식·보양",
      ingredients: [
        { name: "훈제 오리고기", qty: 300, unit: "g", cat: "고기·생선" },
        { name: "부추", qty: 100, unit: "g", cat: "채소·과일" },
        { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "팽이버섯", qty: 1, unit: "봉", cat: "채소·과일" }
      ],
      steps: "훈제오리를 노릇하게 구워 기름을 살짝 덜어낸 뒤 양파·버섯·부추를 넣어 숨만 살짝 죽여 냅니다."
    }
  ],

  side: [
    {
      id: "b_spinach", name: "시금치나물", tag: "나물",
      ingredients: [
        { name: "시금치", qty: 150, unit: "g", cat: "채소·과일" },
        { name: "참기름", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "시금치를 끓는 소금물에 30초 데쳐 찬물에 헹군 뒤 국간장·다진마늘·참기름·깨로 조물조물 무칩니다."
    },
    {
      id: "b_beansprout", name: "콩나물무침", tag: "나물",
      ingredients: [
        { name: "콩나물", qty: 150, unit: "g", cat: "채소·과일" },
        { name: "참기름", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "삶은 콩나물 물기를 빼고 소금·다진마늘·파·참기름·깨를 넣어 아삭하게 무쳐 냅니다."
    },
    {
      id: "b_eggroll", name: "야채 계란말이", tag: "단백질",
      ingredients: [
        { name: "계란", qty: 3, unit: "개", cat: "두부·계란·냉장" },
        { name: "당근", qty: 0.2, unit: "개", cat: "채소·과일" },
        { name: "대파", qty: 0.3, unit: "대", cat: "채소·과일" }
      ],
      steps: "다진 당근·파를 넣은 계란물을 약불 팬에 조금씩 부어 돌돌 말아 도톰하게 썰어 냅니다."
    },
    {
      id: "b_anchovy", name: "견과류 멸치볶음", tag: "밑반찬",
      ingredients: [
        { name: "잔멸치", qty: 60, unit: "g", cat: "쌀·양념·건어물" },
        { name: "아몬드·호두", qty: 30, unit: "g", cat: "쌀·양념·건어물" },
        { name: "올리고당(또는 꿀)", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "마른 팬에 멸치를 살짝 볶아 비린내를 날린 뒤 기름·견과류·올리고당을 넣어 바삭하게 버무립니다."
    },
    {
      id: "b_potato", name: "감자채볶음", tag: "볶음",
      ingredients: [
        { name: "감자", qty: 1.5, unit: "개", cat: "채소·과일" },
        { name: "양파", qty: 0.3, unit: "개", cat: "채소·과일" },
        { name: "당근", qty: 0.2, unit: "개", cat: "채소·과일" }
      ],
      steps: "곱게 채 썬 감자를 물에 헹궈 전분을 뺀 뒤 양파·당근과 투명해지게 볶아 소금·후추로 간합니다."
    },
    {
      id: "b_zucchini", name: "애호박 새우젓볶음", tag: "볶음",
      ingredients: [
        { name: "애호박", qty: 0.5, unit: "개", cat: "채소·과일" },
        { name: "양파", qty: 0.3, unit: "개", cat: "채소·과일" }
      ],
      steps: "반달 썬 애호박과 양파를 식용유에 볶다가 새우젓(또는 소금)·다진마늘로 감칠맛 있게 볶습니다."
    },
    {
      id: "b_tofu", name: "양념 두부조림", tag: "단백질",
      ingredients: [
        { name: "두부", qty: 0.5, unit: "모", cat: "두부·계란·냉장" },
        { name: "대파", qty: 0.3, unit: "대", cat: "채소·과일" },
        { name: "간장", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "두부를 노릇하게 부친 뒤 간장·고춧가루·대파 양념장을 얹어 자작하게 조려 냅니다."
    },
    {
      id: "b_fishcake", name: "간장 어묵볶음", tag: "밑반찬",
      ingredients: [
        { name: "어묵", qty: 120, unit: "g", cat: "두부·계란·냉장" },
        { name: "양파", qty: 0.3, unit: "개", cat: "채소·과일" },
        { name: "간장", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "끓는 물에 살짝 데친 어묵을 양파와 함께 간장·올리고당으로 짭조름 달콤하게 볶습니다."
    },
    {
      id: "b_cucumber", name: "아삭 오이무침", tag: "무침",
      ingredients: [
        { name: "오이", qty: 1, unit: "개", cat: "채소·과일" },
        { name: "양파", qty: 0.25, unit: "개", cat: "채소·과일" },
        { name: "고춧가루", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "어슷 썬 오이를 소금에 10분 절여 꼭 짠 뒤 고춧가루·식초·설탕·다진마늘로 상큼하게 무칩니다."
    },
    {
      id: "b_radish", name: "새콤 무생채", tag: "무침",
      ingredients: [
        { name: "무", qty: 150, unit: "g", cat: "채소·과일" },
        { name: "고춧가루", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "채 썬 무에 고춧가루로 먼저 색을 입힌 뒤 식초·설탕·소금·다진마늘을 넣어 개운하게 무칩니다."
    },
    {
      id: "b_broccoli", name: "브로콜리 숙회", tag: "건강",
      ingredients: [
        { name: "브로콜리", qty: 0.5, unit: "송이", cat: "채소·과일" }
      ],
      steps: "한입 크기로 자른 브로콜리를 끓는 소금물에 1분 데쳐 초고추장이나 참깨드레싱과 곁들입니다."
    },
    {
      id: "b_mushroom", name: "느타리버섯 볶음", tag: "볶음",
      ingredients: [
        { name: "느타리버섯", qty: 150, unit: "g", cat: "채소·과일" },
        { name: "당근", qty: 0.2, unit: "개", cat: "채소·과일" }
      ],
      steps: "버섯을 살짝 데쳐 물기를 짠 뒤 당근·다진마늘·소금·참기름과 깔끔하게 볶아 냅니다."
    },
    {
      id: "b_lotus", name: "달콤 연근조림", tag: "밑반찬",
      ingredients: [
        { name: "연근", qty: 150, unit: "g", cat: "채소·과일" },
        { name: "간장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "올리고당(또는 꿀)", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "식촛물에 데친 연근을 간장·물·올리고당으로 윤기 나고 아삭하게 조려 냅니다."
    },
    {
      id: "b_kimchi", name: "배추김치", tag: "김치",
      ingredients: [
        { name: "배추김치", qty: 120, unit: "g", cat: "두부·계란·냉장" }
      ],
      steps: "잘 익은 배추김치를 먹기 좋게 썰어 접시에 담아 냅니다."
    },
    {
      id: "b_kkakdugi", name: "아삭 깍두기", tag: "김치",
      ingredients: [
        { name: "깍두기", qty: 120, unit: "g", cat: "두부·계란·냉장" }
      ],
      steps: "국물 요리나 고기 요리에 잘 어울리는 아삭한 깍두기를 곁들입니다."
    },
    {
      id: "b_cabbage_salad", name: "양배추 참깨 샐러드", tag: "샐러드",
      ingredients: [
        { name: "양배추", qty: 120, unit: "g", cat: "채소·과일" },
        { name: "방울토마토", qty: 6, unit: "개", cat: "채소·과일" }
      ],
      steps: "곱게 채 썬 양배추를 찬물에 5분 담가 아삭하게 만든 뒤 참깨드레싱과 방울토마토를 곁들입니다."
    },
    {
      id: "b_seaweed_salad", name: "미역 오이 초무침", tag: "무침",
      ingredients: [
        { name: "건미역", qty: 10, unit: "g", cat: "쌀·양념·건어물" },
        { name: "오이", qty: 0.5, unit: "개", cat: "채소·과일" }
      ],
      steps: "불린 미역과 얇게 썬 오이에 식초·설탕·소금·깨를 넣어 입맛 돋우는 초무침으로 완성합니다."
    },
    {
      id: "b_squid_shred", name: "고추장 진미채볶음", tag: "밑반찬",
      ingredients: [
        { name: "진미채", qty: 60, unit: "g", cat: "쌀·양념·건어물" },
        { name: "고추장", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "마요네즈", qty: 1, unit: "큰술", cat: "두부·계란·냉장" }
      ],
      steps: "진미채에 마요네즈를 먼저 살짝 버무려 부드럽게 만든 뒤 고추장·올리고당 양념에 무쳐 냅니다."
    },
    {
      id: "b_egg_steamed", name: "폭신한 계란찜", tag: "단백질",
      ingredients: [
        { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" },
        { name: "대파", qty: 0.25, unit: "대", cat: "채소·과일" }
      ],
      steps: "계란 2개와 물(또는 육수)을 1:1 비율로 섞고 새우젓·파를 넣어 뚝배기에 폭신하게 쪄 냅니다."
    },
    {
      id: "b_roasted_seaweed", name: "구운 김 · 간장", tag: "간편",
      ingredients: [
        { name: "도시락김(구운김)", qty: 2, unit: "봉", cat: "쌀·양념·건어물" }
      ],
      steps: "바삭하게 구운 김을 곁들여 어떤 집밥에도 잘 어울리게 상을 채웁니다."
    },
    {
      id: "b_eggplant", name: "촉촉한 가지나물", tag: "나물",
      ingredients: [
        { name: "가지", qty: 1.5, unit: "개", cat: "채소·과일" },
        { name: "간장", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "참기름", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "가지를 5분 쪄서 식힌 뒤 길게 찢어 간장·다진마늘·파·참기름으로 조물조물 무칩니다."
    },
    {
      id: "b_sukju_namul", name: "아삭 숙주나물", tag: "나물",
      ingredients: [
        { name: "숙주", qty: 180, unit: "g", cat: "채소·과일" },
        { name: "참기름", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "끓는 물에 숙주를 1분 데쳐 물기를 뺀 뒤 소금·다진마늘·참기름·깨로 깔끔하게 무칩니다."
    },
    {
      id: "b_kongjaban", name: "달콤 짭짤 검은콩조림", tag: "밑반찬",
      ingredients: [
        { name: "서리태(검은콩)", qty: 100, unit: "g", cat: "쌀·양념·건어물" },
        { name: "간장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "올리고당(또는 꿀)", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "불린 검은콩을 물에 15분 삶은 뒤 간장과 올리고당을 넣고 윤기 나게 졸여 냅니다."
    },
    {
      id: "b_chives_salad", name: "상큼 부추 겉절이", tag: "무침",
      ingredients: [
        { name: "부추", qty: 100, unit: "g", cat: "채소·과일" },
        { name: "양파", qty: 0.25, unit: "개", cat: "채소·과일" },
        { name: "고춧가루", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "먹기 좋게 썬 부추와 양파에 멸치액젓·고춧가루·식초·참기름을 넣고 살살 버무립니다."
    },
    {
      id: "b_potato_braise", name: "포슬포슬 알감자조림", tag: "밑반찬",
      ingredients: [
        { name: "감자", qty: 2, unit: "개", cat: "채소·과일" },
        { name: "간장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "올리고당(또는 꿀)", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "한입 크기로 썬 감자를 기름에 살짝 볶다가 물·간장·올리고당을 넣고 윤기 나게 조려 냅니다."
    },
    {
      id: "b_perilla_pickled", name: "향긋한 깻잎찜", tag: "밑반찬",
      ingredients: [
        { name: "깻잎", qty: 20, unit: "장", cat: "채소·과일" },
        { name: "간장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" },
        { name: "고춧가루", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" }
      ],
      steps: "씻은 깻잎 사이사이에 간장·다진마늘·고춧가루·파 양념을 발라 찜기에 5분 촉촉하게 쪄 냅니다."
    }
  ]
};
