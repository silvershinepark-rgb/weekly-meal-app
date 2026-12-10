// 100% original copyright-safe US Home Meals database v3 — Built-In Month 1 Free Pack
// (Grains/Base 8 · Soups/Salads 14 · Mains 30 · Sides 20 = 72 dishes; unlocks to 163 dishes / 86 mains with packs_en.js!)
// Organized by grocery category with anti-waste freshness tags. Quantities are for 2 servings.

window.FRESHNESS_META_EN = {
  "early": { icon: "🔥", label: "Cook Early (Days 1–3)", desc: "Delicate fish & greens stay freshest early in the plan" },
  "freeze": { icon: "❄️", label: "Portion & Freeze", desc: "Divide meats & seafood into meal-sized freezer bags — zero waste" },
  "keep": { icon: "📦", label: "Lasts All Week", desc: "Root veggies, grains & pantry staples stay fresh 7+ days" }
};

window.classifyIngredientEN = function(name, cat) {
  const n = String(name || "").toLowerCase();
  let resolvedCat = cat || "";
  if (!resolvedCat) {
    if (/salmon|chicken|beef|pork|turkey|shrimp|cod|fish|meat|tilapia|halibut|tuna|steak|sausage|bacon|ham|lamb|scallop|mussel|clam|crab/.test(n)) {
      resolvedCat = "Meat & Seafood";
    } else if (/egg|butter|cheese|feta|parmesan|cheddar|mozzarella|ricotta|tofu|milk|cream|yogurt|hummus|sour cream|tzatziki/.test(n)) {
      resolvedCat = "Dairy & Eggs";
    } else if (/rice|quinoa|farro|couscous|barley|pasta|spaghetti|noodle|orzo|bread|pita|bun|roll|oil|sauce|pesto|marinara|miso|lentil|chickpea|bean|salsa|tortilla|nuts|tomatoes|curry|broth|stock|coconut milk|vinegar|honey|mustard|flour|crumb|oats|corn/.test(n)) {
      resolvedCat = "Pantry & Grains";
    } else {
      resolvedCat = "Produce";
    }
  }

  let freshness = "keep";
  if (/cod|tilapia|halibut|scallop|mussel|clam|spinach|mixed greens|lettuce|arugula|kale|cucumber|asparagus|mushroom|zucchini|berries|avocado|herbs|cilantro|basil|parsley|eggplant|green beans/.test(n)) {
    freshness = "early";
  } else if (/salmon|chicken|beef|pork|turkey|shrimp|steak|sausage|bacon/.test(n)) {
    freshness = "freeze";
  }
  return { cat: resolvedCat, freshness };
};

