import Image from "next/image";
import Link from "next/link";
import { contacts } from "@/utils/constant";
import { NEW_YEAR_STAY } from "@/utils/season";

// Home page block that leads with the New Year stay.
const highlights = [
  "Live band, dance shows and DJ on 31 December",
  "Gala buffet dinner and midnight cake cutting",
  "The Grand Carnival for all ages: games and caricature artists",
  "Live singing, DJ and buffet dinner on 30 December",
];

const NewYearFeature = () => (
  <section className="max_screen_width py-10 md:py-16" aria-labelledby="new-year-feature">
    <div className="max_width grid items-center gap-7 md:grid-cols-2 md:gap-12">
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl md:rounded-3xl">
        <Image
          src="/gallery/pool/IMG-20241212-WA0037.jpg"
          alt="The resort pool and courtyard lit up at night"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div>
        <h2 id="new-year-feature" className="font-primary text-3xl md:text-5xl text-primary">
          New Year 2027 at the Grand
        </h2>
        <p className="mt-3 font-semibold text-secondary">{NEW_YEAR_STAY.label}</p>
        <ul className="mt-5 grid gap-2.5 text-dark">
          {highlights.map((item) => (
            <li key={item} className="border-b border-secondary/20 pb-2.5">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/new-year-2027#enquire" className="rounded-lg bg-secondary px-5 py-3 font-semibold text-white">
            Check availability
          </Link>
          <a
            href={contacts.WhatsAppCta}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-secondary px-5 py-3 font-semibold text-secondary"
          >
            Get rates on WhatsApp
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default NewYearFeature;
