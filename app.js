// ------------------ RecipeJS App (IIFE) ------------------
const RecipeApp = (() => {
            // ------------------ Data ------------------
            const recipes = [{
                    id: 1,
                    title: "Classic Spaghetti Carbonara",
                    time: 25,
                    difficulty: "easy",
                    description: "A creamy Italian pasta dish.",
                    ingredients: ["Spaghetti", "Eggs", "Parmesan", "Pancetta", "Black pepper"],
                    steps: [
                        "Boil pasta",
                        "Cook pancetta",
                        { text: "Prepare sauce", substeps: ["Beat eggs", "Mix with cheese"] },
                        "Combine and serve"
                    ]
                },
                {
                    id: 2,
                    title: "Chicken Tikka Masala",
                    time: 45,
                    difficulty: "medium",
                    description: "Tender chicken in spiced sauce.",
                    ingredients: ["Chicken", "Yogurt", "Spices"],
                    steps: ["Marinate chicken", "Cook sauce", "Combine"]
                }
            ];

            // ------------------ State ------------------
            let currentFilter = "all";
            l