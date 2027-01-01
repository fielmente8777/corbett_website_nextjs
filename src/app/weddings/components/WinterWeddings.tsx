import Image from "next/image";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { SectionTitle, Timeline } from "@/components/enquiry/PageParts";

const spaces = [
  { src: "/gallery/weddings/IMG-20250222-WA0118.jpg", title: "Day on the lawns", text: "Haldi, mehendi and brunch in the winter sun on four landscaped lawns." },
  { src: "/gallery/weddings/_60A2052.JPG", title: "Night under the stars", text: "Pheras and receptions under a lit-up mandap on a crisp winter night." },
  { src: "/gallery/weddings/IMG-20250222-WA0150.jpg", title: "Warm indoor halls", text: "Four air-conditioned banquet spaces, including a 4,200 sq ft pillar-less hall for up to 350 guests." },
];

const weekend = [
  { day: "Day 1", steps: [
    ["Noon", "Guests arrive and check in to rooms and cottages"],
    ["Afternoon", "Haldi and mehendi on the lawns"],
    ["Evening", "Sangeet in the banquet hall"],
  ] as [string, string][] },
  { day: "Day 2", steps: [
    ["Morning", "Brunch by the pool, free time for guests"],
    ["Evening", "Baraat, varmala and dinner"],
    ["Night", "Pheras under the mandap"],
  ] as [string, string][] },
];

// Winter wedding story, a sample two-day weekend and a short enquiry form for the weddings page.
const WinterWeddings = () => (
  <>
    <section className="max_width py-10 md:py-16">
      <SectionTitle eyebrow="Winter weddings in Jim Corbett" title="Sunlit lawns by day, glowing mandaps by night"
        text="The cool season is the heart of wedding season. Host every function in one place, with 150+ rooms and cottages keeping your guests together for the whole celebration." />
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {spaces.map((s) => (
          <li key={s.title} className="overflow-hidden rounded-2xl bg-[#f6f0eb]">
            <div className="relative aspect-4/3">
              <Image src={s.src} alt={s.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
            </div>
            <div className="p-5">
              <h3 className="font-semibold text-lg text-primary">{s.title}</h3>
              <p className="mt-2 text-dark">{s.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>

    <section className="max_width py-6 md:py-10">
      <SectionTitle eyebrow="A sample wedding weekend" title="Every function, one venue"
        text="A typical two-day celebration. Our wedding team shapes it around your rituals, guest list and dates." />
      <Timeline days={weekend} />
    </section>

    <section className="max_screen_width py-10 md:py-16 bg-[#f6f0eb]">
      <div className="max_width grid gap-10 md:grid-cols-2 items-center">
        <div>
          <SectionTitle eyebrow="Start planning" title="Check dates for your wedding"
            text="Popular winter dates book up early. Share your preferred month and guest count, and our wedding team will share venue options and a proposal." />
          <div className="relative mt-8 aspect-4/3 overflow-hidden rounded-3xl">
            <Image src="/gallery/weddings/IMG-20251129-WA0034.jpg" alt="Floral wedding entrance at Corbett The Grand" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
        <EnquiryForm id="wedding-enquiry" formName="wedding-enquiry" prefix="Wedding enquiry"
          title="Plan your wedding with us" lead="Tell us a little about the celebration and we’ll be in touch."
          groupLabel="Expected guests" groupOptions={["Up to 100", "100–250", "250–500", "500–1,000", "1,000+"]}
          choice={{ label: "Preferred month", options: ["January 2027", "February 2027", "March 2027", "April–June 2027", "October–December 2027", "2028", "Not decided yet"] }}
          buttonLabel="Request a proposal" />
      </div>
    </section>
  </>
);

export default WinterWeddings;
