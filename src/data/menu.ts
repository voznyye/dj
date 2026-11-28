export type Localized = [string, string];

export type MenuSlug = "dnia" | "pierogi" | "pielmieni" | "nalesniki";

export interface MenuItem {
  name: Localized;
  description: Localized;
  price: string;
  group: "na-slodko" | "wytrawne";
}

export interface MenuSection {
  id: "prepared" | "frozen";
  label: Localized;
  note?: Localized;
  items: MenuItem[];
}

export interface MenuCategory {
  slug: MenuSlug;
  label: Localized;
  description: Localized;
  sections: MenuSection[];
}

const menuItem = (
  name: Localized,
  description: Localized,
  price: string,
): MenuItem => ({
  name,
  description,
  price,
  group: sweetFillings.has(name[0]) ? "na-slodko" : "wytrawne",
});

const sweetFillings = new Set([
  "Ser na słodko",
  "Ser i jagoda",
  "Jabłko i cynamon",
  "Mix na słodko",
  "Ser i wiśnia",
  "Ser i malina",
  "Ser i ananas",
  "Ser i mango",
  "Ser i banan",
  "Ser słodko",
]);

const preparedLabel: Localized = ["Porcja na miejscu", "Prepared portion"];
const frozenLabel: Localized = ["Mrożone — opakowanie 500 g", "Frozen — 500 g pack"];

