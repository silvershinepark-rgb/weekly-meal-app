# 7-Day Home Meal Planner & Grocery List (v3) · 7일 집밥 식단 & 장보기

A 100% free, zero-server, bilingual (Korean & English) home meal planner with automatic device language detection, Dinner-Only / Leftover-Lunch planning, fridge ingredient matching, up to 3 months of zero-repeat dinner rotation, and YouTube-linked seasonal meal pack unlocks.

🌐 **Live Web App**: https://silvershinepark-rgb.github.io/weekly-meal-app/  
📺 **YouTube Channel**: Silver Guide (`@SilverGuideHub`) — https://www.youtube.com/@SilverGuideHub

## What's New in v3
- **🍽️ Daily Meal Modes (`끼니 구성`)**:
  - **🌙 Dinner Only (`저녁만 계획`)**: Hides lunch completely and computes dinner-only groceries.
  - **🍱 Leftover Lunch (`점심 = 전날 저녁 활용`)**: Plans 7 unique dinners and automatically pairs Days 2–7 lunches with previous dinner leftovers (with optional 1× / 1.5× / 2× batch sizing and per-day custom lunch override).
  - **☀️ Lunch + Dinner (`점심 + 저녁 모두`)**: Classic 14-meal weekly plan.
  - Mode stays persisted even when clicking `🎲 Re-Plan 7 Days`.
- **📚 3-Month Zero-Repeat Catalog (334 Total Recipes)**:
  - **Built-In Month 1 Free Pack**: 30 unique Korean mains (80 dishes) + 30 unique US mains (72 dishes) — 4+ full weeks of zero-repeat dinners out of the box.
  - **4 Unlockable YouTube Packs (`packs_ko.js`, `packs_en.js`)**: +56 additional mains per language → **86 unique mains each** (12+ weeks = 3 full months of zero-repeat dinners!).
  - **Smart LRU Rotation Engine**: Tracks recently planned mains across weeks so `🎲 Re-Plan 7 Days` always prioritizes dishes you haven't cooked recently.
- **🎁 YouTube Pack Unlock System (Code + 1-Click Link)**:
  - Unlock via code input in the `🎁 Meal Packs` modal OR via 1-click URL parameter (`?unlock=CODE`).
  - Packs:
    - `HOME2` — Month 2 Home Comfort Pack (+14 mains)
    - `QUICK15` — 15-Minute Weeknight Pack (+14 mains)
    - `WINTER26` — Month 3 Cozy Winter & Stew Pack (+14 mains)
    - `GLOBAL3` — Global & Light Bowls Pack (+14 mains)
    - `SILVER3M` — Unlocks all 4 packs at once (Full 3-Month Catalog)

## Core Features (v1–v3)
- Auto device language detection (`?lang=ko` / `?lang=en` supported)
- Fridge ingredient priority planning & 1-click grocery check-off
- Smart soup duplicate prevention & 0–3 customizable sides
- Category-grouped & freshness-sorted grocery list (store-agnostic)
- Searchable visual Menu Picker modal & unlimited custom dishes
- Free in-browser Receipt OCR (Tesseract.js) & price tracker — 100% private in `localStorage`
