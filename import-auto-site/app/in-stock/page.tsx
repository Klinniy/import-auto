import type { Metadata } from "next";
import { ContactPanel } from "@/components/PublicInfoShell";
import PublicSiteHeader from "@/components/PublicSiteHeader";

export const metadata: Metadata = {
  title: "Авто из наличия",
  description: "Автомобили в наличии в России. Уточните доступные варианты у менеджера MosaicAuto.",
  alternates: { canonical: "/in-stock" },
  openGraph: {
    url: "/in-stock",
    title: "Авто из наличия | MosaicAuto",
    description: "Уточните у менеджера MosaicAuto, какие автомобили доступны в России.",
  },
};

export default function InStockPage() {
  return (
    <main className="min-h-screen bg-[#f4f7fb] text-[#07152f]">
      <PublicSiteHeader />

      <div className="mx-auto max-w-[1200px] px-4 py-8 lg:px-6 lg:py-12">
        <section className="mb-6 rounded-[2rem] bg-white p-6 shadow-xl shadow-slate-200/70 ring-1 ring-slate-200 sm:p-8 lg:p-10">
          <h1 className="text-4xl font-black tracking-[-0.055em] sm:text-5xl">
            Авто из наличия
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">Объявления пока не опубликованы.</p>
        </section>

        <ContactPanel
          title="Уточнить наличие"
          text="Позвоните или напишите в MAX, чтобы узнать, какие автомобили сейчас доступны в России."
        />
      </div>
    </main>
  );
}
