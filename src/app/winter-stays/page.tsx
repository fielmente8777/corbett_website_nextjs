import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { PageHero, FactStrip, SectionTitle, CardGrid, Timeline, FaqList } from "@/components/enquiry/PageParts";
import { contacts } from "@/utils/constant";

export const metadata: Metadata = {
  title: "Winter Stays in Jim Corbett 2027 | Corbett The Grand, Ramnagar",
  description:
    "Plan a winter getaway to Jim Corbett at Corbett The Grand: crisp safari mornings, warm meals at three restaurants, a Jacuzzi after the jungle and cottages set in 20+ acres of gardens.",
  alternates: { canonical: "https://corbettthegrand.com/winter-stays" },
};

const winterWhatsApp = "https://wa.me/" + contacts.whatsapp.replace(/\D/g, "") + "?text=" +
  encodeURIComponent("Hello! I’d like to plan a winter stay at Corbett The Grand. Could you share availability and offers for my dates?");

const food = encodeURI("/gallery/Property/WhatsApp Image 2025-03-13 at 17.52.16 (1).jpeg");
const dining = encodeURI("/gallery/Property/WhatsApp Image 2025-03-13 at 17.52.16.jpeg");

const moments = [
  { title: "Safari mornings", text: "Misty drives into Jim Corbett in the cool season. Permits are limited, so book your safari at least 15 days ahead.", image: "/gallery/Property/IMG-20250403-WA0024.jpg" },
  { title: "Slow, warm meals", text: "Three restaurants serving hearty multi-cuisine meals, from a long breakfast to a relaxed dinner.", image: food },
  { title: "Jacuzzi & spa", text: "Warm up after the jungle with the bubbling Jacuzzi and unwind with a spa session.", image: "/gallery/Property/IMG-20250402-WA0078.jpg" },
  { title: "Cottage days", text: "Thatched cottages with private sit-outs over the gardens, made for winter sunshine and long afternoons.", image: "/gallery/Property/IMG-20250402-WA0072.jpg" },
];

const plan = [
  { day: "Day 1", steps: [
    ["Afternoon", "Check in and lunch at the resort"],
    ["Sunset", "Walk the palm-lined gardens"],
    ["Evening", "Jacuzzi or spa, then a warm dinner"],
  ] as [string, string][] },
  { day: "Day 2", steps: [
    ["Dawn", "Jungle safari in Jim Corbett"],
    ["Late morning", "Breakfast and time in the sun on your sit-out"],
    ["Afternoon", "Adventure activities, kids’ zones or a film at the mini theatre"],
  ] as [string, string][] },
];

const faqs = [
  { question: "Is winter a good time to visit Jim Corbett?", answer: "Yes. The cool months are one of the most popular times to visit, with pleasant days for safaris and the outdoors. Mornings and nights get cold, so pack warm layers, especially for an early safari." },
  { question: "Do you arrange jungle safaris?", answer: "Yes, the safari is chargeable and subject to government permit availability. Please book at least 15 days in advance; the reservations team can help with zones and timings." },
  { question: "What is there to do at the resort on a winter day?", answer: "There is a Jacuzzi, spa, adventure activities, indoor and outdoor kids’ zones, a mini theatre and 20+ acres of gardens, along with three restaurants." },
  { question: "Can we plan a family celebration or small group trip in winter?", answer: "Yes. Tell us about your group and occasion in the form, and we’ll suggest rooms, cottages and a space for your celebration." },
];

export default function WinterStaysPage() {
  return (
    <main className="bg-background text-primary">
      <PageHero
        image="/gallery/Property/IMG-20241212-WA0023.jpg"
        alt="Cottages and gardens at Corbett The Grand lit up at dusk"
        eyebrow="Winter in Jim Corbett · January to March"
        title="Crisp mornings, warm evenings"
        text="Trade the city’s winter for safari mornings, sunlit cottage sit-outs and slow dinners in the foothills of Kumaon."
        primary={{ label: "Check winter dates", href: "#winter-enquiry" }}
        secondary={{ label: "WhatsApp us", href: winterWhatsApp }}
      />

      <FactStrip facts={[["20+", "acres of gardens"], ["150+", "rooms and cottages"], ["3", "restaurants"], ["2", "swimming pools"]]} />

      <section className="max_width py-8 md:py-12">
        <SectionTitle eyebrow="Why winter" title="The season Corbett is made for"
          text="Cool air, golden afternoons and the jungle at its most inviting. Here’s how guests spend a winter stay with us." />
        <CardGrid items={moments} />
      </section>

      <section className="max_width py-8 md:py-12">
        <SectionTitle eyebrow="A winter weekend" title="Two easy days in the foothills" />
        <Timeline days={plan} />
      </section>

      <section className="max_width py-8 md:py-12 grid gap-6 md:grid-cols-3">
        {[
          { title: "Republic Day getaway", text: "Plan a short break around 26 January with family or friends.", href: "#winter-enquiry", cta: "Ask for dates" },
          { title: "Winter weddings", text: "The cool season is wedding season: lawns, mandaps and banquet halls for up to 2,000 guests.", href: "/weddings", cta: "Explore weddings" },
          { title: "Winter offsites", text: "Annual kick-offs and quarter-end reviews with three conference halls and rooms for the team.", href: "/corporate-offsites", cta: "Plan an offsite" },
        ].map((c) => (
          <div key={c.title} className="rounded-2xl border border-secondary/30 p-6 flex flex-col">
            <h3 className="font-primary text-2xl text-secondary">{c.title}</h3>
            <p className="mt-2 text-dark flex-1">{c.text}</p>
            <Link href={c.href} className="mt-4 font-semibold text-secondary underline">{c.cta} →</Link>
          </div>
        ))}
      </section>

      <section className="max_screen_width py-10 md:py-16 bg-[#f6f0eb]">
        <div className="max_width grid gap-10 md:grid-cols-2 items-start">
          <div>
            <SectionTitle eyebrow="Plan your stay" title="Tell us your winter dates"
              text="Share your dates and group size, and the reservations team will come back with availability and the best options for you." />
            <div className="relative mt-8 aspect-4/3 overflow-hidden rounded-3xl">
              <Image src={dining} alt="Restaurant at Corbett The Grand" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <p className="mt-6 text-dark">Or call reservations on{" "}
              <a className="font-semibold text-secondary underline" href={"tel:" + contacts.phone[0].replace(/[^\d+]/g, "")}>
                {contacts.phone[0]}</a>.</p>
          </div>
          <EnquiryForm id="winter-enquiry" formName="winter-stay" prefix="Winter stay enquiry"
            title="Check winter availability" lead="Pick your dates and we’ll get back to you quickly."
            askDates groupLabel="Guests" groupOptions={["2 adults", "2 adults + kids", "3–5 guests", "6–10 guests", "10+ guests"]}
            buttonLabel="Check availability" />
        </div>
      </section>

      <section className="max_width py-10 md:py-16">
        <SectionTitle title="Winter stay questions" />
        <FaqList items={faqs} />
      </section>
    </main>
  );
}