window.MEAL_DATA_EN = {
  rice: [
    {
      id: "en_r_brown", name: "Steamed Brown Rice", tag: "Whole Grain",
      ingredients: [{ name: "Brown Rice", qty: 1, unit: "cup", cat: "Pantry & Grains" }],
      steps: "Rinse brown rice, simmer with 2 cups water for 35–40 minutes, then fluff gently."
    },
    {
      id: "en_r_quinoa", name: "Fluffy Herb Quinoa", tag: "High Protein",
      ingredients: [
        { name: "Quinoa", qty: 1, unit: "cup", cat: "Pantry & Grains" },
        { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Rinse quinoa well, simmer in 2 cups water or broth for 15 minutes, then drizzle with olive oil."
    },
    {
      id: "en_r_potato", name: "Garlic Mashed Potatoes", tag: "Comfort",
      ingredients: [
        { name: "Yukon Gold Potatoes", qty: 1, unit: "lb", cat: "Produce" },
        { name: "Butter", qty: 2, unit: "tbsp", cat: "Dairy & Eggs" },
        { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" }
      ],
      steps: "Boil peeled potatoes with garlic until tender, then mash smoothly with butter and a pinch of salt."
    },
    {
      id: "en_r_farro", name: "Warm Nutty Farro", tag: "Mediterranean",
      ingredients: [{ name: "Farro", qty: 1, unit: "cup", cat: "Pantry & Grains" }],
      steps: "Simmer quick-cooking farro for 10–12 minutes, drain, and season lightly."
    },
    {
      id: "en_r_sourdough", name: "Toasted Sourdough Bread", tag: "Bakery",
      ingredients: [
        { name: "Sourdough Bread", qty: 4, unit: "slices", cat: "Pantry & Grains" },
        { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" }
      ],
      steps: "Toast thick sourdough slices until golden and serve warm with a touch of butter or olive oil."
    },
    {
      id: "en_r_jasmine", name: "Steamed Jasmine Rice", tag: "Classic",
      ingredients: [{ name: "Jasmine Rice", qty: 1.5, unit: "cups", cat: "Pantry & Grains" }],
      steps: "Rinse jasmine rice twice and cook with 1:1.25 water ratio until fragrant and fluffy."
    },
    {
      id: "en_r_couscous", name: "Lemon Herb Couscous", tag: "5-Min",
      ingredients: [
        { name: "Couscous", qty: 1, unit: "cup", cat: "Pantry & Grains" },
        { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Pour 1.25 cups boiling water over couscous, cover 5 minutes, then fluff with olive oil and lemon zest."
    },
    {
      id: "en_r_sweetpotato", name: "Baked Sweet Potatoes", tag: "Healthy",
      ingredients: [
        { name: "Sweet Potatoes", qty: 2, unit: "ea", cat: "Produce" },
        { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" }
      ],
      steps: "Pierce sweet potatoes and bake at 400°F for 45 minutes (or microwave 8 minutes) until tender inside."
    }
  ],

  soup: [
    {
      id: "en_s_tomato", name: "Creamy Tomato Basil Soup", tag: "Classic",
      ingredients: [
        { name: "Crushed Tomatoes", qty: 1, unit: "can", cat: "Pantry & Grains" },
        { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" },
        { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" }
      ],
      steps: "Sauté onion and garlic in butter, simmer with crushed tomatoes and broth for 15 minutes, then blend smooth."
    },
    {
      id: "en_s_chickennoodle", name: "Cozy Chicken Vegetable Soup", tag: "Comfort",
      ingredients: [
        { name: "Chicken Breast", qty: 0.5, unit: "lb", cat: "Meat & Seafood" },
        { name: "Carrots", qty: 2, unit: "ea", cat: "Produce" },
        { name: "Celery", qty: 2, unit: "stalks", cat: "Produce" },
        { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Simmer diced chicken, carrots, celery, and onion in seasoned broth for 20 minutes until tender."
    },
    {
      id: "en_s_lentil", name: "Hearty Red Lentil Soup", tag: "Healthy",
      ingredients: [
        { name: "Red Lentils", qty: 0.75, unit: "cup", cat: "Pantry & Grains" },
        { name: "Carrots", qty: 1, unit: "ea", cat: "Produce" },
        { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Cook sautéed onion, carrots, and rinsed lentils in water for 18 minutes; finish with fresh lemon juice."
    },
    {
      id: "en_s_miso", name: "Warm Tofu Miso Soup", tag: "Asian",
      ingredients: [
        { name: "Miso Paste", qty: 2, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Tofu", qty: 0.5, unit: "pack", cat: "Dairy & Eggs" },
        { name: "Green Onions", qty: 2, unit: "stalks", cat: "Produce" }
      ],
      steps: "Warm cubed tofu in light broth, lower heat, whisk in miso paste, and top with green onions."
    },
    {
      id: "en_s_broccoli", name: "Light Broccoli Cheddar Soup", tag: "Comfort",
      ingredients: [
        { name: "Broccoli", qty: 1, unit: "head", cat: "Produce" },
        { name: "Cheddar Cheese", qty: 0.5, unit: "cup", cat: "Dairy & Eggs" },
        { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Simmer chopped broccoli and onion in light broth until tender, then stir in shredded cheddar on low heat."
    },
    {
      id: "en_s_garden", name: "Crisp Garden Green Salad", tag: "Fresh",
      ingredients: [
        { name: "Mixed Greens", qty: 4, unit: "oz", cat: "Produce" },
        { name: "Cherry Tomatoes", qty: 8, unit: "ea", cat: "Produce" },
        { name: "Cucumber", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Olive Oil", qty: 1.5, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Toss crisp mixed greens, halved cherry tomatoes, and cucumber with olive oil and lemon vinaigrette."
    },
    {
      id: "en_s_greek", name: "Greek Feta Cucumber Salad", tag: "Mediterranean",
      ingredients: [
        { name: "Cucumber", qty: 1, unit: "ea", cat: "Produce" },
        { name: "Cherry Tomatoes", qty: 10, unit: "ea", cat: "Produce" },
        { name: "Feta Cheese", qty: 2, unit: "oz", cat: "Dairy & Eggs" },
        { name: "Olive Oil", qty: 1.5, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Combine chopped cucumber, tomatoes, and crumbled feta with olive oil, oregano, and lemon."
    },
    {
      id: "en_s_mushroom", name: "Savory Mushroom Barley Soup", tag: "Hearty",
      ingredients: [
        { name: "Mushrooms", qty: 6, unit: "oz", cat: "Produce" },
        { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" }
      ],
      steps: "Brown sliced mushrooms with onion and garlic, add broth, and simmer 20 minutes for deep savory flavor."
    },
    {
      id: "en_s_minestrone", name: "Italian Veggie Minestrone", tag: "Italian",
      ingredients: [
        { name: "Crushed Tomatoes", qty: 0.5, unit: "can", cat: "Pantry & Grains" },
        { name: "Zucchini", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Carrots", qty: 1, unit: "ea", cat: "Produce" },
        { name: "Chickpeas", qty: 0.5, unit: "can", cat: "Pantry & Grains" }
      ],
      steps: "Simmer diced veggies, chickpeas, and tomatoes in broth with Italian herbs for 20 minutes."
    },
    {
      id: "en_s_spinach_berry", name: "Spinach & Berry Salad", tag: "Fresh",
      ingredients: [
        { name: "Baby Spinach", qty: 4, unit: "oz", cat: "Produce" },
        { name: "Fresh Berries", qty: 0.5, unit: "cup", cat: "Produce" },
        { name: "Mixed Nuts", qty: 2, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Toss baby spinach with fresh berries, toasted nuts, and a light balsamic drizzle."
    },
    {
      id: "en_s_whitebean_kale", name: "White Bean & Kale Soup", tag: "Healthy",
      ingredients: [
        { name: "Cannellini Beans", qty: 1, unit: "can", cat: "Pantry & Grains" },
        { name: "Kale", qty: 2, unit: "cups", cat: "Produce" },
        { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" },
        { name: "Chicken or Veggie Broth", qty: 3, unit: "cups", cat: "Pantry & Grains" }
      ],
      steps: "Sauté garlic in olive oil, simmer beans in broth for 12 minutes, and wilt chopped kale right before serving."
    },
    {
      id: "en_s_butternut", name: "Roasted Butternut Squash Soup", tag: "Cozy",
      ingredients: [
        { name: "Butternut Squash", qty: 1, unit: "lb", cat: "Produce" },
        { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Chicken or Veggie Broth", qty: 2.5, unit: "cups", cat: "Pantry & Grains" }
      ],
      steps: "Simmer cubed squash and onion in broth until fork-tender, then blend creamy with nutmeg and black pepper."
    },
    {
      id: "en_s_caesar", name: "Crisp Romaine Caesar Salad", tag: "Classic",
      ingredients: [
        { name: "Romaine Lettuce", qty: 1, unit: "head", cat: "Produce" },
        { name: "Parmesan Cheese", qty: 3, unit: "tbsp", cat: "Dairy & Eggs" },
        { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Toss crisp chopped romaine with olive oil, lemon, garlic, grated parmesan, and toasted bread cubes."
    },
    {
      id: "en_s_corn_chowder", name: "Sweet Corn & Potato Chowder", tag: "Comfort",
      ingredients: [
        { name: "Sweet Corn", qty: 1.5, unit: "cups", cat: "Pantry & Grains" },
        { name: "Yukon Gold Potatoes", qty: 0.75, unit: "lb", cat: "Produce" },
        { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Milk", qty: 0.5, unit: "cup", cat: "Dairy & Eggs" }
      ],
      steps: "Simmer diced potatoes, onion, and corn in broth until tender, mash lightly, and swirl in warm milk."
    }
  ],

  // Built-in Month 1 Free Pack: 30 unique mains (4+ full weeks of zero-repeat dinners!)
  main: [
    {
      id: "en_m_salmon", name: "Honey Garlic Baked Salmon", tag: "Seafood",
      ingredients: [
        { name: "Salmon Fillets", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" },
        { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" }
      ],
      steps: "Brush salmon with melted butter, garlic, and honey; bake at 400°F for 12–14 minutes until flaky."
    },
    {
      id: "en_m_herb_chicken", name: "Sheet-Pan Herb Roast Chicken", tag: "Poultry",
      ingredients: [
        { name: "Chicken Thighs", qty: 1, unit: "lb", cat: "Meat & Seafood" },
        { name: "Olive Oil", qty: 1.5, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Garlic", qty: 3, unit: "cloves", cat: "Produce" },
        { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Season chicken thighs with olive oil, garlic, rosemary, and lemon; roast at 425°F for 28 minutes."
    },
    {
      id: "en_m_beef_broc", name: "Skillet Beef & Broccoli", tag: "Asian Fusion",
      ingredients: [
        { name: "Beef Strips", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Broccoli", qty: 1, unit: "head", cat: "Produce" },
        { name: "Soy Sauce", qty: 3, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" }
      ],
      steps: "Sear beef strips in a hot skillet, toss in steamed broccoli with savory garlic soy glaze for 3 minutes."
    },
    {
      id: "en_m_shrimp", name: "Lemon Garlic Butter Shrimp", tag: "Seafood",
      ingredients: [
        { name: "Shrimp (Peeled)", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Butter", qty: 2, unit: "tbsp", cat: "Dairy & Eggs" },
        { name: "Garlic", qty: 3, unit: "cloves", cat: "Produce" },
        { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Sauté garlic in butter for 30 seconds, cook shrimp 2 minutes per side, and squeeze fresh lemon over top."
    },
    {
      id: "en_m_turkey_meatballs", name: "Italian Turkey Meatballs", tag: "Italian",
      ingredients: [
        { name: "Ground Turkey", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Marinara Sauce", qty: 1, unit: "cup", cat: "Pantry & Grains" },
        { name: "Eggs", qty: 1, unit: "ea", cat: "Dairy & Eggs" },
        { name: "Parmesan Cheese", qty: 2, unit: "tbsp", cat: "Dairy & Eggs" }
      ],
      steps: "Mix turkey, egg, and parmesan into meatballs, bake 18 minutes at 400°F, and simmer in marinara."
    },
    {
      id: "en_m_fajitas", name: "Sizzling Chicken Fajitas", tag: "Tex-Mex",
      ingredients: [
        { name: "Chicken Breast", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Bell Peppers", qty: 2, unit: "ea", cat: "Produce" },
        { name: "Onion", qty: 1, unit: "ea", cat: "Produce" },
        { name: "Tortillas", qty: 4, unit: "ea", cat: "Pantry & Grains" }
      ],
      steps: "Slice chicken, peppers, and onion; sear with cumin and chili powder until lightly charred and serve with warm tortillas."
    },
    {
      id: "en_m_cod", name: "Mediterranean Baked Cod", tag: "Seafood",
      ingredients: [
        { name: "Cod Fillets", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Cherry Tomatoes", qty: 10, unit: "ea", cat: "Produce" },
        { name: "Olive Oil", qty: 1.5, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Bake cod with cherry tomatoes, olive oil, lemon slices, and dried oregano at 400°F for 14 minutes."
    },
    {
      id: "en_m_teriyaki", name: "Glazed Teriyaki Chicken", tag: "Japanese",
      ingredients: [
        { name: "Chicken Thighs", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Teriyaki Sauce", qty: 4, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Green Onions", qty: 2, unit: "stalks", cat: "Produce" }
      ],
      steps: "Pan-sear chicken until golden, pour in teriyaki sauce, and simmer until glossy and tender."
    },
    {
      id: "en_m_bulgogi", name: "Korean Beef Bulgogi Bowl", tag: "Korean",
      ingredients: [
        { name: "Beef Strips", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Soy Sauce", qty: 3, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Sesame Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Marinate thin beef in soy sauce, garlic, onion, and sesame oil, then sear quickly over high heat."
    },
    {
      id: "en_m_pork_tenderloin", name: "Rosemary Pork Tenderloin", tag: "Meat",
      ingredients: [
        { name: "Pork Tenderloin", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" }
      ],
      steps: "Sear seasoned pork tenderloin in an oven-safe skillet, then roast at 400°F for 18 minutes and rest before slicing."
    },
    {
      id: "en_m_pesto_chicken", name: "Basil Pesto Chicken Skillet", tag: "Italian",
      ingredients: [
        { name: "Chicken Breast", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Basil Pesto", qty: 3, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Cherry Tomatoes", qty: 8, unit: "ea", cat: "Produce" }
      ],
      steps: "Cook sliced chicken breasts until golden, stir in basil pesto and halved cherry tomatoes for 2 minutes."
    },
    {
      id: "en_m_curry", name: "Mild Coconut Chickpea Curry", tag: "Plant-Based",
      ingredients: [
        { name: "Chickpeas", qty: 1, unit: "can", cat: "Pantry & Grains" },
        { name: "Curry Sauce", qty: 1, unit: "cup", cat: "Pantry & Grains" },
        { name: "Baby Spinach", qty: 3, unit: "oz", cat: "Produce" }
      ],
      steps: "Simmer rinsed chickpeas in mild curry sauce for 10 minutes, then fold in fresh baby spinach until wilted."
    },
    {
      id: "en_m_beef_stew", name: "Home-Style Beef & Potato Stew", tag: "Comfort", isSoupy: true,
      ingredients: [
        { name: "Beef Stew Meat", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Yukon Gold Potatoes", qty: 0.75, unit: "lb", cat: "Produce" },
        { name: "Carrots", qty: 2, unit: "ea", cat: "Produce" },
        { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Brown beef chunks, add potatoes, carrots, onion, and broth, then simmer gently 45 minutes until rich and tender."
    },
    {
      id: "en_m_taco_bowl", name: "Black Bean & Turkey Taco Bowl", tag: "Tex-Mex",
      ingredients: [
        { name: "Ground Turkey", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Black Beans", qty: 0.5, unit: "can", cat: "Pantry & Grains" },
        { name: "Salsa", qty: 0.5, unit: "cup", cat: "Pantry & Grains" },
        { name: "Avocado", qty: 1, unit: "ea", cat: "Produce" }
      ],
      steps: "Brown spiced ground turkey with black beans; top with fresh salsa and sliced avocado."
    },
    // === v3 Month 1 Expansion (+16 everyday favorites = 30 built-in mains!) ===
    {
      id: "en_m_garlic_butter_steak", name: "Garlic Butter Steak Bites", tag: "Beef",
      ingredients: [
        { name: "Sirloin Steak", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Butter", qty: 2, unit: "tbsp", cat: "Dairy & Eggs" },
        { name: "Garlic", qty: 3, unit: "cloves", cat: "Produce" },
        { name: "Mushrooms", qty: 5, unit: "oz", cat: "Produce" }
      ],
      steps: "Sear bite-sized steak in a hot skillet for 2–3 minutes, then toss with butter, garlic, and sautéed mushrooms."
    },
    {
      id: "en_m_lemon_piccata", name: "Lemon Caper Chicken Piccata", tag: "Italian",
      ingredients: [
        { name: "Chicken Breast", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Lemon", qty: 1, unit: "ea", cat: "Produce" },
        { name: "Butter", qty: 2, unit: "tbsp", cat: "Dairy & Eggs" },
        { name: "Chicken or Veggie Broth", qty: 0.5, unit: "cup", cat: "Pantry & Grains" }
      ],
      steps: "Pan-sear thin chicken cutlets until golden, then simmer 3 minutes in a bright lemon-butter pan sauce."
    },
    {
      id: "en_m_spaghetti_bolognese", name: "Classic Beef Bolognese Pasta", tag: "Italian",
      ingredients: [
        { name: "Ground Beef", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Spaghetti Pasta", qty: 6, unit: "oz", cat: "Pantry & Grains" },
        { name: "Marinara Sauce", qty: 1.5, unit: "cups", cat: "Pantry & Grains" },
        { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Brown ground beef with diced onion, simmer in marinara for 15 minutes, and toss with cooked spaghetti."
    },
    {
      id: "en_m_sheetpan_sausage", name: "Sheet-Pan Sausage & Veggies", tag: "One-Pan",
      ingredients: [
        { name: "Chicken or Pork Sausage", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Bell Peppers", qty: 2, unit: "ea", cat: "Produce" },
        { name: "Zucchini", qty: 1, unit: "ea", cat: "Produce" },
        { name: "Yukon Gold Potatoes", qty: 0.75, unit: "lb", cat: "Produce" }
      ],
      steps: "Toss sliced sausage and chopped veggies with olive oil and Italian seasoning; roast at 400°F for 25 minutes."
    },
    {
      id: "en_m_tuscan_chicken", name: "Creamy Tuscan Garlic Chicken", tag: "Italian",
      ingredients: [
        { name: "Chicken Breast", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Baby Spinach", qty: 3, unit: "oz", cat: "Produce" },
        { name: "Cherry Tomatoes", qty: 10, unit: "ea", cat: "Produce" },
        { name: "Parmesan Cheese", qty: 3, unit: "tbsp", cat: "Dairy & Eggs" },
        { name: "Milk", qty: 0.5, unit: "cup", cat: "Dairy & Eggs" }
      ],
      steps: "Sear chicken, make a quick skillet sauce with garlic, tomatoes, milk, parmesan, and spinach, then simmer 5 minutes."
    },
    {
      id: "en_m_fish_tacos", name: "Crispy Lime Fish Tacos", tag: "Coastal",
      ingredients: [
        { name: "Cod Fillets", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Tortillas", qty: 4, unit: "ea", cat: "Pantry & Grains" },
        { name: "Cabbage", qty: 4, unit: "oz", cat: "Produce" },
        { name: "Avocado", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Bake or pan-sear cumin-lime seasoned cod, flake into warm tortillas, and top with crunchy slaw and avocado."
    },
    {
      id: "en_m_turkey_chili", name: "Cozy 3-Bean Turkey Chili", tag: "Comfort", isSoupy: true,
      ingredients: [
        { name: "Ground Turkey", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Black Beans", qty: 1, unit: "can", cat: "Pantry & Grains" },
        { name: "Crushed Tomatoes", qty: 1, unit: "can", cat: "Pantry & Grains" },
        { name: "Onion", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Brown turkey and onion with mild chili powder and cumin, add beans and tomatoes, and simmer 25 minutes."
    },
    {
      id: "en_m_greek_chicken_bowl", name: "Greek Lemon Chicken Bowl", tag: "Mediterranean",
      ingredients: [
        { name: "Chicken Thighs", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Cucumber", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Cherry Tomatoes", qty: 8, unit: "ea", cat: "Produce" },
        { name: "Feta Cheese", qty: 2, unit: "oz", cat: "Dairy & Eggs" },
        { name: "Hummus", qty: 3, unit: "tbsp", cat: "Dairy & Eggs" }
      ],
      steps: "Grill or pan-sear oregano-lemon chicken and serve over greens or grains with cucumber, tomatoes, feta, and hummus."
    },
    {
      id: "en_m_mustard_pork", name: "Honey Mustard Pork Chops", tag: "Meat",
      ingredients: [
        { name: "Pork Chops", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Dijon Mustard", qty: 2, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Honey", qty: 1.5, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" }
      ],
      steps: "Sear pork chops 3 minutes per side, brush with honey-mustard garlic glaze, and finish covered for 4 minutes."
    },
    {
      id: "en_m_shrimp_scampi", name: "Garlic Shrimp Scampi Pasta", tag: "Seafood",
      ingredients: [
        { name: "Shrimp (Peeled)", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Spaghetti Pasta", qty: 6, unit: "oz", cat: "Pantry & Grains" },
        { name: "Butter", qty: 2, unit: "tbsp", cat: "Dairy & Eggs" },
        { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Toss al dente pasta with sautéed garlic butter shrimp, lemon juice, and a splash of pasta water."
    },
    {
      id: "en_m_tofu_stirfry", name: "Crispy Sesame Tofu Stir-Fry", tag: "Plant-Based",
      ingredients: [
        { name: "Tofu", qty: 1, unit: "pack", cat: "Dairy & Eggs" },
        { name: "Broccoli", qty: 0.5, unit: "head", cat: "Produce" },
        { name: "Carrots", qty: 1, unit: "ea", cat: "Produce" },
        { name: "Soy Sauce", qty: 2.5, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Sesame Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Pan-fry cubed tofu until crispy on all sides, toss with veggies and sesame-soy glaze for 3 minutes."
    },
    {
      id: "en_m_bbq_chicken", name: "Oven BBQ Glazed Chicken", tag: "American",
      ingredients: [
        { name: "Chicken Thighs", qty: 1, unit: "lb", cat: "Meat & Seafood" },
        { name: "BBQ Sauce", qty: 0.3, unit: "cup", cat: "Pantry & Grains" },
        { name: "Sweet Corn", qty: 1, unit: "cup", cat: "Pantry & Grains" }
      ],
      steps: "Bake seasoned chicken thighs at 400°F for 20 minutes, brush generously with BBQ sauce, and broil 4 minutes."
    },
    {
      id: "en_m_mushroom_risotto", name: "Creamy Mushroom Orzo", tag: "Vegetarian",
      ingredients: [
        { name: "Orzo Pasta", qty: 1, unit: "cup", cat: "Pantry & Grains" },
        { name: "Mushrooms", qty: 8, unit: "oz", cat: "Produce" },
        { name: "Parmesan Cheese", qty: 3, unit: "tbsp", cat: "Dairy & Eggs" },
        { name: "Chicken or Veggie Broth", qty: 2.5, unit: "cups", cat: "Pantry & Grains" }
      ],
      steps: "Brown sliced mushrooms in butter, toast orzo for 1 minute, simmer in broth 10 minutes, and stir in parmesan."
    },
    {
      id: "en_m_egg_roll_bowl", name: "Skillet Egg Roll in a Bowl", tag: "Quick",
      ingredients: [
        { name: "Ground Turkey", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Cabbage", qty: 8, unit: "oz", cat: "Produce" },
        { name: "Carrots", qty: 1, unit: "ea", cat: "Produce" },
        { name: "Soy Sauce", qty: 2.5, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Sesame Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Brown ground turkey with garlic and ginger, toss in shredded cabbage and carrots with soy-sesame sauce until tender-crisp."
    },
    {
      id: "en_m_stuffed_peppers", name: "Beef & Rice Stuffed Peppers", tag: "Classic",
      ingredients: [
        { name: "Bell Peppers", qty: 2, unit: "ea", cat: "Produce" },
        { name: "Ground Beef", qty: 0.6, unit: "lb", cat: "Meat & Seafood" },
        { name: "Marinara Sauce", qty: 0.75, unit: "cup", cat: "Pantry & Grains" },
        { name: "Cheddar Cheese", qty: 0.5, unit: "cup", cat: "Dairy & Eggs" }
      ],
      steps: "Fill halved bell peppers with browned beef, marinara, and cooked rice; bake covered at 375°F for 25 minutes and melt cheese on top."
    },
    {
      id: "en_m_salmon_teriyaki_bowl", name: "Teriyaki Salmon & Avocado Bowl", tag: "Seafood",
      ingredients: [
        { name: "Salmon Fillets", qty: 0.75, unit: "lb", cat: "Meat & Seafood" },
        { name: "Teriyaki Sauce", qty: 3, unit: "tbsp", cat: "Pantry & Grains" },
        { name: "Cucumber", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Avocado", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Glaze seared salmon chunks in teriyaki sauce and serve over rice with crisp cucumber and sliced avocado."
    }
  ],

  side: [
    {
      id: "en_b_asparagus", name: "Roasted Garlic Asparagus", tag: "Veggie",
      ingredients: [
        { name: "Asparagus", qty: 0.5, unit: "bunch", cat: "Produce" },
        { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Toss trimmed asparagus with olive oil, salt, and pepper; roast at 425°F for 10 minutes."
    },
    {
      id: "en_b_broccoli", name: "Lemon Roasted Broccoli", tag: "Veggie",
      ingredients: [
        { name: "Broccoli", qty: 0.5, unit: "head", cat: "Produce" },
        { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Roast broccoli florets at 425°F for 15 minutes until crispy on the edges; finish with lemon zest."
    },
    {
      id: "en_b_carrots", name: "Honey Glazed Carrots", tag: "Veggie",
      ingredients: [
        { name: "Carrots", qty: 2, unit: "ea", cat: "Produce" },
        { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" }
      ],
      steps: "Simmer sliced carrots in butter, a splash of water, and a drizzle of honey until glossy and tender."
    },
    {
      id: "en_b_spinach", name: "Garlic Sautéed Spinach", tag: "Greens",
      ingredients: [
        { name: "Baby Spinach", qty: 4, unit: "oz", cat: "Produce" },
        { name: "Garlic", qty: 1, unit: "clove", cat: "Produce" }
      ],
      steps: "Sauté minced garlic in olive oil and wilt baby spinach in 2 minutes with a pinch of salt."
    },
    {
      id: "en_b_zucchini", name: "Parmesan Zucchini Coins", tag: "Veggie",
      ingredients: [
        { name: "Zucchini", qty: 1, unit: "ea", cat: "Produce" },
        { name: "Parmesan Cheese", qty: 2, unit: "tbsp", cat: "Dairy & Eggs" }
      ],
      steps: "Roast sliced zucchini topped with grated parmesan at 400°F for 12 minutes."
    },
    {
      id: "en_b_mushrooms", name: "Butter Garlic Mushrooms", tag: "Savory",
      ingredients: [
        { name: "Mushrooms", qty: 5, unit: "oz", cat: "Produce" },
        { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" }
      ],
      steps: "Sear mushrooms in butter over medium-high heat until deeply golden and fragrant."
    },
    {
      id: "en_b_sweetpotato", name: "Roasted Sweet Potato Cubes", tag: "Healthy",
      ingredients: [
        { name: "Sweet Potatoes", qty: 1, unit: "ea", cat: "Produce" },
        { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Cube sweet potato, toss with olive oil and cinnamon or paprika, and roast at 425°F for 22 minutes."
    },
    {
      id: "en_b_cucumber", name: "Crisp Cucumber Dill Bites", tag: "Fresh",
      ingredients: [{ name: "Cucumber", qty: 1, unit: "ea", cat: "Produce" }],
      steps: "Slice cucumber thinly and toss with apple cider vinegar, salt, and dried dill."
    },
    {
      id: "en_b_eggs", name: "Soft-Boiled Eggs", tag: "Protein",
      ingredients: [{ name: "Eggs", qty: 2, unit: "ea", cat: "Dairy & Eggs" }],
      steps: "Boil eggs for 7 minutes, cool in ice water, peel, and sprinkle with flaky salt and pepper."
    },
    {
      id: "en_b_coleslaw", name: "Crunchy Cabbage Slaw", tag: "Fresh",
      ingredients: [
        { name: "Cabbage", qty: 4, unit: "oz", cat: "Produce" },
        { name: "Carrots", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Shred cabbage and carrot finely and toss with light vinaigrette for a refreshing crunch."
    },
    {
      id: "en_b_hummus", name: "Veggies & Classic Hummus", tag: "Quick",
      ingredients: [
        { name: "Hummus", qty: 3, unit: "tbsp", cat: "Dairy & Eggs" },
        { name: "Bell Peppers", qty: 0.5, unit: "ea", cat: "Produce" }
      ],
      steps: "Serve sliced sweet bell peppers and carrots alongside a scoop of creamy hummus."
    },
    {
      id: "en_b_cauliflower", name: "Golden Roasted Cauliflower", tag: "Veggie",
      ingredients: [
        { name: "Cauliflower", qty: 0.5, unit: "head", cat: "Produce" },
        { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Toss cauliflower florets with olive oil, turmeric, and salt; roast at 425°F for 20 minutes."
    },
    {
      id: "en_b_avocado", name: "Sliced Avocado & Lime", tag: "Healthy Fat",
      ingredients: [{ name: "Avocado", qty: 0.5, unit: "ea", cat: "Produce" }],
      steps: "Slice ripe avocado and top with a pinch of sea salt and lemon or lime juice."
    },
    {
      id: "en_b_fruit", name: "Fresh Seasonal Berries", tag: "Light",
      ingredients: [{ name: "Fresh Berries", qty: 0.5, unit: "cup", cat: "Produce" }],
      steps: "Rinse fresh berries right before serving for a naturally sweet finish."
    },
    {
      id: "en_b_greenbeans", name: "Garlic Blistered Green Beans", tag: "Veggie",
      ingredients: [
        { name: "Green Beans", qty: 6, unit: "oz", cat: "Produce" },
        { name: "Garlic", qty: 2, unit: "cloves", cat: "Produce" },
        { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Sauté trimmed green beans in olive oil until lightly blistered, then toss with minced garlic and lemon."
    },
    {
      id: "en_b_brussels", name: "Crispy Balsamic Brussels Sprouts", tag: "Veggie",
      ingredients: [
        { name: "Brussels Sprouts", qty: 8, unit: "oz", cat: "Produce" },
        { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Roast halved Brussels sprouts cut-side down at 425°F for 18 minutes and drizzle with balsamic glaze."
    },
    {
      id: "en_b_caprese", name: "Tomato Mozzarella Caprese", tag: "Fresh",
      ingredients: [
        { name: "Cherry Tomatoes", qty: 10, unit: "ea", cat: "Produce" },
        { name: "Mozzarella Cheese", qty: 3, unit: "oz", cat: "Dairy & Eggs" },
        { name: "Olive Oil", qty: 1, unit: "tbsp", cat: "Pantry & Grains" }
      ],
      steps: "Layer tomatoes and fresh mozzarella with olive oil, black pepper, and basil."
    },
    {
      id: "en_b_corn_skillet", name: "Buttered Herb Skillet Corn", tag: "Quick",
      ingredients: [
        { name: "Sweet Corn", qty: 1.5, unit: "cups", cat: "Pantry & Grains" },
        { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" }
      ],
      steps: "Sauté sweet corn kernels in butter for 4 minutes until lightly golden; season with paprika and salt."
    },
    {
      id: "en_b_garlic_bread", name: "Crispy Garlic Toast", tag: "Bakery",
      ingredients: [
        { name: "Sourdough Bread", qty: 2, unit: "slices", cat: "Pantry & Grains" },
        { name: "Butter", qty: 1, unit: "tbsp", cat: "Dairy & Eggs" },
        { name: "Garlic", qty: 1, unit: "clove", cat: "Produce" }
      ],
      steps: "Spread garlic butter over bread slices and broil 3 minutes until golden and crisp."
    },
    {
      id: "en_b_kale_salad", name: "Lemon Massaged Kale Salad", tag: "Greens",
      ingredients: [
        { name: "Kale", qty: 3, unit: "cups", cat: "Produce" },
        { name: "Lemon", qty: 0.5, unit: "ea", cat: "Produce" },
        { name: "Parmesan Cheese", qty: 2, unit: "tbsp", cat: "Dairy & Eggs" }
      ],
      steps: "Massage chopped kale with olive oil and lemon juice for 1 minute to soften, then top with parmesan."
    }
  ]
};
