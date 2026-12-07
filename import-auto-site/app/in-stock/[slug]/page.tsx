import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PublicSiteHeader from "@/components/PublicSiteHeader";
import StockPhotoCarousel from "@/components/StockPhotoCarousel";
import stories from "@/lib/in-stock-stories.json";
import { stockVehiclePath, stockVehicles } from "@/lib/in-stock-vehicles";

type Props = { params: Promise<{ slug: string }> };
type StoryImage = { file: string; width: number; height: number; caption?: string };
type StoryBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; header: string[]; rows: string[][] }
  | { type: "gallery"; images: StoryImage[] };
type VehicleStory = {
  title: string;
  subtitle: string;
  header: string;
  cover: StoryImage;
  carouselFiles: [string, ...string[]];
  blocks: StoryBlock[];
};

export const dynamicParams = false;

export function generateStaticParams() {
  return stockVehicles.map(({ slug }) => ({ slug }));
}

async function getVehicle(params: Props["params"]) {
  const { slug } = await params;
  const vehicle = stockVehicles.find((item) => item.slug === slug);

  if (!vehicle) notFound();

  const story: VehicleStory = stories[vehicle.slug] as VehicleStory;
  return { vehicle, story, path: stockVehiclePath(vehicle) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { vehicle, story, path } = await getVehicle(params);

  return {
    title: story.title,
    description: vehicle.description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: `${story.title} | MosaicAuto`,
      description: vehicle.description,
      images: [{ url: `${path}/story/${story.cover.file}`, alt: story.title }],
    },
  };
}

function StoryText({ text }: { text: string }) {
  const contactPattern = /(https:\/\/mosaicauto\.ru\/|\+7[ -]\d{3}[ -]\d{3}[ -]\d{2}[ -]\d{2})/g;

  return text.split(contactPattern).map((part, index) => {
    if (index % 2 === 0) return part;

    const href = part.startsWith("+7") ? `tel:${part.replace(/[^+\d]/g, "")}` : part;
    return (
      <a key={index} href={href} className="font-semibold text-blue-800 underline underline-offset-2">
        {part}
      </a>
    );
  });
}

function StoryPhoto({ photo, path, title }: {
  photo: StoryImage;
  path: string;
  title: string;
}) {
  const src = `${path}/story/${photo.file}`;
  const alt = photo.caption || title;

  return (
    <figure className="min-w-0">
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        aria-label={`Открыть в полном размере: ${alt}`}
        className="block overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200 transition hover:ring-slate-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
      >
        <Image
          src={src}
          alt={alt}
          width={photo.width}
          height={photo.height}
          unoptimized
          className="mx-auto h-auto max-h-[34rem] w-auto max-w-full object-contain"
        />
      </a>
      {photo.caption && (
        <figcaption className="mt-2 text-sm leading-5 text-slate-600">{photo.caption}</figcaption>
      )}
    </figure>
  );
}

function StoryEntry({ block, index, path, title }: {
  block: StoryBlock;
  index: number;
  path: string;
  title: string;
}) {
  switch (block.type) {
    case "heading": {
      const Heading = block.level === 2 ? "h2" : "h3";
      const size = block.level === 2 ? "mt-10 text-2xl sm:text-3xl" : "mt-6 text-xl";
      return (
        <Heading id={`section-${index}`} className={`scroll-mt-6 break-words font-extrabold tracking-tight ${size}`}>
          {block.text}
        </Heading>
      );
    }
    case "paragraph":
      return (
        <p className="whitespace-pre-line break-words text-base leading-7 text-slate-700">
          <StoryText text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="list-disc space-y-1.5 pl-5 text-base leading-7 text-slate-700">
          {block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
        </ul>
      );
    case "table":
      return (
        <div className="overflow-hidden rounded-xl ring-1 ring-slate-200">
          <table className="w-full table-fixed text-left text-sm leading-6 sm:text-base">
            <thead className="bg-[#07152f] text-white">
              <tr>
                {block.header.map((label, headerIndex) => (
                  <th key={headerIndex} scope="col" className="break-words px-3 py-2.5 font-bold sm:px-5">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {block.rows.map(([label, value], rowIndex) => (
                <tr key={rowIndex} className="even:bg-slate-50">
                  <th scope="row" className="whitespace-pre-line break-words px-3 py-2.5 align-top font-semibold sm:px-5">
                    {label}
                  </th>
                  <td className="whitespace-pre-line break-words px-3 py-2.5 align-top text-slate-700 sm:px-5">
                    <StoryText text={value} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "gallery":
      return (
        <div className={`grid items-start gap-5 ${block.images.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {block.images.map((photo) => <StoryPhoto key={photo.file} photo={photo} path={path} title={title} />)}
        </div>
      );
  }
}

export default async function StockVehiclePage({ params }: Props) {
  const { story, path } = await getVehicle(params);
  const pictures = new Map([[story.cover.file, story.cover]]);
  for (const block of story.blocks) {
    if (block.type !== "gallery") continue;

    for (const photo of block.images) {
      pictures.set(photo.file, photo);
    }
  }

  function carouselSlide(file: string) {
    const photo = pictures.get(file);
    if (!photo) throw new Error(`Missing carousel image: ${file}`);

    return {
      src: `${path}/story/${file}`,
      caption: photo.caption?.replace(/^\d+(?:\.\d+)+\s+/, "") || "Внешний вид автомобиля",
    };
  }

  const [first, ...others] = story.carouselFiles;

  return (
    <main className="min-h-screen bg-[#f4f7fb] text-[#07152f]">
      <PublicSiteHeader />

      <div className="mx-auto max-w-[1080px] px-4 py-8 lg:px-6 lg:py-12">
        <Link href="/in-stock" className="inline-flex text-sm font-bold text-slate-600 hover:text-[#b7182b]">
          ← Авто из наличия
        </Link>

        <header className="mt-5">
          <p className="text-xs font-bold tracking-wide text-[#b7182b]">{story.header}</p>
          <h1 className="mt-2 text-4xl font-black tracking-[-0.055em] sm:text-5xl">
            {story.title}
          </h1>
          <p className="mt-2 text-sm text-slate-600">{story.subtitle}</p>
        </header>

        <div className="mt-6">
          <StockPhotoCarousel key={path} vehicle={story.title} slides={[carouselSlide(first), ...others.map(carouselSlide)]} />
        </div>

        <details className="mt-6 rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200 sm:px-6">
          <summary className="cursor-pointer font-bold">Содержание</summary>
          <nav aria-label="Содержание страницы" className="mt-3 border-t border-slate-100 pt-3">
            <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {story.blocks.map((block, index) => block.type === "heading" && block.level === 2 && (
                <li key={index}>
                  <a className="text-sm leading-5 text-blue-800 hover:underline" href={`#section-${index}`}>
                    {block.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </details>

        <article className="mt-5 grid gap-4 rounded-2xl bg-white px-4 py-5 ring-1 ring-slate-200 sm:p-8">
          {story.blocks.map((block, index) => (
            <StoryEntry key={index} block={block} index={index} path={path} title={story.title} />
          ))}
        </article>
      </div>
    </main>
  );
}
