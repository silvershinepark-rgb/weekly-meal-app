// Silver Guide 유튜브 연동 확장 식단 팩 (한국어 · 한식) — 총 4개 팩 (메인 +56 · 국 +14 · 반찬 +17 · 밥 +4 = +91가지)
// 기본 1개월 팩(메인 30가지) + 4개 팩 모두 해금 시 → 메인 86가지(12주+ · 3개월치 중복 없음!), 총 171가지 집밥 완성!

window.MEAL_PACKS_KO = [
  {
    id: "month2_home",
    codes: ["HOME2", "SILVER2", "MONTH2"],
    badge: "🏠 2개월차",
    title: "따뜻한 집밥 확장 팩",
    desc: "매주 돌려 먹어도 질리지 않는 한국인 최애 집밥 메인 14종 + 국·반찬·밥 10종",
    dishes: {
      rice: [
        {
          id: "p1_r_radish", name: "무나물 솥밥", tag: "별미",
          ingredients: [
            { name: "쌀", qty: 2, unit: "컵", cat: "쌀·양념·건어물" },
            { name: "무", qty: 180, unit: "g", cat: "채소·과일" },
            { name: "간장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "굵게 채 썬 무를 쌀 위에 올려 물을 평소보다 살짝 적게 잡고 밥을 지어 양념장에 비벼 먹습니다."
        }
      ],
      soup: [
        {
          id: "p1_s_chadol_doenjang", name: "차돌박이 된장찌개", tag: "찌개",
          ingredients: [
            { name: "차돌박이(소고기)", qty: 120, unit: "g", cat: "고기·생선" },
            { name: "두부", qty: 0.5, unit: "모", cat: "두부·계란·냉장" },
            { name: "애호박", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "된장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "차돌박이를 볶아 기름을 낸 뒤 육수와 된장을 풀고 애호박·두부를 넣어 진하게 끓입니다."
        },
        {
          id: "p1_s_chamchi_kimchi", name: "참치 김치찌개", tag: "찌개",
          ingredients: [
            { name: "배추김치", qty: 250, unit: "g", cat: "두부·계란·냉장" },
            { name: "참치캔", qty: 1, unit: "캔", cat: "쌀·양념·건어물" },
            { name: "두부", qty: 0.5, unit: "모", cat: "두부·계란·냉장" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" }
          ],
          steps: "신김치를 참치 기름에 볶다가 물을 붓고 10분 끓인 뒤 참치 살과 두부·대파를 올려 완성합니다."
        },
        {
          id: "p1_s_aehobak_guk", name: "새우젓 애호박국", tag: "국",
          ingredients: [
            { name: "애호박", qty: 1, unit: "개", cat: "채소·과일" },
            { name: "두부", qty: 0.3, unit: "모", cat: "두부·계란·냉장" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
            { name: "다진마늘", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "멸치육수에 반달 썬 애호박과 두부를 넣고 새우젓과 마늘로 맑고 시원하게 끓여 냅니다."
        },
        {
          id: "p1_s_bukeo_kongnamul", name: "황태 콩나물 해장국", tag: "국",
          ingredients: [
            { name: "황태채", qty: 30, unit: "g", cat: "쌀·양념·건어물" },
            { name: "콩나물", qty: 180, unit: "g", cat: "채소·과일" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
            { name: "국간장", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "황태채를 볶아 물을 붓고 뽀얗게 끓인 뒤 콩나물과 대파를 넣어 개운하게 끓입니다."
        }
      ],
      main: [
        {
          id: "p1_m_la_galbi", name: "달콤 간장 LA갈비구이", tag: "한식·고기",
          ingredients: [
            { name: "소고기(LA갈비)", qty: 400, unit: "g", cat: "고기·생선" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "간장", qty: 4, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "올리고당(또는 꿀)", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "핏물을 뺀 갈비를 간장·양파즙·마늘·꿀 양념에 재워 팬이나 에어프라이어에 노릇하게 구워 냅니다."
        },
        {
          id: "p1_m_ttukbaegi_bulgogi", name: "국물 자작 뚝배기 불고기", tag: "한식·고기", isSoupy: true,
          ingredients: [
            { name: "소고기(불고기용)", qty: 300, unit: "g", cat: "고기·생선" },
            { name: "불린 당면", qty: 60, unit: "g", cat: "쌀·양념·건어물" },
            { name: "팽이버섯", qty: 1, unit: "봉", cat: "채소·과일" },
            { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "양념한 불고기에 육수를 자작하게 붓고 당면·팽이버섯·파를 넣어 보글보글 끓여 냅니다."
        },
        {
          id: "p1_m_donkatsu", name: "바삭 수제 등심 돈까스", tag: "일품·고기",
          ingredients: [
            { name: "돼지고기(등심)", qty: 300, unit: "g", cat: "고기·생선" },
            { name: "계란", qty: 1, unit: "개", cat: "두부·계란·냉장" },
            { name: "빵가루", qty: 1, unit: "컵", cat: "쌀·양념·건어물" },
            { name: "양배추", qty: 100, unit: "g", cat: "채소·과일" }
          ],
          steps: "두드린 등심에 밀가루·계란·빵가루를 입혀 기름에 바삭하게 튀기거나 에어프라이어에 구워 냅니다."
        },
        {
          id: "p1_m_ojingeo_bulgogi", name: "오삼불고기(오징어+삼겹)", tag: "한식·해물",
          ingredients: [
            { name: "오징어", qty: 1, unit: "마리", cat: "고기·생선" },
            { name: "돼지고기(삼겹살)", qty: 200, unit: "g", cat: "고기·생선" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "고추장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "고추장·고춧가루·간장 양념에 삼겹살과 오징어, 채소를 함께 센 불에 볶아 냅니다."
        },
        {
          id: "p1_m_jokbal_jeyuk", name: "콩나물 대패삼겹 볶음", tag: "한식·고기",
          ingredients: [
            { name: "돼지고기(대패삼겹)", qty: 300, unit: "g", cat: "고기·생선" },
            { name: "콩나물", qty: 250, unit: "g", cat: "채소·과일" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
            { name: "고추장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "냄비에 콩나물과 대패삼겹살, 양념장을 얹어 뚜껑을 닫아 익힌 뒤 센 불에 빠르게 볶아 냅니다."
        },
        {
          id: "p1_m_dak_ganjang_gui", name: "마늘 간장 닭봉 구이", tag: "한식·고기",
          ingredients: [
            { name: "닭봉(또는 윙)", qty: 450, unit: "g", cat: "고기·생선" },
            { name: "마늘(통마늘)", qty: 8, unit: "쪽", cat: "채소·과일" },
            { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "올리고당(또는 꿀)", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "닭봉을 에어프라이어에 20분 구운 뒤 마늘·간장·꿀 소스를 팬에 졸여 윤기 나게 버무립니다."
        },
        {
          id: "p1_m_jogi_gui", name: "바삭 굴비·조기구이", tag: "한식·생선",
          ingredients: [
            { name: "조기(손질)", qty: 3, unit: "마리", cat: "고기·생선" },
            { name: "식용유", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "물기를 닦은 조기에 기름을 살짝 발라 팬이나 에어프라이어(190도 15분)에서 겉을 바삭하게 굽습니다."
        },
        {
          id: "p1_m_mackerel_kimchi", name: "묵은지 고등어조림", tag: "한식·생선",
          ingredients: [
            { name: "고등어(손질)", qty: 2, unit: "토막", cat: "고기·생선" },
            { name: "배추김치", qty: 250, unit: "g", cat: "두부·계란·냉장" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "고춧가루", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "냄비 바닥에 묵은지를 깔고 고등어와 양념장, 쌀뜨물을 부어 20분 구수하게 조립니다."
        },
        {
          id: "p1_m_beef_mushroom_jeon", name: "소고기 팽이버섯 말이", tag: "한식·일품",
          ingredients: [
            { name: "소고기(샤브/불고기용)", qty: 250, unit: "g", cat: "고기·생선" },
            { name: "팽이버섯", qty: 2, unit: "봉", cat: "채소·과일" },
            { name: "부추", qty: 50, unit: "g", cat: "채소·과일" },
            { name: "간장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "얇은 소고기로 팽이버섯과 부추를 돌돌 말아 팬에 노릇하게 구운 뒤 간장 소스를 살짝 졸입니다."
        },
        {
          id: "p1_m_jeyuk_ssam", name: "우렁(또는 버섯) 쌈장 대패쌈밥", tag: "한식·건강",
          ingredients: [
            { name: "돼지고기(대패/목살)", qty: 300, unit: "g", cat: "고기·생선" },
            { name: "상추·깻잎", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "된장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "두부", qty: 0.3, unit: "모", cat: "두부·계란·냉장" }
          ],
          steps: "으깬 두부와 된장·양파로 짜지 않은 강된장을 끓이고 노릇하게 구운 고기·쌈채소와 함께 즐깁니다."
        },
        {
          id: "p1_m_nakji_bokkeum", name: "불향 낙지(쭈꾸미) 볶음", tag: "한식·해물",
          ingredients: [
            { name: "쭈꾸미(또는 낙지)", qty: 300, unit: "g", cat: "고기·생선" },
            { name: "양배추", qty: 120, unit: "g", cat: "채소·과일" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "고춧가루", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "손질한 쭈꾸미를 끓는 물에 10초 데친 뒤 양파·양배추와 매콤 양념에 센 불로 2분 볶아 냅니다."
        },
        {
          id: "p1_m_haemul_pajeon", name: "바삭 해물 부추전", tag: "한식·별미",
          ingredients: [
            { name: "새우·오징어(손질)", qty: 200, unit: "g", cat: "고기·생선" },
            { name: "부추", qty: 120, unit: "g", cat: "채소·과일" },
            { name: "부침가루", qty: 1, unit: "컵", cat: "쌀·양념·건어물" },
            { name: "계란", qty: 1, unit: "개", cat: "두부·계란·냉장" }
          ],
          steps: "차가운 물에 부침가루를 묽게 풀어 해물·부추를 섞어 기름 넉넉한 팬에 앞뒤로 바삭하게 부칩니다."
        },
        {
          id: "p1_m_gyeran_jang", name: "반숙 마약계란장 & 버터밥", tag: "한식·간편",
          ingredients: [
            { name: "계란", qty: 6, unit: "개", cat: "두부·계란·냉장" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "간장", qty: 5, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "버터", qty: 1, unit: "큰술", cat: "두부·계란·냉장" }
          ],
          steps: "6분 30초 삶은 반숙 계란을 다진 양파·파·간장·물·올리고당에 재워 따뜻한 밥과 버터에 비벼 먹습니다."
        },
        {
          id: "p1_m_tofu_steak", name: "데리야끼 두부 스테이크", tag: "건강·단백질",
          ingredients: [
            { name: "두부", qty: 1, unit: "모", cat: "두부·계란·냉장" },
            { name: "다진 소고기(또는 버섯)", qty: 120, unit: "g", cat: "고기·생선" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "간장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "물기 뺀 두부를 도톰하게 썰어 노릇하게 구운 뒤 볶은 고기·양파와 달콤짭짤한 소스를 올려 냅니다."
        }
      ],
      side: [
        {
          id: "p1_b_burdock", name: "아삭 우엉조림", tag: "밑반찬",
          ingredients: [
            { name: "우엉", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "간장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "올리고당(또는 꿀)", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "채 썬 우엉을 식촛물에 데친 뒤 간장·물·올리고당으로 윤기 나고 쫀득하게 조립니다."
        },
        {
          id: "p1_b_quail_braise", name: "간장 메추리알 조림", tag: "밑반찬",
          ingredients: [
            { name: "메추리알(깐 것)", qty: 200, unit: "g", cat: "두부·계란·냉장" },
            { name: "간장", qty: 2.5, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "올리고당(또는 꿀)", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "메추리알을 물·간장·올리고당에 중불로 굴려 가며 짭조름하고 탱글하게 조려 냅니다."
        },
        {
          id: "p1_b_kale_ssam", name: "양배추 찜 & 쌈장", tag: "건강",
          ingredients: [
            { name: "양배추", qty: 200, unit: "g", cat: "채소·과일" },
            { name: "된장", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "양배추 잎을 찜기에 6분 부드럽게 쪄서 고소한 쌈장과 함께 곁들입니다."
        },
        {
          id: "p1_b_donggeurang", name: "두부 야채 동그랑땡", tag: "단백질",
          ingredients: [
            { name: "두부", qty: 0.5, unit: "모", cat: "두부·계란·냉장" },
            { name: "다진 돼지고기", qty: 120, unit: "g", cat: "고기·생선" },
            { name: "당근", qty: 0.2, unit: "개", cat: "채소·과일" },
            { name: "계란", qty: 1, unit: "개", cat: "두부·계란·냉장" }
          ],
          steps: "으깬 두부와 다진 고기·채소를 동그랗게 빚어 계란물을 묻혀 약불에 노릇하게 부칩니다."
        },
        {
          id: "p1_b_seaweed_stems", name: "고소한 미역줄기 볶음", tag: "밑반찬",
          ingredients: [
            { name: "염장 미역줄기", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "양파", qty: 0.3, unit: "개", cat: "채소·과일" },
            { name: "당근", qty: 0.2, unit: "개", cat: "채소·과일" }
          ],
          steps: "미역줄기 소금기를 충분히 뺀 뒤 다진마늘·양파·당근과 함께 들기름에 볶아 냅니다."
        }
      ]
    }
  },

  {
    id: "quick15",
    codes: ["QUICK15", "FAST15", "EASY15"],
    badge: "⚡ 15분 초간단",
    title: "평일 원팬·덮밥 팩",
    desc: "퇴근 후 설거지까지 줄여 주는 초스피드 덮밥·볶음·원팬 메인 14종 + 8종",
    dishes: {
      rice: [
        {
          id: "p2_r_butter_egg", name: "간장 계란 버터밥", tag: "5분",
          ingredients: [
            { name: "쌀", qty: 2, unit: "컵", cat: "쌀·양념·건어물" },
            { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" },
            { name: "버터", qty: 1, unit: "큰술", cat: "두부·계란·냉장" }
          ],
          steps: "따뜻한 밥에 버터와 반숙 계란후라이, 간장·참기름을 톡 떨어뜨려 초간단으로 완성합니다."
        }
      ],
      soup: [
        {
          id: "p2_s_yubu_soup", name: "5분 유부 우동국물", tag: "초간단",
          ingredients: [
            { name: "조미 유부", qty: 6, unit: "장", cat: "두부·계란·냉장" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
            { name: "국간장", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "멸치·다시마 육수(또는 쯔유)에 채 썬 유부와 대파를 넣고 3분만 끓여 따뜻하게 냅니다."
        },
        {
          id: "p2_s_seaweed_egg", name: "초간단 김 계란국", tag: "초간단",
          ingredients: [
            { name: "도시락김(구운김)", qty: 2, unit: "봉", cat: "쌀·양념·건어물" },
            { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" },
            { name: "대파", qty: 0.3, unit: "대", cat: "채소·과일" }
          ],
          steps: "끓는 육수에 계란을 풀고 구운 김을 찢어 넣으면 5분 만에 감칠맛 나는 국이 완성됩니다."
        },
        {
          id: "p2_s_tomato_egg_soup", name: "부드러운 토마토 계란국", tag: "건강국",
          ingredients: [
            { name: "토마토", qty: 1, unit: "개", cat: "채소·과일" },
            { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" },
            { name: "대파", qty: 0.3, unit: "대", cat: "채소·과일" }
          ],
          steps: "파기름에 썬 토마토를 볶다가 물과 소금을 넣고 끓인 뒤 계란을 부드럽게 풀어 마무리합니다."
        }
      ],
      main: [
        {
          id: "p2_m_spam_mayo", name: "스팸(햄) 계란 마요 덮밥", tag: "15분·덮밥",
          ingredients: [
            { name: "스팸(또는 닭가슴살 햄)", qty: 150, unit: "g", cat: "고기·생선" },
            { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "마요네즈", qty: 2, unit: "큰술", cat: "두부·계란·냉장" }
          ],
          steps: "구운 햄과 간장에 졸인 양파, 스크램블 에그를 밥 위에 얹고 마요네즈와 김가루를 뿌립니다."
        },
        {
          id: "p2_m_tuna_mayo", name: "고소한 참치 마요 덮밥", tag: "10분·덮밥",
          ingredients: [
            { name: "참치캔", qty: 1, unit: "캔", cat: "쌀·양념·건어물" },
            { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "마요네즈", qty: 2, unit: "큰술", cat: "두부·계란·냉장" }
          ],
          steps: "기름 뺀 참치에 마요네즈를 섞고 달달 볶은 양파·스크램블 에그와 함께 밥 위에 올립니다."
        },
        {
          id: "p2_m_kimchi_friedrice", name: "치즈 계란 김치볶음밥", tag: "10분·원팬",
          ingredients: [
            { name: "배추김치", qty: 200, unit: "g", cat: "두부·계란·냉장" },
            { name: "돼지고기(또는 베이컨)", qty: 100, unit: "g", cat: "고기·생선" },
            { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" },
            { name: "모짜렐라 치즈", qty: 60, unit: "g", cat: "두부·계란·냉장" }
          ],
          steps: "송송 썬 김치와 고기를 볶다가 밥과 간장 1큰술을 넣고 볶은 뒤 치즈와 계란후라이를 올립니다."
        },
        {
          id: "p2_m_shrimp_friedrice", name: "고슬고슬 새우 계란볶음밥", tag: "10분·원팬",
          ingredients: [
            { name: "새우(손질)", qty: 150, unit: "g", cat: "고기·생선" },
            { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" },
            { name: "대파", qty: 1, unit: "대", cat: "채소·과일" },
            { name: "굴소스", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "파기름에 계란 스크램블과 새우를 볶고 밥·굴소스를 센 불에 빠르게 볶아 냅니다."
        },
        {
          id: "p2_m_gyudon", name: "일식 소고기 양파덮밥(규동)", tag: "15분·덮밥",
          ingredients: [
            { name: "소고기(불고기용)", qty: 250, unit: "g", cat: "고기·생선" },
            { name: "양파", qty: 1, unit: "개", cat: "채소·과일" },
            { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" }
          ],
          steps: "물·간장·설탕·맛술에 채 썬 양파를 끓이다가 소고기를 넣어 3분만 익혀 밥에 얹습니다."
        },
        {
          id: "p2_m_pork_ricebowl", name: "마늘 간장 대패덮밥", tag: "12분·덮밥",
          ingredients: [
            { name: "돼지고기(대패삼겹)", qty: 250, unit: "g", cat: "고기·생선" },
            { name: "마늘(통마늘)", qty: 6, unit: "쪽", cat: "채소·과일" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "간장", qty: 2.5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "대패삼겹과 편 마늘·양파를 바삭하게 구워 간장·올리고당 소스에 졸여 밥 위에 올립니다."
        },
        {
          id: "p2_m_tomato_egg_stir", name: "부드러운 토마토 계란볶음", tag: "10분·건강",
          ingredients: [
            { name: "토마토", qty: 2, unit: "개", cat: "채소·과일" },
            { name: "계란", qty: 4, unit: "개", cat: "두부·계란·냉장" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
            { name: "굴소스", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "몽글하게 익힌 계란을 덜어 두고 썬 토마토를 굴소스·케첩 약간과 볶다가 계란을 합쳐 냅니다."
        },
        {
          id: "p2_m_bokkeum_udon", name: "해물 야채 볶음우동", tag: "15분·면",
          ingredients: [
            { name: "우동면", qty: 2, unit: "인분", cat: "쌀·양념·건어물" },
            { name: "새우(손질)", qty: 150, unit: "g", cat: "고기·생선" },
            { name: "양배추", qty: 120, unit: "g", cat: "채소·과일" },
            { name: "굴소스", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "삶은 우동면을 볶은 새우·양배추와 굴소스·간장 양념에 센 불로 2분 볶아 냅니다."
        },
        {
          id: "p2_m_avocado_salmon", name: "연어 아보카도 포케 덮밥", tag: "10분·건강",
          ingredients: [
            { name: "연어(구이용/횟감)", qty: 220, unit: "g", cat: "고기·생선" },
            { name: "아보카도", qty: 1, unit: "개", cat: "채소·과일" },
            { name: "오이", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "간장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "깍둑 썬 연어와 아보카도·오이를 밥 위에 올리고 간장·참기름·와사비 소스를 곁들입니다."
        },
        {
          id: "p2_m_eggplant_rice", name: "어향 가지 돼지고기 덮밥", tag: "15분·덮밥",
          ingredients: [
            { name: "가지", qty: 2, unit: "개", cat: "채소·과일" },
            { name: "다진 돼지고기", qty: 150, unit: "g", cat: "고기·생선" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
            { name: "굴소스", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "노릇하게 구운 가지에 볶은 다진 돼지고기와 간장·굴소스·식초 약간 양념을 졸여 덮밥으로 즐깁니다."
        },
        {
          id: "p2_m_aglio_shrimp", name: "마늘 새우 알리오올리오", tag: "15분·양식",
          ingredients: [
            { name: "스파게티면", qty: 180, unit: "g", cat: "쌀·양념·건어물" },
            { name: "새우(손질)", qty: 180, unit: "g", cat: "고기·생선" },
            { name: "마늘(통마늘)", qty: 8, unit: "쪽", cat: "채소·과일" },
            { name: "올리브오일", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "올리브오일에 편 마늘과 새우를 볶고 삶은 면과 면수 1국자를 넣어 유화시켜 담백하게 완성합니다."
        },
        {
          id: "p2_m_sausage_veggie", name: "케첩 소시지 야채볶음(소야)", tag: "10분·반찬겸메인",
          ingredients: [
            { name: "비엔나 소시지", qty: 250, unit: "g", cat: "고기·생선" },
            { name: "파프리카(피망)", qty: 1, unit: "개", cat: "채소·과일" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "케첩", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "칼집 낸 소시지와 깍둑 썬 양파·파프리카를 볶다가 케첩·올리고당을 넣고 윤기 나게 볶습니다."
        },
        {
          id: "p2_m_chicken_quesadilla", name: "닭가슴살 치즈 퀘사디아", tag: "12분·양식",
          ingredients: [
            { name: "닭가슴살", qty: 200, unit: "g", cat: "고기·생선" },
            { name: "또띠아", qty: 2, unit: "장", cat: "쌀·양념·건어물" },
            { name: "모짜렐라 치즈", qty: 100, unit: "g", cat: "두부·계란·냉장" },
            { name: "양파", qty: 0.3, unit: "개", cat: "채소·과일" }
          ],
          steps: "또띠아에 구운 닭가슴살·양파·치즈를 넣고 반 접어 약불 팬에 치즈가 녹고 겉이 바삭하게 굽습니다."
        },
        {
          id: "p2_m_cabbage_pork_pan", name: "양배추 삼겹살 굴소스 볶음", tag: "12분·원팬",
          ingredients: [
            { name: "돼지고기(삼겹/앞다리)", qty: 250, unit: "g", cat: "고기·생선" },
            { name: "양배추", qty: 250, unit: "g", cat: "채소·과일" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
            { name: "굴소스", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "삼겹살을 노릇하게 구운 뒤 큼직하게 썬 양배추와 굴소스·후추를 넣고 아삭하게 볶아 냅니다."
        }
      ],
      side: [
        {
          id: "p2_b_enoki_jeon", name: "5분 팽이버섯 계란전", tag: "초간단",
          ingredients: [
            { name: "팽이버섯", qty: 1, unit: "봉", cat: "채소·과일" },
            { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" }
          ],
          steps: "잘게 썬 팽이버섯에 계란·소금을 섞어 한 수저씩 떠서 앞뒤로 노릇하게 부칩니다."
        },
        {
          id: "p2_b_avocado_soy", name: "아보카도 김 무침", tag: "5분",
          ingredients: [
            { name: "아보카도", qty: 1, unit: "개", cat: "채소·과일" },
            { name: "도시락김(구운김)", qty: 1, unit: "봉", cat: "쌀·양념·건어물" },
            { name: "참기름", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "깍둑 썬 아보카도에 간장 반 큰술·참기름·부순 김을 살살 버무려 고소하게 냅니다."
        },
        {
          id: "p2_b_corn_cheese", name: "초간단 옥수수 콘치즈", tag: "간편",
          ingredients: [
            { name: "옥수수캔", qty: 0.5, unit: "캔", cat: "쌀·양념·건어물" },
            { name: "모짜렐라 치즈", qty: 50, unit: "g", cat: "두부·계란·냉장" },
            { name: "마요네즈", qty: 1.5, unit: "큰술", cat: "두부·계란·냉장" }
          ],
          steps: "물기 뺀 옥수수에 마요네즈·설탕 약간을 섞어 팬에 펴고 치즈를 올려 뚜껑 덮어 녹입니다."
        },
        {
          id: "p2_b_crab_salad", name: "오이 게맛살 샐러드", tag: "5분",
          ingredients: [
            { name: "게맛살", qty: 100, unit: "g", cat: "두부·계란·냉장" },
            { name: "오이", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "마요네즈", qty: 1.5, unit: "큰술", cat: "두부·계란·냉장" }
          ],
          steps: "찢은 게맛살과 채 썬 오이에 마요네즈·머스터드 약간을 버무려 아삭하게 곁들입니다."
        }
      ]
    }
  },

  {
    id: "seasonal_winter",
    codes: ["WINTER26", "WARM3", "COZY3"],
    badge: "❄️ 3개월차",
    title: "겨울 따뜻한 전골 & 보양 팩",
    desc: "몸을 녹여 주는 전골·찜·수제 보양 메인 14종 + 깊은 국물·겨울 반찬 9종",
    dishes: {
      rice: [
        {
          id: "p3_r_chestnut", name: "단호박(밤) 영양솥밥", tag: "제철",
          ingredients: [
            { name: "쌀", qty: 2, unit: "컵", cat: "쌀·양념·건어물" },
            { name: "단호박", qty: 150, unit: "g", cat: "채소·과일" }
          ],
          steps: "한입 크기로 썬 단호박을 쌀 위에 올려 달큰하고 포슬포슬하게 밥을 짓습니다."
        }
      ],
      soup: [
        {
          id: "p3_s_tteok_mandu", name: "사골 떡만둣국", tag: "겨울국",
          ingredients: [
            { name: "떡국떡", qty: 200, unit: "g", cat: "두부·계란·냉장" },
            { name: "냉동 만두", qty: 6, unit: "개", cat: "두부·계란·냉장" },
            { name: "계란", qty: 1, unit: "개", cat: "두부·계란·냉장" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" }
          ],
          steps: "육수에 불린 떡국떡과 만두를 넣어 익히고 계란 지단·대파·김가루를 올려 따뜻하게 냅니다."
        },
        {
          id: "p3_s_siraegi", name: "구수한 시래기 된장국", tag: "건강국",
          ingredients: [
            { name: "삶은 시래기(얼갈이)", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "된장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "들깨가루", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" }
          ],
          steps: "시래기에 된장·다진마늘을 조물조물 무쳐 멸치육수에 15분 푹 끓이고 들깨가루로 마무리합니다."
        },
        {
          id: "p3_s_oyster_radish", name: "시원한 대구(동태) 맑은국", tag: "겨울국",
          ingredients: [
            { name: "동태(또는 대구)", qty: 250, unit: "g", cat: "고기·생선" },
            { name: "무", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "미나리(또는 대파)", qty: 50, unit: "g", cat: "채소·과일" },
            { name: "두부", qty: 0.3, unit: "모", cat: "두부·계란·냉장" }
          ],
          steps: "나박 썬 무를 먼저 끓인 뒤 손질한 생선·두부·다진마늘을 넣어 거품을 걷어 가며 개운하게 끓입니다."
        },
        {
          id: "p3_s_mussel_soup", name: "칼칼한 홍합탕", tag: "해물국",
          ingredients: [
            { name: "홍합(손질)", qty: 400, unit: "g", cat: "고기·생선" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
            { name: "마늘(통마늘)", qty: 4, unit: "쪽", cat: "채소·과일" }
          ],
          steps: "깨끗이 씻은 홍합에 물·통마늘·대파를 넣고 입이 벌어질 때까지 5~6분 시원하게 끓여 냅니다."
        }
      ],
      main: [
        {
          id: "p3_m_millefeuille", name: "배추 소고기 밀푀유나베", tag: "전골·보양", isSoupy: true,
          ingredients: [
            { name: "소고기(샤브용)", qty: 300, unit: "g", cat: "고기·생선" },
            { name: "알배추", qty: 0.5, unit: "통", cat: "채소·과일" },
            { name: "깻잎", qty: 15, unit: "장", cat: "채소·과일" },
            { name: "표고버섯", qty: 4, unit: "개", cat: "채소·과일" }
          ],
          steps: "알배추·깻잎·소고기를 겹겹이 쌓아 썰어 냄비에 담고 멸치다시마 육수를 부어 끓여 간장소스에 찍어 먹습니다."
        },
        {
          id: "p3_m_galbijjim", name: "부드러운 소갈비찜", tag: "한식·보양",
          ingredients: [
            { name: "소고기(찜용 갈비)", qty: 500, unit: "g", cat: "고기·생선" },
            { name: "무", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "당근", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "간장", qty: 5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "초벌 삶은 갈비에 간장·배즙·마늘 양념과 무·당근을 넣고 약불에서 45분 부드럽게 조려 냅니다."
        },
        {
          id: "p3_m_pork_galbijjim", name: "매콤 돼지등갈비찜", tag: "한식·고기",
          ingredients: [
            { name: "돼지 등갈비(또는 목살)", qty: 500, unit: "g", cat: "고기·생선" },
            { name: "감자", qty: 2, unit: "개", cat: "채소·과일" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "고추장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "데친 등갈비에 매콤 양념과 감자를 넣고 35분 푹 조려 뼈에서 쏙 빠지게 완성합니다."
        },
        {
          id: "p3_m_budae_jjigae", name: "얼큰 홈메이드 부대찌개", tag: "한식·전골", isSoupy: true,
          ingredients: [
            { name: "스팸·소시지", qty: 200, unit: "g", cat: "고기·생선" },
            { name: "배추김치", qty: 120, unit: "g", cat: "두부·계란·냉장" },
            { name: "두부", qty: 0.5, unit: "모", cat: "두부·계란·냉장" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "고춧가루", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "냄비에 햄·소시지·김치·두부·양파를 담고 다진마늘·고춧가루 양념과 육수를 부어 얼큰하게 끓입니다."
        },
        {
          id: "p3_m_mushroom_jeongol", name: "소고기 버섯전골", tag: "한식·전골", isSoupy: true,
          ingredients: [
            { name: "소고기(불고기용)", qty: 250, unit: "g", cat: "고기·생선" },
            { name: "느타리버섯", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "표고버섯", qty: 4, unit: "개", cat: "채소·과일" },
            { name: "알배추", qty: 150, unit: "g", cat: "채소·과일" }
          ],
          steps: "각종 버섯과 배추·양념 소고기를 냄비에 돌려 담고 육수를 부어 10분 보글보글 끓입니다."
        },
        {
          id: "p3_m_dak_hanmari", name: "진한 닭한마리 칼국수(백숙)", tag: "한식·보양", isSoupy: true,
          ingredients: [
            { name: "닭고기(백숙/볶음탕용)", qty: 500, unit: "g", cat: "고기·생선" },
            { name: "감자", qty: 2, unit: "개", cat: "채소·과일" },
            { name: "대파", qty: 1, unit: "대", cat: "채소·과일" },
            { name: "마늘(통마늘)", qty: 6, unit: "쪽", cat: "채소·과일" }
          ],
          steps: "닭고기에 통마늘·대파·감자를 넣고 35분 푹 끓여 부추 간장소스에 찍어 따뜻하게 즐깁니다."
        },
        {
          id: "p3_m_dongtae_jjigae", name: "시원 칼칼 동태찌개", tag: "한식·해물", isSoupy: true,
          ingredients: [
            { name: "동태(토막)", qty: 350, unit: "g", cat: "고기·생선" },
            { name: "무", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "두부", qty: 0.5, unit: "모", cat: "두부·계란·냉장" },
            { name: "고춧가루", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "무를 먼저 끓인 육수에 동태와 고춧가루·된장 반 큰술 양념을 풀어 얼큰하게 끓여 냅니다."
        },
        {
          id: "p3_m_yukgaejang", name: "얼큰 소고기 육개장", tag: "한식·보양", isSoupy: true,
          ingredients: [
            { name: "소고기(양지)", qty: 250, unit: "g", cat: "고기·생선" },
            { name: "숙주", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "대파", qty: 2, unit: "대", cat: "채소·과일" },
            { name: "고춧가루", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "삶아 찢은 양지에 대파·숙주·고춧가루 기름 양념을 버무려 고기 육수에 20분 푹 끓여 냅니다."
        },
        {
          id: "p3_m_mandu_jeongol", name: "따끈한 김치 만두전골", tag: "한식·전골", isSoupy: true,
          ingredients: [
            { name: "냉동 만두", qty: 10, unit: "개", cat: "두부·계란·냉장" },
            { name: "배추김치", qty: 150, unit: "g", cat: "두부·계란·냉장" },
            { name: "알배추", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "느타리버섯", qty: 100, unit: "g", cat: "채소·과일" }
          ],
          steps: "알배추·버섯·김치·만두를 냄비에 담고 멸치육수를 부어 10분 끓여 따뜻하게 즐깁니다."
        },
        {
          id: "p3_m_kodari_jorim", name: "매콤 달콤 코다리(명태)조림", tag: "한식·생선",
          ingredients: [
            { name: "코다리(또는 명태)", qty: 2, unit: "마리", cat: "고기·생선" },
            { name: "무", qty: 200, unit: "g", cat: "채소·과일" },
            { name: "대파", qty: 0.5, unit: "대", cat: "채소·과일" },
            { name: "고춧가루", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "무를 깔고 토막 낸 코다리와 매콤 달콤 양념장을 부어 20분 윤기 나게 조려 냅니다."
        },
        {
          id: "p3_m_beef_stew_kr", name: "진한 홈메이드 비프 스튜", tag: "양식·겨울", isSoupy: true,
          ingredients: [
            { name: "소고기(스튜/사태)", qty: 350, unit: "g", cat: "고기·생선" },
            { name: "감자", qty: 2, unit: "개", cat: "채소·과일" },
            { name: "당근", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "토마토소스", qty: 200, unit: "g", cat: "쌀·양념·건어물" }
          ],
          steps: "소고기를 노릇하게 시어링한 뒤 감자·당근·토마토소스·물을 넣고 약불에서 40분 뭉근하게 끓입니다."
        },
        {
          id: "p3_m_kalguksu_clam", name: "시원한 바지락 칼국수", tag: "한식·면", isSoupy: true,
          ingredients: [
            { name: "바지락(해감)", qty: 300, unit: "g", cat: "고기·생선" },
            { name: "칼국수면", qty: 2, unit: "인분", cat: "쌀·양념·건어물" },
            { name: "애호박", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "감자", qty: 1, unit: "개", cat: "채소·과일" }
          ],
          steps: "멸치육수에 감자·바지락을 넣고 끓이다가 전분을 턴 칼국수면과 애호박을 넣어 6분 끓입니다."
        },
        {
          id: "p3_m_sukiyaki", name: "소고기 두부 스키야키 전골", tag: "세계·일식", isSoupy: true,
          ingredients: [
            { name: "소고기(샤브용)", qty: 300, unit: "g", cat: "고기·생선" },
            { name: "두부", qty: 0.5, unit: "모", cat: "두부·계란·냉장" },
            { name: "알배추", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "간장", qty: 3, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "간장·맛술·설탕 육수에 배추·구운 두부·버섯·소고기를 자작하게 끓여 따뜻하게 즐깁니다."
        },
        {
          id: "p3_m_chicken_cream_stew", name: "부드러운 치킨 크림 스튜", tag: "양식·겨울", isSoupy: true,
          ingredients: [
            { name: "닭다리살(순살)", qty: 300, unit: "g", cat: "고기·생선" },
            { name: "감자", qty: 1.5, unit: "개", cat: "채소·과일" },
            { name: "브로콜리", qty: 0.5, unit: "송이", cat: "채소·과일" },
            { name: "우유", qty: 1.5, unit: "컵", cat: "두부·계란·냉장" },
            { name: "버터", qty: 1.5, unit: "큰술", cat: "두부·계란·냉장" }
          ],
          steps: "버터에 닭고기와 감자를 볶고 밀가루 1큰술과 우유·물을 부어 걸쭉하게 끓인 뒤 브로콜리를 넣습니다."
        }
      ],
      side: [
        {
          id: "p3_b_winter_spinach", name: "섬초(겨울 시금치) 된장무침", tag: "제철나물",
          ingredients: [
            { name: "시금치", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "된장", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "참기름", qty: 0.5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "데친 시금치에 된장·다진마늘·참기름을 조물조물 무쳐 달큰하고 구수하게 냅니다."
        },
        {
          id: "p3_b_radish_braise", name: "들기름 무나물 볶음", tag: "제철나물",
          ingredients: [
            { name: "무", qty: 200, unit: "g", cat: "채소·과일" },
            { name: "들기름", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "대파", qty: 0.3, unit: "대", cat: "채소·과일" }
          ],
          steps: "채 썬 무를 들기름에 달달 볶다가 물 3큰술과 소금을 넣고 뚜껑 덮어 부드럽게 익힙니다."
        },
        {
          id: "p3_b_sweet_pumpkin", name: "달콤 단호박 찜", tag: "겨울간식",
          ingredients: [
            { name: "단호박", qty: 250, unit: "g", cat: "채소·과일" }
          ],
          steps: "씨를 뺀 단호박을 먹기 좋게 썰어 찜기에 10분 포슬포슬하게 쪄 냅니다."
        },
        {
          id: "p3_b_kimchi_jeon", name: "바삭 미니 김치전", tag: "별미",
          ingredients: [
            { name: "배추김치", qty: 150, unit: "g", cat: "두부·계란·냉장" },
            { name: "부침가루", qty: 0.7, unit: "컵", cat: "쌀·양념·건어물" }
          ],
          steps: "잘게 썬 김치에 부침가루와 차가운 물을 섞어 얇고 바삭하게 부쳐 냅니다."
        }
      ]
    }
  },

  {
    id: "global_fresh",
    codes: ["GLOBAL3", "WORLD3", "FRESH3"],
    badge: "🌍 세계·건강",
    title: "세계 가정식 & 가벼운 건강 팩",
    desc: "지중해·아시안·브런치 스타일의 색다른 집밥 메인 14종 + 8종",
    dishes: {
      rice: [
        {
          id: "p4_r_garlic_rice", name: "갈릭 버터 라이스", tag: "양식",
          ingredients: [
            { name: "쌀", qty: 2, unit: "컵", cat: "쌀·양념·건어물" },
            { name: "마늘(통마늘)", qty: 4, unit: "쪽", cat: "채소·과일" },
            { name: "버터", qty: 1, unit: "큰술", cat: "두부·계란·냉장" }
          ],
          steps: "버터에 다진 마늘을 볶아 밥과 살짝 볶아 내어 스테이크·해물 요리와 완벽하게 어울립니다."
        }
      ],
      soup: [
        {
          id: "p4_s_tomato_basil", name: "토마토 야채 수프", tag: "양식·건강",
          ingredients: [
            { name: "토마토", qty: 2, unit: "개", cat: "채소·과일" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "양배추", qty: 100, unit: "g", cat: "채소·과일" },
            { name: "올리브오일", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "올리브오일에 양파·양배추·토마토를 볶고 물과 소금·후추를 넣어 15분 개운하게 끓입니다."
        },
        {
          id: "p4_s_mushroom_cream", name: "고소한 양송이 버섯 수프", tag: "양식",
          ingredients: [
            { name: "양송이버섯", qty: 150, unit: "g", cat: "채소·과일" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "우유", qty: 1.5, unit: "컵", cat: "두부·계란·냉장" },
            { name: "버터", qty: 1, unit: "큰술", cat: "두부·계란·냉장" }
          ],
          steps: "버터에 양파와 버섯을 갈색빛이 돌게 볶은 뒤 우유와 물을 붓고 끓여 곱게 갈아 냅니다."
        },
        {
          id: "p4_s_corn_egg_drop", name: "부드러운 중식 게살(옥수수) 수프", tag: "세계·중식",
          ingredients: [
            { name: "게맛살", qty: 80, unit: "g", cat: "두부·계란·냉장" },
            { name: "옥수수캔", qty: 0.5, unit: "캔", cat: "쌀·양념·건어물" },
            { name: "계란", qty: 1, unit: "개", cat: "두부·계란·냉장" }
          ],
          steps: "육수에 옥수수와 찢은 게맛살을 끓이다가 전분물과 계란을 풀어 부드럽게 완성합니다."
        }
      ],
      main: [
        {
          id: "p4_m_shakshuka", name: "에그인헬 (토마토 샥슈카)", tag: "지중해·브런치", isSoupy: true,
          ingredients: [
            { name: "토마토소스", qty: 250, unit: "g", cat: "쌀·양념·건어물" },
            { name: "계란", qty: 3, unit: "개", cat: "두부·계란·냉장" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "파프리카(피망)", qty: 1, unit: "개", cat: "채소·과일" },
            { name: "모짜렐라 치즈", qty: 60, unit: "g", cat: "두부·계란·냉장" }
          ],
          steps: "양파·파프리카를 볶고 토마토소스를 끓인 뒤 계란을 깨 넣고 치즈를 올려 뚜껑 덮어 반숙으로 익힙니다."
        },
        {
          id: "p4_m_pad_krapow", name: "태국식 바질 돼지고기 덮밥", tag: "세계·동남아",
          ingredients: [
            { name: "다진 돼지고기", qty: 250, unit: "g", cat: "고기·생선" },
            { name: "계란", qty: 2, unit: "개", cat: "두부·계란·냉장" },
            { name: "파프리카(피망)", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "굴소스", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "간장", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "다진 마늘과 돼지고기를 굴소스·간장으로 센 불에 볶고 깻잎(또는 바질)과 반숙 계란을 얹습니다."
        },
        {
          id: "p4_m_pesto_chicken_kr", name: "바질 페스토 치킨 스테이크", tag: "양식·건강",
          ingredients: [
            { name: "닭다리살(또는 가슴살)", qty: 300, unit: "g", cat: "고기·생선" },
            { name: "바질 페스토", qty: 2.5, unit: "큰술", cat: "쌀·양념·건어물" },
            { name: "방울토마토", qty: 10, unit: "개", cat: "채소·과일" }
          ],
          steps: "노릇하게 구운 닭고기에 향긋한 바질 페스토와 구운 방울토마토를 곁들여 레스토랑처럼 완성합니다."
        },
        {
          id: "p4_m_gambas", name: "감바스 알 아히요 (새우 오일구이)", tag: "스페인·해물",
          ingredients: [
            { name: "새우(손질)", qty: 250, unit: "g", cat: "고기·생선" },
            { name: "마늘(통마늘)", qty: 10, unit: "쪽", cat: "채소·과일" },
            { name: "방울토마토", qty: 8, unit: "개", cat: "채소·과일" },
            { name: "올리브오일", qty: 0.5, unit: "컵", cat: "쌀·양념·건어물" }
          ],
          steps: "올리브오일에 편 마늘 향을 은근히 우려낸 뒤 새우와 방울토마토를 익혀 빵이나 밥과 함께 즐깁니다."
        },
        {
          id: "p4_m_coconut_curry", name: "부드러운 코코넛 치킨 카레", tag: "세계·동남아",
          ingredients: [
            { name: "닭다리살(순살)", qty: 280, unit: "g", cat: "고기·생선" },
            { name: "코코넛밀크", qty: 200, unit: "ml", cat: "쌀·양념·건어물" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "카레가루", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "양파와 닭고기를 카레가루와 볶다가 코코넛밀크를 붓고 12분 끓여 부드럽고 이국적으로 완성합니다."
        },
        {
          id: "p4_m_med_cod", name: "지중해 레몬 대구 오븐구이", tag: "지중해·생선",
          ingredients: [
            { name: "대구 필렛", qty: 300, unit: "g", cat: "고기·생선" },
            { name: "방울토마토", qty: 10, unit: "개", cat: "채소·과일" },
            { name: "레몬", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "올리브오일", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "대구에 올리브오일·소금·후추·레몬·방울토마토를 올려 에어프라이어(190도 14분)에 촉촉하게 굽습니다."
        },
        {
          id: "p4_m_taco_bowl_kr", name: "아보카도 소고기 타코볼", tag: "멕시칸·건강",
          ingredients: [
            { name: "소고기(다짐육)", qty: 220, unit: "g", cat: "고기·생선" },
            { name: "아보카도", qty: 1, unit: "개", cat: "채소·과일" },
            { name: "옥수수캔", qty: 0.5, unit: "캔", cat: "쌀·양념·건어물" },
            { name: "방울토마토", qty: 8, unit: "개", cat: "채소·과일" },
            { name: "양상추(어린잎)", qty: 80, unit: "g", cat: "채소·과일" }
          ],
          steps: "양념해 볶은 소고기와 신선한 양상추·옥수수·토마토·아보카도를 밥 위에 풍성하게 담아 냅니다."
        },
        {
          id: "p4_m_cream_pasta", name: "베이컨 버섯 크림 파스타", tag: "양식·면",
          ingredients: [
            { name: "스파게티면", qty: 180, unit: "g", cat: "쌀·양념·건어물" },
            { name: "베이컨", qty: 100, unit: "g", cat: "고기·생선" },
            { name: "양송이버섯", qty: 100, unit: "g", cat: "채소·과일" },
            { name: "우유(또는 생크림)", qty: 1, unit: "컵", cat: "두부·계란·냉장" },
            { name: "파마산 치즈", qty: 2, unit: "큰술", cat: "두부·계란·냉장" }
          ],
          steps: "베이컨과 양송이·마늘을 볶고 우유와 치즈를 넣어 졸인 뒤 삶은 파스타면을 고루 버무립니다."
        },
        {
          id: "p4_m_pork_ginger", name: "일식 생강 돼지구이(쇼가야키)", tag: "세계·일식",
          ingredients: [
            { name: "돼지고기(불고기/목살)", qty: 300, unit: "g", cat: "고기·생선" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "양배추", qty: 100, unit: "g", cat: "채소·과일" },
            { name: "간장", qty: 2.5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "간장·미림·다진 생강 소스에 돼지고기와 양파를 구워 채 썬 양배추와 함께 상큼하게 곁들입니다."
        },
        {
          id: "p4_m_beef_steak_salad", name: "구운 채끝 스테이크 샐러드", tag: "양식·건강",
          ingredients: [
            { name: "소고기(스테이크용)", qty: 280, unit: "g", cat: "고기·생선" },
            { name: "양상추(어린잎)", qty: 120, unit: "g", cat: "채소·과일" },
            { name: "방울토마토", qty: 8, unit: "개", cat: "채소·과일" },
            { name: "올리브오일", qty: 1.5, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "센 불에 미디엄으로 구워 레스팅한 스테이크를 한입 크기로 썰어 신선한 샐러드 위에 올립니다."
        },
        {
          id: "p4_m_chicken_fajita_kr", name: "파프리카 치킨 화이타", tag: "멕시칸·건강",
          ingredients: [
            { name: "닭가슴살(또는 안심)", qty: 280, unit: "g", cat: "고기·생선" },
            { name: "파프리카(피망)", qty: 2, unit: "개", cat: "채소·과일" },
            { name: "양파", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "또띠아", qty: 4, unit: "장", cat: "쌀·양념·건어물" }
          ],
          steps: "채 썬 닭고기와 파프리카·양파를 파프리카가루·후추·소금으로 센 불에 볶아 따뜻한 또띠아에 싸 먹습니다."
        },
        {
          id: "p4_m_tofu_katsu", name: "바삭 두부 까스 & 샐러드", tag: "건강·채식",
          ingredients: [
            { name: "두부", qty: 1, unit: "모", cat: "두부·계란·냉장" },
            { name: "계란", qty: 1, unit: "개", cat: "두부·계란·냉장" },
            { name: "빵가루", qty: 0.7, unit: "컵", cat: "쌀·양념·건어물" },
            { name: "양배추", qty: 100, unit: "g", cat: "채소·과일" }
          ],
          steps: "물기 뺀 두부에 계란물과 빵가루를 입혀 에어프라이어나 팬에 바삭하게 구워 소스와 즐깁니다."
        },
        {
          id: "p4_m_bunscha_bowl", name: "베트남식 숯불향 돼지 분짜볼", tag: "세계·동남아",
          ingredients: [
            { name: "돼지고기(목살/앞다리)", qty: 250, unit: "g", cat: "고기·생선" },
            { name: "양상추(어린잎)", qty: 100, unit: "g", cat: "채소·과일" },
            { name: "오이", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "간장", qty: 2, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "달콤짭짤하게 구운 돼지고기와 상큼한 오이·채소를 밥이나 쌀국수에 얹고 새콤달콤 소스를 곁들입니다."
        },
        {
          id: "p4_m_salmon_papillote", name: "연어 채소 종이호일 찜(파피요트)", tag: "프랑스·건강",
          ingredients: [
            { name: "연어 필렛", qty: 2, unit: "토막", cat: "고기·생선" },
            { name: "애호박", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "방울토마토", qty: 8, unit: "개", cat: "채소·과일" },
            { name: "레몬", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "버터", qty: 1, unit: "큰술", cat: "두부·계란·냉장" }
          ],
          steps: "종이호일에 연어·채소·버터·레몬을 감싸 오븐이나 에어프라이어(180도 15분)에 촉촉하게 쪄 냅니다."
        }
      ],
      side: [
        {
          id: "p4_b_caprese_kr", name: "토마토 모짜렐라 카프레제", tag: "샐러드",
          ingredients: [
            { name: "방울토마토", qty: 10, unit: "개", cat: "채소·과일" },
            { name: "모짜렐라 치즈", qty: 80, unit: "g", cat: "두부·계란·냉장" },
            { name: "올리브오일", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "방울토마토와 치즈를 접시에 담고 올리브오일·발사믹·후추를 뿌려 산뜻하게 곁들입니다."
        },
        {
          id: "p4_b_garlic_asparagus", name: "버터 갈릭 아스파라거스 구이", tag: "양식",
          ingredients: [
            { name: "아스파라거스", qty: 120, unit: "g", cat: "채소·과일" },
            { name: "버터", qty: 1, unit: "큰술", cat: "두부·계란·냉장" }
          ],
          steps: "아스파라거스를 버터와 다진마늘·소금으로 3분 아삭하게 구워 냅니다."
        },
        {
          id: "p4_b_greek_salad", name: "지중해 오이 토마토 샐러드", tag: "샐러드",
          ingredients: [
            { name: "오이", qty: 1, unit: "개", cat: "채소·과일" },
            { name: "방울토마토", qty: 8, unit: "개", cat: "채소·과일" },
            { name: "올리브오일", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "깍둑 썬 오이와 토마토에 레몬즙·올리브오일·소금·후추를 버무려 상큼하게 곁들입니다."
        },
        {
          id: "p4_b_roasted_veggies", name: "오븐 구운 모둠 채소", tag: "건강",
          ingredients: [
            { name: "브로콜리", qty: 0.5, unit: "송이", cat: "채소·과일" },
            { name: "당근", qty: 0.5, unit: "개", cat: "채소·과일" },
            { name: "올리브오일", qty: 1, unit: "큰술", cat: "쌀·양념·건어물" }
          ],
          steps: "채소에 올리브오일·소금·후추를 버무려 에어프라이어(190도 12분)에 달큰하게 구워 냅니다."
        }
      ]
    }
  }
];
