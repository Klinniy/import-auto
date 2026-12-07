import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactPanel } from "@/components/PublicInfoShell";
import PublicSiteHeader from "@/components/PublicSiteHeader";
import { formatStockMileage, stockVehiclePath, stockVehicles } from "@/lib/in-stock-vehicles";

const description = "Демонстрационные автомобили MosaicAuto. Фотографии, комплектации и история покупки в Японии.";

export const metadata: Metadata = {
  title: "Авто из наличия",
  description,
  alternates: { canonical: "/in-stock" },
  openGraph: {
    url: "/in-stock",
    title: "Авто из наличия | MosaicAuto",
    description,
  },
};

export default function InStockPage() {
  return (
    <main className="min-h-screen bg-[#f4f7fb] text-[#07152f]">
      <PublicSiteHeader />

      <div className="mx-auto max-w-[1200px] px-4 py-8 lg:px-6 lg:py-12">
        <h1 className="text-4xl font-black tracking-[-0.055em] sm:text-5xl">
          Авто из наличия
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Демонстрационные автомобили MosaicAuto с фотографиями и историей покупки.
        </p>

        <ul className="mt-7 mb-10 grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stockVehicles.map((vehicle) => {
            const href = stockVehiclePath(vehicle);

            return (
              <li key={vehicle.slug} className="min-w-0">
                <Link
                  href={href}
                  className="group block h-full rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl bg-slate-100">
                    <Image
                      src={`${href}/front.webp`}
                      alt={`${vehicle.model} ${vehicle.trim}`}
                      fill
                      unoptimized
                      className="object-cover transition duration-300 motion-safe:group-hover:scale-[1.035]"
                    />
                  </div>
                  <div className="px-4 pt-3 pb-4">
                    <h2 className="text-lg font-extrabold tracking-[-0.025em] group-hover:text-[#b7182b] sm:text-xl">
                      {vehicle.model} {vehicle.trim}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      {vehicle.year} / {formatStockMileage(vehicle.mileage)}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <ContactPanel
          title="Уточнить наличие"
          text="Позвоните или напишите в MAX, чтобы обсудить эти модели и доступные варианты."
        />
      </div>
    </main>
  );
}