export const menuCategories: MenuCategory[] = [
  {
    slug: "dnia",
    label: ["Menu główne", "Main menu"],
    description: ["", ""],
    sections: [
      {
        id: "prepared",
        label: ["Codziennie nowe danie dnia", "A new daily dish every day"],
        note: [
          "Danie dnia: zupa + drugie danie.",
          "Daily dish: soup + second course.",
        ],
        items: [
          menuItem(
            ["Danie dnia", "Dish of the day"],
            [
              "Codziennie inne domowe danie obiadowe.",
              "A different homemade main course every day.",
            ],
            "34 zł",
          ),
          menuItem(
            ["Drugie danie", "Second course"],
            [
              "Samo drugie danie dnia.",
              "Main course of the day only.",
            ],
            "24 zł",
          ),
          menuItem(
            ["Zupa", "Soup"],
            ["Zapytaj o dzisiejszą zupę.", "Ask about today's soup."],
            "12 zł",
          ),
          menuItem(
            ["Rosół", "Broth"],
            ["Domowy rosół.", "Homemade broth."],
            "10 zł",
          ),
          menuItem(
            ["Pielmieni w rosołku", "Pelmeni in broth"],
            [
              "Porcja pielmieni w domowym rosołku.",
              "A portion of pelmeni in homemade broth.",
            ],
            "20 zł",
          ),
          menuItem(
            ["Pielmieni mix w rosołku", "Mixed pelmeni in broth"],
            [
              "Różne rodzaje pielmieni w domowym rosołku.",
              "A mix of pelmeni in homemade broth.",
            ],
            "24 zł",
          ),
          menuItem(
            ["Opakowanie", "Takeaway packaging"],
            ["Opakowanie na wynos.", "Container for takeaway orders."],
            "1 zł",
          ),
        ],
      },
    ],
  },
  {
    slug: "pierogi",
    label: ["Pierogi", "Pierogi"],
    description: ["", ""],
    sections: [
      {
        id: "prepared",
        label: preparedLabel,
        note: [
          "Ceny za porcję. Smażenie +2 zł.",
          "Prices per portion. Frying +2 zł.",
        ],
        items: [
          menuItem(
            ["Ziemniaki i boczek", "Potato and bacon"],
            ["12 szt.", "12 pcs"],
            "22 zł",
          ),
          menuItem(
            ["Ziemniaki i pieczarki", "Potato and mushrooms"],
            ["12 szt.", "12 pcs"],
            "22 zł",
          ),
          menuItem(
            ["Ziemniaki i kapusta", "Potato and cabbage"],
            ["9 szt.", "9 pcs"],
            "22 zł",
          ),
          menuItem(["Mięso", "Meat"], ["12 szt.", "12 pcs"], "22 zł"),
          menuItem(
            ["Ser, feta i szpinak", "Cheese, feta and spinach"],
            ["9 szt.", "9 pcs"],
            "22 zł",
          ),
          menuItem(
            ["Ser i ziemniaki", "Cheese and potato"],
            ["9 szt.", "9 pcs"],
            "22 zł",
          ),
          menuItem(
            ["Ser i kasza", "Cheese and buckwheat"],
            ["9 szt.", "9 pcs"],
            "22 zł",
          ),
          menuItem(
            ["Kapusta i pieczarki", "Cabbage and mushrooms"],
            ["9 szt.", "9 pcs"],
            "22 zł",
          ),
          menuItem(
            ["Mięso i pieczarki", "Meat and mushrooms"],
            ["9 szt.", "9 pcs"],
            "22 zł",
          ),
          menuItem(["Wątroba", "Liver"], ["12 szt.", "12 pcs"], "22 zł"),
          menuItem(
            ["Kasza, mięso i pieczarki", "Buckwheat, meat and mushrooms"],
            ["9 szt.", "9 pcs"],
            "22 zł",
          ),
          menuItem(
            ["Ser, feta, szpinak i łosoś", "Cheese, feta, spinach and salmon"],
            ["9 szt.", "9 pcs"],
            "25 zł",
          ),
          menuItem(
            ["Ser na słodko", "Sweet cheese"],
            ["9 szt.", "9 pcs"],
            "22 zł",
          ),
          menuItem(
            ["Ser i jagoda", "Cheese and blueberry"],
            ["9 szt.", "9 pcs"],
            "24 zł",
          ),
          menuItem(
            ["Jabłko i cynamon", "Apple and cinnamon"],
            ["9 szt.", "9 pcs"],
            "24 zł",
          ),
          menuItem(
            ["Mix na słodko", "Sweet mix"],
            ["9 szt.", "9 pcs"],
            "24 zł",
          ),
          menuItem(
            ["Ser i wiśnia", "Cheese and cherry"],
            ["9 szt.", "9 pcs"],
            "24 zł",
          ),
          menuItem(
            ["Ser i malina", "Cheese and raspberry"],
            ["9 szt.", "9 pcs"],
            "24 zł",
          ),
          menuItem(
            ["Ser i ananas", "Cheese and pineapple"],
            ["9 szt.", "9 pcs"],
            "24 zł",
          ),
          menuItem(
            ["Ser i mango", "Cheese and mango"],
            ["9 szt.", "9 pcs"],
            "24 zł",
          ),
          menuItem(
            ["Ser i banan", "Cheese and banana"],
            ["9 szt.", "9 pcs"],
            "24 zł",
          ),
        ],
      },
      {
        id: "frozen",
        label: frozenLabel,
        note: [
          "Ceny za opakowanie 500 g.",
          "Prices per 500 g pack.",
        ],
        items: [
          menuItem(
            ["Ziemniaki i boczek", "Potato and bacon"],
            ["500 g", "500 g"],
            "22 zł",
          ),
          menuItem(
            ["Ziemniaki i pieczarki", "Potato and mushrooms"],
            ["500 g", "500 g"],
            "22 zł",
          ),
          menuItem(
            ["Ziemniaki i kapusta", "Potato and cabbage"],
            ["500 g", "500 g"],
            "22 zł",
          ),
          menuItem(["Mięso", "Meat"], ["500 g", "500 g"], "22 zł"),
          menuItem(
            ["Ser, feta i szpinak", "Cheese, feta and spinach"],
            ["500 g", "500 g"],
            "22 zł",
          ),
          menuItem(
            ["Ser i ziemniaki", "Cheese and potato"],
            ["500 g", "500 g"],
            "22 zł",
          ),
          menuItem(
            ["Ser i kasza", "Cheese and buckwheat"],
            ["500 g", "500 g"],
            "22 zł",
          ),
          menuItem(
            ["Kapusta i pieczarki", "Cabbage and mushrooms"],
            ["500 g", "500 g"],
            "22 zł",
          ),
          menuItem(
            ["Mięso i pieczarki", "Meat and mushrooms"],
            ["500 g", "500 g"],
            "22 zł",
          ),
          menuItem(["Wątroba", "Liver"], ["500 g", "500 g"], "22 zł"),
          menuItem(
            ["Kasza, mięso i pieczarki", "Buckwheat, meat and mushrooms"],
            ["500 g", "500 g"],
            "22 zł",
          ),
          menuItem(
            ["Ser, feta, szpinak i łosoś", "Cheese, feta, spinach and salmon"],
            ["500 g", "500 g"],
            "25 zł",
          ),
          menuItem(
            ["Ser na słodko", "Sweet cheese"],
            ["500 g", "500 g"],
            "22 zł",
          ),
          menuItem(
            ["Jabłko i cynamon", "Apple and cinnamon"],
            ["500 g", "500 g"],
            "24 zł",
          ),
          menuItem(
            ["Ser i jagoda", "Cheese and blueberry"],
            ["500 g", "500 g"],
            "24 zł",
          ),
          menuItem(
            ["Ser i wiśnia", "Cheese and cherry"],
            ["500 g", "500 g"],
            "24 zł",
          ),
          menuItem(
            ["Ser i ananas", "Cheese and pineapple"],
            ["500 g", "500 g"],
            "24 zł",
          ),
          menuItem(
            ["Ser i mango", "Cheese and mango"],
            ["500 g", "500 g"],
            "24 zł",
          ),
          menuItem(
            ["Ser i malina", "Cheese and raspberry"],
            ["500 g", "500 g"],
            "24 zł",
          ),
          menuItem(
            ["Ser i banan", "Cheese and banana"],
            ["500 g", "500 g"],
            "24 zł",
          ),
        ],
      },
    ],
  },
  {
    slug: "pielmieni",
    label: ["Pielmieni", "Pelmeni"],
    description: ["", ""],
    sections: [
      {
        id: "prepared",
        label: preparedLabel,
        note: [
          "Ceny za porcję. Smażenie +2 zł.",
          "Prices per portion. Frying +2 zł.",
        ],
        items: [
          menuItem(
            ["Wieprzowina", "Pork"],
            ["15 szt.", "15 pcs"],
            "22 zł",
          ),
          menuItem(
            ["Kurczak", "Chicken"],
            ["15 szt.", "15 pcs"],
            "22 zł",
          ),
          menuItem(
            ["Wieprzowina i kurczak", "Pork and chicken"],
            ["15 szt.", "15 pcs"],
            "22 zł",
          ),
          menuItem(
            ["Wieprzowina i wołowina", "Pork and beef"],
            ["15 szt.", "15 pcs"],
            "26 zł",
          ),
          menuItem(["Indyk", "Turkey"], ["15 szt.", "15 pcs"], "28 zł"),
          menuItem(["Jagnięcina", "Lamb"], ["15 szt.", "15 pcs"], "34 zł"),
        ],
      },
      {
        id: "frozen",
        label: frozenLabel,
        note: [
          "Ceny za opakowanie 500 g.",
          "Prices per 500 g pack.",
        ],
        items: [
          menuItem(["Wieprzowina", "Pork"], ["500 g", "500 g"], "28 zł"),
          menuItem(["Kurczak", "Chicken"], ["500 g", "500 g"], "28 zł"),
          menuItem(["Indyk", "Turkey"], ["500 g", "500 g"], "32 zł"),
          menuItem(
            ["Kurczak i wieprzowina", "Chicken and pork"],
            ["500 g", "500 g"],
            "28 zł",
          ),
          menuItem(
            ["Wołowina i wieprzowina", "Beef and pork"],
            ["500 g", "500 g"],
            "30 zł",
          ),
          menuItem(["Mix", "Mix"], ["500 g", "500 g"], "30 zł"),
          menuItem(["Jagnięcina", "Lamb"], ["500 g", "500 g"], "45 zł"),
        ],
      },
    ],
  },
  {
    slug: "nalesniki",
    label: ["Naleśniki", "Pancakes"],
    description: ["", ""],
    sections: [
      {
        id: "prepared",
        label: preparedLabel,
        note: ["Cena za porcję 3 szt.", "Price per 3-piece portion."],
        items: [
          menuItem(
            ["Ser słodko", "Sweet cheese"],
            ["3 szt. · na słodko", "3 pcs · sweet"],
            "18 zł",
          ),
          menuItem(
            ["Ser i wiśnia", "Sweet cheese and cherry"],
            ["3 szt. · na słodko", "3 pcs · sweet"],
            "18 zł",
          ),
          menuItem(
            ["Ser feta szpinak", "Cheese, feta and spinach"],
            ["3 szt. · wytrawne", "3 pcs · savory"],
            "21 zł",
          ),
          menuItem(
            ["Ser szynka", "Cheese and ham"],
            ["3 szt. · wytrawne", "3 pcs · savory"],
            "21 zł",
          ),
          menuItem(
            ["Mięso", "Meat"],
            ["3 szt. · wytrawne", "3 pcs · savory"],
            "21 zł",
          ),
          menuItem(
            ["Ser mięso pieczarki", "Cheese, meat and mushrooms"],
            ["3 szt. · wytrawne", "3 pcs · savory"],
            "21 zł",
          ),
        ],
      },
    ],
  },
];
