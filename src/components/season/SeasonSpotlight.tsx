import Image from "next/image";
import Link from "next/link";

const cards = [
  { href: "/winter-stays", eyebrow: "January to March", title: "Winter Stays", text: "Safari mornings, warm meals and sunny cottage sit-outs.", image: "/gallery/Property/IMG-20241212-WA0023.jpg", cta: "Plan a winter break" },
  { href: "/weddings", eyebrow: "Up to 2,000 guests", title: "Winter Weddings", text: "Four lawns and four banquet halls for every function.", image: "/gallery/weddings/_60A2052.JPG", cta: "Explore weddings" },
  { href: "/corporate-offsites", eyebrow: "3 conference halls", title: "Corporate Offsites", text: "Meetings, dealer meets and team trips with rooms for everyone.", image: "/gallery/hall/20250319_064117000_iOS.jpg", cta: "Plan an offsite" },
];

// Home page section pointing to the season's three main reasons to visit.
const SeasonSpotlight = () => (
  <section className="max_width py-12 md:py-20" aria-labelledby="season-title">
    <p className="uppercase tracking-[0.2em] text-sm font-semibold text-secondary">This season at Corbett The Grand</p>
    <h2 id="season-title" className="font-primary text-3xl md:text-5xl text-primary mt-2">Winter is for getaways, weddings and offsites</h2>
    <ul className="mt-8 grid gap-5 md:grid-cols-3">
      {cards.map((c) => (
        <li key={c.href}>
          <Link href={c.href} className="group relative block overflow-hidden rounded-3xl aspect-[4/5]">
            <Image src={c.image} alt={c.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24221f]/90 via-[#24221f]/30 to-transparent" />
            <div className="absolute bottom-0 p-6 text-white">
              <p className="text-sm uppercase tracking-widest text-[#f1e3da]">{c.eyebrow}</p>
              <h3 className="font-primary text-3xl mt-1">{c.title}</h3>
              <p className="mt-2 text-[#f7f1ec]">{c.text}</p>
              <span className="mt-4 inline-block font-semibold underline underline-offset-4">{c.cta} →</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default SeasonSpotlight;
