import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articles } from "../blog/articles";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { PageHero, FactStrip, SectionTitle, CardGrid, Timeline, PhotoStrip, FaqList } from "@/components/enquiry/PageParts";
import { contacts } from "@/utils/constant";

export const metadata: Metadata = {
  title: "Corporate Offsites & Conferences in Jim Corbett | Corbett The Grand",
  description:
    "Plan a corporate offsite, conference or dealer meet at Corbett The Grand, Ramnagar: 150+ rooms, three conference halls, a 4,200 sq ft pillar-less hall and 20+ acres of lawns near Jim Corbett.",
  alternates: { canonical: "https://corbettthegrand.com/corporate-offsites" },
};

// Calls and WhatsApp use the one main number; department numbers stay on the footer and contact page.
const phone = contacts.phone[0];
const corporateWhatsApp =
  "https://wa.me/" + contacts.whatsapp.replace(/\D/g, "") + "?text=" +
  encodeURIComponent("Hello! I’m planning a corporate offsite at Corbett The Grand. Could you share venue options, room availability and a proposal?");

const formats = [
  { title: "Leadership offsites", text: "Strategy days away from the office, with a quiet hall, breakout corners on the lawns and evenings the team remembers.", image: "/gallery/hall/20250319_063614000_iOS.jpg" },
  { title: "Conferences & dealer meets", text: "Theatre or classroom set-ups with a stage, for annual meets, product training and channel-partner events.", image: "/gallery/hall/20250319_064117000_iOS.jpg" },
  { title: "Team outings & incentives", text: "Reward trips with adventure activities, pools, a jungle safari nearby and cottages set in the gardens.", image: "/gallery/Property/IMG-20250402-WA0078.jpg" },
  { title: "Award nights & gala dinners", text: "Chandeliered banquet halls and lit-up lawns for award ceremonies, launches and celebration dinners.", image: "/gallery/hall/20241229_081717000_iOS.jpg" },
];

const agenda = [
  { day: "Day 1", steps: [
    ["Arrival", "Welcome drink, check-in to rooms and cottages"],
    ["Afternoon", "Working session in the conference hall"],
    ["Tea break", "Out on the lawns"],
    ["Evening", "Team activity, then dinner on the lawns or in the banquet hall"],
  ] as [string, string][] },
  { day: "Day 2", steps: [
    ["Early", "Optional jungle safari in Corbett National Park"],
    ["Morning", "Breakout groups and a closing session"],
    ["Lunch", "Multi-cuisine lunch at the resort"],
    ["Afternoon", "Check-out and the drive home"],
  ] as [string, string][] },
];

const faqs = [
  { question: "How many people can you host for a corporate event?", answer: "The largest pillar-less hall is 4,200 sq ft and seats up to 350 guests. With our banquet spaces and lawns, the resort can host events of up to 2,000 guests, and 150+ rooms and cottages let most groups stay on site." },
  { question: "How many conference halls are there?", answer: "Corbett The Grand has three conference halls, along with four air-conditioned banquet spaces that open onto the pool and gardens. Tell us your numbers and set-up, and we’ll suggest the right space." },
  { question: "Can you arrange AV, Wi-Fi and a stage?", answer: "Our halls have a stage, and audio-visual arrangements can be made for your programme. Share your technical needs with the corporate team so they can confirm them in your proposal." },
  { question: "Which months are best for an offsite here?", answer: "October to March brings pleasant days that suit outdoor sessions and lawn dinners, and many teams plan year-end and quarter-end offsites then. We host corporate groups all year round." },
  { question: "How far is the resort from Delhi NCR?", answer: "Corbett The Grand is in Ramnagar, on the edge of Jim Corbett, and is a road trip from Delhi NCR. That makes it an easy two-day plan for teams from Delhi, Gurugram and Noida, and the corporate team can advise on the route and timings." },
  { question: "How do we get a proposal?", answer: "Send the enquiry form on this page or call the corporate team. Share your dates, number of delegates, rooms needed and meeting hours, and we’ll come back with venue options and a proposal." },
];

