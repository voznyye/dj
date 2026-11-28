export const menuItems = {
  pierogi: [
    ["Pierogi ruskie", "ziemniaki, twaróg, cebula", "22 zł"],
    ["Pierogi z mięsem", "delikatne mięso, cebula", "24 zł"],
    ["Pierogi z kapustą i grzybami", "tradycyjny farsz", "23 zł"],
  ],
  pielmieni: [
    ["Pielmieni klasyczne", "mięso wieprzowo-wołowe", "24 zł"],
    ["Pielmieni smażone", "mięso wieprzowo-wołowe", "26 zł"],
  ],
  nalesniki: [
    ["Naleśniki z twarogiem", "na słodko", "18 zł"],
    ["Naleśniki z mięsem", "wytrawny farsz", "21 zł"],
  ],
  dnia: [
    ["Zupa dnia", "Zapytaj na miejscu o dzisiejszą propozycję.", "—"],
    ["Danie dnia", "Codziennie inne domowe danie obiadowe.", "—"],
  ],
} as const;

export type MenuSlug = keyof typeof menuItems;

export const menuCategories: { slug: MenuSlug; label: string }[] = [
  { slug: "dnia", label: "Menu dnia" },
  { slug: "pierogi", label: "Pierogi" },
  { slug: "pielmieni", label: "Pielmieni" },
  { slug: "nalesniki", label: "Naleśniki" },
];
