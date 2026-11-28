export const menuItems = {
  pierogi: [
    { name: ["Pierogi ruskie", "Potato and cottage cheese pierogi"], description: ["ziemniaki, twaróg, cebula", "potato, cottage cheese, onion"], price: "22 zł" },
    { name: ["Pierogi z mięsem", "Meat pierogi"], description: ["delikatne mięso, cebula", "seasoned meat, onion"], price: "24 zł" },
    { name: ["Pierogi z kapustą i grzybami", "Cabbage and mushroom pierogi"], description: ["tradycyjny farsz", "traditional filling"], price: "23 zł" },
  ],
  pielmieni: [
    { name: ["Pielmieni klasyczne", "Classic pelmeni"], description: ["mięso wieprzowo-wołowe", "pork and beef"], price: "24 zł" },
    { name: ["Pielmieni smażone", "Fried pelmeni"], description: ["mięso wieprzowo-wołowe", "pork and beef"], price: "26 zł" },
  ],
  nalesniki: [
    { name: ["Naleśniki z twarogiem", "Cottage cheese pancakes"], description: ["na słodko", "sweet"], price: "18 zł" },
    { name: ["Naleśniki z mięsem", "Meat pancakes"], description: ["wytrawny farsz", "savory filling"], price: "21 zł" },
  ],
  dnia: [
    { name: ["Zupa dnia", "Soup of the day"], description: ["Zapytaj na miejscu o dzisiejszą propozycję.", "Ask us about today's soup."], price: "—" },
    { name: ["Danie dnia", "Lunch of the day"], description: ["Codziennie inne domowe danie obiadowe.", "A different homemade lunch every day."], price: "—" },
  ],
} as const;

export type MenuSlug = keyof typeof menuItems;

export const menuCategories: { slug: MenuSlug; label: [string, string]; description: [string, string] }[] = [
  { slug: "dnia", label: ["Menu dnia", "Daily menu"], description: ["Zupy i dania główne zmieniają się każdego dnia.", "Soups and main courses change daily."] },
  { slug: "pierogi", label: ["Pierogi", "Pierogi"], description: ["Dostępne świeże lub mrożone.", "Available fresh or frozen."] },
  { slug: "pielmieni", label: ["Pielmieni", "Pelmeni"], description: ["Dostępne gotowane lub smażone.", "Available boiled or fried."] },
  { slug: "nalesniki", label: ["Naleśniki", "Pancakes"], description: ["Domowe naleśniki z różnymi farszami.", "Homemade pancakes with a choice of fillings."] },
];