export default function CorporateOffsitesPage() {
  const guides = articles.filter((a) => a.category === "corporate");
  return (
    <main className="bg-background text-primary">
      <PageHero
        image="/gallery/hall/20250319_064117000_iOS.jpg"
        alt="Conference hall set up with round tables and a stage at Corbett The Grand"
        eyebrow="Corporate offsites in Jim Corbett"
        title="Take the team out of the office and into the foothills"
        text="Offsites, conferences and dealer meets at a 20+ acre resort in Ramnagar, with meeting halls, rooms for the whole group and evenings on the lawns."
        primary={{ label: "Get a proposal", href: "#corporate-enquiry" }}
        secondary={{ label: "WhatsApp us", href: corporateWhatsApp }}
      />

      <FactStrip facts={[["150+", "rooms and cottages"], ["3", "conference halls"], ["350", "guests in the largest hall"], ["20+", "acres of gardens"]]} />

      <section className="max_width py-8 md:py-12">
        <SectionTitle eyebrow="What we host" title="Built for groups of every size"
          text="From a small leadership retreat to a large dealer meet, the team sets up the halls, rooms, meals and activities around your agenda." />
        <CardGrid items={formats} />
      </section>

      <section className="max_width py-8 md:py-12">
        <SectionTitle eyebrow="A sample plan" title="Two days that work, and two evenings people talk about"
          text="A typical offsite from Delhi NCR. We adjust it to your sessions, group size and activities." />
        <Timeline days={agenda} />
      </section>

      <section className="max_width py-8 md:py-12">
        <SectionTitle eyebrow="The venues" title="Halls, banquets and open lawns" />
        <PhotoStrip photos={[
          { src: "/gallery/hall/20241229_081717000_iOS.jpg", alt: "Pillar-less banquet hall with chandeliers" },
          { src: "/gallery/hall/20250319_063532000_iOS.jpg", alt: "Conference hall with stage and screen" },
          { src: "/gallery/hall/IMG-20250319-WA0024.jpg", alt: "Dining set-up in a banquet hall" },
          { src: "/gallery/Property/IMG-20250403-WA0024.jpg", alt: "Palm-lined pathway through the resort" },
          { src: "/gallery/pool/IMG-20241212-WA0037.jpg", alt: "Pool and courtyard lit up at night" },
        ]} />
      </section>

      <section className="max_screen_width py-10 md:py-16 bg-[#f6f0eb]">
        <div className="max_width grid gap-10 md:grid-cols-2 items-start">
          <div>
            <SectionTitle eyebrow="Winter is offsite season" title="Plan your January to March offsite now"
              text="Quarter-end reviews, annual kick-offs and incentive trips fill the winter calendar. Tell us your dates early and we’ll hold the right hall and rooms for your team." />
            <div className="relative mt-8 aspect-4/3 overflow-hidden rounded-3xl">
              <Image src="/gallery/hall/20250319_063614000_iOS.jpg" alt="Conference hall stage with lectern" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <p className="mt-6 text-dark">Prefer to talk? Call us on{" "}
              <a className="font-semibold text-secondary underline" href={"tel:" + phone.replace(/[^\d+]/g, "")}>{phone}</a>.</p>
          </div>
          <EnquiryForm id="corporate-enquiry" formName="corporate-offsite" prefix="Corporate offsite / event enquiry"
            title="Get a corporate proposal" lead="Share a few details and our corporate team will send venue options and a proposal."
            askDates groupLabel="Number of delegates" groupOptions={["Up to 25", "25–50", "50–100", "100–250", "250–500", "500+"]}
            choice={{ label: "Event type", options: ["Offsite / retreat", "Conference / dealer meet", "Team outing / incentive trip", "Award night / gala dinner", "Other"] }}
            buttonLabel="Request a proposal" />
        </div>
      </section>

      <section className="max_width py-10 md:py-16">
        <SectionTitle title="Questions planners ask" />
        <FaqList items={faqs} />
        {guides.length > 0 && (
          <div className="mt-10">
            <h2 className="font-primary text-2xl">Planning guides</h2>
            <ul className="mt-4 grid gap-3">
              {guides.map((a) => <li key={a.slug}><Link className="text-secondary underline" href={"/blog/" + a.slug}>{a.title}</Link></li>)}
            </ul>
          </div>
        )}
      </section>
    </main>
  );
}
