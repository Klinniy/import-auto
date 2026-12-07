type StockVehicle = {
  slug: string;
  model: string;
  trim: string;
  year: number;
  mileage: number;
  engine: string;
  transmission: string;
  drive: string;
  seats: number;
  color: string;
  description: string;
  equipment: readonly string[];
};

export const stockVehicles = [
  {
    slug: "toyota-raize-z-2026",
    model: "Toyota Raize",
    trim: "Z",
    year: 2026,
    mileage: 3000,
    engine: "1,2 л, бензин, 87 л.с.",
    transmission: "Автоматическая",
    drive: "Передний",
    seats: 5,
    color: "Белый перламутровый",
    description:
      "Toyota Raize купили на японском аукционе TAA Hiroshima с оценкой S/A/A и пробегом 8 км. После доставки автомобиль прошёл антикоррозийную обработку.",
    equipment: ["Камеры кругового обзора", "Мониторинг слепых зон (BSM)", "Легкосплавные диски 17″", "iBOX F5 PRO 4K с фронтальной и задней камерами"],
  },
  {
    slug: "honda-stepwgn-rp6-2024",
    model: "Honda Stepwgn",
    trim: "Spada Premium Line",
    year: 2024,
    mileage: 18000,
    engine: "1,5 л, бензин, турбо, 150 л.с.",
    transmission: "Вариатор (CVT)",
    drive: "Передний",
    seats: 7,
    color: "Белый перламутровый",
    description:
      "Honda Stepwgn купили на японском аукционе JU Gunma с оценкой S/A/A и пробегом 2 км. После доставки кузов оклеили защитной плёнкой, выполнили антикоррозийную обработку и шумоизоляцию.",
    equipment: ["Камеры кругового обзора", "Мониторинг слепых зон", "Honda Sensing", "Капитанские кресла второго ряда"],
  },
] as const satisfies readonly StockVehicle[];

export function stockVehiclePath({ slug }: StockVehicle) {
  return `/in-stock/${slug}`;
}

export function formatStockMileage(mileage: number) {
  return `${new Intl.NumberFormat("ru-RU").format(mileage)} км`;
}
