// Silver Guide YouTube Expansion Meal Packs (English · US Home Meals)
// 4 Unlockable Packs (+56 Mains · +14 Soups/Salads · +17 Sides · +4 Bases = +91 dishes!)
// Combined with Built-In Month 1 (30 mains) → 86 unique mains (12+ full weeks = 3 months zero-repeat!), 163 total dishes!

window.MEAL_PACKS_EN = [
  {
    id: "month2_home",
    codes: ["HOME2", "SILVER2", "MONTH2"],
    badge: "🏠 Month 2",
    title: "Home Comfort Pack (Month 2)",
    desc: "14 timeless family-favorite dinners plus 10 hearty soups, sides & bases for Month 2.",
    dishes: {
      rice: [
        {
          id: "en_p1_r_wildrice", name: "Herbed Wild Rice Pilaf", tag: "Whole Grain",
          ingredients: [
            { name: "Wild Rice Blend", qty: 1, unit: "cup", cat: "Pantry & Grains" },
            { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Simmer wild rice blend in broth until tender and nutty, then fluff with butter and parsley."
        }
      ],
      soup: [
        {
          id: "en_p1_s_french_onion", name: "Savory French Onion Soup", tag: "Classic",
          ingredients: [
            { name: "Onion", qty: 2, unit: "ea", cat: "Produce" },
            { name: "Butter", qty: 1.5, unit: "tbsp", cat: "Dairy & Eggs" },
            { name: "Chicken or Veggie Broth", qty: 3, unit: "cups", cat: "Pantry & Grains" }
          ],
          steps: "Caramelize thinly sliced onions slowly in butter, add broth and thyme, and simmer 15 minutes."
        },
        {
          id: "en_p1_s_potato_leek", name: "Velvety Potato & Onion Soup", tag: "Comfort",
          ingredients: [
            { name: "Yukon Gold Potatoes", qty: 1, unit: "lb", cat: "Produce" },
            { name: "Onion", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" },
            { name: "Milk", qty: 0.5, unit: "cup", cat: "Dairy & Eggs" }
          ],
          steps: "Simmer sautéed onion and diced potatoes in broth until soft, blend smooth, and stir in warm milk."
        },
        {
          id: "en_p1_s_wedge_salad", name: "Crisp Wedge & Tomato Salad", tag: "Fresh",
          ingredients: [
            { name: "Romaine Lettuce", qty: 1, unit: "head", cat: "Produce" },
            { name: "Cherry Tomatoes", qty: 8, unit: "ea", cat: "Produce" },
            { name: "Greek Yogurt", qty: 3, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Serve crisp lettuce wedges topped with halved tomatoes, herbs, and creamy yogurt-chive dressing."
        },
        {
          id: "en_p1_s_tortilla_soup", name: "Mild Chicken Tortilla Soup", tag: "Tex-Mex",
          ingredients: [
            { name: "Chicken Breast", qty: 0.5, unit: "lb", cat: "Meat & Seafood" },
            { name: "Crushed Tomatoes", qty: 0.5, unit: "can", cat: "Pantry & Grains" },
            { name: "Black Beans", qty: 0.5, unit: "can", cat: "Pantry & Grains" },
            { name: "Sweet Corn", qty: 0.75, unit: "cup", cat: "Pantry & Grains" }
          ],
          steps: "Simmer shredded chicken, black beans, corn, and tomatoes in cumin-spiced broth for 15 minutes."
        }
      ],
      main: [
        {
          id: "en_p1_m_meatloaf", name: "Glazed Turkey Meatloaf", tag: "American",
          ingredients: [
            { name: "Ground Turkey", qty: 0.85, unit: "lb", cat: "Meat & Seafood" },
            { name: "Eggs", qty: 1, unit: "ea", cat: "Dairy & Eggs" },
            { name: "Rolled Oats", qty: 0.5, unit: "cup", cat: "Pantry & Grains" },
            { name: "Marinara Sauce", qty: 0.5, unit: "cup", cat: "Pantry & Grains" }
          ],
          steps: "Combine turkey, oats, egg, garlic, and seasoning; shape into a loaf, glaze with marinara, and bake 40 minutes at 375°F."
        },
        {
          id: "en_p1_m_chicken_parm", name: "Crispy Baked Chicken Parmesan", tag: "Italian",
          ingredients: [
            { name: "Chicken Breast", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Marinara Sauce", qty: 0.75, unit: "cup", cat: "Pantry & Grains" },
            { name: "Mozzarella Cheese", qty: 4, unit: "oz", cat: "Dairy & Eggs" },
            { name: "Parmesan Cheese", qty: 3, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Coat chicken with parmesan crumbs, bake 18 minutes at 400°F, top with marinara and mozzarella, and melt 4 minutes."
        },
        {
          id: "en_p1_m_maple_salmon", name: "Maple Dijon Glazed Salmon", tag: "Seafood",
          ingredients: [
            { name: "Salmon Fillets", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Dijon Mustard", qty: 1.5, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Honey", qty: 1.5, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" }
          ],
          steps: "Brush salmon with dijon, honey (or maple), and minced garlic; bake at 400°F for 13 minutes."
        },
        {
          id: "en_p1_m_beef_stroganoff", name: "Skillet Beef & Mushroom Stroganoff", tag: "Comfort",
          ingredients: [
            { name: "Beef Strips", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Mushrooms", qty: 6, unit: "oz", cat: "Produce" },
            { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Greek Yogurt", qty: 0.3, unit: "cup", cat: "Dairy & Eggs" }
          ],
          steps: "Sear beef and mushrooms with onion, simmer in broth 8 minutes, then remove from heat and swirl in yogurt or sour cream."
        },
        {
          id: "en_p1_m_shepherds_pie", name: "Cozy Skillet Shepherd's Pie", tag: "Comfort",
          ingredients: [
            { name: "Ground Beef", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Yukon Gold Potatoes", qty: 1, unit: "lb", cat: "Produce" },
            { name: "Carrots", qty: 2, unit: "ea", cat: "Produce" },
            { name: "Sweet Corn", qty: 0.75, unit: "cup", cat: "Pantry & Grains" }
          ],
          steps: "Simmer browned beef, carrots, and corn in gravy, spread mashed potatoes on top, and broil 5 minutes until golden."
        },
        {
          id: "en_p1_m_pork_apple", name: "Skillet Apple Cider Pork Chops", tag: "Meat",
          ingredients: [
            { name: "Pork Chops", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Apples", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Butter", qty: 1.5, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Sear pork chops and sauté sliced apples and onion in butter with thyme until caramelized and tender."
        },
        {
          id: "en_p1_m_baked_ziti", name: "Easy Cheesy Baked Ziti", tag: "Italian",
          ingredients: [
            { name: "Penne or Ziti Pasta", qty: 6, unit: "oz", cat: "Pantry & Grains" },
            { name: "Marinara Sauce", qty: 1.5, unit: "cups", cat: "Pantry & Grains" },
            { name: "Mozzarella Cheese", qty: 4, unit: "oz", cat: "Dairy & Eggs" },
            { name: "Ricotta or Cottage Cheese", qty: 0.5, unit: "cup", cat: "Dairy & Eggs" }
          ],
          steps: "Toss boiled pasta with marinara and ricotta, top with mozzarella, and bake 18 minutes at 375°F until bubbly."
        },
        {
          id: "en_p1_m_tilapia_parmesan", name: "Crispy Parmesan Crusted Tilapia", tag: "Seafood",
          ingredients: [
            { name: "Tilapia Fillets", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Parmesan Cheese", qty: 4, unit: "tbsp", cat: "Dairy & Eggs" },
            { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Brush fish with melted butter, top with parmesan and paprika, and bake at 400°F for 12 minutes."
        },
        {
          id: "en_p1_m_chicken_potpie", name: "Skillet Chicken & Veggie Pot Pie", tag: "Comfort",
          ingredients: [
            { name: "Chicken Breast", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Carrots", qty: 2, unit: "ea", cat: "Produce" },
            { name: "Celery", qty: 2, unit: "stalks", cat: "Produce" },
            { name: "Milk", qty: 0.75, unit: "cup", cat: "Dairy & Eggs" },
            { name: "Butter", qty: 2, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Simmer diced chicken and veggies in a creamy butter-broth-milk sauce and serve with toasted bread or biscuits."
        },
        {
          id: "en_p1_m_salisbury_steak", name: "Mushroom Gravy Beef Patties", tag: "Classic",
          ingredients: [
            { name: "Ground Beef", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Mushrooms", qty: 6, unit: "oz", cat: "Produce" },
            { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Chicken or Veggie Broth", qty: 1, unit: "cup", cat: "Pantry & Grains" }
          ],
          steps: "Sear seasoned beef patties, then simmer 8 minutes in a savory browned mushroom and onion gravy."
        },
        {
          id: "en_p1_m_stuffed_zucchini", name: "Italian Turkey Stuffed Zucchini", tag: "Healthy",
          ingredients: [
            { name: "Zucchini", qty: 2, unit: "ea", cat: "Produce" },
            { name: "Ground Turkey", qty: 0.6, unit: "lb", cat: "Meat & Seafood" },
            { name: "Marinara Sauce", qty: 0.75, unit: "cup", cat: "Pantry & Grains" },
            { name: "Mozzarella Cheese", qty: 3, unit: "oz", cat: "Dairy & Eggs" }
          ],
          steps: "Scoop halved zucchinis, fill with sautéed turkey and marinara, top with cheese, and bake 22 minutes at 400°F."
        },
        {
          id: "en_p1_m_honey_chicken_thighs", name: "Garlic Honey Glazed Chicken", tag: "Poultry",
          ingredients: [
            { name: "Chicken Thighs", qty: 1, unit: "lb", cat: "Meat & Seafood" },
            { name: "Honey", qty: 2, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Soy Sauce", qty: 2, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Garlic", qty: 3, unit: "cloves", cat: "Produce" }
          ],
          steps: "Pan-sear chicken thighs until crisp, then simmer in garlic, honey, soy sauce, and vinegar until sticky and tender."
        },
        {
          id: "en_p1_m_turkey_burgers", name: "Juicy Avocado Turkey Burgers", tag: "American",
          ingredients: [
            { name: "Ground Turkey", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Avocado", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Romaine Lettuce", qty: 0.5, unit: "head", cat: "Produce" },
            { name: "Burger Buns", qty: 2, unit: "ea", cat: "Pantry & Grains" }
          ],
          steps: "Grill or pan-sear seasoned turkey patties 5 minutes per side and serve with crisp lettuce and sliced avocado."
        },
        {
          id: "en_p1_m_eggplant_parm", name: "Sheet-Pan Eggplant Parmesan", tag: "Vegetarian",
          ingredients: [
            { name: "Eggplant", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Marinara Sauce", qty: 1, unit: "cup", cat: "Pantry & Grains" },
            { name: "Mozzarella Cheese", qty: 4, unit: "oz", cat: "Dairy & Eggs" },
            { name: "Parmesan Cheese", qty: 3, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Roast olive-oiled eggplant rounds at 425°F for 18 minutes, top with marinara and melted cheeses."
        }
      ],
      side: [
        {
          id: "en_p1_b_mac_cheese", name: "Quick Stovetop Cheddar Mac", tag: "Comfort",
          ingredients: [
            { name: "Penne or Elbow Pasta", qty: 4, unit: "oz", cat: "Pantry & Grains" },
            { name: "Cheddar Cheese", qty: 0.5, unit: "cup", cat: "Dairy & Eggs" },
            { name: "Milk", qty: 0.3, unit: "cup", cat: "Dairy & Eggs" }
          ],
          steps: "Toss hot cooked pasta with warm milk, butter, and shredded sharp cheddar until silky."
        },
        {
          id: "en_p1_b_roasted_beets", name: "Honey Roasted Carrots & Parsnips", tag: "Veggie",
          ingredients: [
            { name: "Carrots", qty: 3, unit: "ea", cat: "Produce" },
            { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Honey", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Roast carrots at 425°F for 20 minutes with olive oil, honey, and thyme."
        },
        {
          id: "en_p1_b_cucumber_tomato", name: "Tomato & Herb Vinegar Salad", tag: "Fresh",
          ingredients: [
            { name: "Cherry Tomatoes", qty: 10, unit: "ea", cat: "Produce" },
            { name: "Cucumber", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Toss tomatoes and cucumber with red wine vinegar, olive oil, and dried oregano."
        },
        {
          id: "en_p1_b_peas_butter", name: "Mint Buttered Green Peas", tag: "Quick",
          ingredients: [
            { name: "Frozen Green Peas", qty: 1.5, unit: "cups", cat: "Produce" },
            { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Warm sweet green peas in a splash of water for 3 minutes, drain, and toss with butter and salt."
        },
        {
          id: "en_p1_b_baked_apples", name: "Cinnamon Sautéed Apples", tag: "Warm Side",
          ingredients: [
            { name: "Apples", qty: 2, unit: "ea", cat: "Produce" },
            { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Sauté sliced apples in butter and cinnamon for 6 minutes until lightly tender."
        }
      ]
    }
  },

  {
    id: "quick15",
    codes: ["QUICK15", "FAST15", "EASY15"],
    badge: "⚡ 15-Min Fast",
    title: "15-Minute Weeknight Pack",
    desc: "14 ultra-fast one-pan dinners & bowls for busy evenings, plus 8 quick soups & sides.",
    dishes: {
      rice: [
        {
          id: "en_p2_r_cilantro_lime", name: "Cilantro Lime Rice", tag: "10-Min",
          ingredients: [
            { name: "Jasmine Rice", qty: 1.5, unit: "cups", cat: "Pantry & Grains" },
            { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
          ],
          steps: "Fluff warm rice with fresh lime or lemon juice, olive oil, and chopped herbs."
        }
      ],
      soup: [
        {
          id: "en_p2_s_eggdrop", name: "5-Minute Golden Egg Drop Soup", tag: "5-Min",
          ingredients: [
            { name: "Chicken or Veggie Broth", qty: 3, unit: "cups", cat: "Pantry & Grains" },
            { name: "Eggs", qty: 2, unit: "ea", cat: "Dairy & Eggs" },
            { name: "Green Onions", qty: 2, unit: "stalks", cat: "Produce" }
          ],
          steps: "Simmer seasoned broth with sesame oil, swirl in beaten eggs slowly for silky ribbons, and top with scallions."
        },
        {
          id: "en_p2_s_blackbean_quick", name: "10-Minute Black Bean Soup", tag: "10-Min",
          ingredients: [
            { name: "Black Beans", qty: 1, unit: "can", cat: "Pantry & Grains" },
            { name: "Salsa", qty: 0.5, unit: "cup", cat: "Pantry & Grains" },
            { name: "Chicken or Veggie Broth", qty: 1.5, unit: "cups", cat: "Pantry & Grains" }
          ],
          steps: "Simmer black beans, salsa, and broth for 8 minutes; mash half the beans for a creamy texture."
        },
        {
          id: "en_p2_s_arugula_pear", name: "Lemon Parmesan Arugula Salad", tag: "5-Min",
          ingredients: [
            { name: "Mixed Greens", qty: 4, unit: "oz", cat: "Produce" },
            { name: "Parmesan Cheese", qty: 2, unit: "tbsp", cat: "Dairy & Eggs" },
            { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
          ],
          steps: "Toss peppery greens with olive oil, fresh lemon juice, and shaved parmesan."
        }
      ],
      main: [
        {
          id: "en_p2_m_shrimp_stirfry", name: "12-Min Garlic Shrimp Stir-Fry", tag: "15-Min",
          ingredients: [
            { name: "Shrimp (Peeled)", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Bell Peppers", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Broccoli", qty: 0.5, unit: "head", cat: "Produce" },
            { name: "Soy Sauce", qty: 2.5, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Stir-fry broccoli and peppers 4 minutes, add shrimp and garlic-soy sauce, and cook 3 minutes until pink."
        },
        {
          id: "en_p2_m_chicken_quesadilla", name: "Crispy Chicken & Cheese Quesadilla", tag: "10-Min",
          ingredients: [
            { name: "Chicken Breast", qty: 0.6, unit: "lb", cat: "Meat & Seafood" },
            { name: "Tortillas", qty: 4, unit: "ea", cat: "Pantry & Grains" },
            { name: "Cheddar Cheese", qty: 1, unit: "cup", cat: "Dairy & Eggs" },
            { name: "Salsa", qty: 0.5, unit: "cup", cat: "Pantry & Grains" }
          ],
          steps: "Cook diced chicken with cumin, fold inside tortillas with cheddar, and toast 2 minutes per side until melted."
        },
        {
          id: "en_p2_m_tuna_melt", name: "Toasted Sourdough Tuna Melts", tag: "10-Min",
          ingredients: [
            { name: "Canned Tuna", qty: 2, unit: "cans", cat: "Meat & Seafood" },
            { name: "Sourdough Bread", qty: 4, unit: "slices", cat: "Pantry & Grains" },
            { name: "Cheddar Cheese", qty: 4, unit: "oz", cat: "Dairy & Eggs" },
            { name: "Celery", qty: 1, unit: "stalk", cat: "Produce" }
          ],
          steps: "Mix drained tuna with diced celery and yogurt or mayo, pile on bread with cheddar, and broil 4 minutes."
        },
        {
          id: "en_p2_m_pesto_pasta", name: "15-Min Pesto Shrimp Pasta", tag: "15-Min",
          ingredients: [
            { name: "Spaghetti Pasta", qty: 6, unit: "oz", cat: "Pantry & Grains" },
            { name: "Shrimp (Peeled)", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Basil Pesto", qty: 3, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Cherry Tomatoes", qty: 8, unit: "ea", cat: "Produce" }
          ],
          steps: "Cook pasta while searing shrimp and tomatoes; toss everything together with basil pesto."
        },
        {
          id: "en_p2_m_fried_rice", name: "Quick Chicken & Veggie Fried Rice", tag: "15-Min",
          ingredients: [
            { name: "Chicken Breast", qty: 0.6, unit: "lb", cat: "Meat & Seafood" },
            { name: "Eggs", qty: 2, unit: "ea", cat: "Dairy & Eggs" },
            { name: "Frozen Green Peas", qty: 0.75, unit: "cup", cat: "Produce" },
            { name: "Soy Sauce", qty: 3, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Stir-fry diced chicken, scramble eggs in the same pan, then toss with cooked rice, peas, and soy sauce."
        },
        {
          id: "en_p2_m_caprese_chicken", name: "Balsamic Caprese Chicken Skillet", tag: "15-Min",
          ingredients: [
            { name: "Chicken Breast", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Cherry Tomatoes", qty: 10, unit: "ea", cat: "Produce" },
            { name: "Mozzarella Cheese", qty: 4, unit: "oz", cat: "Dairy & Eggs" },
            { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Pan-sear chicken cutlets, top with mozzarella and blistered tomatoes, cover 2 minutes, and drizzle balsamic."
        },
        {
          id: "en_p2_m_shakshuka", name: "15-Min Skillet Shakshuka Eggs", tag: "15-Min", isSoupy: true,
          ingredients: [
            { name: "Eggs", qty: 4, unit: "ea", cat: "Dairy & Eggs" },
            { name: "Crushed Tomatoes", qty: 1, unit: "can", cat: "Pantry & Grains" },
            { name: "Bell Peppers", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Feta Cheese", qty: 2, unit: "oz", cat: "Dairy & Eggs" }
          ],
          steps: "Simmer peppers and spiced tomatoes, crack eggs into the sauce, cover 5 minutes until set, and crumble feta."
        },
        {
          id: "en_p2_m_salmon_cakes", name: "Crispy Pan-Seared Salmon Patties", tag: "15-Min",
          ingredients: [
            { name: "Canned or Fresh Salmon", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Eggs", qty: 1, unit: "ea", cat: "Dairy & Eggs" },
            { name: "Green Onions", qty: 2, unit: "stalks", cat: "Produce" },
            { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
          ],
          steps: "Mix flaked salmon, egg, scallions, and mustard into 4 patties; pan-sear 3 minutes per side until crisp."
        },
        {
          id: "en_p2_m_ground_beef_bowl", name: "15-Min Korean Ground Beef Bowl", tag: "15-Min",
          ingredients: [
            { name: "Ground Beef", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Soy Sauce", qty: 3, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Garlic", qty: 3, unit: "cloves", cat: "Produce" },
            { name: "Green Onions", qty: 3, unit: "stalks", cat: "Produce" }
          ],
          steps: "Brown ground beef with garlic and ginger, stir in soy sauce, honey, and sesame oil, and serve over rice."
        },
        {
          id: "en_p2_m_tortellini_spinach", name: "10-Min Spinach & Sausage Pasta", tag: "10-Min",
          ingredients: [
            { name: "Chicken or Pork Sausage", qty: 0.6, unit: "lb", cat: "Meat & Seafood" },
            { name: "Penne or Ziti Pasta", qty: 6, unit: "oz", cat: "Pantry & Grains" },
            { name: "Baby Spinach", qty: 4, unit: "oz", cat: "Produce" },
            { name: "Parmesan Cheese", qty: 3, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Brown sliced sausage, toss with boiled pasta, garlic, olive oil, baby spinach, and grated parmesan."
        },
        {
          id: "en_p2_m_frittata", name: "Spinach, Mushroom & Feta Frittata", tag: "15-Min",
          ingredients: [
            { name: "Eggs", qty: 6, unit: "ea", cat: "Dairy & Eggs" },
            { name: "Baby Spinach", qty: 3, unit: "oz", cat: "Produce" },
            { name: "Mushrooms", qty: 5, unit: "oz", cat: "Produce" },
            { name: "Feta Cheese", qty: 2, unit: "oz", cat: "Dairy & Eggs" }
          ],
          steps: "Sauté mushrooms and spinach, pour in whisked eggs and feta, and cook covered 7 minutes until fluffy."
        },
        {
          id: "en_p2_m_blackbean_tacos", name: "10-Min Crispy Black Bean Tacos", tag: "Plant-Based",
          ingredients: [
            { name: "Black Beans", qty: 1, unit: "can", cat: "Pantry & Grains" },
            { name: "Tortillas", qty: 4, unit: "ea", cat: "Pantry & Grains" },
            { name: "Avocado", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Cheddar Cheese", qty: 0.5, unit: "cup", cat: "Dairy & Eggs" }
          ],
          steps: "Warm spiced black beans, fold into tortillas with cheddar, pan-crisp 2 minutes per side, and top with avocado."
        },
        {
          id: "en_p2_m_lemon_garlic_cod", name: "12-Min Pan-Seared Lemon Cod", tag: "Seafood",
          ingredients: [
            { name: "Cod Fillets", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Butter", qty: 1.5, unit: "tbsp", cat: "Dairy & Eggs" },
            { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" },
            { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
          ],
          steps: "Sear patted-dry cod in butter for 3 minutes per side, basting with garlic and fresh lemon juice."
        },
        {
          id: "en_p2_m_chicken_salad_wrap", name: "Mediterranean Chicken Pita Wraps", tag: "10-Min",
          ingredients: [
            { name: "Chicken Breast", qty: 0.6, unit: "lb", cat: "Meat & Seafood" },
            { name: "Pita Bread", qty: 2, unit: "ea", cat: "Pantry & Grains" },
            { name: "Hummus", qty: 4, unit: "tbsp", cat: "Dairy & Eggs" },
            { name: "Cucumber", qty: 0.5, unit: "ea", cat: "Produce" }
          ],
          steps: "Stuff warm pita bread with seared spiced chicken strips, creamy hummus, cucumber, and crisp greens."
        }
      ],
      side: [
        {
          id: "en_p2_b_edamame", name: "Sea Salt Steamed Edamame", tag: "5-Min",
          ingredients: [{ name: "Frozen Edamame", qty: 1.5, unit: "cups", cat: "Produce" }],
          steps: "Steam edamame for 4 minutes and toss with flaky sea salt and a drop of sesame oil."
        },
        {
          id: "en_p2_b_snap_peas", name: "Sesame Sugar Snap Peas", tag: "5-Min",
          ingredients: [
            { name: "Sugar Snap Peas", qty: 6, unit: "oz", cat: "Produce" },
            { name: "Sesame Oil", qty: 1, unit: "tsp", cat: "Pantry & Grains" }
          ],
          steps: "Flash-sauté snap peas 3 minutes over high heat until bright green and crisp-tender."
        },
        {
          id: "en_p2_b_cottage_tomato", name: "Chive Cottage Cheese & Tomatoes", tag: "Protein",
          ingredients: [
            { name: "Cottage Cheese", qty: 0.75, unit: "cup", cat: "Dairy & Eggs" },
            { name: "Cherry Tomatoes", qty: 6, unit: "ea", cat: "Produce" }
          ],
          steps: "Top creamy cottage cheese with halved cherry tomatoes, cracked black pepper, and olive oil."
        },
        {
          id: "en_p2_b_apple_walnut", name: "Crisp Apple & Nut Slices", tag: "No-Cook",
          ingredients: [
            { name: "Apples", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Mixed Nuts", qty: 2, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Serve crisp apple slices alongside toasted nuts for a zero-prep crunchy side."
        }
      ]
    }
  },

  {
    id: "seasonal_winter",
    codes: ["WINTER26", "WARM3", "COZY3"],
    badge: "❄️ Month 3·Cozy",
    title: "Cozy Winter & Stew Pack (Month 3)",
    desc: "14 warming braises, roasts, and hearty skillets plus 9 comforting winter soups & sides.",
    dishes: {
      rice: [
        {
          id: "en_p3_r_polenta", name: "Creamy Parmesan Polenta", tag: "Cozy",
          ingredients: [
            { name: "Polenta or Cornmeal", qty: 0.75, unit: "cup", cat: "Pantry & Grains" },
            { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" },
            { name: "Parmesan Cheese", qty: 3, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Whisk polenta into simmering water or broth until thick and creamy; finish with butter and parmesan."
        }
      ],
      soup: [
        {
          id: "en_p3_s_splitpea", name: "Hearty Split Pea & Carrot Soup", tag: "Winter",
          ingredients: [
            { name: "Split Peas", qty: 0.75, unit: "cup", cat: "Pantry & Grains" },
            { name: "Carrots", qty: 2, unit: "ea", cat: "Produce" },
            { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Chicken or Veggie Broth", qty: 3.5, unit: "cups", cat: "Pantry & Grains" }
          ],
          steps: "Simmer split peas, carrots, and onion in broth for 35 minutes until thick and velvety."
        },
        {
          id: "en_p3_s_beef_barley", name: "Warming Beef & Barley Soup", tag: "Winter",
          ingredients: [
            { name: "Beef Stew Meat", qty: 0.5, unit: "lb", cat: "Meat & Seafood" },
            { name: "Barley", qty: 0.5, unit: "cup", cat: "Pantry & Grains" },
            { name: "Carrots", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Celery", qty: 2, unit: "stalks", cat: "Produce" }
          ],
          steps: "Brown beef cubes, add barley, veggies, and broth, and simmer 35 minutes until tender."
        },
        {
          id: "en_p3_s_cauliflower_soup", name: "Roasted Garlic Cauliflower Soup", tag: "Cozy",
          ingredients: [
            { name: "Cauliflower", qty: 1, unit: "head", cat: "Produce" },
            { name: "Garlic", qty: 4, unit: "cloves", cat: "Produce" },
            { name: "Chicken or Veggie Broth", qty: 3, unit: "cups", cat: "Pantry & Grains" }
          ],
          steps: "Simmer cauliflower and garlic in broth 15 minutes, then blend creamy with butter and black pepper."
        },
        {
          id: "en_p3_s_clam_chowder", name: "Creamy Coastal Clam Chowder", tag: "Seafood",
          ingredients: [
            { name: "Canned Clams", qty: 1, unit: "can", cat: "Meat & Seafood" },
            { name: "Yukon Gold Potatoes", qty: 0.75, unit: "lb", cat: "Produce" },
            { name: "Celery", qty: 2, unit: "stalks", cat: "Produce" },
            { name: "Milk", qty: 1, unit: "cup", cat: "Dairy & Eggs" }
          ],
          steps: "Simmer diced potatoes and celery in clam juice and broth until tender; stir in clams and warm milk."
        }
      ],
      main: [
        {
          id: "en_p3_m_pot_roast", name: "Slow-Simmered Beef Pot Roast", tag: "Winter", isSoupy: true,
          ingredients: [
            { name: "Beef Chuck Roast", qty: 1, unit: "lb", cat: "Meat & Seafood" },
            { name: "Carrots", qty: 2, unit: "ea", cat: "Produce" },
            { name: "Yukon Gold Potatoes", qty: 0.75, unit: "lb", cat: "Produce" },
            { name: "Onion", qty: 1, unit: "ea", cat: "Produce" }
          ],
          steps: "Sear beef roast, add broth, garlic, rosemary, carrots, and potatoes, and braise covered until fork-tender."
        },
        {
          id: "en_p3_m_chicken_dumplings", name: "Cozy Chicken & Herb Stew", tag: "Winter", isSoupy: true,
          ingredients: [
            { name: "Chicken Thighs", qty: 0.85, unit: "lb", cat: "Meat & Seafood" },
            { name: "Carrots", qty: 2, unit: "ea", cat: "Produce" },
            { name: "Celery", qty: 2, unit: "stalks", cat: "Produce" },
            { name: "Chicken or Veggie Broth", qty: 2.5, unit: "cups", cat: "Pantry & Grains" }
          ],
          steps: "Simmer chicken thighs with carrots, celery, thyme, and broth 25 minutes until rich and comforting."
        },
        {
          id: "en_p3_m_white_chicken_chili", name: "Creamy White Bean Chicken Chili", tag: "Comfort", isSoupy: true,
          ingredients: [
            { name: "Chicken Breast", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Cannellini Beans", qty: 1, unit: "can", cat: "Pantry & Grains" },
            { name: "Sweet Corn", qty: 1, unit: "cup", cat: "Pantry & Grains" },
            { name: "Chicken or Veggie Broth", qty: 2, unit: "cups", cat: "Pantry & Grains" }
          ],
          steps: "Simmer shredded chicken, white beans, corn, cumin, and broth for 20 minutes; top with avocado."
        },
        {
          id: "en_p3_m_pork_ragu", name: "Braised Pork & Tomato Ragu", tag: "Italian",
          ingredients: [
            { name: "Pork Shoulder or Tenderloin", qty: 0.85, unit: "lb", cat: "Meat & Seafood" },
            { name: "Crushed Tomatoes", qty: 1, unit: "can", cat: "Pantry & Grains" },
            { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Penne or Ziti Pasta", qty: 6, unit: "oz", cat: "Pantry & Grains" }
          ],
          steps: "Brown pork, simmer with tomatoes, garlic, and Italian herbs until tender, and toss over warm pasta."
        },
        {
          id: "en_p3_m_chicken_marsala", name: "Savory Mushroom Chicken Marsala", tag: "Italian",
          ingredients: [
            { name: "Chicken Breast", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Mushrooms", qty: 8, unit: "oz", cat: "Produce" },
            { name: "Butter", qty: 2, unit: "tbsp", cat: "Dairy & Eggs" },
            { name: "Chicken or Veggie Broth", qty: 0.75, unit: "cup", cat: "Pantry & Grains" }
          ],
          steps: "Sear chicken cutlets, brown mushrooms in butter, and simmer in savory broth-garlic pan sauce."
        },
        {
          id: "en_p3_m_sausage_lentil", name: "Warm French Lentil & Sausage Skillet", tag: "Hearty", isSoupy: true,
          ingredients: [
            { name: "Chicken or Pork Sausage", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Red or Brown Lentils", qty: 0.75, unit: "cup", cat: "Pantry & Grains" },
            { name: "Carrots", qty: 2, unit: "ea", cat: "Produce" },
            { name: "Kale", qty: 2, unit: "cups", cat: "Produce" }
          ],
          steps: "Brown sausage, simmer lentils and carrots in broth for 20 minutes, and fold in chopped kale."
        },
        {
          id: "en_p3_m_fish_stew", name: "Mediterranean Tomato Fish Stew", tag: "Seafood", isSoupy: true,
          ingredients: [
            { name: "Cod Fillets", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Crushed Tomatoes", qty: 1, unit: "can", cat: "Pantry & Grains" },
            { name: "Garlic", qty: 3, unit: "cloves", cat: "Produce" },
            { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" }
          ],
          steps: "Simmer garlic, onion, tomatoes, and broth 12 minutes, then poach chunks of cod gently for 5 minutes."
        },
        {
          id: "en_p3_m_goulash", name: "One-Pot American Beef Goulash", tag: "Comfort",
          ingredients: [
            { name: "Ground Beef", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Penne or Elbow Pasta", qty: 6, unit: "oz", cat: "Pantry & Grains" },
            { name: "Crushed Tomatoes", qty: 1, unit: "can", cat: "Pantry & Grains" },
            { name: "Bell Peppers", qty: 1, unit: "ea", cat: "Produce" }
          ],
          steps: "Brown beef and peppers with paprika, add tomatoes, broth, and dry pasta, and simmer 14 minutes until tender."
        },
        {
          id: "en_p3_m_roasted_chicken_root", name: "Sheet-Pan Chicken & Root Veggies", tag: "Winter",
          ingredients: [
            { name: "Chicken Thighs", qty: 1, unit: "lb", cat: "Meat & Seafood" },
            { name: "Sweet Potatoes", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Carrots", qty: 2, unit: "ea", cat: "Produce" },
            { name: "Brussels Sprouts", qty: 6, unit: "oz", cat: "Produce" }
          ],
          steps: "Roast seasoned chicken thighs surrounded by sweet potatoes, carrots, and Brussels sprouts at 425°F for 30 minutes."
        },
        {
          id: "en_p3_m_lasagna_skillet", name: "30-Min One-Pan Skillet Lasagna", tag: "Italian",
          ingredients: [
            { name: "Ground Beef", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Marinara Sauce", qty: 1.5, unit: "cups", cat: "Pantry & Grains" },
            { name: "Penne or Ziti Pasta", qty: 6, unit: "oz", cat: "Pantry & Grains" },
            { name: "Ricotta or Cottage Cheese", qty: 0.5, unit: "cup", cat: "Dairy & Eggs" },
            { name: "Mozzarella Cheese", qty: 3, unit: "oz", cat: "Dairy & Eggs" }
          ],
          steps: "Simmer beef, marinara, and pasta in one skillet, dollop with ricotta and mozzarella, and cover 3 minutes."
        },
        {
          id: "en_p3_m_butternut_pasta", name: "Creamy Sage Butternut Pasta", tag: "Vegetarian",
          ingredients: [
            { name: "Butternut Squash", qty: 1, unit: "lb", cat: "Produce" },
            { name: "Penne or Ziti Pasta", qty: 6, unit: "oz", cat: "Pantry & Grains" },
            { name: "Parmesan Cheese", qty: 4, unit: "tbsp", cat: "Dairy & Eggs" },
            { name: "Butter", qty: 1.5, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Blend roasted or simmered squash with butter and pasta water into a silky sauce and toss with pasta and parmesan."
        },
        {
          id: "en_p3_m_cabbage_roll_skillet", name: "Unstuffed Beef & Cabbage Skillet", tag: "Comfort",
          ingredients: [
            { name: "Ground Beef", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Cabbage", qty: 10, unit: "oz", cat: "Produce" },
            { name: "Crushed Tomatoes", qty: 1, unit: "can", cat: "Pantry & Grains" },
            { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" }
          ],
          steps: "Brown beef and onion, fold in chopped cabbage and crushed tomatoes, and simmer covered 18 minutes."
        },
        {
          id: "en_p3_m_shrimp_grits", name: "Southern Garlic Shrimp & Polenta", tag: "Southern",
          ingredients: [
            { name: "Shrimp (Peeled)", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Polenta or Cornmeal", qty: 0.75, unit: "cup", cat: "Pantry & Grains" },
            { name: "Cheddar Cheese", qty: 0.5, unit: "cup", cat: "Dairy & Eggs" },
            { name: "Butter", qty: 2, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Serve paprika-garlic butter shrimp right over a warm bowl of creamy cheddar polenta."
        },
        {
          id: "en_p3_m_chickpea_stew", name: "Moroccan Spiced Chickpea Stew", tag: "Plant-Based", isSoupy: true,
          ingredients: [
            { name: "Chickpeas", qty: 1, unit: "can", cat: "Pantry & Grains" },
            { name: "Sweet Potatoes", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Crushed Tomatoes", qty: 0.5, unit: "can", cat: "Pantry & Grains" },
            { name: "Baby Spinach", qty: 3, unit: "oz", cat: "Produce" }
          ],
          steps: "Simmer cubed sweet potato, chickpeas, tomatoes, cumin, and cinnamon 20 minutes; wilt spinach at the end."
        }
      ],
      side: [
        {
          id: "en_p3_b_roasted_squash", name: "Maple Roasted Butternut Squash", tag: "Winter",
          ingredients: [
            { name: "Butternut Squash", qty: 0.75, unit: "lb", cat: "Produce" },
            { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Roast cubed butternut squash at 425°F for 22 minutes with olive oil, salt, and cinnamon."
        },
        {
          id: "en_p3_b_sauteed_kale", name: "Garlic Braised Kale", tag: "Greens",
          ingredients: [
            { name: "Kale", qty: 4, unit: "cups", cat: "Produce" },
            { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" }
          ],
          steps: "Sauté garlic in olive oil, add chopped kale and a splash of broth, and cover 4 minutes until tender."
        },
        {
          id: "en_p3_b_roasted_potatoes", name: "Rosemary Crispy Baby Potatoes", tag: "Comfort",
          ingredients: [
            { name: "Yukon Gold Potatoes", qty: 0.75, unit: "lb", cat: "Produce" },
            { name: "Olive Oil", qty: 1.5, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Roast halved potatoes with olive oil, garlic powder, and rosemary at 425°F for 25 minutes."
        },
        {
          id: "en_p3_b_warm_rolls", name: "Warm Buttered Dinner Rolls", tag: "Bakery",
          ingredients: [
            { name: "Sourdough Bread", qty: 2, unit: "slices", cat: "Pantry & Grains" },
            { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Warm crusty bread in the oven for 4 minutes to soak up hearty winter soups and stews."
        }
      ]
    }
  },

  {
    id: "global_fresh",
    codes: ["GLOBAL3", "WORLD3", "FRESH3"],
    badge: "🌍 Global & Fresh",
    title: "Global & Light Bowls Pack",
    desc: "14 vibrant Mediterranean, Asian & fresh bowl dinners plus 8 light soups & sides.",
    dishes: {
      rice: [
        {
          id: "en_p4_r_cauli_rice", name: "Garlic Herb Cauliflower Rice", tag: "Low-Carb",
          ingredients: [
            { name: "Cauliflower", qty: 0.5, unit: "head", cat: "Produce" },
            { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Pulse cauliflower into rice-sized grains and sauté 5 minutes in olive oil with garlic and salt."
        }
      ],
      soup: [
        {
          id: "en_p4_s_avgolemono", name: "Greek Lemon Chicken Orzo Soup", tag: "Mediterranean",
          ingredients: [
            { name: "Chicken Breast", qty: 0.5, unit: "lb", cat: "Meat & Seafood" },
            { name: "Orzo Pasta", qty: 0.5, unit: "cup", cat: "Pantry & Grains" },
            { name: "Lemon", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Chicken or Veggie Broth", qty: 3, unit: "cups", cat: "Pantry & Grains" }
          ],
          steps: "Simmer orzo and diced chicken in broth 10 minutes, then finish with bright fresh lemon juice."
        },
        {
          id: "en_p4_s_thai_coconut", name: "Light Coconut Ginger Veggie Soup", tag: "Asian",
          ingredients: [
            { name: "Coconut Milk", qty: 0.5, unit: "can", cat: "Pantry & Grains" },
            { name: "Mushrooms", qty: 5, unit: "oz", cat: "Produce" },
            { name: "Chicken or Veggie Broth", qty: 2, unit: "cups", cat: "Pantry & Grains" },
            { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
          ],
          steps: "Simmer broth, coconut milk, sliced mushrooms, and ginger 10 minutes; brighten with lime or lemon."
        },
        {
          id: "en_p4_s_med_chickpea", name: "Mediterranean Chickpea Salad", tag: "Fresh",
          ingredients: [
            { name: "Chickpeas", qty: 0.75, unit: "can", cat: "Pantry & Grains" },
            { name: "Cucumber", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Cherry Tomatoes", qty: 8, unit: "ea", cat: "Produce" },
            { name: "Feta Cheese", qty: 2, unit: "oz", cat: "Dairy & Eggs" }
          ],
          steps: "Toss rinsed chickpeas, cucumber, tomatoes, and feta with olive oil and lemon oregano dressing."
        }
      ],
      main: [
        {
          id: "en_p4_m_salmon_poke", name: "Fresh Salmon & Avocado Poke Bowl", tag: "Hawaiian",
          ingredients: [
            { name: "Salmon Fillets", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Avocado", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Cucumber", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Frozen Edamame", qty: 0.75, unit: "cup", cat: "Produce" },
            { name: "Soy Sauce", qty: 2, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Cube roasted or sushi-grade salmon and arrange over rice with avocado, cucumber, edamame, and sesame-soy drizzle."
        },
        {
          id: "en_p4_m_chicken_shawarma", name: "Sheet-Pan Chicken Shawarma Bowls", tag: "Middle Eastern",
          ingredients: [
            { name: "Chicken Thighs", qty: 0.85, unit: "lb", cat: "Meat & Seafood" },
            { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Cucumber", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Greek Yogurt", qty: 4, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Roast cumin-turmeric spiced chicken and onion at 425°F for 22 minutes; serve with cucumber and garlic yogurt."
        },
        {
          id: "en_p4_m_thai_basil_turkey", name: "Thai Basil Ground Turkey Skillet", tag: "Thai",
          ingredients: [
            { name: "Ground Turkey", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Bell Peppers", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Soy Sauce", qty: 2.5, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Garlic", qty: 3, unit: "cloves", cat: "Produce" }
          ],
          steps: "Sear ground turkey with garlic and diced bell pepper in soy-honey glaze; finish with fresh basil or green onions."
        },
        {
          id: "en_p4_m_greek_salmon_orzo", name: "Greek Lemon Salmon & Orzo", tag: "Mediterranean",
          ingredients: [
            { name: "Salmon Fillets", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Orzo Pasta", qty: 0.75, unit: "cup", cat: "Pantry & Grains" },
            { name: "Baby Spinach", qty: 3, unit: "oz", cat: "Produce" },
            { name: "Feta Cheese", qty: 2, unit: "oz", cat: "Dairy & Eggs" }
          ],
          steps: "Bake lemon-oregano salmon and serve over warm orzo tossed with baby spinach and crumbled feta."
        },
        {
          id: "en_p4_m_butter_chicken", name: "Easy Weeknight Butter Chicken", tag: "Indian",
          ingredients: [
            { name: "Chicken Thighs", qty: 0.85, unit: "lb", cat: "Meat & Seafood" },
            { name: "Crushed Tomatoes", qty: 0.75, unit: "can", cat: "Pantry & Grains" },
            { name: "Coconut Milk", qty: 0.5, unit: "can", cat: "Pantry & Grains" },
            { name: "Butter", qty: 1.5, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Sauté chicken in butter with mild curry spices, simmer 12 minutes in tomatoes and coconut milk."
        },
        {
          id: "en_p4_m_med_turkey_meatballs", name: "Greek Herb Turkey Meatballs", tag: "Mediterranean",
          ingredients: [
            { name: "Ground Turkey", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Feta Cheese", qty: 2, unit: "oz", cat: "Dairy & Eggs" },
            { name: "Cucumber", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Greek Yogurt", qty: 4, unit: "tbsp", cat: "Dairy & Eggs" }
          ],
          steps: "Bake oregano-garlic turkey meatballs at 400°F for 18 minutes and serve with cool cucumber-yogurt tzatziki."
        },
        {
          id: "en_p4_m_shrimp_pad_thai", name: "Skillet Shrimp Peanut Noodles", tag: "Asian",
          ingredients: [
            { name: "Shrimp (Peeled)", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Spaghetti Pasta", qty: 6, unit: "oz", cat: "Pantry & Grains" },
            { name: "Carrots", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Soy Sauce", qty: 2.5, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Toss warm noodles with seared shrimp, shredded carrots, and a savory soy-sesame-peanut sauce."
        },
        {
          id: "en_p4_m_cilantro_lime_chicken", name: "Cilantro Lime Chicken Burrito Bowl", tag: "Tex-Mex",
          ingredients: [
            { name: "Chicken Breast", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Black Beans", qty: 0.5, unit: "can", cat: "Pantry & Grains" },
            { name: "Sweet Corn", qty: 0.75, unit: "cup", cat: "Pantry & Grains" },
            { name: "Avocado", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Salsa", qty: 0.5, unit: "cup", cat: "Pantry & Grains" }
          ],
          steps: "Sear lime-marinated chicken and layer over rice with black beans, sweet corn, salsa, and avocado."
        },
        {
          id: "en_p4_m_sesame_ginger_pork", name: "Sesame Ginger Pork Stir-Fry", tag: "Asian",
          ingredients: [
            { name: "Pork Tenderloin", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Sugar Snap Peas", qty: 6, unit: "oz", cat: "Produce" },
            { name: "Carrots", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Soy Sauce", qty: 2.5, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Flash-sear thinly sliced pork with snap peas and carrots in a bright ginger-sesame-soy glaze."
        },
        {
          id: "en_p4_m_falafel_bowl", name: "Crispy Chickpea Mediterranean Bowl", tag: "Plant-Based",
          ingredients: [
            { name: "Chickpeas", qty: 1, unit: "can", cat: "Pantry & Grains" },
            { name: "Hummus", qty: 4, unit: "tbsp", cat: "Dairy & Eggs" },
            { name: "Cucumber", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Cherry Tomatoes", qty: 8, unit: "ea", cat: "Produce" },
            { name: "Mixed Greens", qty: 3, unit: "oz", cat: "Produce" }
          ],
          steps: "Roast cumin-spiced chickpeas at 425°F for 18 minutes until crunchy and serve over greens with hummus."
        },
        {
          id: "en_p4_m_steak_chimichurri", name: "Herb Chimichurri Steak Bowls", tag: "Latin",
          ingredients: [
            { name: "Sirloin Steak", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Bell Peppers", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Olive Oil", qty: 2, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" }
          ],
          steps: "Sear steak to medium-rare, slice thinly, and spoon garlicky herb-olive oil dressing over top."
        },
        {
          id: "en_p4_m_cod_coconut", name: "Coconut Lime Poached Cod", tag: "Seafood", isSoupy: true,
          ingredients: [
            { name: "Cod Fillets", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Coconut Milk", qty: 0.75, unit: "can", cat: "Pantry & Grains" },
            { name: "Baby Spinach", qty: 3, unit: "oz", cat: "Produce" },
            { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
          ],
          steps: "Simmer coconut milk with garlic and ginger, poach cod fillets gently 6 minutes, and wilt spinach."
        },
        {
          id: "en_p4_m_teriyaki_tofu_bowl", name: "Glazed Teriyaki Tofu & Broccoli Bowl", tag: "Plant-Based",
          ingredients: [
            { name: "Tofu", qty: 1, unit: "pack", cat: "Dairy & Eggs" },
            { name: "Broccoli", qty: 0.75, unit: "head", cat: "Produce" },
            { name: "Teriyaki Sauce", qty: 3, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Avocado", qty: 0.5, unit: "ea", cat: "Produce" }
          ],
          steps: "Bake or pan-crisp cubed tofu, glaze in teriyaki sauce, and serve with roasted broccoli and avocado."
        },
        {
          id: "en_p4_m_miso_salmon", name: "Sweet Miso Glazed Salmon", tag: "Japanese",
          ingredients: [
            { name: "Salmon Fillets", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
            { name: "Miso Paste", qty: 2, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Honey", qty: 1, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Green Onions", qty: 2, unit: "stalks", cat: "Produce" }
          ],
          steps: "Whisk miso, honey, and sesame oil; brush onto salmon and bake at 400°F for 13 minutes until caramelized."
        }
      ],
      side: [
        {
          id: "en_p4_b_tzatziki_pita", name: "Warm Pita & Cucumber Yogurt Dip", tag: "Mediterranean",
          ingredients: [
            { name: "Pita Bread", qty: 2, unit: "ea", cat: "Pantry & Grains" },
            { name: "Greek Yogurt", qty: 4, unit: "tbsp", cat: "Dairy & Eggs" },
            { name: "Cucumber", qty: 0.3, unit: "ea", cat: "Produce" }
          ],
          steps: "Mix diced cucumber, lemon, and garlic into Greek yogurt and serve with warm pita triangles."
        },
        {
          id: "en_p4_b_asian_cucumber", name: "Smashed Sesame Cucumber Salad", tag: "Asian",
          ingredients: [
            { name: "Cucumber", qty: 1, unit: "ea", cat: "Produce" },
            { name: "Soy Sauce", qty: 1, unit: "tbsp", cat: "Pantry & Grains" },
            { name: "Sesame Oil", qty: 1, unit: "tsp", cat: "Pantry & Grains" }
          ],
          steps: "Toss crisp cucumber chunks with rice vinegar, soy sauce, garlic, and toasted sesame oil."
        },
        {
          id: "en_p4_b_mango_avocado", name: "Avocado & Cherry Tomato Salsa", tag: "Fresh",
          ingredients: [
            { name: "Avocado", qty: 0.5, unit: "ea", cat: "Produce" },
            { name: "Cherry Tomatoes", qty: 8, unit: "ea", cat: "Produce" },
            { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
          ],
          steps: "Dice avocado and cherry tomatoes and toss lightly with lime juice and sea salt."
        },
        {
          id: "en_p4_b_roasted_peppers", name: "Charred Sweet Bell Peppers", tag: "Veggie",
          ingredients: [
            { name: "Bell Peppers", qty: 1.5, unit: "ea", cat: "Produce" },
            { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
          ],
          steps: "Roast sliced sweet bell peppers at 425°F for 15 minutes with olive oil and flaky salt."
        }
      ]
    }
  }
];
