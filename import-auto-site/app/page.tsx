import type { Metadata } from "next";
import HomeLanding from "@/components/HomeLanding";

export const metadata: Metadata = {
  title: "Авто в наличии и под заказ из Японии и Китая",
  description:
    "Автомобили в наличии в России, каталоги Японии и Китая, статистика продаж и расчёт итоговой стоимости.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
    title: "Авто в наличии и под заказ из Японии и Китая | MosaicAuto",
    description:
      "Автомобили в наличии в России, предложения из Японии и Китая и расчёт стоимости до покупки.",
  },
};

export default function Home() {
  return <HomeLanding />;
}
