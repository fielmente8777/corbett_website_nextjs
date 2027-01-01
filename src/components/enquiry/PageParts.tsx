import Image from "next/image";
import Link from "next/link";
import Accordion from "@/components/accordion/Accordion";

// Building blocks shared by the winter and corporate pages, in the site's own colours and type.

export const PageHero = ({ image, alt, eyebrow, title, text, primary, secondary }: {
  image: string; alt: string; eyebrow: string; title: string; text: string;
  primary: { label: string; href: string }; secondary?: { label: string; href: string };
}) => (
  <section className="max_screen_width md:px-4 pt-4">
    <div className="relative overflow-hidden rounded-3xl md:rounded-4xl min-h-[560px] md:min-h-[620px] flex items-end">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#24221f]/85 via-[#24221f]/40 to-transparent" />
      <div className="relative z-10 max_width w-full pb-10 md:pb-16 text-white">
        <p className="uppercase tracking-[0.2em] text-sm font-semibold text-[#f1e3da]">{eyebrow}</p>
        <h1 className="font-primary text-4xl md:text-6xl mt-3 max-w-3xl leading-tight">{title}</h1>
        <p className="mt-4 max-w-2xl md:text-lg text-[#f7f1ec]">{text}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href={primary.href} className="rounded-lg bg-secondary px-6 py-3.5 font-semibold text-white">{primary.label}</Link>
          {secondary && (
            <a href={secondary.href} target={secondary.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
              className="rounded-lg border border-white px-6 py-3.5 font-semibold text-white">{secondary.label}</a>
          )}
        </div>
      </div>
    </div>
  </section>
);

export const FactStrip = ({ facts }: { facts: [string, string][] }) => (
  <section className="max_width py-10 md:py-14">
    <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {facts.map(([n, label]) => (
        <li key={label} className="rounded-2xl border border-secondary/30 p-5 text-center">
          <p className="font-primary text-3xl md:text-4xl text-secondary">{n}</p>
          <p className="mt-1 text-dark">{label}</p>
        </li>
      ))}
    </ul>
  </section>
);

export const SectionTitle = ({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) => (
  <div className="max-w-3xl">
    {eyebrow && <p className="uppercase tracking-[0.2em] text-sm font-semibold text-secondary">{eyebrow}</p>}
    <h2 className="font-primary text-3xl md:text-5xl text-primary mt-2">{title}</h2>
    {text && <p className="mt-4 text-light md:text-lg">{text}</p>}
  </div>
);

export const CardGrid = ({ items }: { items: { title: string; text: string; image?: string }[] }) => (
  <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {items.map((item) => (
      <li key={item.title} className="overflow-hidden rounded-2xl bg-[#f6f0eb]">
        {item.image && (
          <div className="relative aspect-4/3">
            <Image src={item.image} alt={item.title} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
          </div>
        )}
        <div className="p-5">
          <h3 className="font-semibold text-lg text-primary">{item.title}</h3>
          <p className="mt-2 text-dark">{item.text}</p>
        </div>
      </li>
    ))}
  </ul>
);

export const Timeline = ({ days }: { days: { day: string; steps: [string, string][] }[] }) => (
  <div className="mt-8 grid gap-6 md:grid-cols-2">
    {days.map((d) => (
      <div key={d.day} className="rounded-2xl border border-secondary/30 p-6">
        <h3 className="font-primary text-2xl text-secondary">{d.day}</h3>
        <ol className="mt-4 grid gap-3">
          {d.steps.map(([time, text]) => (
            <li key={time + text} className="grid grid-cols-[88px_1fr] gap-3 border-b border-secondary/15 pb-3">
              <span className="font-semibold text-secondary">{time}</span>
              <span className="text-dark">{text}</span>
            </li>
          ))}
        </ol>
      </div>
    ))}
  </div>
);

export const PhotoStrip = ({ photos }: { photos: { src: string; alt: string }[] }) => (
  <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
    {photos.map((p, i) => (
      <div key={p.src} className={`relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-4/3"}`}>
        <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
      </div>
    ))}
  </div>
);

export const FaqList = ({ items }: { items: { question: string; answer: string }[] }) => (
  <div className="mt-6">
    {items.map((item, index) => <Accordion key={item.question} {...item} index={index} />)}
  </div>
);
